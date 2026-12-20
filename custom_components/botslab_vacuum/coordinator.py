"""DataUpdateCoordinator for Botslab Vacuum Robot integration."""
from __future__ import annotations

import asyncio
import base64
from dataclasses import dataclass, field, replace
from datetime import timedelta
import json
import logging
import math
import time
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.issue_registry import IssueSeverity, async_create_issue, async_delete_issue
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .api import BotslabVacuumApi, working_status_to_state
from .const import (
    ACTIVE_SCAN_INTERVAL,
    ACTIVE_STATUSES,
    AREA_ACTIVE_CLEANING_TYPES,
    BATTERY_KEYS_360,
    CARPET_MODES,
    CONF_EMAIL,
    CONF_M2,
    CONF_PASSWORD,
    CONF_Q,
    CONF_QID,
    CONF_REGION,
    CONF_T,
    DEFAULT_SCAN_INTERVAL,
    DOMAIN,
    FAN_SPEEDS_360_TO_HA,
    INFO_360_CONSUMABLES,
    INT_TO_MOP_MODE,
    MAP_SYNC_DURATION,
    MAP_SYNC_KEEPALIVE_INTERVAL,
    MODE_TO_FAN_SPEED,
    STATION_STATUS_DRYING_MOP,
    STATION_STATUS_DUST_COLLECTING,
    STATION_STATUS_ERROR,
    STATION_STATUS_IDLE,
    STATION_STATUS_WASHING_MOP,
    STATUS_CLEANING,
    STATUS_ERROR,
    STATUS_PAUSED,
    TANK_STATE_EMPTY,
    TANK_STATE_FULL,
    TANK_STATE_MISSING,
    TANK_STATE_OK,
)
from .exceptions import BotslabCommandError
from .lan_remote import BotslabLanRemoteControl
from .models import (
    BotslabBaseStation,
    BotslabConsumableStatus,
    BotslabMapInfo,
    BotslabRoom,
    BotslabVacuumDevice,
)
from .qpush import BotslabChinaQPush, BotslabQPush
from .quc_login import BotslabAuthError, async_login
from .routine_store import BotslabRoutineStore

_STALE_DEVICE_REMOVAL_THRESHOLD = 3


def _safe_int(value: Any, default: int = 0) -> int:
    """Convert value to int without raising on malformed telemetry."""
    if value is None or isinstance(value, bool):
        return default
    try:
        return int(float(value))
    except (ValueError, TypeError):
        return default


def _safe_float(value: Any, default: float = 0.0) -> float:
    """Convert value to float without raising on malformed telemetry."""
    if value is None or isinstance(value, bool):
        return default
    try:
        val = float(value)
        return val if math.isfinite(val) else default
    except (ValueError, TypeError):
        return default


def _safe_json_dict(raw: Any) -> dict[str, Any]:
    """Parse a JSON string or dict into a dict without raising on malformed input."""
    if isinstance(raw, dict):
        return raw
    if isinstance(raw, str) and raw.strip():
        try:
            parsed = json.loads(raw)
            if isinstance(parsed, dict):
                return parsed
        except (ValueError, TypeError):
            pass
    return {}

_LOGGER = logging.getLogger(__name__)
_DIAGNOSTIC_LOGGER = logging.getLogger(f"custom_components.{DOMAIN}.diagnostics")

# Fixed allowlist of non-sensitive diagnostic messages; arbitrary exception text
# (which can include request URLs, cookies, tokens, or raw response bodies) is
# always redacted by _log_api_error.
_SAFE_DIAGNOSTIC_MESSAGES: frozenset[str] = frozenset(
    {
        "Robot status request deferred by Retry-After",
        "Request exceeded its total time budget",
        "Cloud API returned an HTTP error",
        "Cloud API returned invalid JSON",
        "Cloud API returned an invalid response",
        "Cloud API request failed",
        "Smart Home session has expired",
        "Smart Home API rejected request",
        "Smart Home login response is missing sid",
        "Graphic captcha required",
    }
)

_SAFE_DIAGNOSTIC_PHASES: frozenset[str] = frozenset(
    {
        "api",
        "authentication",
        "http",
        "http-cooldown",
        "transport",
        "json",
        "protocol",
        "response-validation",
        "timeout",
        "decryption",
        "quc-login",
        "captcha",
    }
)


def _log_api_error(stage: str, error: BaseException) -> None:
    """Log structured failure metadata without leaking URLs, tokens, or response bodies."""
    if not _DIAGNOSTIC_LOGGER.isEnabledFor(logging.DEBUG):
        return
    raw_safe = getattr(error, "safe_message", None)
    if not isinstance(raw_safe, str) and len(error.args) == 1 and isinstance(error.args[0], str):
        raw_safe = error.args[0]
    safe_message = raw_safe if raw_safe in _SAFE_DIAGNOSTIC_MESSAGES else "[redacted]"

    raw_phase = getattr(error, "phase", None)
    safe_phase = raw_phase if isinstance(raw_phase, str) and raw_phase in _SAFE_DIAGNOSTIC_PHASES else "unknown"

    codes = [
        val if type(val) is int else None
        for val in (
            getattr(error, "status_code", None),
            getattr(error, "errno", None),
            getattr(error, "response_errno", None),
            getattr(error, "error_code", None),
        )
    ]

    chain: list[str] = []
    seen: set[int] = set()
    cur: BaseException | None = error
    while cur is not None and id(cur) not in seen:
        seen.add(id(cur))
        chain.append(type(cur).__name__)
        cur = cur.__cause__ or (None if cur.__suppress_context__ else cur.__context__)

    _DIAGNOSTIC_LOGGER.debug(
        "Botslab %s failed: phase=%s status_code=%s errno=%s response_errno=%s "
        "error_code=%s message=%s exception_chain=%s",
        stage,
        safe_phase,
        *codes,
        safe_message,
        " -> ".join(chain),
    )

# After a map-area write acknowledged by the robot, keep the local zone list for this
# long before trusting the (possibly still stale) cloud map document again.
AREA_WRITE_GRACE_SECONDS = 180

# Standard total lifespans in hours for vacuum robot consumables
FILTER_MAX_HOURS = 150.0
MAIN_BRUSH_MAX_HOURS = 300.0
SIDE_BRUSH_MAX_HOURS = 200.0
SENSOR_MAX_HOURS = 30.0


def _find_first_prop(
    props: dict[str, Any], keys: tuple[str, ...], default: Any = 100
) -> Any:
    """Return the first non-None property matching any candidate key."""
    for k in keys:
        if k in props and props[k] is not None:
            return props[k]
    return default


def _extract_error_info(props: dict[str, Any]) -> tuple[int, str | None]:
    """Extract numeric hardware error code and optional cloud error message from props."""
    raw_val = _find_first_prop(
        props,
        ("ErrorCode", "error_code", "errorCode", "FaultCode", "fault_code", "ErrorNO", "errorState"),
        0,
    )
    if isinstance(raw_val, list):
        raw_val = raw_val[-1] if raw_val else 0
    elif isinstance(raw_val, dict):
        raw_val = raw_val.get("code", raw_val.get("errorCode", 0))

    err_code = 0
    if raw_val is not None and not isinstance(raw_val, bool):
        try:
            err_code = int(raw_val)
        except (TypeError, ValueError):
            err_code = 0

    raw_msg = _find_first_prop(
        props,
        ("ErrorMsg", "errorMsg", "error_msg", "FaultMsg", "fault_msg", "errorDesc", "troubleMsg"),
        None,
    )
    err_msg = str(raw_msg).strip() if isinstance(raw_msg, str) and raw_msg.strip() else None
    return err_code, err_msg


def _parse_consumable_lifetime(
    raw_val: Any, max_hours: float, is_legacy_360: bool | None = None
) -> tuple[int, float]:
    """Parse raw consumable value from robot into (life_pct, remaining_hours).

    Values > 100 represent elapsed (used) seconds since reset.
    Values <= 100 represent percentage remaining (or 0 for freshly reset counters in legacy 360).
    """
    try:
        val = float(raw_val)
    except (ValueError, TypeError):
        return 100, max_hours

    if math.isnan(val):
        return 100, max_hours

    if val < 0:
        return 0, 0.0

    # 0 handling: 0 elapsed/used seconds (freshly reset counter) -> 100% remaining across all models.
    if val == 0:
        return 100, max_hours

    total_seconds = max_hours * 3600.0

    if val > 100:
        used_seconds = val
        remaining_seconds = max(0.0, total_seconds - used_seconds)
        life_pct = int(max(0, min(100, round((remaining_seconds / total_seconds) * 100))))
        remaining_hours = round(remaining_seconds / 3600.0, 1)
        return life_pct, remaining_hours

    # 0 < val <= 100: treated directly as percentage remaining
    life_pct = int(max(0, min(100, round(val))))
    remaining_hours = round((life_pct / 100.0) * max_hours, 1)
    return life_pct, remaining_hours


def _parse_base_station(info: Any) -> BotslabBaseStation:
    """Parse base station telemetry dictionary into BotslabBaseStation model."""
    if not info or not isinstance(info, dict):
        return BotslabBaseStation()

    res = info.get("data", {}).get("result") or info.get("result") or info
    if isinstance(res, str):
        try:
            res = json.loads(res)
        except Exception:
            res = {}
    if not isinstance(res, dict):
        res = {}

    raw_status = res.get("station_status", res.get("StationStatus", res.get("status", 0)))
    status_map = {
        0: STATION_STATUS_IDLE,
        1: STATION_STATUS_WASHING_MOP,
        2: STATION_STATUS_DRYING_MOP,
        3: STATION_STATUS_DUST_COLLECTING,
        4: STATION_STATUS_ERROR,
    }
    st_val = status_map.get(raw_status, str(raw_status).lower())
    if st_val not in (
        STATION_STATUS_IDLE,
        STATION_STATUS_WASHING_MOP,
        STATION_STATUS_DRYING_MOP,
        STATION_STATUS_DUST_COLLECTING,
        STATION_STATUS_ERROR,
    ):
        st_val = STATION_STATUS_IDLE

    # Clean water tank: 1=OK, 0=Empty, 2=Missing
    raw_cwt = res.get("clean_water_tank", res.get("CleanWaterTank", 1))
    cwt_map = {1: TANK_STATE_OK, 0: TANK_STATE_EMPTY, 2: TANK_STATE_MISSING}
    cwt_val = cwt_map.get(raw_cwt, TANK_STATE_OK if raw_cwt not in (0, 2) else str(raw_cwt))

    # Dirty water tank: 1=OK, 0=Full, 2=Missing
    raw_dwt = res.get("dirty_water_tank", res.get("DirtyWaterTank", 1))
    dwt_map = {1: TANK_STATE_OK, 0: TANK_STATE_FULL, 2: TANK_STATE_MISSING}
    dwt_val = dwt_map.get(raw_dwt, TANK_STATE_OK if raw_dwt not in (0, 2) else str(raw_dwt))

    # Dust bag status: 1=OK, 0=Full, 2=Missing
    raw_db = res.get("dust_bag_status", res.get("DustBagStatus", 1))
    db_map = {1: TANK_STATE_OK, 0: TANK_STATE_FULL, 2: TANK_STATE_MISSING}
    db_val = db_map.get(raw_db, TANK_STATE_OK if raw_db not in (0, 2) else str(raw_db))

    dry_remain = int(res.get("mop_dry_remain_time", res.get("MopDryRemainSeconds", 0)) or 0)

    return BotslabBaseStation(
        status=st_val,
        clean_water_tank=cwt_val,
        dirty_water_tank=dwt_val,
        dust_bag_status=db_val,
        mop_dry_remain_seconds=dry_remain,
    )


