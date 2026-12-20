"""Pure telemetry, consumable, base-station, and recorded-map parsing helpers."""
from __future__ import annotations

import base64
import json
import math
from typing import Any

from .const import (
    STATION_STATUS_DRYING_MOP,
    STATION_STATUS_DUST_COLLECTING,
    STATION_STATUS_ERROR,
    STATION_STATUS_IDLE,
    STATION_STATUS_WASHING_MOP,
    TANK_STATE_EMPTY,
    TANK_STATE_FULL,
    TANK_STATE_MISSING,
    TANK_STATE_OK,
)
from .models import BotslabBaseStation

# Standard total lifespans in hours for vacuum robot consumables
FILTER_MAX_HOURS = 150.0
MAIN_BRUSH_MAX_HOURS = 300.0
SIDE_BRUSH_MAX_HOURS = 200.0
SENSOR_MAX_HOURS = 30.0


def safe_int(value: Any, default: int = 0) -> int:
    """Convert value to int without raising on malformed telemetry."""
    if value is None or isinstance(value, bool):
        return default
    try:
        return int(float(value))
    except (ValueError, TypeError):
        return default


def safe_float(value: Any, default: float = 0.0) -> float:
    """Convert value to float without raising on malformed telemetry."""
    if value is None or isinstance(value, bool):
        return default
    try:
        val = float(value)
        return val if math.isfinite(val) else default
    except (ValueError, TypeError):
        return default


def safe_json_dict(raw: Any) -> dict[str, Any]:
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


def find_first_prop(
    props: dict[str, Any], keys: tuple[str, ...], default: Any = 100
) -> Any:
    """Return the first non-None property matching any candidate key."""
    for k in keys:
        if k in props and props[k] is not None:
            return props[k]
    return default


def extract_error_info(props: dict[str, Any]) -> tuple[int, str | None]:
    """Extract numeric hardware error code and optional cloud error message from props."""
    raw_val = find_first_prop(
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

    raw_msg = find_first_prop(
        props,
        ("ErrorMsg", "errorMsg", "error_msg", "FaultMsg", "fault_msg", "errorDesc", "troubleMsg"),
        None,
    )
    err_msg = str(raw_msg).strip() if isinstance(raw_msg, str) and raw_msg.strip() else None
    return err_code, err_msg


def parse_consumable_lifetime(
    raw_val: Any, max_hours: float, is_legacy_360: bool | None = None
) -> tuple[int, float]:
    """Parse raw consumable value from robot into (life_pct, remaining_hours)."""
    try:
        val = float(raw_val)
    except (ValueError, TypeError):
        return 100, max_hours

    if math.isnan(val):
        return 100, max_hours
    if val < 0:
        return 0, 0.0
    if val == 0:
        return 100, max_hours

    total_seconds = max_hours * 3600.0
    if val > 100:
        used_seconds = val
        remaining_seconds = max(0.0, total_seconds - used_seconds)
        life_pct = int(max(0, min(100, round((remaining_seconds / total_seconds) * 100))))
        remaining_hours = round(remaining_seconds / 3600.0, 1)
        return life_pct, remaining_hours

    life_pct = int(max(0, min(100, round(val))))
    remaining_hours = round((life_pct / 100.0) * max_hours, 1)
    return life_pct, remaining_hours


def parse_base_station(info: Any) -> BotslabBaseStation:
    """Parse base station telemetry dictionary into BotslabBaseStation model."""
    if not info or not isinstance(info, dict):
        return BotslabBaseStation()

    inner_data = info.get("data")
    res = (
        (inner_data.get("result") if isinstance(inner_data, dict) else None)
        or info.get("result")
        or info
    )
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

    raw_cwt = res.get("clean_water_tank", res.get("CleanWaterTank", 1))
    cwt_map = {1: TANK_STATE_OK, 0: TANK_STATE_EMPTY, 2: TANK_STATE_MISSING}
    cwt_val = cwt_map.get(raw_cwt, TANK_STATE_OK if raw_cwt not in (0, 2) else str(raw_cwt))

    raw_dwt = res.get("dirty_water_tank", res.get("DirtyWaterTank", 1))
    dwt_map = {1: TANK_STATE_OK, 0: TANK_STATE_FULL, 2: TANK_STATE_MISSING}
    dwt_val = dwt_map.get(raw_dwt, TANK_STATE_OK if raw_dwt not in (0, 2) else str(raw_dwt))

    raw_db = res.get("dust_bag_status", res.get("DustBagStatus", 1))
    db_map = {1: TANK_STATE_OK, 0: TANK_STATE_FULL, 2: TANK_STATE_MISSING}
    db_val = db_map.get(raw_db, TANK_STATE_OK if raw_db not in (0, 2) else str(raw_db))

    dry_remain = safe_int(res.get("mop_dry_remain_time", res.get("MopDryRemainSeconds", 0)), 0)

    return BotslabBaseStation(
        status=st_val,
        clean_water_tank=cwt_val,
        dirty_water_tank=dwt_val,
        dust_bag_status=db_val,
        mop_dry_remain_seconds=dry_remain,
    )


def unwrap_recorded_maps_list(raw_maps: Any) -> list[Any]:
    """Unwrap RecordedMapList payloads whether bare list or wrapped dict."""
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
            return unwrap_recorded_maps_list(nested)
    return []


def extract_date_from_map_url(url: str) -> str:
    """Extract YYYY-MM-DD date string from an OSS map URL path."""
    if not url:
        return ""
    for segment in str(url).split("/"):
        if len(segment) == 8 and segment.isdigit():
            year, month, day = segment[:4], segment[4:6], segment[6:8]
            if "2018" <= year <= "2099" and "01" <= month <= "12" and "01" <= day <= "31":
                return f"{year}-{month}-{day}"
    return ""


def parse_recorded_maps(
    raw_maps: Any, current_clean_id: str = "", current_map_id: str = ""
) -> list[dict[str, Any]]:
    """Parse RecordedMapList from device shadow props into standard saved_maps list."""
    if not raw_maps:
        return []
    items = unwrap_recorded_maps_list(raw_maps)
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
        date_str = extract_date_from_map_url(url)
        if date_str:
            entry["date"] = date_str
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


def decode_room_name(raw_name: str) -> str:
    """Decode base64 encoded room names."""
    if not raw_name:
        return ""
    try:
        decoded = base64.b64decode(raw_name + "==").decode("utf-8").strip()
        return decoded or raw_name
    except Exception:
        return raw_name