def _unwrap_recorded_maps_list(raw_maps: Any) -> list[Any]:
    """Unwrap RecordedMapList payloads whether bare list or wrapped dict (e.g. {'RecordedMaps': [...]})."""
    if isinstance(raw_maps, str):
        try:
            raw_maps = json.loads(raw_maps)
        except Exception:
            return []
    if isinstance(raw_maps, list):
        return raw_maps
    if isinstance(raw_maps, dict):
        for key in (
            "RecordedMaps",
            "recordedMaps",
            "recorded_maps",
            "map_list",
            "MapList",
            "maps",
            "list",
            "items",
        ):
            val = raw_maps.get(key)
            if isinstance(val, list):
                return val
        nested = raw_maps.get("data")
        if nested is not None and nested is not raw_maps:
            return _unwrap_recorded_maps_list(nested)
    return []


def _extract_date_from_map_url(url: str) -> str:
    """Extract YYYY-MM-DD date string from an OSS map URL path (e.g. .../20260902/...)."""
    if not url:
        return ""
    for segment in str(url).split("/"):
        if len(segment) == 8 and segment.isdigit():
            year, month, day = segment[:4], segment[4:6], segment[6:8]
            if "2018" <= year <= "2099" and "01" <= month <= "12" and "01" <= day <= "31":
                return f"{year}-{month}-{day}"
    return ""


def _parse_recorded_maps(
    raw_maps: Any, current_clean_id: str = "", current_map_id: str = ""
) -> list[dict[str, Any]]:
    """Parse RecordedMapList from device shadow props into standard saved_maps list."""
    if not raw_maps:
        return []
    items = _unwrap_recorded_maps_list(raw_maps)
    if not items:
        return []

    cur_clean = str(current_clean_id or "").strip()
    cur_map = str(current_map_id or "").strip()

    result: list[dict[str, Any]] = []
    for idx, item in enumerate(items):
        if not isinstance(item, dict):
            continue
        clean_id = str(
            item.get("CleanID")
            or item.get("cleanId")
            or item.get("clean_id")
            or item.get("mapId")
            or item.get("map_id")
            or ""
        ).strip()
        if not clean_id:
            clean_id = str(idx + 1)

        raw_name = str(
            item.get("Nickname")
            or item.get("nickname")
            or item.get("mapName")
            or item.get("name")
            or ""
        ).strip()
        perm_url = str(item.get("PermSaveUrl") or "").strip()
        perm_bin_url = str(item.get("PermBinSaveUrl") or "").strip()
        bookmark = bool(
            item.get("BookmarkFlag", item.get("bookmarkFlag", item.get("bookmark", False)))
            or perm_url
            or perm_bin_url
        )

        if raw_name:
            name = raw_name
        elif bookmark:
            name = f"Floor {idx + 1} (Saved)"
        else:
            name = f"Map {idx + 1}"

        file_id = str(item.get("FileID") or item.get("fileId") or item.get("file_id") or "").strip()
        url = perm_url or str(item.get("Url") or item.get("url") or "").strip()
        recover_bin_url = perm_bin_url or str(
            item.get("RecoverBinUrl") or item.get("recoverBinUrl") or ""
        ).strip()
        bin_file_md5 = str(item.get("BinFileMd5") or item.get("binFileMd5") or "").strip()
        valid_until = str(item.get("ValidUntil") or item.get("validUntil") or "").strip()

        is_cur = (
            1
            if (
                clean_id
                and (
                    (cur_clean and clean_id == cur_clean)
                    or (cur_map and clean_id == cur_map)
                )
            )
            else 0
        )

        entry: dict[str, Any] = {
            "map_id": clean_id,
            "clean_id": clean_id,
            "map_name": name,
            "name": name,
            "is_cur": is_cur,
            "bookmark": bookmark,
            "url": url,
        }
        if file_id:
            entry["file_id"] = file_id
        if recover_bin_url:
            entry["recover_bin_url"] = recover_bin_url
        if bin_file_md5:
            entry["bin_file_md5"] = bin_file_md5
        if valid_until:
            entry["valid_until"] = valid_until
        result.append(entry)

    return result


@dataclass(slots=True)
class BotslabRuntimeData:
    """Objects created for a config entry and shared with its platforms.

    Stored on ``ConfigEntry.runtime_data`` so platforms receive them through
    their own config entry instead of reaching into ``hass.data``.
    """

    api: BotslabVacuumApi
    coordinator: BotslabVacuumCoordinator
    qpush: BotslabQPush | BotslabChinaQPush | None = None
    qpush_task: asyncio.Task[None] | None = None
    applied_options: dict[str, Any] = field(default_factory=dict)


def _decode_room_name(raw_name: str) -> str:
    """Decode base64 encoded room names."""
    if not raw_name:
        return ""
    try:
        decoded = base64.b64decode(raw_name + "==").decode("utf-8").strip()
        return decoded or raw_name
    except Exception:
        return raw_name


def _normalize_no_go_zone(zone: dict[str, Any], index: int = 0) -> dict[str, Any]:
    """Normalize a forbidden / no-mop / virtual wall zone into the standard Botslab format.

    Accepts both the Home Assistant model (``type`` + ``points``) and the raw robot map
    area (``active`` + ``forbidType`` + ``vertexs``) so the same helper can be used for
    reading the cloud map and for building the payload sent back to the robot.
    """
    if not isinstance(zone, dict):
        return {}
    raw_type = str(zone.get("type") or "").strip().lower()
    active = str(zone.get("active") or "").strip().lower()
    forbid_type = str(zone.get("forbidType") or "").strip().lower()

    if active in AREA_ACTIVE_CLEANING_TYPES or raw_type in ("normal", "depth", "clean", "zone"):
        return {}
    if raw_type in ("no_go", "forbid", "sweep"):
        z_type = "forbid"
    elif raw_type in ("no_mop", "mop"):
        z_type = "mop"
    elif raw_type in ("wall", "virtual_wall", "line"):
        z_type = "line"
    elif active == "line":
        z_type = "line"
    elif forbid_type == "mop":
        z_type = "mop"
    else:
        z_type = "forbid"

    vertexs = zone.get("vertexs")
    points = zone.get("points")

    if points and isinstance(points, list) and len(points) >= 4:
        x1, y1, x2, y2 = points[:4]
        min_x, max_x = int(round(min(x1, x2))), int(round(max(x1, x2)))
        min_y, max_y = int(round(min(y1, y2))), int(round(max(y1, y2)))
        norm_points = [min_x, min_y, max_x, max_y]
        if not (vertexs and isinstance(vertexs, list) and len(vertexs) >= 2):
            if z_type == "line":
                vertexs = [[min_x, min_y], [max_x, max_y]]
            else:
                vertexs = [
                    [min_x, min_y],
                    [min_x, max_y],
                    [max_x, max_y],
                    [max_x, min_y],
                ]
    elif vertexs and isinstance(vertexs, list) and len(vertexs) >= 2:
        real_vertexs = [
            pt for pt in vertexs if isinstance(pt, (list, tuple)) and len(pt) >= 2
        ]
        if z_type == "line":
            # The [0, 0] padding vertices of a virtual wall are not geometry and would
            # otherwise stretch its bounding box all the way to the map origin.
            real_vertexs = [pt for pt in real_vertexs if pt[0] != 0 or pt[1] != 0]
        xs = [pt[0] for pt in real_vertexs]
        ys = [pt[1] for pt in real_vertexs]
        if xs and ys:
            norm_points = [int(round(min(xs))), int(round(min(ys))), int(round(max(xs))), int(round(max(ys)))]
        else:
            norm_points = [0, 0, 0, 0]
    else:
        norm_points = [0, 0, 0, 0]
        vertexs = []

    name = zone.get("name") or f"rect{index + 1}"
    return {
        "active": zone.get("active") or ("line" if z_type == "line" else "forbid"),
        "forbidType": zone.get("forbidType") or ("mop" if z_type == "mop" else "all"),
        "type": z_type,
        "name": str(name),
        "vertexs": vertexs,
        "points": norm_points,
    }


def _zone_signature(zones: list[dict[str, Any]]) -> list[tuple[str, tuple[int, ...]]]:
    """Return a comparable, order-independent signature for a list of map areas."""
    signature: list[tuple[str, tuple[int, ...]]] = []
    for zone in zones or []:
        if not isinstance(zone, dict):
            continue
        z_type = str(zone.get("type") or "")
        points = zone.get("points") or [0, 0, 0, 0]
        try:
            pts = tuple(int(round(float(p))) for p in points[:4])
        except (TypeError, ValueError):
            pts = (0, 0, 0, 0)
        signature.append((z_type, pts))
    return sorted(signature)


def _areas_for_write(
    dev: Any, zones: list[dict[str, Any]]
) -> list[dict[str, Any]]:
    """Append the robot's cleaning zones to an area write.

    Cleaning zones (``active: "normal"``) share the same ``area`` array as forbidden
    areas and virtual walls, and ``SetZones`` replaces that whole array.  They must be
    carried along untouched, otherwise saving a no-go zone silently deletes the
    cleaning zones created from the app or the map card.
    """
    preserved: list[dict[str, Any]] = []
    map_info = getattr(dev, "map_info", None) if dev else None
    if map_info is not None:
        preserved = [z for z in (map_info.clean_zones or []) if isinstance(z, dict)]
    return preserved + list(zones)


def _set_device_areas(dev: Any, zones: list[dict[str, Any]]) -> None:
    """Publish a locally acknowledged area list on the device and its map info.

    Both the vacuum and the camera entity expose ``no_go_zones``; replacing
    ``map_info`` with a shallow copy keeps the API cache's cloud state intact
    for reconciliation until the robot re-uploads its map package.
    """
    if dev is None:
        return
    dev.no_go_zones = list(zones)
    map_info = getattr(dev, "map_info", None)
    if map_info is not None:
        try:
            dev.map_info = replace(map_info, no_go_zones=list(zones))
        except TypeError:
            map_info.no_go_zones = list(zones)


class BotslabVacuumCoordinator(DataUpdateCoordinator[dict[str, BotslabVacuumDevice]]):
    """Coordinator to manage fetching data from Botslab cloud."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        api: BotslabVacuumApi,
        poll_interval_active: int | None = None,
        poll_interval_idle: int | None = None,
        enable_map: bool = True,
    ) -> None:
        active_interval = (
            int(poll_interval_active)
            if poll_interval_active is not None
            else ACTIVE_SCAN_INTERVAL
        )
        idle_interval = (
            int(poll_interval_idle)
            if poll_interval_idle is not None
            else DEFAULT_SCAN_INTERVAL
        )
        # Start with active interval until first refresh determines robot state
        try:
            super().__init__(
                hass,
                _LOGGER,
                config_entry=entry,
                name=DOMAIN,
                update_interval=timedelta(seconds=active_interval),
            )
        except TypeError:
            super().__init__(
                hass,
                _LOGGER,
                name=DOMAIN,
                update_interval=timedelta(seconds=active_interval),
            )
        self.entry = entry
        self.api = api
        self.api.session_refresher = self.ensure_valid_session
        self.poll_interval_active = active_interval
        self.poll_interval_idle = idle_interval
        self.enable_map = enable_map
        self._routine_store = BotslabRoutineStore(hass, entry)
        self._fired_routine_slots: dict[str, set[int]] = {}
        self._missing_device_counts: dict[str, int] = {}
        self._session_refresh_lock: asyncio.Lock = asyncio.Lock()
        self._rooms_cache: dict[str, list[BotslabRoom]] = {}
        self._map_cache: dict[str, bytes] = {}
        self._last_rendered_pose: dict[str, list[float] | None] = {}
        self._last_active_state: bool | None = None
        self._burst_poll_tasks: dict[str, asyncio.Task] = {}
        self._last_map_sync_time: dict[str, float] = {}
        self._firmware_cache: dict[str, str] = {}
        self._cleaning_paths: dict[str, list[list[int]]] = {}
        self._last_clean_status: dict[str, str] = {}
        self._map_version: dict[str, int] = {}
        self._dsl_cache: dict[str, dict[str, Any]] = {}
        self._saved_carpets: dict[str, list[dict[str, Any]]] = {}
        self._multi_maps_cache: dict[str, list[dict[str, Any]]] = {}
        self._saved_no_go_zones: dict[str, list[dict[str, Any]]] = {}
        self._synced_map_on_boot: dict[str, bool] = {}
        self._last_map_id: dict[str, str] = {}
        # Unix timestamp (with grace) until which a locally acknowledged area write must
        # not be overwritten by an older cloud map document.
        self._pending_area_writes: dict[str, float] = {}
        self._active_room_order: dict[str, list[int]] = {}
        self._auth_failed: bool = False

    @property
    def auth_failed(self) -> bool:
        """Return True when credentials have failed and require user reauth."""
        return self._auth_failed

    def set_active_room_order(self, sn: str, room_ids: list[str | int]) -> None:
        """Record the dispatched room-cleaning sequence so UI overlays stay in sync."""
        cache = getattr(self, "_active_room_order", None)
        if not isinstance(cache, dict):
            cache = {}
            self._active_room_order = cache
        ordered: list[int] = []
        for r in room_ids:
            try:
                rid = int(str(r).strip())
                if rid not in ordered:
                    ordered.append(rid)
            except (ValueError, TypeError):
                continue
        if ordered:
            cache[sn] = ordered
        else:
            cache.pop(sn, None)

    def get_map_version(self, sn: str) -> int:
        """Return the current rendered map revision counter for a device."""
        return self._map_version.get(sn, 0)

    def _handle_auth_failure_issue(self, err: Exception) -> None:
        """Stop background map/watch retries and create a reauth repair issue."""
        self._auth_failed = True
        self._cancel_background_watches()
        _log_api_error("auth", err)
        async_create_issue(
            self.hass,
            DOMAIN,
            f"reauth_required_{self.entry.entry_id}",
            is_fixable=False,
            issue_domain=DOMAIN,
            severity=IssueSeverity.ERROR,
            translation_key="reauth_required",
            translation_placeholders={"email": self.entry.data.get(CONF_EMAIL, "")},
            data={"entry_id": self.entry.entry_id},
        )

    def _cancel_background_watches(self) -> list[asyncio.Task[Any]]:
        """Cancel any active burst-poll or map-watch background tasks."""
        tasks = list(self._burst_poll_tasks.values())
        self._burst_poll_tasks.clear()
        cancelled: list[asyncio.Task[Any]] = []
        for task in tasks:
            if task and not task.done():
                task.cancel()
                cancelled.append(task)
        return cancelled

    def _prune_device_caches(self, sn: str) -> None:
        """Drop all per-device cached state when a robot is permanently removed."""
        for attr in (
            "_rooms_cache",
            "_map_cache",
            "_last_rendered_pose",
            "_last_map_sync_time",
            "_firmware_cache",
            "_cleaning_paths",
            "_last_clean_status",
            "_map_version",
            "_saved_carpets",
            "_multi_maps_cache",
            "_saved_no_go_zones",
            "_synced_map_on_boot",
            "_last_map_id",
            "_pending_area_writes",
            "_active_room_order",
            "_missing_device_counts",
        ):
            cache = getattr(self, attr, None)
            if isinstance(cache, dict):
                cache.pop(sn, None)
        for key in (sn, f"map_{sn}"):
            task = self._burst_poll_tasks.pop(key, None)
            if task and not task.done():
                task.cancel()
        if hasattr(self.api, "clear_map_cache"):
            self.api.clear_map_cache(sn)

    async def ensure_valid_session(self, force_refresh: bool = False) -> None:
        """Ensure API has a valid session id, re-authenticating under a lock if necessary."""
        if not force_refresh and self.api.sid:
            return

        lock = getattr(self, "_session_refresh_lock", None)
        if lock is None:
            lock = asyncio.Lock()
            self._session_refresh_lock = lock

        failed_sid = self.api.sid if force_refresh else None
        async with lock:
            # Double-check after acquiring the lock so concurrent callers do not trigger
            # duplicate logins or session-eviction storms.
            if not force_refresh and self.api.sid:
                return
            if force_refresh and failed_sid and self.api.sid and self.api.sid != failed_sid:
                return

            # 1. Try to mint a new session id using existing Q and T tokens first (if not forcing full reauth)
            if not force_refresh and self.api.q and self.api.t:
                try:
                    _LOGGER.debug("Obtaining session sid using existing Q/T tokens...")
                    await self.api.app_login()
                    self._auth_failed = False
                    async_delete_issue(self.hass, DOMAIN, f"reauth_required_{self.entry.entry_id}")
                    if self.api.sid:
                        return
                except BotslabAuthError as err:
                    _LOGGER.debug("Existing Q/T tokens expired or rejected (%s), falling back to email/password...", err)
                    self.api.sid = None
                    self.api.push_alias = ""

            # 2. Existing tokens are missing, expired or forced: full login using email and password
            email = self.entry.data.get(CONF_EMAIL)
            password = self.entry.data.get(CONF_PASSWORD)
            region = self.entry.data.get(CONF_REGION, "eu1")
            m2 = self.entry.data.get(CONF_M2, self.api.m2)

            if email and password:
                _LOGGER.info("Refreshing Botslab session tokens using email/password (recovering from session eviction)...")
                tokens = await async_login(self.api.session, region, email, password, m2)
                self.api.q = tokens["q"]
                self.api.t = tokens["t"]
                if tokens.get("qid"):
                    self.api.qid = tokens["qid"]

                # Update persisted tokens in config entry without triggering reload
                new_data = dict(self.entry.data)
                new_data[CONF_Q] = tokens["q"]
                new_data[CONF_T] = tokens["t"]
                if tokens.get("qid"):
                    new_data[CONF_QID] = tokens["qid"]
                self.hass.config_entries.async_update_entry(self.entry, data=new_data)
            else:
                raise BotslabAuthError("No valid session tokens or credentials available")

            await self.api.app_login()
            self._auth_failed = False
            async_delete_issue(self.hass, DOMAIN, f"reauth_required_{self.entry.entry_id}")

    async def _async_update_data(self) -> dict[str, BotslabVacuumDevice]:
        """Fetch data from Botslab IoT Cloud."""
        try:
            await self.ensure_valid_session()
        except BotslabAuthError as err:
            self._handle_auth_failure_issue(err)
            raise ConfigEntryAuthFailed(f"Authentication failed: {err}") from err
        except Exception as err:
            _log_api_error("session", err)
            raise UpdateFailed(f"Session setup failed: {err}") from err

        try:
            device_list = await self.api.get_devices()
        except BotslabAuthError as err:
            _LOGGER.info("Device list query failed with auth error (%s), attempting full re-login...", err)
            self.api.sid = None
            try:
                await self.ensure_valid_session(force_refresh=True)
                device_list = await self.api.get_devices()
            except BotslabAuthError as reauth_err:
                self._handle_auth_failure_issue(reauth_err)
                raise ConfigEntryAuthFailed(f"Authentication failed after re-login: {reauth_err}") from reauth_err
        except Exception as err:
            _log_api_error("update", err)
            raise UpdateFailed(f"Error fetching device list: {err}") from err

        # Clear auth failure state & reauth issue on successful authentication
        self._auth_failed = False
        async_delete_issue(self.hass, DOMAIN, f"reauth_required_{self.entry.entry_id}")

        device_map: dict[str, BotslabVacuumDevice] = {}

        for d in device_list:
            sn = str(d.get("device_name") or d.get("sn") or "")
            pk = str(d.get("product_key") or "")
            if not sn:
                continue

            props_fetch_failed = False
            try:
                props, _ = await self.api.get_property_extended(sn, pk)
            except BotslabAuthError as auth_err:
                _LOGGER.info("Fetching properties for %s hit auth error (%s), refreshing session...", sn, auth_err)
                self.api.sid = None
                try:
                    await self.ensure_valid_session(force_refresh=True)
                    props, _ = await self.api.get_property_extended(sn, pk)
                except Exception as retry_err:
                    _LOGGER.warning("Could not fetch properties for %s after session refresh: %s", sn, retry_err)
                    props = {}
                    props_fetch_failed = True
            except Exception as err:
                _LOGGER.warning("Could not fetch properties for %s: %s", sn, err)
                props = {}
                props_fetch_failed = True

            prev_dev = (self.data or {}).get(sn)
            if props_fetch_failed and prev_dev is not None:
                # Preserve the last known good snapshot on transient property errors so
                # TOTAL_INCREASING sensors never drop to 0 and active cleaning trails /
                # room queues are not wiped mid-session.
                device_map[sn] = replace(
                    prev_dev,
                    online=bool(d.get("online", prev_dev.online)),
                    raw=d,
                )
                continue

            # Fetch/cache firmware version for modern Botslab devices
            if (
                not self.api.is_legacy_360
                and self.api.session is not None
                and not getattr(self.api.session, "closed", False)
                and (sn not in self._firmware_cache or self._firmware_cache[sn] == "-")
            ):
                try:
                    self._firmware_cache[sn] = await self.api.get_firmware_version(sn, pk)
                except Exception:
                    self._firmware_cache[sn] = "-"
            if self._firmware_cache.get(sn) and self._firmware_cache[sn] != "-":
                props["firmware_version"] = self._firmware_cache[sn]
                props["sw_version"] = self._firmware_cache[sn]

            # Status and activity
            raw_status = None
            for skey in (
                "WorkingStatus",
                "TEST_WorkingStatus",
                "working_status",
                "mode",
                "workMode",
                "runStatus",
                "cleanMode",
            ):
                if skey in props and props[skey] is not None:
                    raw_status = props[skey]
                    break
            if raw_status is None and not self.api.is_legacy_360 and "status" in props:
                raw_status = props["status"]
            if raw_status is None:
                raw_status = "0"
            status = working_status_to_state(raw_status)

            # Battery (check standard BatteryLevel first, then 360 keys)
            battery = 100
            for bkey in ("BatteryLevel", *BATTERY_KEYS_360):
                if bkey in props and props[bkey] is not None:
                    try:
                        battery = int(props[bkey])
                        break
                    except (TypeError, ValueError):
                        continue

            # Clean time & area
            clean_time = _safe_int(
                props.get("TEST_CleaningTime", props.get("clean_time", props.get("clean_duration", 0))),
                0,
            )
            clean_area = _safe_float(
                props.get("CleaningArea", props.get("clean_area", props.get("sweep_area", 0.0))),
                0.0,
            )

            # Fan speed / Suction mode (preserve explicit 0 = quiet!)
            if "workNoisy" in props and props["workNoisy"] in FAN_SPEEDS_360_TO_HA:
                fan_speed = FAN_SPEEDS_360_TO_HA[props["workNoisy"]]
            else:
                raw_suction = None
                for fkey in ("SuctionPowLevel", "suction_pow_level", "fan_speed"):
                    if fkey in props and props[fkey] is not None:
                        raw_suction = props[fkey]
                        break
                suction_level = _safe_int(raw_suction, 1) if raw_suction is not None else 1
                fan_speed = MODE_TO_FAN_SPEED.get(suction_level, "standard")

            # Mop & Water Settings (preserve explicit 0 when reported)
            raw_water = props.get("PadWetness")
            if raw_water is None:
                raw_water = props.get("water_level")
            water_level_int = _safe_int(raw_water, 1) if raw_water is not None else 1
            mop_mode_int = _safe_int(props.get("MopModeSwitching"), 0)
            mop_mode_str = INT_TO_MOP_MODE.get(mop_mode_int, "vacuum_and_mop")
            if "MoppingPadInstalled" in props and props["MoppingPadInstalled"] is not None:
                try:
                    mop_installed: bool | None = bool(int(props["MoppingPadInstalled"]))
                except (ValueError, TypeError):
                    mop_installed = bool(props["MoppingPadInstalled"])
            elif "mopStatus" in props and props["mopStatus"] is not None:
                try:
                    mop_installed = bool(int(props["mopStatus"]) != 0)
                except (ValueError, TypeError):
                    mop_installed = bool(props["mopStatus"])
            elif "MopStatus" in props and props["MopStatus"] is not None:
                try:
                    mop_installed = bool(int(props["MopStatus"]) != 0)
                except (ValueError, TypeError):
                    mop_installed = bool(props["MopStatus"])
            else:
                mop_installed = None
            water_tank_installed = bool(props.get("WaterTankInstalled", True))

            # Hardware toggles (preserve explicit 0 = muted volume!)
            auto_boost = bool(props.get("AutoBoost", True))
            button_backlight = bool(props.get("ButtonBacklight", True))
            collision_protection = bool(props.get("CollisionProtection", False))
            raw_volume = props.get("VolumeLevel")
            volume_level = _safe_int(raw_volume, 80) if raw_volume is not None else 80

            # Lifetime Metrics & Telemetry
            total_area = _safe_float(props.get("TotalCleaningArea"), 0.0)
            total_time = _safe_int(props.get("TotalCleaningTime"), 0)
            tasks_count = _safe_int(props.get("TasksTotalCount"), 0)
            clean_sub_status = props.get("CleanSubStatus")
            current_loc = props.get("CurrentLocation")
            err_code, err_msg = _extract_error_info(props)
            if self.api.is_legacy_360:
                if err_code > 0:
                    status = STATUS_ERROR
            else:
                if err_code > 0 or str(raw_status).strip().lower() in ("9", "introuble"):
                    status = STATUS_ERROR
            active_error_code = err_code if err_code > 0 else 0

            # Parse robot pose [x, y, angle]
            robot_pose: list[float] | None = None
            if isinstance(current_loc, str):
                try:
                    current_loc = json.loads(current_loc)
                except Exception:
                    pass
            if isinstance(current_loc, (list, tuple)):
                current_loc = list(current_loc)
                if len(current_loc) >= 2:
                    try:
                        robot_pose = [float(x) for x in current_loc]
                    except (ValueError, TypeError):
                        robot_pose = None

            oss_dict = _safe_json_dict(props.get("MapPkgOssInfo"))
            clean_id = str(oss_dict.get("CleanID", "")).strip()
            raw_map_id = str(oss_dict.get("MapID", "")).strip()
            if self.api.is_legacy_360:
                live_map = self.api._legacy_live_maps.get(sn, {})
                clean_id = str(live_map.get("cleanId") or clean_id)
                raw_map_id = str(live_map.get("mapId") or raw_map_id)
            map_id = raw_map_id if (raw_map_id and raw_map_id != "0") else clean_id
            last_map_map = getattr(self, "_last_map_id", None)
            if last_map_map is not None:
                if map_id:
                    previous_map_id = last_map_map.get(sn)
                    if previous_map_id and previous_map_id != map_id:
                        _LOGGER.info(
                            "Floor map changed for %s (%s -> %s); invalidating map cache",
                            sn,
                            previous_map_id,
                            map_id,
                        )
                        self.clear_map_cache(sn)
                        self._cleaning_paths.pop(sn, None)
                        self._saved_no_go_zones.pop(sn, None)
                        self._pending_area_writes.pop(sn, None)
                    last_map_map[sn] = map_id
                elif sn in last_map_map:
                    map_id = last_map_map[sn]

            ip_str = str(
                props.get("wifiIP")
                or props.get("ip")
                or props.get("device_ip")
                or props.get("devIp")
                or props.get("lanIp")
                or d.get("ip")
                or d.get("devIp")
                or d.get("wifiIP")
                or ""
            ).strip()

            # Consumables
            raw_filter = _find_first_prop(
                props,
                ("FilterLifeTime", "FilterLife", "filter_life", "filter_lifetime", "filter", "Filter"),
                100,
            )
            raw_main = _find_first_prop(
                props,
                (
                    "RollBrushLifeTime",
                    "MainBrushLifeTime",
                    "RollBrushLife",
                    "MainBrushLife",
                    "roll_brush_life",
                    "main_brush_life",
                    "main_brush",
                    "roll_brush",
                    "RollBrush",
                    "MainBrush",
                    "brush",
                ),
                100,
            )
            raw_side = _find_first_prop(
                props,
                (
                    "EdgeBrushLifeTime",
                    "SideBrushLifeTime",
                    "EdgeBrushLife",
                    "SideBrushLife",
                    "edge_brush_life",
                    "side_brush_life",
                    "side_brush",
                    "edge_brush",
                    "EdgeBrush",
                    "SideBrush",
                ),
                100,
            )
            raw_sensor = _find_first_prop(
                props,
                (
                    "SensorLifeTime",
                    "SensorCleanLife",
                    "SensorLife",
                    "sensor_life",
                    "sensor_clean_life",
                    "sensor",
                    "sensors",
                    "Sensor",
                ),
                100,
            )

            f_pct, f_hrs = _parse_consumable_lifetime(raw_filter, FILTER_MAX_HOURS, self.api.is_legacy_360)
            m_pct, m_hrs = _parse_consumable_lifetime(raw_main, MAIN_BRUSH_MAX_HOURS, self.api.is_legacy_360)
            s_pct, s_hrs = _parse_consumable_lifetime(raw_side, SIDE_BRUSH_MAX_HOURS, self.api.is_legacy_360)
            sens_pct, sens_hrs = _parse_consumable_lifetime(raw_sensor, SENSOR_MAX_HOURS, self.api.is_legacy_360)

            consumables = BotslabConsumableStatus(
                filter_life_pct=f_pct,
                main_brush_life_pct=m_pct,
                side_brush_life_pct=s_pct,
                sensor_clean_pct=sens_pct,
                filter_left_hours=f_hrs,
                main_brush_left_hours=m_hrs,
                side_brush_left_hours=s_hrs,
                sensor_left_hours=sens_hrs,
                filter_used_hours=round(max(0.0, FILTER_MAX_HOURS - f_hrs), 1),
                main_brush_used_hours=round(max(0.0, MAIN_BRUSH_MAX_HOURS - m_hrs), 1),
                side_brush_used_hours=round(max(0.0, SIDE_BRUSH_MAX_HOURS - s_hrs), 1),
                sensor_used_hours=round(max(0.0, SENSOR_MAX_HOURS - sens_hrs), 1),
            )

            # Live Map Image with Smart Adaptive Fetching & Live Overlays
            map_bytes: bytes | None = None
            dev_map_info: BotslabMapInfo | None = None
            dev_is_active = status in ACTIVE_STATUSES

            # Manage continuous live cleaning path accumulation (Dreame/Roborock style)
            prev_status = self._last_clean_status.get(sn)
            if dev_is_active and prev_status not in ACTIVE_STATUSES:
                # Started a fresh cleaning session: reset accumulated trail
                self._cleaning_paths[sn] = []
            self._last_clean_status[sn] = status

            # Accumulate current robot pose into running trail
            trail = self._cleaning_paths.setdefault(sn, [])
            if robot_pose and len(robot_pose) >= 2 and dev_is_active:
                rx_i, ry_i = int(round(robot_pose[0])), int(round(robot_pose[1]))
                if not trail:
                    trail.append([rx_i, ry_i])
                else:
                    lx, ly = trail[-1]
                    # Append if moved at least 20mm (2cm)
                    if (rx_i - lx) ** 2 + (ry_i - ly) ** 2 >= 400:
                        trail.append([rx_i, ry_i])
                        if len(trail) > 50000:
                            trail.pop(0)

            cleaning_path: list[list[int]] = list(trail)

            if dev_is_active:
                try:
                    cloud_track = await self.api.get_clean_track_all(sn, pk)
                    if cloud_track and len(cloud_track) > len(cleaning_path):
                        cleaning_path = cloud_track
                        self._cleaning_paths[sn] = list(cloud_track)
                except Exception as err:
                    _LOGGER.debug("Cleaning track fetch error for %s: %s", sn, err)

            pose_changed = False
            last_pose = self._last_rendered_pose.get(sn)
            if robot_pose is not None:
                if last_pose is None or any(
                    abs(a - b) > 5 for a, b in zip(robot_pose[:2], last_pose[:2])
                ):
                    pose_changed = True

            dev_map_info = self.api.get_cached_map_info(sn)

            is_zone_cleaning = (
                str(raw_status).strip().lower() in ("3", "cleaninzones")
                or str(props.get("WorkingStatus", "")).strip().lower() in ("3", "cleaninzones")
            )

            if self.enable_map:
                if (
                    dev_is_active
                    or pose_changed
                    or (sn not in self._map_cache)
                    or (dev_map_info is None)
                ):
                    try:
                        map_bytes = await self.api.get_live_map(
                            sn,
                            pk,
                            robot_pose=robot_pose,
                            cleaning_path=cleaning_path,
                            is_active=dev_is_active,
                            is_zone_cleaning=is_zone_cleaning,
                        )
                        if map_bytes:
                            if self._map_cache.get(sn) != map_bytes:
                                self._map_version[sn] = self._map_version.get(sn, 0) + 1
                            self._map_cache[sn] = map_bytes
                            if robot_pose:
                                self._last_rendered_pose[sn] = list(robot_pose)
                        else:
                            map_bytes = self._map_cache.get(sn)
                            synced_map = getattr(self, "_synced_map_on_boot", None)
                            if map_bytes is None and synced_map is not None and not synced_map.get(sn):
                                synced_map[sn] = True
                                try:
                                    _LOGGER.info("No map cached on startup for %s; triggering initial StartSyncMapPkgToOss", sn)
                                    await self.api.start_map_sync(sn, pk, 60)
                                    self.watch_map_update(sn)
                                except Exception as sync_err:
                                    _LOGGER.debug("Initial map sync trigger error: %s", sync_err)
                    except Exception as err:
                        _LOGGER.debug("Live map fetch error for %s: %s", sn, err)
                        map_bytes = self._map_cache.get(sn)
                else:
                    map_bytes = self._map_cache.get(sn)

            # Geometry is cached by the API even when the image was reused,
            # so map cards keep their calibration between refreshes.
            dev_map_info = self.api.get_cached_map_info(sn)

            # Synchronize Rooms from API cache or Map
            cached_rooms = self.api.get_cached_rooms(sn)
            if cached_rooms:
                self._rooms_cache[sn] = cached_rooms

            # 4-Tier Dynamic Capability Detection
            has_child_lock = False
            has_carpet_mode = False
            has_base_station = False
            has_dust_collection = False
            has_mop_wash = False
            has_mop_drying = False
            has_multi_map = False
            has_dnd = False

            if not self.api.is_legacy_360:
                # Tier 1: Shadow Properties Introspection
                if any(k in props for k in ("childLock", "ChildLock")):
                    has_child_lock = True
                if any(k in props for k in ("carpetMode", "CarpetMode", "AutoBoost")):
                    has_carpet_mode = True
                if any(k in props for k in ("notDisturb", "NotDisturb")):
                    has_dnd = True
                if any(
                    k in props
                    for k in (
                        "multiMap",
                        "multi_map",
                        "MultiMap",
                        "MapPkgOssInfo",
                        "RecordedMapList",
                        "recordedMapList",
                    )
                ):
                    has_multi_map = True

                if any(k in props for k in ("StartInDust", "dustCollectionMode", "autoDust", "DustBagStatus")):
                    has_dust_collection = True
                    has_base_station = True
                if any(k in props for k in ("StartMopWash", "mopWashInterval", "selfCleanMode", "CleanWaterTankState", "DirtyWaterTankState")):
                    has_mop_wash = True
                    has_base_station = True
                if any(k in props for k in ("StartDryMop", "dryingStatus", "hotAirDrying", "MopDryRemainSeconds")):
                    has_mop_drying = True
                    has_base_station = True
                if "BaseStationStatus" in props or "StationStatus" in props:
                    has_base_station = True

                # Tier 2: TSL DSL Schema Query
                if pk and pk not in self._dsl_cache:
                    try:
                        self._dsl_cache[pk] = await self.api.get_dsl(pk)
                    except Exception as dsl_err:
                        _LOGGER.debug("TSL DSL query failed for %s: %s", pk, dsl_err)
                        self._dsl_cache[pk] = {}

                dsl = self._dsl_cache.get(pk, {})
                services = [s.get("identifier") for s in dsl.get("services", [])] if isinstance(dsl.get("services"), list) else []
                properties = [p.get("identifier") for p in dsl.get("properties", [])] if isinstance(dsl.get("properties"), list) else []

                if "childLock" in properties:
                    has_child_lock = True
                if "carpetMode" in properties:
                    has_carpet_mode = True
                if "notDisturb" in properties:
                    has_dnd = True
                if (
                    "SetFromMap" in services
                    or "RecoverRecordedMap" in services
                    or "multi_map_room_list" in services
                    or "RecordedMapList" in properties
                ):
                    has_multi_map = True

                if "StartInDust" in services:
                    has_dust_collection = True
                    has_base_station = True
                if "StartMopWash" in services:
                    has_mop_wash = True
                    has_base_station = True
                if "StartDryMop" in services:
                    has_mop_drying = True
                    has_base_station = True
                if "GetStationInfo" in services or "BaseStationStatus" in properties:
                    has_base_station = True

                # Tier 3: Model-based heuristics fallback
                m_lower = str(d.get("model", "")).lower()
                title_lower = str(d.get("device_title", "")).lower()
                comb_name = f"{m_lower} {title_lower}"
                if any(w in comb_name for w in ("+", "plus", "k7", "s10 pro", "ultra")):
                    has_dust_collection = True
                    has_base_station = True
                if any(w in comb_name for w in ("k7", "s10")):
                    has_mop_wash = True
                    has_mop_drying = True
                    has_base_station = True
                # Modern sweepers default support for child_lock, carpet_mode, multi_map, dnd if not explicitly disproven
                if not dsl:
                    has_child_lock = True
                    has_carpet_mode = True
                    has_multi_map = True
                    has_dnd = True
            else:
                # Tier 4: Legacy 360 Models
                has_multi_map = True
                has_dnd = True

            # Query Base Station Telemetry if present
            base_station_telemetry = BotslabBaseStation()
            if has_base_station:
                try:
                    st_resp = await self.api.get_station_info(sn, pk)
                    base_station_telemetry = _parse_base_station(st_resp or props)
                except Exception as st_err:
                    _LOGGER.debug("Station info query failed for %s: %s", sn, st_err)
                    base_station_telemetry = _parse_base_station(props)

            # Query Multi-Floor Maps
            saved_maps: list[dict[str, Any]] = []
            if has_multi_map:
                # 1. Primary: Device shadow RecordedMapList (modern Botslab S8/S10)
                raw_rec = (
                    props.get("RecordedMapList")
                    or props.get("recorded_maps")
                    or props.get("recordedMapList")
                )
                if raw_rec:
                    saved_maps = _parse_recorded_maps(raw_rec, clean_id, map_id)
                    if saved_maps:
                        self._multi_maps_cache[sn] = saved_maps

                # 2. Secondary fallback: Legacy REST endpoint if shadow map list is empty
                if not saved_maps and not self.api.is_legacy_360:
                    try:
                        mm_dict = await self.api.get_multi_maps(sn, pk)
                        if mm_dict:
                            saved_maps = _parse_recorded_maps(mm_dict, clean_id, map_id)
                            if saved_maps:
                                self._multi_maps_cache[sn] = saved_maps
                    except Exception as mm_err:
                        _LOGGER.debug("Multi-map fetch failed for %s: %s", sn, mm_err)
                        saved_maps = self._multi_maps_cache.get(sn, [])
                elif not saved_maps:
                    saved_maps = self._multi_maps_cache.get(sn, [])

                # On Botslab S8/S10, the live active map (MapPkgOssInfo) may not yet appear
                # inside RecordedMapList. Prepend it so the active floor is shown as selected
                # alongside all recorded/saved floors.
                active_id = str(map_id or clean_id or "").strip()
                if saved_maps and active_id and not any(m.get("is_cur") == 1 for m in saved_maps):
                    saved_maps = [
                        {
                            "map_id": active_id,
                            "clean_id": str(clean_id or active_id).strip(),
                            "map_name": f"Map {active_id}",
                            "name": f"Map {active_id}",
                            "is_cur": 1,
                            "bookmark": False,
                            "url": "",
                        },
                        *saved_maps,
                    ]

            # Child lock, DND, Carpet Mode
            child_lock = bool(props.get("childLock", props.get("ChildLock", False)))
            raw_dnd = props.get("notDisturb", props.get("NotDisturb", False))
            if isinstance(raw_dnd, dict):
                dnd_enabled = bool(raw_dnd.get("enabled", True))
                dnd_start = str(raw_dnd.get("start", "22:00"))
                dnd_end = str(raw_dnd.get("end", "08:00"))
            else:
                dnd_enabled = bool(raw_dnd)
                dnd_start = "22:00"
                dnd_end = "08:00"

            raw_c_mode = props.get("carpetMode", props.get("CarpetMode", 0))
            if isinstance(raw_c_mode, int):
                c_mode_int = raw_c_mode
            elif str(raw_c_mode).isdigit():
                c_mode_int = int(raw_c_mode)
            else:
                c_mode_int = 0

            # The cloud map document is the single source of truth for map areas.
            # Right after a write the robot still has to re-upload its map package, so
            # the acknowledged local list is kept until the cloud either matches it or
            # the grace period expires - never overwrite it with stale data.
            cloud_no_go = dev_map_info.no_go_zones if dev_map_info else []
            if dev_map_info is not None:
                cloud_zones = [
                    norm
                    for i, z in enumerate(cloud_no_go)
                    if (norm := _normalize_no_go_zone(z, i))
                ]
                pending_until = self._pending_area_writes.get(sn)
                if pending_until is None:
                    self._saved_no_go_zones[sn] = cloud_zones
                elif (
                    _zone_signature(cloud_zones)
                    == _zone_signature(self._saved_no_go_zones.get(sn, []))
                    or time.time() >= pending_until
                ):
                    self._saved_no_go_zones[sn] = cloud_zones
                    self._pending_area_writes.pop(sn, None)

            if sn in self._saved_no_go_zones:
                # Explicitly preserve an empty [] list (e.g. after clearing all zones)
                # rather than falling back to stale cloud_no_go via falsy ``or``.
                active_no_go = list(self._saved_no_go_zones[sn])
            else:
                active_no_go = [
                    norm
                    for i, z in enumerate(cloud_no_go)
                    if (norm := _normalize_no_go_zone(z, i))
                ]

            if dev_map_info is not None and sn in self._pending_area_writes:
                # Keep the vacuum and camera attributes consistent with the acknowledged
                # write until the robot re-uploads its map. Work on a copy so the API
                # cache still holds the real cloud state for reconciliation.
                dev_map_info = replace(
                    dev_map_info, no_go_zones=list(active_no_go)
                )

            rooms_for_dev = self._rooms_cache.get(sn, [])
            active_room_cache = getattr(self, "_active_room_order", None)
            if status not in (STATUS_CLEANING, STATUS_PAUSED):
                if isinstance(active_room_cache, dict):
                    active_room_cache.pop(sn, None)
                active_segments: list[int] = []
            else:
                cached_order = (
                    list(active_room_cache.get(sn, []))
                    if isinstance(active_room_cache, dict)
                    else []
                )
                if cached_order:
                    active_segments = cached_order
                else:
                    ordered_rooms = sorted(
                        (r for r in rooms_for_dev if getattr(r, "order", 0) > 0),
                        key=lambda r: r.order,
                    )
                    active_segments = [r.room_id for r in ordered_rooms]

            dev = BotslabVacuumDevice(
                product_key=pk,
                device_name=sn,
                device_title=str(d.get("device_title") or d.get("name") or f"Botslab {sn[-4:]}"),
                online=bool(d.get("online", True)),
                category_key=str(d.get("category_key") or "clean"),
                model=str(d.get("model") or "Botslab S8"),
                raw=d,
                props=props,
                battery_level=battery,
                cleaning_time_minutes=(
                    int(clean_time // 60)
                    if clean_time > 0
                    else 0
                ),
                cleaned_area_sqm=round(clean_area / 100.0 if clean_area > 500 else clean_area, 1),
                status=status,
                fan_speed=fan_speed,
                consumables=consumables,
                rooms=rooms_for_dev,
                active_segments=active_segments,
                mop_installed=mop_installed,
                water_tank_installed=water_tank_installed,
                water_level=water_level_int,
                mop_mode=mop_mode_str,
                auto_boost=auto_boost,
                button_backlight=button_backlight,
                collision_protection=collision_protection,
                volume_level=volume_level,
                current_map_id=map_id,
                clean_id=clean_id,
                error_code=active_error_code,
                raw_error_code=err_code,
                error_message=err_msg,
                total_cleaning_area_sqm=round(total_area, 1),
                total_cleaning_time_minutes=(
                    round(total_time / 60)
                    if total_time > 3600
                    else total_time
                ),
                tasks_total_count=tasks_count,
                clean_sub_status=str(clean_sub_status) if clean_sub_status is not None else None,
                current_location=current_loc if isinstance(current_loc, list) else None,
                dock_position=dev_map_info.dock_position if dev_map_info else None,
                no_go_zones=active_no_go,
                cleaning_path=cleaning_path,
                robot_pose=robot_pose,
                map_image_bytes=map_bytes,
                map_info=dev_map_info,
                has_base_station=has_base_station,
                has_dust_collection=has_dust_collection,
                has_mop_wash=has_mop_wash,
                has_mop_drying=has_mop_drying,
                has_child_lock=has_child_lock,
                has_carpet_mode=has_carpet_mode,
                has_multi_map=has_multi_map,
                has_dnd=has_dnd,
                base_station=base_station_telemetry,
                child_lock=child_lock,
                dnd_enabled=dnd_enabled,
                dnd_start=dnd_start,
                dnd_end=dnd_end,
                carpet_mode=c_mode_int,
                saved_maps=saved_maps,
                saved_carpets=self._saved_carpets.get(sn, []),
                ip_address=ip_str,
            )
            device_map[sn] = dev

        # Two-stage dynamic polling interval & map sync keepalive watchdog
        now = time.time()
        any_active = any(
            d.online and d.status in ACTIVE_STATUSES for d in device_map.values()
        )
        if any_active:
            self.update_interval = timedelta(seconds=self.poll_interval_active)
        else:
            self.update_interval = timedelta(seconds=self.poll_interval_idle)

        if any_active != self._last_active_state:
            self._last_active_state = any_active
            _LOGGER.info(
                "Botslab vacuum active state changed (active=%s). "
                "Polling interval adjusted to %s seconds.",
                any_active,
                int(self.update_interval.total_seconds()),
            )

        for sn, dev in device_map.items():
            pk = dev.product_key
            if self.enable_map and dev.online and dev.status == STATUS_CLEANING:
                last_sync = self._last_map_sync_time.get(sn, 0.0)
                if now - last_sync >= MAP_SYNC_KEEPALIVE_INTERVAL:
                    try:
                        await self.api.start_sync_map_to_oss(
                            sn, pk, sync_duration=MAP_SYNC_DURATION
                        )
                        self._last_map_sync_time[sn] = now
                        _LOGGER.debug(
                            "Sent map sync keepalive to %s (watchdog=%ss)",
                            sn,
                            MAP_SYNC_DURATION,
                        )
                    except Exception as err:
                        _LOGGER.debug(
                            "Failed sending map sync keepalive for %s: %s", sn, err
                        )
            else:
                if self._last_map_sync_time.get(sn, 0.0) > 0:
                    try:
                        await self.api.stop_sync_map_to_oss(sn, pk)
                        _LOGGER.debug("Sent stop map sync to %s", sn)
                    except Exception as err:
                        _LOGGER.debug("Failed sending stop map sync for %s: %s", sn, err)
                    self._last_map_sync_time[sn] = 0.0

        # Reset missing counters for all present devices
        missing_counts = getattr(self, "_missing_device_counts", None)
        if isinstance(missing_counts, dict):
            for present_sn in device_map:
                missing_counts.pop(present_sn, None)

        # Remove stale devices only after consecutive non-empty cloud polls omit them
        if device_map:
            try:
                device_registry = dr.async_get(self.hass)
                entry_devices = dr.async_entries_for_config_entry(
                    device_registry, self.entry.entry_id
                )
                for dev_entry in entry_devices:
                    for domain, sn in dev_entry.identifiers:
                        if domain == DOMAIN and sn not in device_map:
                            if isinstance(missing_counts, dict):
                                count = missing_counts.get(sn, 0) + 1
                                missing_counts[sn] = count
                                if count < _STALE_DEVICE_REMOVAL_THRESHOLD:
                                    _LOGGER.debug(
                                        "Device %s omitted from cloud list (%d/%d); deferring removal",
                                        sn,
                                        count,
                                        _STALE_DEVICE_REMOVAL_THRESHOLD,
                                    )
                                    break
                            _LOGGER.info("Removing stale device %s from device registry", sn)
                            device_registry.async_remove_device(dev_entry.id)
                            self._prune_device_caches(sn)
                            break
            except Exception as err:
                _LOGGER.debug("Device registry cleanup skipped: %s", err)

        return device_map

    async def async_refresh_rooms(self, sn: str) -> list[BotslabRoom]:
        """Explicitly fetch latest room segmentation from active cloud map and re-render."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        rooms = await self.api.fetch_rooms(sn, pk)
        if rooms:
            self._rooms_cache[sn] = rooms
            if dev:
                dev.rooms = rooms
            self.api.clear_map_cache(sn)
            try:
                map_bytes = await self.api.get_live_map(
                    sn,
                    pk,
                    robot_pose=dev.robot_pose if dev else None,
                    cleaning_path=dev.cleaning_path if dev else None,
                )
                if map_bytes:
                    self._map_cache[sn] = map_bytes
                    self._map_version[sn] = self._map_version.get(sn, 0) + 1
                    if dev:
                        dev.map_image_bytes = map_bytes
                        dev.map_info = self.api.get_cached_map_info(sn)
            except Exception as err:
                _LOGGER.debug("Re-render map on refresh_rooms failed: %s", err)
            self.async_set_updated_data(self.data)
        return rooms

    async def async_on_push(self, payload: dict[str, Any]) -> None:
        """Handle incoming real-time push event from QPush TCP socket."""
        _LOGGER.debug("QPush real-time event received: %s", payload)
        if payload.get("is_legacy_360") and "sn" in payload and "status" in payload:
            sn = str(payload["sn"])
            status_data = payload["status"]
            info_type = str(payload.get("info_type") or status_data.get("infoType") or "")

            # Detect consumables frame (21015) vs status frame (20001)
            is_consumables = (
                info_type == INFO_360_CONSUMABLES
                or any(k in status_data for k in ("filter", "main_brush", "side_brush", "sensor"))
            ) and not any(k in status_data for k in ("mode", "workMode", "elec", "elecReal", "cleanTime"))

            if info_type in ("20002", "30000") or "pushDataUrl" in status_data:
                # Legacy map frames can arrive directly as 20002, inside 30000 cmds, or via pushDataUrl.
                resolved_map: dict[str, Any] | None = None
                if hasattr(self.api, "resolve_legacy_map_push"):
                    resolved_map = await self.api.resolve_legacy_map_push(status_data)
                elif all(status_data.get(key) for key in ("map", "width", "height")):
                    resolved_map = dict(status_data)
                if resolved_map and all(resolved_map.get(key) for key in ("map", "width", "height")):
                    self.api._legacy_live_maps[sn] = dict(resolved_map)
                    map_events = getattr(self.api, "_legacy_map_events", None)
                    if isinstance(map_events, dict) and sn in map_events:
                        map_events[sn].set()
                    _LOGGER.debug("Legacy 360 map frame cached for %s", sn)
            elif is_consumables:
                if not hasattr(self.api, "_legacy_consumables"):
                    self.api._legacy_consumables = {}
                self.api._legacy_consumables.setdefault(sn, {}).update(status_data)
                _LOGGER.debug("Legacy 360 consumables frame stored for %s: %s", sn, status_data)
            else:
                self.api._legacy_live_status[sn] = status_data
                _LOGGER.debug("Legacy 360 push status frame stored for %s: %s", sn, status_data)

        # When a push event arrives (status change, map update, etc.), immediately refresh coordinator
        await self.async_request_refresh()

    async def reset_consumable(self, sn: str, consumable: str) -> None:
        """Reset consumable counter and optimistically update local device state."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.reset_consumable(sn, pk, consumable)

        # Optimistically update in-memory consumables
        if dev and dev.consumables:
            c_norm = str(consumable).lower().strip()
            if c_norm in ("filter", "hepa", "filter_life"):
                dev.consumables.filter_life_pct = 100
                dev.consumables.filter_left_hours = FILTER_MAX_HOURS
                dev.consumables.filter_used_hours = 0.0
            elif c_norm in ("main_brush", "mainbrush", "roll_brush", "brush", "main_brush_life"):
                dev.consumables.main_brush_life_pct = 100
                dev.consumables.main_brush_left_hours = MAIN_BRUSH_MAX_HOURS
                dev.consumables.main_brush_used_hours = 0.0
            elif c_norm in ("side_brush", "sidebrush", "edge_brush", "side_brush_life"):
                dev.consumables.side_brush_life_pct = 100
                dev.consumables.side_brush_left_hours = SIDE_BRUSH_MAX_HOURS
                dev.consumables.side_brush_used_hours = 0.0
            elif c_norm in ("sensor", "sensors", "sensor_clean", "sensor_dirtiness", "sensor_life"):
                dev.consumables.sensor_clean_pct = 100
                dev.consumables.sensor_left_hours = SENSOR_MAX_HOURS
                dev.consumables.sensor_used_hours = 0.0
            self.async_set_updated_data(self.data)

    def watch_state_transition(
        self,
        sn: str,
        initial_status: str | None = None,
        max_attempts: int = 15,
        interval: float = 2.0,
    ) -> None:
        """Rapidly poll coordinator until robot status genuinely changes in the cloud."""
        if getattr(self, "_auth_failed", False):
            return
        old_task = self._burst_poll_tasks.get(sn)
        if old_task and not old_task.done():
            old_task.cancel()

        async def _loop() -> None:
            try:
                _LOGGER.debug(
                    "Watching state transition for %s (initial=%s, interval=%.1fs, max_attempts=%d)",
                    sn,
                    initial_status,
                    interval,
                    max_attempts,
                )
                for attempt in range(1, max_attempts + 1):
                    if getattr(self, "_auth_failed", False):
                        break
                    await asyncio.sleep(interval)
                    await self.async_refresh()
                    dev = self.data.get(sn) if self.data else None
                    cur_status = dev.status if dev else None
                    if initial_status and cur_status and cur_status != initial_status:
                        _LOGGER.debug(
                            "Transition detected for %s at attempt %d: %s -> %s",
                            sn,
                            attempt,
                            initial_status,
                            cur_status,
                        )
                        break
            except asyncio.CancelledError:
                _LOGGER.debug("State transition watch cancelled for %s", sn)
            except Exception as err:
                _LOGGER.debug("State transition watch error for %s: %s", sn, err)
            finally:
                if self._burst_poll_tasks.get(sn) is asyncio.current_task():
                    self._burst_poll_tasks.pop(sn, None)

        self._burst_poll_tasks[sn] = self.hass.async_create_task(
            _loop(), name=f"watch_state_{sn}"
        )

    def watch_map_update(
        self,
        sn: str,
        expected_map_id: str | None = None,
        max_attempts: int = 8,
        interval: float = 2.5,
    ) -> None:
        """Briefly poll after a map sync or floor switch until the new map package lands."""
        if getattr(self, "_auth_failed", False):
            return
        if not getattr(self, "hass", None) or not hasattr(self.hass, "async_create_task"):
            return
        task_key = f"map_{sn}"
        old_task = self._burst_poll_tasks.get(task_key)
        if old_task and not old_task.done():
            old_task.cancel()

        initial_version = self._map_version.get(sn, 0)
        target_id = str(expected_map_id).strip() if expected_map_id else ""

        async def _loop() -> None:
            try:
                for attempt in range(1, max_attempts + 1):
                    if getattr(self, "_auth_failed", False):
                        break
                    await asyncio.sleep(interval)
                    self.clear_map_cache(sn)
                    await self.async_refresh()
                    dev = self.data.get(sn) if self.data else None
                    new_version = self._map_version.get(sn, 0)
                    cur_id = str(dev.current_map_id or dev.clean_id or "").strip() if dev else ""
                    has_image = bool(dev and dev.map_image_bytes)
                    if target_id:
                        if has_image and cur_id == target_id:
                            _LOGGER.debug(
                                "Floor map %s ready for %s at attempt %d",
                                target_id,
                                sn,
                                attempt,
                            )
                            break
                    elif has_image and new_version > initial_version:
                        _LOGGER.debug(
                            "Updated map ready for %s at attempt %d (v%d)",
                            sn,
                            attempt,
                            new_version,
                        )
                        break
            except asyncio.CancelledError:
                _LOGGER.debug("Map update watch cancelled for %s", sn)
            except Exception as err:
                _LOGGER.debug("Map update watch error for %s: %s", sn, err)
            finally:
                if self._burst_poll_tasks.get(task_key) is asyncio.current_task():
                    self._burst_poll_tasks.pop(task_key, None)

        self._burst_poll_tasks[task_key] = self.hass.async_create_task(
            _loop(), name=f"watch_map_{sn}"
        )

    async def async_shutdown(self) -> None:
        """Cancel and await pending background tasks and run base coordinator shutdown."""
        cancelled = self._cancel_background_watches()
        if cancelled:
            await asyncio.gather(*cancelled, return_exceptions=True)
        super_shutdown = getattr(super(), "async_shutdown", None)
        if callable(super_shutdown):
            res = super_shutdown()
            if asyncio.iscoroutine(res):
                await res

    async def async_sync_map(self, sn: str, duration: int = 60) -> None:
        """Force the vacuum to upload a fresh map package and refresh the cached render."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        self.clear_map_cache(sn)
        try:
            await self.api.start_map_sync(sn, pk, duration)
        except Exception as err:  # noqa: BLE001 - still refresh cloud map
            _LOGGER.debug("start_map_sync failed for %s: %s", sn, err)
        await self.async_request_refresh()
        self.watch_map_update(sn)

    async def async_load_routines(self) -> list[dict[str, Any]]:
        """Load persisted routines from HA Store (migrating legacy options if present)."""
        return await self._routine_store.async_load()

    def claim_routine_run(self, slot_idx: int, minute_key: str) -> bool:
        """Return True once per (slot_idx, minute_key) to prevent DST duplicate runs."""
        fired = self._fired_routine_slots
        # Prune stale minute buckets so the dict stays tiny.
        for old_key in [k for k in fired if k != minute_key]:
            fired.pop(old_key, None)
        bucket = fired.setdefault(minute_key, set())
        if slot_idx in bucket:
            return False
        bucket.add(slot_idx)
        return True

    @property
    def routines(self) -> list[dict[str, Any]]:
        """Return list of saved cleaning routines from persistent store."""
        store = getattr(self, "_routine_store", None)
        if store is not None:
            return store.routines
        return list(self.entry.options.get("routines", []))

    async def save_routines(self, routines: list[dict[str, Any]]) -> None:
        """Persist updated routines to HA Store without reloading the integration."""
        store = getattr(self, "_routine_store", None)
        if store is not None:
            await store.async_save(routines)
        else:
            self.hass.config_entries.async_update_entry(
                self.entry, options={**self.entry.options, "routines": routines}
            )
        self.async_update_listeners()

    async def async_run_routine(self, routine: dict[str, Any]) -> None:
        """Execute a routine now (rooms+order+passes+suction, or whole-house)."""
        suction = routine.get("suction")
        passes = int(routine.get("passes") or 1)
        room_ids = [str(x) for x in (routine.get("room_ids") or [])]
        target_sn = str(routine.get("device_sn") or "").strip()
        target_dev = (
            self.data.get(target_sn)
            if (self.data and target_sn)
            else (next(iter(self.data.values()), None) if self.data else None)
        )
        if not target_dev:
            _LOGGER.warning("No vacuum available to run routine")
            return
        sn = target_dev.device_name
        pk = target_dev.product_key
        initial_status = target_dev.status
        if room_ids:
            await self.api.clean_rooms(
                sn=sn,
                product_key=pk,
                room_ids=room_ids,
                repeat_times=passes,
                fan_speed=suction if suction and suction != "auto" else None,
            )
            self.set_active_room_order(sn, room_ids)
        else:
            if suction and suction != "auto":
                await self.api.set_fan_speed(sn, pk, suction)
            await self.api.start_clean(sn, pk)
        await self.async_request_refresh()
        self.watch_state_transition(sn, initial_status=initial_status)

    def clear_map_cache(self, sn: str | None = None) -> None:
        """Invalidate map caches in both coordinator and API."""
        if sn:
            self._map_cache.pop(sn, None)
            self._last_rendered_pose.pop(sn, None)
            self._rooms_cache.pop(sn, None)
        else:
            self._map_cache.clear()
            self._last_rendered_pose.clear()
            self._rooms_cache.clear()
        self.api.clear_map_cache(sn)

    async def async_empty_dust_bin(self, sn: str) -> None:
        """Trigger base station dust collection."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.start_dust_collection(sn, pk)
        await self.async_request_refresh()

    async def async_wash_mop(self, sn: str, wash_type: int = 0) -> None:
        """Trigger base station mop washing."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.start_mop_wash(sn, pk, wash_type)
        await self.async_request_refresh()

    async def async_dry_mop(self, sn: str, duration_minutes: int = 120) -> None:
        """Trigger base station mop drying."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.start_mop_drying(sn, pk, duration_minutes)
        await self.async_request_refresh()

    async def async_set_carpet_mode(self, sn: str, mode: str | int) -> None:
        """Set carpet behavior mode (0: boost, 1: avoid while mopping, 2: ignore)."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        if isinstance(mode, str):
            c_int = CARPET_MODES.index(mode) if mode in CARPET_MODES else 0
        else:
            c_int = int(mode)
        await self.api.set_carpet_mode(sn, pk, c_int)
        if dev:
            dev.carpet_mode = c_int
            self.async_set_updated_data(self.data)
            # Re-sync virtual carpet bridge with the new carpet mode
            if dev.saved_carpets:
                await self.async_set_carpet_areas(sn, dev.saved_carpets)

    async def async_set_carpet_areas(self, sn: str, carpets: list[dict[str, Any]]) -> None:
        """Store virtual carpet polygons and bridge to no-go zones when mopping."""
        old_carpets = self._saved_carpets.get(sn, [])
        self._saved_carpets[sn] = carpets
        dev = self.data.get(sn) if self.data else None
        if dev:
            dev.saved_carpets = carpets
            if dev.current_map_id:
                # Helper to check if a zone matches a saved carpet
                def _matches_carpet(z: dict[str, Any], c_list: list[dict[str, Any]]) -> bool:
                    if z.get("type") != "mop":
                        return False
                    z_pts = z.get("points")
                    for c in c_list:
                        c_pts = c.get("points") or [c.get("x1", 0), c.get("y1", 0), c.get("x2", 0), c.get("y2", 0)]
                        if z_pts == c_pts:
                            return True
                    return False

                # Retain existing user non-carpet forbidden zones
                existing_zones = [
                    z for z in dev.no_go_zones
                    if not _matches_carpet(z, old_carpets)
                ]
                if dev.carpet_mode == 1 and dev.mop_mode in ("vacuum_and_mop", "mop_only"):
                    carpet_places = [
                        {
                            "type": "mop",
                            "points": c.get("points") or [c.get("x1", 0), c.get("y1", 0), c.get("x2", 0), c.get("y2", 0)],
                        }
                        for c in carpets
                    ]
                    to_send = existing_zones + carpet_places
                else:
                    # In dry vacuum mode or boost/ignore mode: remove virtual carpet no-mop zones
                    to_send = existing_zones
                try:
                    await self.api.set_no_go_zones(
                        sn,
                        dev.product_key,
                        dev.current_map_id,
                        _areas_for_write(dev, to_send),
                    )
                    # Remember the acknowledged list so the UI does not show stale areas
                    # until the robot re-uploads its map package.
                    written = [
                        norm
                        for i, z in enumerate(to_send)
                        if (norm := _normalize_no_go_zone(z, i))
                    ]
                    self._saved_no_go_zones[sn] = written
                    self._pending_area_writes[sn] = (
                        time.time() + AREA_WRITE_GRACE_SECONDS
                    )
                    self.clear_map_cache(sn)
                    _set_device_areas(dev, written)
                except Exception as err:
                    _LOGGER.debug("Failed to bridge carpets into no-go zones for %s: %s", sn, err)
            self.async_set_updated_data(self.data)

    async def async_clear_carpet_areas(self, sn: str) -> None:
        """Clear all virtual carpet zones and restore original no-go zones."""
        old_carpets = self._saved_carpets.get(sn, [])
        self._saved_carpets[sn] = []
        dev = self.data.get(sn) if self.data else None
        if dev:
            dev.saved_carpets = []
            if dev.current_map_id:
                def _matches_carpet(z: dict[str, Any], c_list: list[dict[str, Any]]) -> bool:
                    if z.get("type") != "mop":
                        return False
                    z_pts = z.get("points")
                    for c in c_list:
                        c_pts = c.get("points") or [c.get("x1", 0), c.get("y1", 0), c.get("x2", 0), c.get("y2", 0)]
                        if z_pts == c_pts:
                            return True
                    return False

                non_carpet_zones = [
                    z for z in dev.no_go_zones
                    if not _matches_carpet(z, old_carpets)
                ]
                try:
                    await self.api.set_no_go_zones(
                        sn,
                        dev.product_key,
                        dev.current_map_id,
                        _areas_for_write(dev, non_carpet_zones),
                    )
                    written = [
                        norm
                        for i, z in enumerate(non_carpet_zones)
                        if (norm := _normalize_no_go_zone(z, i))
                    ]
                    self._saved_no_go_zones[sn] = written
                    self._pending_area_writes[sn] = (
                        time.time() + AREA_WRITE_GRACE_SECONDS
                    )
                    self.clear_map_cache(sn)
                    _set_device_areas(dev, written)
                except Exception as err:
                    _LOGGER.debug("Failed to clear bridged carpets on robot for %s: %s", sn, err)
            self.async_set_updated_data(self.data)

    async def async_set_child_lock(self, sn: str, enabled: bool) -> None:
        """Toggle physical button child lock."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.set_child_lock(sn, pk, enabled)
        if dev:
            dev.child_lock = enabled
            self.async_set_updated_data(self.data)

    async def async_set_dnd(
        self, sn: str, enabled: bool, start: str = "22:00", end: str = "08:00"
    ) -> None:
        """Configure Do Not Disturb quiet hours schedule."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.set_dnd(sn, pk, enabled, start=start, end=end)
        if dev:
            dev.dnd_enabled = enabled
            dev.dnd_start = start
            dev.dnd_end = end
            self.async_set_updated_data(self.data)

    async def async_get_map_preview(self, sn: str, map_id: int | str) -> dict[str, Any]:
        """Return a cached PNG preview data URI and metadata for an active or saved floor map."""
        dev = self.data.get(sn) if self.data else None
        if not dev:
            return {
                "map_id": str(map_id),
                "status": "unavailable",
                "image": None,
                "rooms": [],
                "room_count": 0,
                "date": "",
                "bookmark": False,
                "is_current": False,
            }

        target = str(map_id or "").strip()
        active_ids = {
            str(v).strip()
            for v in (dev.current_map_id, dev.clean_id)
            if v not in (None, "", "0")
        }

        matched_entry: dict[str, Any] | None = None
        for m in dev.saved_maps or []:
            if not isinstance(m, dict):
                continue
            candidates = {
                str(v).strip()
                for v in (
                    m.get("map_id"),
                    m.get("clean_id"),
                    m.get("CleanID"),
                    m.get("map_name"),
                    m.get("name"),
                )
                if v not in (None, "")
            }
            if target and target in candidates:
                matched_entry = m
                break

        is_current = bool(
            (matched_entry is not None and matched_entry.get("is_cur") == 1)
            or (target and target in active_ids)
        )
        url = str((matched_entry or {}).get("url") or "").strip()
        bookmark = bool((matched_entry or {}).get("bookmark", False))
        date_str = _extract_date_from_map_url(url)

        if is_current:
            png_bytes = self._map_cache.get(sn)
            if not png_bytes:
                render_cache = getattr(self.api, "_cached_render_by_sn", {}).get(sn) or {}
                png_bytes = render_cache.get("bytes")
            if not png_bytes:
                try:
                    png_bytes = await self.api.get_live_map(sn, dev.product_key)
                except Exception as err:  # noqa: BLE001
                    _LOGGER.debug("Active map preview render failed for %s: %s", sn, err)
                    png_bytes = None
            room_names = [r.name for r in (dev.rooms or []) if r.name]
            if png_bytes:
                data_uri = f"data:image/png;base64,{base64.b64encode(png_bytes).decode('ascii')}"
                return {
                    "map_id": target,
                    "status": "ok",
                    "image": data_uri,
                    "rooms": room_names,
                    "room_count": len(room_names),
                    "date": date_str,
                    "bookmark": bookmark,
                    "is_current": True,
                }
            return {
                "map_id": target,
                "status": "unavailable",
                "image": None,
                "rooms": room_names,
                "room_count": len(room_names),
                "date": date_str,
                "bookmark": bookmark,
                "is_current": True,
            }

        if not url:
            return {
                "map_id": target,
                "status": "unavailable",
                "image": None,
                "rooms": [],
                "room_count": 0,
                "date": "",
                "bookmark": bookmark,
                "is_current": False,
            }

        preview = await self.api.get_recorded_map_preview(
            sn, dev.product_key, url, scale=3
        )
        return {
            "map_id": target,
            "status": preview.get("status", "unavailable"),
            "image": preview.get("image"),
            "rooms": preview.get("rooms") or [],
            "room_count": int(preview.get("room_count") or 0),
            "date": date_str,
            "bookmark": bookmark,
            "is_current": False,
        }

    async def async_switch_floor_map(self, sn: str, map_id: int | str) -> None:
        """Switch active floor map, invalidate stale caches, and sync the new map."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        target_str = str(map_id).strip()
        matched_entry: dict[str, Any] | None = None
        if dev and dev.saved_maps:
            for item in dev.saved_maps:
                if not isinstance(item, dict):
                    continue
                if target_str in (
                    str(item.get("clean_id", "")).strip(),
                    str(item.get("map_id", "")).strip(),
                ):
                    if any(
                        item.get(k)
                        for k in ("recover_bin_url", "bin_file_md5", "file_id", "url")
                    ):
                        matched_entry = item
                    break
        if matched_entry is not None:
            await self.api.switch_floor_map(sn, pk, map_id, map_entry=matched_entry)
        else:
            await self.api.switch_floor_map(sn, pk, map_id)
        # Drop stale floor caches immediately so old floor polygons/image cannot stick.
        self.clear_map_cache(sn)
        for cache_attr in ("_cleaning_paths", "_saved_no_go_zones", "_pending_area_writes"):
            cache = getattr(self, cache_attr, None)
            if isinstance(cache, dict):
                cache.pop(sn, None)
        target_id = str(map_id).strip()
        if dev and target_id:
            dev.current_map_id = target_id
            dev.map_image_bytes = None
            dev.map_info = None
            dev.rooms = []
            dev.no_go_zones = []
        if target_id and isinstance(getattr(self, "_last_map_id", None), dict):
            self._last_map_id[sn] = target_id
        # Ask the robot to push the newly loaded floor's map package to OSS right away.
        try:
            await self.api.start_sync_map_to_oss(sn, pk, sync_duration=60)
        except Exception as err:  # noqa: BLE001 - best effort
            _LOGGER.debug("Map sync after floor switch failed for %s: %s", sn, err)
        await self.async_request_refresh()
        self.watch_map_update(sn, expected_map_id=target_id or None)

    async def async_save_floor_map(self, sn: str, name: str) -> None:
        """Save current floor map."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.save_map(sn, pk, name)
        await self.async_request_refresh()

    async def async_delete_floor_map(self, sn: str, map_id: int | str) -> None:
        """Delete saved floor map."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.delete_map(sn, pk, map_id)
        await self.async_request_refresh()

    async def async_custom_clean_sequencing(
        self,
        sn: str,
        clean_order: list[dict[str, Any]],
        kitchen_toilet_last: bool = True,
    ) -> None:
        """Start custom clean in specified room order."""
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        await self.api.start_custom_clean_sequencing(sn, pk, clean_order, kitchen_toilet_last)
        await self.async_request_refresh()

    async def async_remote_control_drive(
        self,
        sn: str,
        direction: int | str,
        speed: int = 250,
        ip: str | None = None,
    ) -> None:
        """Send directional movement pulse via direct LAN UDP (port 21020) with cloud fallback."""
        dev = self.data.get(sn) if self.data else None
        target_ip = ip or (dev.ip_address if dev else None)

        # 1. Legacy 360 models: cloud RPC steering
        if self.api.is_legacy_360:
            pk = dev.product_key if dev else ""
            try:
                await self.api.set_remote_control_mode(sn, pk, True)
                await self.api.send_remote_drive(sn, pk, direction, speed)
            except Exception as leg_err:
                _LOGGER.debug("Legacy cloud remote drive failed for %s: %s", sn, leg_err)
            return

        # 2. Modern Botslab models: Direct LAN UDP transmission (zero latency, firmware compatible)
        try:
            await BotslabLanRemoteControl.async_send_drive(
                direction=direction,
                speed=speed,
                target_ip=target_ip,
            )
        except Exception as lan_err:
            _LOGGER.warning("LAN UDP remote drive failed for %s: %s", sn, lan_err)

    def _resolve_map_id(self, dev: Any) -> int:
        """Resolve the map id used by map-area writes (0 when unknown)."""
        if not dev:
            return 0
        raw_map_id = getattr(dev, "current_map_id", 0)
        try:
            map_id = int(raw_map_id) if raw_map_id else 0
        except (ValueError, TypeError):
            map_id = 0

        if map_id == 0:
            clean_id = getattr(dev, "clean_id", "")
            if str(clean_id).isdigit():
                map_id = int(clean_id)
            elif getattr(dev, "saved_maps", None):
                for m in dev.saved_maps:
                    if m.get("is_cur") and str(m.get("map_id", "")).isdigit():
                        map_id = int(m["map_id"])
                        break
        return map_id

    async def async_set_no_go_zones(
        self, sn: str, places: list[dict[str, Any]]
    ) -> None:
        """Replace all map areas (no-go / no-mop / virtual wall) on the robot.

        ``SetZones`` is a *full list* write: any area missing from ``places`` is deleted
        on the robot and an empty list clears every area.  The robot acknowledges the
        write with an ``ErrorNO`` reply - only that real acknowledgement counts as
        success; the legacy ``SetFbdPlaces`` path answered ``code 0`` without ever
        reaching the device and is no longer used.
        """
        dev = self.data.get(sn) if self.data else None
        pk = dev.product_key if dev else ""
        map_id = self._resolve_map_id(dev)
        if map_id <= 0:
            raise BotslabCommandError(
                "Cannot write map areas: no active map id is known for this vacuum"
            )

        normalized = [
            norm
            for i, p in enumerate(places or [])
            if isinstance(p, dict) and (norm := _normalize_no_go_zone(p, i))
        ]

        await self.api.set_no_go_zones(
            sn, pk, map_id, _areas_for_write(dev, normalized)
        )

        # The robot acknowledged the write. Adopt it locally right away so the map card
        # reflects the change immediately; the poll loop reconciles with the cloud map
        # document once the robot has re-uploaded its map package.
        self._pending_area_writes[sn] = time.time() + AREA_WRITE_GRACE_SECONDS
        self._saved_no_go_zones[sn] = list(normalized)
        if dev:
            _set_device_areas(dev, normalized)

        # Invalidate the cached map and ask the robot to stream a fresh map package so
        # the next poll picks up the new areas.
        self.clear_map_cache(sn)
        try:
            await self.api.start_sync_map_to_oss(
                sn, pk, sync_duration=MAP_SYNC_DURATION
            )
        except Exception as err:  # noqa: BLE001 - best effort only
            _LOGGER.debug("Map sync after area write failed for %s: %s", sn, err)

        if self.data:
            self.async_set_updated_data(self.data)
        await self.async_request_refresh()

    async def async_add_no_go_zone(
        self,
        sn: str,
        x1: float,
        y1: float,
        x2: float,
        y2: float,
        zone_type: str = "forbid",
    ) -> None:
        """Add a forbidden zone, mop forbidden zone, or virtual wall."""
        dev = self.data.get(sn) if self.data else None
        is_line = zone_type in ("line", "wall", "virtual_wall")
        min_x, max_x = int(round(min(x1, x2))), int(round(max(x1, x2)))
        min_y, max_y = int(round(min(y1, y2))), int(round(max(y1, y2)))
        raw_zone: dict[str, Any] = {
            "type": zone_type,
            "points": [min_x, min_y, max_x, max_y],
        }
        if is_line:
            # Preserve exact diagonal endpoints rather than sorting x/y independently
            raw_zone["vertexs"] = [
                [int(round(x1)), int(round(y1))],
                [int(round(x2)), int(round(y2))],
            ]
        new_zone = _normalize_no_go_zone(raw_zone)
        current_zones = list(
            self._saved_no_go_zones.get(sn) or (dev.no_go_zones if dev else [])
        )
        # Avoid duplicate zone
        if not any(
            z.get("points") == new_zone["points"]
            and z.get("type") == new_zone["type"]
            and (not is_line or z.get("vertexs") == new_zone.get("vertexs"))
            for z in current_zones
        ):
            current_zones.append(new_zone)
        await self.async_set_no_go_zones(sn, current_zones)

    async def async_delete_no_go_zone(
        self,
        sn: str,
        index: int | None = None,
        zone_type: str | None = None,
        points: list[float] | None = None,
        clear_all: bool = False,
    ) -> None:
        """Delete specific no-go zone by points, index, type, or clear all."""
        if clear_all:
            await self.async_set_no_go_zones(sn, [])
            return

        dev = self.data.get(sn) if self.data else None
        current_zones = list(
            self._saved_no_go_zones.get(sn) or (dev.no_go_zones if dev else [])
        )

        norm_type: str | None = None
        if zone_type is not None:
            norm_type = (
                "mop"
                if zone_type in ("no_mop", "mop")
                else ("line" if zone_type in ("wall", "virtual_wall", "line") else "forbid")
            )

        def _points_match(z: dict[str, Any], target_pts: list[int]) -> bool:
            z_pts = z.get("points")
            if not isinstance(z_pts, (list, tuple)) or len(z_pts) < 4:
                return False
            try:
                z_norm = [
                    min(int(round(z_pts[0])), int(round(z_pts[2]))),
                    min(int(round(z_pts[1])), int(round(z_pts[3]))),
                    max(int(round(z_pts[0])), int(round(z_pts[2]))),
                    max(int(round(z_pts[1])), int(round(z_pts[3]))),
                ]
            except (ValueError, TypeError):
                return False
            return all(abs(a - b) <= 2 for a, b in zip(z_norm, target_pts))

        removed = False
        if points is not None and len(points) >= 4:
            target_pts = [
                min(int(round(points[0])), int(round(points[2]))),
                min(int(round(points[1])), int(round(points[3]))),
                max(int(round(points[0])), int(round(points[2]))),
                max(int(round(points[1])), int(round(points[3]))),
            ]
            # Prefer exact index if it matches the requested geometry
            if (
                index is not None
                and 0 <= index < len(current_zones)
                and _points_match(current_zones[index], target_pts)
                and (norm_type is None or current_zones[index].get("type") == norm_type)
            ):
                current_zones.pop(index)
                removed = True
            else:
                for i, z in enumerate(current_zones):
                    if _points_match(z, target_pts) and (
                        norm_type is None or z.get("type") == norm_type
                    ):
                        current_zones.pop(i)
                        removed = True
                        break

        if not removed:
            if index is not None and 0 <= index < len(current_zones):
                current_zones.pop(index)
            elif norm_type is not None:
                current_zones = [z for z in current_zones if z.get("type") != norm_type]

        await self.async_set_no_go_zones(sn, current_zones)

    async def async_clear_no_go_zones(
        self, sn: str, zone_type: str | None = None
    ) -> None:
        """Clear forbidden zones (all or filtered by type e.g. forbid or mop)."""
        if not zone_type:
            await self.async_set_no_go_zones(sn, [])
        else:
            dev = self.data.get(sn) if self.data else None
            current_zones = list(
                self._saved_no_go_zones.get(sn) or (dev.no_go_zones if dev else [])
            )
            norm_type = (
                "mop"
                if zone_type in ("no_mop", "mop")
                else ("line" if zone_type in ("wall", "virtual_wall", "line") else "forbid")
            )
            remaining = [z for z in current_zones if z.get("type") != norm_type]
            await self.async_set_no_go_zones(sn, remaining)
