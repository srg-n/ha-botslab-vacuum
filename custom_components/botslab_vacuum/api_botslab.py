"""Modern Botslab cloud backend client (TSL RPC invoke_service, device shadow, base station, maps)."""
from __future__ import annotations

import asyncio
import base64
import copy
import hashlib
import hmac
import json
import logging
import math
import sys
import time
import urllib.parse
from typing import Any
import aiohttp

from .api_base import (
    BotslabBaseApiClient,
    working_status_to_state,
)
from .const import (
    ACTIVE_STATUSES,
    AREA_ACTIVE_CLEANING_TYPES,
    AREA_ACTIVE_DEPTH,
    AREA_ACTIVE_FORBID,
    AREA_ACTIVE_LINE,
    AREA_ACTIVE_NORMAL,
    AREA_TYPE_ALL,
    AREA_TYPE_MOP,
    AUTH_EXPIRED_CODES,
    EP_GET_DSL,
    EP_OTA_CHECK,
    EP_USER_MULTI_MAP,
    FAN_SPEED_TO_LEVEL,
    FAN_SPEED_TO_MODE,
    FAN_SPEEDS_HA_TO_360,
    MOP_MODE_TO_INT,
    PROP_CARPET_MODE,
    PROP_CHILD_LOCK,
    PROP_NOT_DISTURB,
    REQUEST_TIMEOUT,
    SERVICE_CUSTOM_CLEAN,
    SERVICE_DELETE_MAP,
    SERVICE_DELETE_RECORDED_MAP,
    SERVICE_GET_STATION_INFO,
    SERVICE_RECOVER_RECORDED_MAP,
    SERVICE_REMOTE_CONTROL_MODE,
    SERVICE_RENAME_RECORDED_MAP,
    SERVICE_SAVE_MAP,
    SERVICE_SEND_REMOTE_CONTROL,
    SERVICE_SET_FROM_MAP,
    SERVICE_SET_ZONES,
    SERVICE_START_IN_DUST,
    SERVICE_START_MOP_DRY,
    SERVICE_START_MOP_WASH,
    SERVICE_STOP_MOP_DRY,
    SERVICE_STOP_MOP_WASH,
    STATUS_CLEANING,
    WATER_LEVEL_TO_INT,
    ZONE_TYPE_FORBID,
    ZONE_TYPE_LINE,
    ZONE_TYPE_MOP,
)
from .exceptions import BotslabCommandError
from .map_util import (
    MAX_MAP_SIDE_PX,
    PIXEL_ENCODING_LEGACY_360,
    PIXEL_ENCODING_MODERN,
    decode_lz4_map_grid,
    decompress_lz4_block,
    normalize_base64,
    render_map_advanced,
)
from .models import BotslabMapInfo, BotslabRoom
from .quc_login import BotslabApiError, BotslabAuthError

_LOGGER = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Map area helpers (forbidden / no-mop / virtual wall areas)
#
# The robot stores every map area in the map document "area" array using this
# schema (verified live against a real Botslab S8/S10):
#
#   {"active": "forbid" | "line" | "normal",
#    "forbidType": "all" | "mop",
#    "id": 0, "mapId": 28244, "mode": "default",
#    "name": "rect1", "tag": "tag0",
#    "vertexs": [[x, y], ...]}
#
#   active      forbid  -> forbidden area (no-go when forbidType=all,
#                           no-mop when forbidType=mop)
#               line    -> virtual wall (4 vertices, the last two are [0, 0])
#               normal  -> inactive area (kept in the list but not applied)
#   forbidType  all     -> forbidden in every cleaning mode
#               mop     -> forbidden while mopping only
# ---------------------------------------------------------------------------


def _bbox_from_vertexs(vertexs: Any) -> list[int] | None:
    """Return [x1, y1, x2, y2] (mm) for a list of vertex pairs."""
    if not isinstance(vertexs, list):
        return None
    xs: list[float] = []
    ys: list[float] = []
    for pt in vertexs:
        if isinstance(pt, (list, tuple)) and len(pt) >= 2:
            try:
                xs.append(float(pt[0]))
                ys.append(float(pt[1]))
            except (TypeError, ValueError):
                continue
    if not xs or not ys:
        return None
    return [
        int(round(min(xs))),
        int(round(min(ys))),
        int(round(max(xs))),
        int(round(max(ys))),
    ]


def _rect_to_vertexs(points: Any) -> list[list[int]]:
    """Convert [x1, y1, x2, y2] (mm) into the 4-vertex rectangle the robot expects."""
    if not isinstance(points, list) or len(points) < 4:
        return []
    try:
        x1, y1, x2, y2 = (float(points[0]), float(points[1]), float(points[2]), float(points[3]))
    except (TypeError, ValueError):
        return []
    min_x, max_x = int(round(min(x1, x2))), int(round(max(x1, x2)))
    min_y, max_y = int(round(min(y1, y2))), int(round(max(y1, y2)))
    return [
        [min_x, min_y],
        [min_x, max_y],
        [max_x, max_y],
        [max_x, min_y],
    ]


def _map_area_to_ha_zone(area: dict[str, Any]) -> dict[str, Any] | None:
    """Map a robot map-area entry to the Home Assistant zone model.

    Returns ``None`` for entries that are not restricted areas (e.g. "normal" cleaning areas).
    """
    active = str(area.get("active") or "").strip().lower()
    forbid_type = str(area.get("forbidType") or "").strip().lower()
    raw_type = str(area.get("type") or "").strip().lower()

    if active in AREA_ACTIVE_CLEANING_TYPES or raw_type in ("normal", "depth", "clean", "zone"):
        # Cleaning / normal / depth area: kept in the map's area list, never a forbidden zone.
        return None
    if active == AREA_ACTIVE_LINE or raw_type in ("line", "wall", "virtual_wall"):
        zone_type = ZONE_TYPE_LINE
    elif raw_type in ("mop", "no_mop"):
        zone_type = ZONE_TYPE_MOP
    elif raw_type in ("forbid", "no_go", "sweep"):
        zone_type = ZONE_TYPE_FORBID
    elif forbid_type == AREA_TYPE_MOP:
        zone_type = ZONE_TYPE_MOP
    elif active == AREA_ACTIVE_FORBID or forbid_type == AREA_TYPE_ALL:
        zone_type = ZONE_TYPE_FORBID
    else:
        return None

    zone = dict(area)
    zone["type"] = zone_type
    vertexs = area.get("vertexs")
    if isinstance(vertexs, list) and len(vertexs) >= 2:
        normalized_vertices = [
            [int(round(float(pt[0]))), int(round(float(pt[1])))]
            for pt in vertexs
            if isinstance(pt, (list, tuple)) and len(pt) >= 2
        ]
        if zone_type == ZONE_TYPE_LINE:
            # Virtual walls carry two [0, 0] padding vertices; they are not geometry.
            normalized_vertices = [
                pt for pt in normalized_vertices if pt != [0, 0]
            ]
        zone["vertexs"] = normalized_vertices
        vertexs = normalized_vertices
    bbox = _bbox_from_vertexs(vertexs)
    if bbox:
        zone["points"] = bbox
    return zone


def _ha_zone_to_map_area(zone: dict[str, Any], index: int) -> dict[str, Any] | None:
    """Map a Home Assistant zone to the robot map-area entry used by ``SetZones``."""
    if not isinstance(zone, dict):
        return None

    # Cleaning zones (``active: "normal"``) share the same area list as forbidden areas
    # and virtual walls.  ``SetZones`` replaces the whole list, so entries handed to us
    # verbatim must be preserved as-is instead of being converted into forbidden areas.
    raw_active = str(zone.get("active") or "").strip().lower()
    raw_type = str(zone.get("type") or "").strip().lower()
    if raw_active in AREA_ACTIVE_CLEANING_TYPES or raw_type in ("normal", "depth", "clean", "zone"):
        preserved = dict(zone)
        preserved.pop("type", None)
        vertexs_raw = preserved.get("vertexs")
        vertexs = []
        if isinstance(vertexs_raw, list):
            for pt in vertexs_raw:
                if isinstance(pt, (list, tuple)) and len(pt) >= 2:
                    vertexs.append([int(round(float(pt[0]))), int(round(float(pt[1])))])
        if not vertexs:
            vertexs = _rect_to_vertexs(preserved.get("points"))
        if not vertexs:
            return None
        preserved_active = (
            raw_active
            if raw_active in AREA_ACTIVE_CLEANING_TYPES
            else (AREA_ACTIVE_DEPTH if raw_type == "depth" else AREA_ACTIVE_NORMAL)
        )
        preserved.update(
            {
                "name": str(preserved.get("name") or f"rect{index + 1}"),
                "id": int(index),
                "mode": preserved.get("mode") or "default",
                "active": preserved_active,
                "forbidType": preserved.get("forbidType"),
                "vertexs": vertexs,
                "tag": str(preserved.get("tag") or f"tag{index}"),
            }
        )
        return preserved

    zone_type = str(zone.get("type") or ZONE_TYPE_FORBID).strip().lower()
    if zone_type in ("no_go", "forbid", "sweep"):
        forbid_type, active = AREA_TYPE_ALL, AREA_ACTIVE_FORBID
    elif zone_type in ("no_mop", "mop"):
        forbid_type, active = AREA_TYPE_MOP, AREA_ACTIVE_FORBID
    elif zone_type in ("wall", "virtual_wall", "line"):
        forbid_type, active = AREA_TYPE_ALL, AREA_ACTIVE_LINE
    else:
        forbid_type, active = AREA_TYPE_ALL, AREA_ACTIVE_FORBID

    vertexs = zone.get("vertexs")
    if not (isinstance(vertexs, list) and len(vertexs) >= 2):
        vertexs = _rect_to_vertexs(zone.get("points"))
    if not vertexs:
        return None

    if active == AREA_ACTIVE_LINE:
        # Virtual walls are stored as two real vertices plus two [0, 0] padding points,
        # even when the caller already supplied four.
        if len(vertexs) < 2:
            return None
        vertexs = [list(vertexs[0]), list(vertexs[1]), [0, 0], [0, 0]]

    return {
        "name": str(zone.get("name") or f"rect{index + 1}"),
        "id": int(index),
        "mode": "default",
        "active": active,
        "forbidType": forbid_type,
        "windMode": None,
        "cleanTimes": 0,
        "waterPump": 0,
        "material": 0,
        "roomType": None,
        "vertexs": vertexs,
        "radius": 0,
        "tag": f"tag{index}",
        "relativeRoom": -1,
    }


def _raise_on_error_no(response: Any, action: str) -> dict[str, Any]:
    """Raise when the robot rejected a command (``ErrorNO`` != 0).

    The synchronous invoke reply nests the device answer either as a JSON string in
    ``data.result`` or as a mapping directly under ``data``; both shapes are handled so a
    rejection can never be mistaken for a success.
    """
    if not isinstance(response, dict):
        return {}

    data = response.get("data")
    if not isinstance(data, dict):
        data = {}

    result: Any = data.get("result")
    if isinstance(result, str) and result:
        try:
            result = json.loads(result)
        except (TypeError, ValueError):
            result = None

    for payload in (result, data, response):
        if isinstance(payload, dict) and payload.get("ErrorNO") is not None:
            error_no = payload.get("ErrorNO")
            if error_no not in (0, "0"):
                raise BotslabCommandError(
                    f"{action} rejected by the robot (ErrorNO={error_no})"
                )
            break

    code = response.get("code")
    if code not in (0, "0", None):
        raise BotslabCommandError(
            f"{action} failed with code {code}: {data.get('errmsg') or response.get('msg')}"
        )
    return response


_MAX_CACHED_S3_SIGNS = 32


def _is_signed_url_expired(signed_url: str | None, now: float | None = None) -> bool:
    """Return True if a pre-signed OSS URL carries a past ``Expires`` timestamp."""
    if not signed_url or not isinstance(signed_url, str):
        return True
    try:
        query = urllib.parse.urlsplit(signed_url).query
        if not query:
            return False
        params = urllib.parse.parse_qs(query)
        exp_vals = params.get("Expires") or params.get("expires")
        if not exp_vals:
            return False
        expires_at = float(exp_vals[0])
    except (ValueError, TypeError):
        return False
    current_ts = time.time() if now is None else now
    return expires_at <= current_ts


def _response_succeeded(response: Any) -> bool:
    """Return True only if both envelope ``code`` and inner ``ErrorNO`` indicate success."""
    if not isinstance(response, dict) or response.get("code") not in (0, "0"):
        return False
    try:
        _raise_on_error_no(response, "check")
        return True
    except BotslabCommandError:
        return False


def _is_missing_dsl_service(response: Any) -> bool:
    """Return True when Botslab cloud reports that a TSL DSL service does not exist (code 202016)."""
    if not isinstance(response, dict):
        return False
    code = response.get("code")
    data = response.get("data") if isinstance(response.get("data"), dict) else {}
    msg = str(data.get("errmsg") or response.get("msg") or "").lower()
    return str(code) == "202016" and "does not exist" in msg


def _get_map_renderer() -> Any:
    mod = sys.modules.get("custom_components.botslab_vacuum.api")
    if mod and hasattr(mod, "render_map_advanced"):
        return mod.render_map_advanced
    return render_map_advanced


def _get_lz4_decompressor() -> Any:
    mod = sys.modules.get("custom_components.botslab_vacuum.api")
    if mod and hasattr(mod, "decompress_lz4_block"):
        return mod.decompress_lz4_block
    return decompress_lz4_block


def _unwrap_map_document(raw: Any, depth: int = 0) -> dict[str, Any] | None:
    """Unwrap direct or nested recorded map JSON payloads (e.g. {'data': ..., 'infoType': ...})."""
    if depth > 4 or raw is None:
        return None
    if isinstance(raw, str):
        stripped = raw.strip()
        if not stripped:
            return None
        try:
            raw = json.loads(stripped)
        except (TypeError, ValueError):
            return None
    if not isinstance(raw, dict):
        return None
    if raw.get("width") and raw.get("height") and (raw.get("map") or raw.get("mapData")):
        if not raw.get("map") and raw.get("mapData"):
            doc = dict(raw)
            doc["map"] = doc["mapData"]
            return doc
        return raw
    for key in ("data", "mapData", "mapInfo", "map_data", "payload", "content", "value"):
        nested = raw.get(key)
        if nested is not None and nested is not raw:
            found = _unwrap_map_document(nested, depth + 1)
            if found is not None:
                return found
    return None


def _sync_decompress_and_render_map(
    map_b64: str,
    width: int,
    height: int,
    resolution: float,
    x_min: float,
    y_min: float,
    rooms: list[Any],
    no_go_zones: list[Any],
    clean_zones: list[Any],
    dock_pos: tuple[float, float] | None,
    robot_pose: list[float] | None,
    cleaning_path: list[list[int]] | None,
    carpets: list[Any],
    scale: int = 4,
    allow_outline_fallback: bool = False,
    pixel_encoding: str = PIXEL_ENCODING_MODERN,
    mirror_x: bool = False,
    flip_y: bool = True,
    lz4_len: int | None = None,
    max_side_px: int = MAX_MAP_SIDE_PX,
) -> tuple[bytes, tuple[int, int, int, int, int | float]]:
    """Decode and render a map, using same-frame room outlines if supported."""
    pixel_count = width * height
    try:
        pixels = decode_lz4_map_grid(
            map_b64,
            width,
            height,
            lz4_len=lz4_len,
            decompressor=_get_lz4_decompressor(),
        )
    except ValueError as err:
        if not (
            allow_outline_fallback
            and width > 0
            and height > 0
            and pixel_count <= 1_000_000
            and any(len(room.outline or []) >= 3 for room in rooms)
        ):
            raise
        _LOGGER.debug("Rendering room outlines without the map raster: %s", err)
        # Unknown cells are transparent (127 on Legacy 360, 255 on Modern Botslab).
        unknown_byte = 127 if pixel_encoding == PIXEL_ENCODING_LEGACY_360 else 255
        pixels = bytes([unknown_byte]) * pixel_count
    render_fn = _get_map_renderer()
    render_kwargs: dict[str, Any] = {
        "width": width,
        "height": height,
        "pixels": pixels,
        "resolution": resolution,
        "x_min": x_min,
        "y_min": y_min,
        "rooms": rooms,
        "no_go_zones": no_go_zones,
        "clean_zones": clean_zones,
        "dock_pos": dock_pos,
        "robot_pose": robot_pose,
        "cleaning_path": cleaning_path,
        "carpets": carpets,
        "scale": scale,
    }
    if render_fn is render_map_advanced:
        render_kwargs.update(
            pixel_encoding=pixel_encoding,
            mirror_x=mirror_x,
            flip_y=flip_y,
            max_side_px=max_side_px,
        )
    return render_fn(**render_kwargs)


class BotslabModernClient(BotslabBaseApiClient):
    """Modern Botslab IoT Cloud Client."""

    async def app_login(self) -> dict[str, Any]:
        """Perform app login to exchange QUC cookies for sid and push_alias."""
        ts, nonce, sig = self._sign()
        url = f"{self.base_url}/v1/app/login"
        params = self._base_query(ts, nonce, sig)
        headers = self._headers("application/x-www-form-urlencoded")

        data = await self._request_json_with_retry(
            "post",
            url,
            operation="app_login",
            params=params,
            headers=headers,
            data={"m2": self.m2},
        )

        code = data.get("code")
        try:
            code_int = int(code) if code is not None else -1
        except (ValueError, TypeError):
            code_int = -1
        if code_int != 0:
            raise BotslabAuthError(
                f"app_login failed code {code}: {data.get('message') or data.get('msg')}"
            )

        result = data.get("data") or data.get("result") or {}
        sid = result.get("sid") or result.get("home_sid")
        if not sid:
            raise BotslabAuthError("app_login succeeded but sid was missing in response")

        self.sid = sid
        self.push_alias = result.get("push_alias") or ""
        self.qid = str(result.get("qid") or "")
        _LOGGER.debug(
            "app_login successful (has_sid=%s, has_push_alias=%s)",
            bool(self.sid),
            bool(self.push_alias),
        )
        return result

    async def login(self) -> dict[str, Any]:
        """Public alias for app_login."""
        return await self.app_login()

    async def _handle_auth_retry(self, failed_sid: str | None = None) -> None:
        """Refresh session token with double-checked locking when expired or stolen."""
        async with self._auth_lock:
            if failed_sid and self.sid and self.sid != failed_sid:
                _LOGGER.debug("Skipping redundant auth refresh: sid already rotated by sibling request")
                return
            _LOGGER.info("Session expired or evicted, automatically re-authenticating with cloud...")
            try:
                await self.app_login()
            except BotslabAuthError as err:
                if self.session_refresher is not None:
                    _LOGGER.info(
                        "app_login with existing Q/T failed (%s), invoking full session refresher...",
                        err,
                    )
                    await self.session_refresher(force_refresh=True)
                else:
                    raise

    async def get_devices(self) -> list[dict[str, Any]]:
        """Fetch all user devices from IoT Device List."""
        url = f"{self.base_url}/v1/iot/device/list"
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            params = self._base_query(ts, nonce, sig)

            data = await self._request_json_with_retry(
                "get",
                url,
                operation="get_devices",
                is_status_poll=True,
                params=params,
                headers=self._headers(),
            )

            code = data.get("code")
            if code in AUTH_EXPIRED_CODES:
                if attempt == 0 and self.q and self.t:
                    await self._handle_auth_retry(failed_sid=used_sid)
                    continue
                raise BotslabAuthError(f"Auth expired: code {code}")
            if code != 0:
                raise BotslabApiError(f"get_devices code {code}: {data.get('message')}")
            break

        res = (
            data.get("data")
            or data.get("result")
            or data.get("list")
            or data.get("devices")
            or []
        )
        if isinstance(res, dict):
            raw_list = (
                res.get("list")
                or res.get("devices")
                or res.get("device_list")
                or res.get("devList")
                or res.get("bind_list")
                or res.get("cleanDevList")
                or []
            )
            devices = raw_list if isinstance(raw_list, list) else []
        else:
            devices = res if isinstance(res, list) else []
        _LOGGER.debug("get_devices returned %d device(s)", len(devices))
        return devices

    async def get_desired_property(self, sn: str, product_key: str) -> dict[str, Any]:
        """Fetch properties for a specific device."""
        props, _ = await self.get_property_extended(sn, product_key)
        return props

    async def get_property_extended(
        self, sn: str, product_key: str
    ) -> tuple[dict[str, Any], dict[str, str]]:
        """Fetch extended properties including signed OSS map URLs and all telemetry."""
        url = f"{self.base_url}/v1/iot/device/get_property"
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            params = self._base_query(ts, nonce, sig)
            params.update({"product_key": product_key, "device_name": sn, "extend": "1"})

            data = await self._request_json_with_retry(
                "get",
                url,
                operation="get_property",
                is_status_poll=True,
                params=params,
                headers=self._headers(),
            )

            code = data.get("code")
            if code in AUTH_EXPIRED_CODES:
                if attempt == 0 and self.q and self.t:
                    await self._handle_auth_retry(failed_sid=used_sid)
                    continue
                raise BotslabAuthError(f"Auth expired: code {code}")
            if code != 0:
                return await self._get_desired_property_fallback(sn, product_key)
            break

        inner = data.get("data") or data.get("result") or {}
        signs = inner.get("extend", {}).get("s3_signs", {})
        if signs:
            self._record_s3_signs(sn, signs)

        result_raw = inner.get("result")
        props: dict[str, Any] = {}
        if isinstance(result_raw, str):
            try:
                props = json.loads(result_raw)
            except ValueError:
                props = {}
        elif isinstance(result_raw, dict):
            props = dict(result_raw)

        for item in inner.get("properties") or []:
            if isinstance(item, dict) and "identifier" in item:
                props.setdefault(item["identifier"], item.get("value"))

        for k, v in inner.items():
            if k not in ("result", "extend", "s3_signs", "properties"):
                props.setdefault(k, v)

        return props, signs

    async def _get_desired_property_fallback(
        self, sn: str, product_key: str
    ) -> tuple[dict[str, Any], dict[str, str]]:
        """Fallback property fetcher."""
        ts, nonce, sig = self._sign()
        url = f"{self.base_url}/v1/iot/device/get_desired_property"
        params = self._base_query(ts, nonce, sig)
        params.update({"product_key": product_key, "device_name": sn})

        data = await self._request_json_with_retry(
            "get",
            url,
            operation="get_desired_property fallback",
            is_status_poll=True,
            params=params,
            headers=self._headers(),
        )

        code = data.get("code")
        if code in AUTH_EXPIRED_CODES:
            raise BotslabAuthError(f"Auth expired: code {code}")
        if code not in (0, None):
            raise BotslabApiError(
                f"get_desired_property code {code}: {data.get('msg') or data.get('message')}"
            )

        inner = data.get("data") or data.get("result") or {}
        if not isinstance(inner, dict):
            inner = {}
        signs = inner.get("s3_signs") or {}
        if signs:
            self._record_s3_signs(sn, signs)

        props: dict[str, Any] = {}
        for item in inner.get("properties") or []:
            if isinstance(item, dict) and "identifier" in item:
                props[item["identifier"]] = item.get("value")
        return props, signs

    async def get_upload_config(self, sn: str, product_key: str) -> dict[str, Any] | None:
        """Fetch OSS upload configuration and STS tokens for sweep_areas."""
        url = f"{self.base_url}/v1/user/get_upload_config"
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            q = self._base_query(ts, nonce, sig)
            q.update({
                "product_key": product_key,
                "device_name": sn,
                "file_type": "txt",
                "scene_id": "robot_config",
                "scene_info": json.dumps({"id": "sweep_areas"}, separators=(",", ":")),
            })
            try:
                data = await self._request_json_with_retry(
                    "get",
                    url,
                    operation="get_upload_config",
                    params=q,
                    headers=self._headers(),
                )
                code = data.get("code")
                if code in AUTH_EXPIRED_CODES:
                    if attempt == 0 and self.q and self.t:
                        await self._handle_auth_retry(failed_sid=used_sid)
                        continue
                    raise BotslabAuthError(f"Auth expired: code {code}")
                if code == 0:
                    inner = data.get("data")
                    return inner.get("upload_info") if isinstance(inner, dict) else None
            except BotslabAuthError:
                raise
            except Exception as err:
                _LOGGER.error("Failed to get upload config: %s", err)
            break
        return None

    async def _upload_to_oss(self, upload_info: dict[str, Any], payload: dict[str, Any]) -> str | None:
        """Upload sweep payload to Alibaba Cloud OSS using STS token and HMAC-SHA1 signature."""
        try:
            sts = upload_info.get("sts", {})
            bucket = upload_info.get("bucket", "")
            ep = upload_info.get("endpoint", "")
            path = upload_info.get("path", "")
            key_id = sts.get("accesskey_id", "")
            secret = sts.get("accesskey_secret", "")
            token = sts.get("security_token", "")
            if not all([key_id, secret, token, bucket, ep, path]):
                return None

            content = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
            md5_val = base64.b64encode(hashlib.md5(content).digest()).decode("utf-8")
            date_str = time.strftime("%a, %d %b %Y %H:%M:%S GMT", time.gmtime())
            sts_str = f"PUT\n{md5_val}\napplication/octet-stream\n{date_str}\nx-oss-security-token:{token}\n/{bucket}/{path}"
            sig = base64.b64encode(
                hmac.new(secret.encode("utf-8"), sts_str.encode("utf-8"), hashlib.sha1).digest()
            ).decode("utf-8")

            put_url = f"https://{bucket}.{ep}/{urllib.parse.quote(path, safe='')}"
            headers = {
                "x-oss-security-token": token,
                "Date": date_str,
                "Content-Type": "application/octet-stream",
                "Content-MD5": md5_val,
                "Authorization": f"OSS {key_id}:{sig}",
                "Content-Length": str(len(content)),
            }
            async with self.session.put(
                put_url,
                data=content,
                headers=headers,
                timeout=aiohttp.ClientTimeout(total=REQUEST_TIMEOUT),
            ) as resp:
                if resp.status in (200, 201):
                    return f"aliyun://{bucket}.{ep}/{path}"
                _LOGGER.error("OSS PUT failed with status %s", resp.status)
        except Exception as err:
            _LOGGER.error("OSS upload exception: %s", err)
        return None

    @staticmethod
    def _parse_oss_info(raw: Any) -> dict[str, Any]:
        """Parse the MapPkgOssInfo property into a dict."""
        if isinstance(raw, dict):
            return raw
        if isinstance(raw, str):
            try:
                parsed = json.loads(raw)
            except (TypeError, ValueError):
                return {}
            return parsed if isinstance(parsed, dict) else {}
        return {}

    def _record_s3_signs(self, sn: str, signs: Any) -> None:
        """Store per-device ``s3_signs`` and update the bounded fallback cache."""
        if not isinstance(signs, dict) or not signs:
            return
        now = time.time()
        clean: dict[str, str] = {}
        for url, signed in signs.items():
            if (
                isinstance(url, str)
                and isinstance(signed, str)
                and signed
                and not _is_signed_url_expired(signed, now)
            ):
                clean[url] = signed
        if not clean:
            return

        # Keep only the latest snapshot per device so old cleaning/floor URLs do not accumulate.
        self._cached_s3_signs_by_sn[sn] = clean

        # Prune expired entries in the fallback dict, refresh recency, and cap size.
        for existing_url in [
            k for k, v in self.cached_s3_signs.items()
            if _is_signed_url_expired(v, now)
        ]:
            self.cached_s3_signs.pop(existing_url, None)
        for url, signed in clean.items():
            self.cached_s3_signs.pop(url, None)
            self.cached_s3_signs[url] = signed
        while len(self.cached_s3_signs) > _MAX_CACHED_S3_SIGNS:
            oldest_key = next(iter(self.cached_s3_signs))
            self.cached_s3_signs.pop(oldest_key, None)

    def _evict_s3_sign(self, url: str | None) -> None:
        """Remove an expired or rejected signed URL from all S3 caches."""
        if not url:
            return
        self.cached_s3_signs.pop(url, None)
        for per_sn in self._cached_s3_signs_by_sn.values():
            per_sn.pop(url, None)

    def _prune_cached_signs(
        self, cache: dict[str, str], now: float | None = None
    ) -> dict[str, str]:
        """Evict expired entries from ``cache`` in-place and return active entries."""
        ts = time.time() if now is None else now
        expired = [k for k, v in cache.items() if _is_signed_url_expired(v, ts)]
        for key in expired:
            cache.pop(key, None)
        return dict(cache)

    async def _fetch_signed_json(
        self, url: str | None, signed: str | None
    ) -> dict[str, Any] | None:
        """Download and decode a JSON document from a signed OSS URL."""
        if not signed:
            return None
        try:
            async with self.session.get(
                signed, timeout=aiohttp.ClientTimeout(total=REQUEST_TIMEOUT)
            ) as resp:
                if resp.status in (200, 206):
                    return await resp.json(content_type=None)
                if resp.status in (401, 403, 404, 410):
                    _LOGGER.debug(
                        "Evicting rejected/expired OSS signature for %s (HTTP %s)",
                        url,
                        resp.status,
                    )
                    self._evict_s3_sign(url)
        except Exception as err:
            _LOGGER.debug("Map JSON fetch error for %s: %s", url, err)
        return None

    @staticmethod
    def _map_quality(map_json: dict[str, Any]) -> tuple[int, int]:
        """Rank a map candidate by how useful it is. Returns (total_outline_vertices, room_count)."""
        rooms = BotslabModernClient._parse_rooms(map_json)
        return (
            sum(len(room.outline) for room in rooms),
            len(rooms),
        )

    async def get_map_json(
        self, sn: str, product_key: str
    ) -> tuple[dict[str, Any] | None, dict[str, Any]]:
        """Return the best available map document plus device properties."""
        props, signs = await self.get_property_extended(sn, product_key)

        def usable(document: dict[str, Any]) -> bool:
            return bool(
                document.get("width") and document.get("height") and document.get("map")
            )

        if self.is_legacy_360:
            live_map = self._legacy_live_maps.get(sn)
            if live_map and usable(live_map):
                return live_map, props
            if hasattr(self, "request_legacy_live_map"):
                live_map = await self.request_legacy_live_map(sn, wait_timeout=3.0)
                if live_map and usable(live_map):
                    return live_map, props
            record = await self.get_latest_clean_record(sn)
            return (record if record and usable(record) else None), props

        oss_info = self._parse_oss_info(props.get("MapPkgOssInfo"))
        map_url = oss_info.get("Url")
        active_ids = {
            str(v).strip()
            for v in (oss_info.get("MapID"), oss_info.get("CleanID"))
            if v is not None and str(v).strip() not in ("", "0")
        }

        # Prefer fresh signs returned by this poll (or non-expired per-device signs)
        # so stale or expired URLs cannot trigger dead OSS fetches or hijack map selection.
        now = time.time()
        device_signs: dict[str, str] = {}
        if sn in self._cached_s3_signs_by_sn:
            device_signs.update(
                self._prune_cached_signs(self._cached_s3_signs_by_sn[sn], now)
            )
        elif self.cached_s3_signs:
            device_signs.update(self._prune_cached_signs(self.cached_s3_signs, now))
        if signs:
            device_signs.update(signs)

        candidates: list[tuple[dict[str, Any], str, str]] = []

        async def consider(url: str, label: str) -> None:
            cached_global = self.cached_s3_signs.get(url)
            if cached_global and _is_signed_url_expired(cached_global, now):
                self._evict_s3_sign(url)
                cached_global = None
            signed = (signs or {}).get(url) or device_signs.get(url) or cached_global
            document = await self._fetch_signed_json(url, signed)
            if document and (document.get("smartArea") or document.get("map")):
                candidates.append((document, label, url))

        if map_url:
            await consider(map_url, "current map")

        for url in device_signs:
            if url == map_url:
                continue
            tail = url.rsplit("/", 2)
            folder = tail[-2] if len(tail) >= 2 else ""
            matched_folder = next(
                (f for f in ("1days", "temp", "robot_config", "180days", "90days", "long") if f in url or f == folder),
                None,
            )
            if matched_folder is not None:
                label = "1days live map" if "1days" in matched_folder else (matched_folder or folder or "related object")
                await consider(url, label)

        if not candidates:
            return None, props

        def _matches_active_floor(doc: dict[str, Any], source: str) -> bool:
            if source == "current map" or not active_ids:
                return True
            doc_ids = {
                str(v).strip()
                for v in (
                    doc.get("mapId"),
                    doc.get("map_id"),
                    doc.get("cleanId"),
                    doc.get("clean_id"),
                )
                if v is not None and str(v).strip() not in ("", "0")
            }
            if not doc_ids:
                return True
            return bool(doc_ids & active_ids)

        with_raster = [c for c in candidates if usable(c[0])]
        pool = with_raster or candidates

        raw_status = props.get("WorkingStatus")
        is_active_cleaning = (
            working_status_to_state(raw_status) == STATUS_CLEANING
            or raw_status in (1, 2, 3, 10, "1", "2", "3", "10")
            or raw_status in ACTIVE_STATUSES
        )

        # Restrict to candidates belonging to the active floor when possible.
        floor_pool = [c for c in pool if _matches_active_floor(c[0], c[1])]
        if floor_pool:
            pool = floor_pool

        if is_active_cleaning:
            live_pool = [
                c for c in pool
                if "1days" in c[2] or "/temp/" in c[2] or "1days" in c[1].lower() or "temp" in c[1].lower()
            ]
            if live_pool:
                pool = live_pool
        else:
            # When idle/switched floor, keep the active MapPkgOssInfo.Url candidate
            # authoritative if it has a usable raster + rooms so an unrelated cached
            # floor object with more vertices cannot override it.
            current_candidates = [
                c for c in pool if c[1] == "current map" and usable(c[0])
            ]
            if current_candidates:
                cur_doc = current_candidates[0][0]
                if self._map_quality(cur_doc)[1] > 0:
                    same_id_candidates = [
                        c
                        for c in pool
                        if c[1] == "current map"
                        or (
                            active_ids
                            and any(
                                str(c[0].get(k) or "").strip() in active_ids
                                for k in ("mapId", "map_id", "cleanId", "clean_id")
                            )
                        )
                    ]
                    pool = same_id_candidates or current_candidates

        best_doc, best_source, _ = max(pool, key=lambda c: self._map_quality(c[0]))
        vertices, room_count = self._map_quality(best_doc)

        if len(pool) > 1:
            others = ", ".join(
                f"{src} ({self._map_quality(doc)[0]} vertices)"
                for doc, src, _ in pool
                if src != best_source
            )
            _LOGGER.debug(
                "Map candidates: chose %s (%d vertices, %d rooms) over %s",
                best_source,
                vertices,
                room_count,
                others,
            )

        if not usable(best_doc):
            for doc, _, _ in candidates:
                if usable(doc):
                    merged = dict(best_doc)
                    for key in ("map", "width", "height", "x_min", "y_min", "resolution"):
                        if key in doc:
                            merged[key] = doc[key]
                    best_doc = merged
                    break

        return best_doc, props

    @staticmethod
    def _parse_rooms(map_json: dict[str, Any]) -> list[BotslabRoom]:
        """Parse room definitions, including polygon outlines, from map JSON."""
        rooms: list[BotslabRoom] = []
        smart_area = map_json.get("smartArea") or {}
        for entry in smart_area.get("value") or []:
            if not isinstance(entry, dict):
                continue
            rid = str(entry.get("id", ""))
            raw_name = str(entry.get("name", ""))
            try:
                name = base64.b64decode(normalize_base64(raw_name)).decode("utf-8").strip()
            except Exception:
                name = raw_name
            if not name:
                name = f"Room {rid}"

            outline: list[tuple[int, int]] = []
            for vertex in entry.get("vertexs") or []:
                try:
                    x, y = vertex[0], vertex[1]
                    outline.append((int(x), int(y)))
                except (TypeError, ValueError, IndexError):
                    continue

            rooms.append(
                BotslabRoom(
                    room_id=rid,
                    name=name,
                    order=int(entry.get("order") or entry.get("cleanOrder") or 0),
                    clean_state=int(entry.get("cleanTimes") or 0),
                    color=str(entry.get("color") or ""),
                    outline=tuple(outline),
                    wind_mode=str(entry.get("windMode") or "auto"),
                    water_pump=int(entry.get("waterPump") or 0),
                )
            )
        return rooms

    def _build_map_info(self, map_json: dict[str, Any]) -> BotslabMapInfo | None:
        """Assemble map geometry (grid size, origin, resolution, rooms, dock, no-go, clean-zones, carpets)."""
        width = map_json.get("width")
        height = map_json.get("height")
        if not width or not height:
            return None
        try:
            resolution = float(map_json.get("resolution") or 0.05) or 0.05
        except (TypeError, ValueError):
            resolution = 0.05
        try:
            x_min = float(map_json.get("x_min") or 0)
            y_min = float(map_json.get("y_min") or 0)
        except (TypeError, ValueError):
            x_min = y_min = 0.0

        dock = map_json.get("chargeHandlePos") or map_json.get("charge_pos") or map_json.get("dock_pos")
        dock_pos: tuple[float, float] | None = None
        if isinstance(dock, (list, tuple)) and len(dock) >= 2:
            d0, d1 = dock[0], dock[1]
            if (
                not isinstance(d0, bool)
                and not isinstance(d1, bool)
                and isinstance(d0, (int, float))
                and isinstance(d1, (int, float))
                and math.isfinite(float(d0))
                and math.isfinite(float(d1))
            ):
                dock_pos = (float(d0), float(d1))
        raw_area = map_json.get("area") or map_json.get("zones") or []
        no_go = []
        for a in raw_area:
            if not isinstance(a, dict):
                continue
            area = _map_area_to_ha_zone(a)
            if area is None:
                continue
            no_go.append(area)
        clean_zones = [
            a
            for a in raw_area
            if isinstance(a, dict)
            and str(a.get("active") or "").strip().lower() in AREA_ACTIVE_CLEANING_TYPES
        ]
        carpets = map_json.get("carpets") or map_json.get("carpet_rect") or []

        raw_doc_map_id = (
            map_json.get("mapId")
            or map_json.get("map_id")
            or map_json.get("cleanId")
            or map_json.get("clean_id")
            or ""
        )
        doc_map_id = str(raw_doc_map_id).strip()
        if doc_map_id == "0":
            doc_map_id = ""

        return BotslabMapInfo(
            width=int(width),
            height=int(height),
            x_min=x_min,
            y_min=y_min,
            resolution=resolution,
            rooms=self._parse_rooms(map_json),
            dock_position=dock_pos,
            no_go_zones=no_go,
            clean_zones=clean_zones,
            carpets=carpets if isinstance(carpets, list) else [],
            map_id=doc_map_id,
            mirror_x=bool(self.is_legacy_360),
            flip_y=not bool(self.is_legacy_360),
        )

    async def fetch_rooms(self, sn: str, product_key: str) -> list[BotslabRoom]:
        """Fetch and decode rooms from the current cloud map."""
        map_json, _ = await self.get_map_json(sn, product_key)
        if not map_json:
            return self._cached_rooms.get(sn, [])
        rooms = self._parse_rooms(map_json)
        if rooms:
            self._cached_rooms[sn] = rooms
        return rooms

    def get_cached_rooms(self, sn: str) -> list[BotslabRoom]:
        """Return cached rooms for device."""
        return self._cached_rooms.get(sn, [])

    def get_cached_map_info(self, sn: str) -> BotslabMapInfo | None:
        """Return cached map geometry for a device, if already fetched."""
        return self._cached_map_info.get(sn)

    def clear_map_preview_cache(self, sn: str | None = None) -> None:
        """Invalidate cached recorded map preview thumbnails."""
        cache = getattr(self, "_map_preview_cache", None)
        if not isinstance(cache, dict):
            return
        if sn:
            for key in [k for k in cache if k[0] == sn]:
                cache.pop(key, None)
        else:
            cache.clear()

    def clear_map_cache(self, sn: str | None = None) -> None:
        """Invalidate map caches so the next poll fetches a fresh map."""
        self._cached_upload_id = ""
        self._cached_map_bytes = None
        self._cached_robot_pose = None
        self._cached_is_active = False
        if sn:
            self._cached_render_by_sn.pop(sn, None)
            self._cached_s3_signs_by_sn[sn] = {}
            self._cached_map_info.pop(sn, None)
            self._cached_rooms.pop(sn, None)
        else:
            self._cached_render_by_sn.clear()
            self._cached_s3_signs_by_sn.clear()
            self._cached_map_info.clear()
            self._cached_rooms.clear()
        self.clear_map_preview_cache(sn)

    async def get_live_map(
        self,
        sn: str,
        product_key: str,
        robot_pose: list[float] | tuple[float, ...] | None = None,
        cleaning_path: list[list[int]] | None = None,
        is_active: bool = False,
        is_zone_cleaning: bool = False,
    ) -> bytes | None:
        """Fetch, decompress and render high-resolution map with live overlays."""
        dev_cache = self._cached_render_by_sn.get(sn, {})
        map_json, props = await self.get_map_json(sn, product_key)
        if not map_json:
            return dev_cache.get("bytes") if dev_cache else self._cached_map_bytes

        map_info = self._build_map_info(map_json)
        oss_info = self._parse_oss_info(props.get("MapPkgOssInfo"))
        oss_map_id = str(oss_info.get("MapID") or "").strip()
        if oss_map_id == "0":
            oss_map_id = ""
        oss_clean_id = str(oss_info.get("CleanID") or "").strip()
        resolved_map_id = (
            oss_map_id
            or oss_clean_id
            or (map_info.map_id if map_info else "")
        )
        if map_info and resolved_map_id:
            map_info.map_id = resolved_map_id

        base_upload_id = str(
            oss_info.get("UploadID")
            or oss_info.get("CleanID")
            or map_json.get("cleanId")
            or map_json.get("clean_id")
            or ""
        )
        oss_url = str(oss_info.get("Url") or "")
        if self.is_legacy_360:
            # Map contents can change within the same cleaning session.
            upload_id = f"{sn}:{map_json.get('mapId')}:{map_json.get('pathId')}:{hashlib.sha256(str(map_json).encode()).hexdigest()}"
        elif base_upload_id or resolved_map_id or oss_url:
            upload_id = f"{sn}:{resolved_map_id}:{base_upload_id}:{oss_url}"
        else:
            upload_id = ""

        if not cleaning_path:
            for pk in ("posArray", "PosArray", "cleanPath", "clean_path", "track", "path"):
                cand = map_json.get(pk)
                if isinstance(cand, list) and len(cand) >= 2:
                    cleaning_path = cand
                    break

        curr_pose_tuple = tuple(round(x, 1) for x in robot_pose[:2]) if robot_pose and len(robot_pose) >= 2 else None
        cached_pose = dev_cache.get("pose")
        cached_pose_tuple = tuple(round(x, 1) for x in cached_pose[:2]) if cached_pose and len(cached_pose) >= 2 else None
        path_len = len(cleaning_path) if cleaning_path else 0
        cached_path_len = int(dev_cache.get("path_len", 0))
        is_zc = bool(is_zone_cleaning)
        cached_is_zc = bool(dev_cache.get("is_zc", False))

        if (
            upload_id
            and upload_id == dev_cache.get("upload_id")
            and dev_cache.get("bytes")
            and curr_pose_tuple == cached_pose_tuple
            and is_active == bool(dev_cache.get("is_active", False))
            and is_zc == cached_is_zc
            and path_len == cached_path_len
        ):
            return dev_cache["bytes"]

        try:
            width = int(map_json["width"])
            height = int(map_json["height"])

            active_clean_zones = (
                map_info.clean_zones if (map_info and is_active and is_zc) else []
            )

            res_val = map_info.resolution if map_info else 0.05
            xmin_val = map_info.x_min if map_info else 0.0
            ymin_val = map_info.y_min if map_info else 0.0
            rooms_val = map_info.rooms if map_info else []
            nogo_val = map_info.no_go_zones if map_info else []
            dock_val = map_info.dock_position if map_info else None
            carpets_val = map_info.carpets if map_info else []

            pixel_encoding = (
                PIXEL_ENCODING_LEGACY_360 if self.is_legacy_360 else PIXEL_ENCODING_MODERN
            )
            mirror_x = bool(self.is_legacy_360)
            flip_y = not bool(self.is_legacy_360)
            raw_lz4_len = map_json.get("lz4_len")
            lz4_len_val = (
                raw_lz4_len
                if isinstance(raw_lz4_len, int) and not isinstance(raw_lz4_len, bool)
                else None
            )

            render_args = (
                map_json["map"],
                width,
                height,
                res_val,
                xmin_val,
                ymin_val,
                rooms_val,
                nogo_val,
                active_clean_zones,
                dock_val,
                robot_pose,
                cleaning_path,
                carpets_val,
                4,
                self.is_legacy_360,
                pixel_encoding,
                mirror_x,
                flip_y,
                lz4_len_val,
                MAX_MAP_SIDE_PX,
            )

            if getattr(self, "hass", None) is not None:
                png_bytes, geom = await self.hass.async_add_executor_job(
                    _sync_decompress_and_render_map, *render_args
                )
            else:
                loop = asyncio.get_running_loop()
                png_bytes, geom = await loop.run_in_executor(
                    None, _sync_decompress_and_render_map, *render_args
                )
            if map_info:
                map_info.cmin = geom[0]
                map_info.cmax = geom[1]
                map_info.rmin = geom[2]
                map_info.rmax = geom[3]
                map_info.scale = geom[4]
                map_info.mirror_x = mirror_x
                map_info.flip_y = flip_y
                map_info.image_width, map_info.image_height = map_info.rendered_size()

            self._cached_map_info[sn] = map_info
            if map_info and map_info.rooms:
                self._cached_rooms[sn] = map_info.rooms
            self._cached_render_by_sn[sn] = {
                "upload_id": upload_id,
                "bytes": png_bytes,
                "pose": list(robot_pose) if robot_pose else None,
                "is_active": is_active,
                "is_zc": is_zc,
                "path_len": path_len,
            }
            # Mirror onto scalar attributes for backwards-compatibility
            self._cached_upload_id = upload_id
            self._cached_map_bytes = png_bytes
            self._cached_robot_pose = list(robot_pose) if robot_pose else None
            self._cached_is_active = is_active
            self._cached_is_zone_cleaning = is_zc
            self._cached_path_len = path_len
            return png_bytes
        except Exception as err:
            _LOGGER.warning("Map decoding failed: %s", err)
            return dev_cache.get("bytes") if dev_cache else self._cached_map_bytes

    async def get_map_info(self, sn: str, product_key: str) -> BotslabMapInfo | None:
        """Return cached map geometry, fetching it if the cache is empty."""
        cached = self._cached_map_info.get(sn)
        if cached is not None:
            return cached
        await self.get_live_map(sn, product_key)
        return self._cached_map_info.get(sn)

    async def get_recorded_map_preview(
        self,
        sn: str,
        product_key: str,
        map_url: str,
        scale: int = 3,
    ) -> dict[str, Any]:
        """Download and render a lightweight PNG preview for a recorded/saved floor map.

        Uses in-memory TTL caching (15 min for valid previews, 10 min for expired 404 objects)
        so opening the floor selector never spams Aliyun OSS.
        """
        clean_url = str(map_url or "").strip()
        if not clean_url or self.is_legacy_360:
            return {"status": "unavailable", "image": None, "rooms": [], "room_count": 0}

        cache = getattr(self, "_map_preview_cache", None)
        if not isinstance(cache, dict):
            cache = {}
            self._map_preview_cache = cache

        cache_key = (sn, clean_url)
        now = time.monotonic()
        cached_entry = cache.get(cache_key)
        if cached_entry is not None:
            cached_ts, cached_payload = cached_entry
            ttl = 900.0 if cached_payload.get("status") == "ok" else 600.0
            if now - cached_ts < ttl:
                return dict(cached_payload)

        def _lookup_signed() -> str | None:
            now_ts = time.time()
            dev_signs = self._cached_s3_signs_by_sn.get(sn) or {}
            cand = dev_signs.get(clean_url) or self.cached_s3_signs.get(clean_url)
            if cand and _is_signed_url_expired(cand, now_ts):
                self._evict_s3_sign(clean_url)
                return None
            return cand

        signed = _lookup_signed()
        if not signed:
            try:
                await self.get_property_extended(sn, product_key)
                signed = _lookup_signed()
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Failed refreshing s3_signs for preview %s: %s", sn, err)

        if not signed:
            return {"status": "unavailable", "image": None, "rooms": [], "room_count": 0}

        raw_doc: Any = None
        http_status: int | None = None
        for attempt in range(2):
            try:
                async with self.session.get(
                    signed, timeout=aiohttp.ClientTimeout(total=REQUEST_TIMEOUT)
                ) as resp:
                    http_status = resp.status
                    if resp.status in (200, 206):
                        raw_doc = await resp.json(content_type=None)
                        break
                    if resp.status in (404, 410):
                        result = {
                            "status": "expired",
                            "image": None,
                            "rooms": [],
                            "room_count": 0,
                        }
                        cache[cache_key] = (time.monotonic(), result)
                        return dict(result)
                    if resp.status in (401, 403):
                        self._evict_s3_sign(clean_url)
                        if attempt == 0:
                            await self.get_property_extended(sn, product_key)
                            signed = _lookup_signed()
                            if not signed:
                                break
                            continue
                    break
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Recorded map preview fetch failed for %s: %s", clean_url, err)
                break

        doc = _unwrap_map_document(raw_doc)
        if not doc:
            _LOGGER.debug(
                "Recorded map preview unavailable for %s (status=%s)", clean_url, http_status
            )
            return {"status": "unavailable", "image": None, "rooms": [], "room_count": 0}

        try:
            map_info = self._build_map_info(doc)
            width = int(doc["width"])
            height = int(doc["height"])
            res_val = map_info.resolution if map_info else 0.05
            xmin_val = map_info.x_min if map_info else 0.0
            ymin_val = map_info.y_min if map_info else 0.0
            rooms_val = map_info.rooms if map_info else []
            nogo_val = map_info.no_go_zones if map_info else []
            dock_val = map_info.dock_position if map_info else None
            carpets_val = map_info.carpets if map_info else []

            render_args = (
                doc["map"],
                width,
                height,
                res_val,
                xmin_val,
                ymin_val,
                rooms_val,
                nogo_val,
                [],
                dock_val,
                None,
                None,
                carpets_val,
                max(2, min(int(scale), 4)),
                False,
            )
            if getattr(self, "hass", None) is not None:
                png_bytes, _ = await self.hass.async_add_executor_job(
                    _sync_decompress_and_render_map, *render_args
                )
            else:
                loop = asyncio.get_running_loop()
                png_bytes, _ = await loop.run_in_executor(
                    None, _sync_decompress_and_render_map, *render_args
                )

            room_names = [r.name for r in rooms_val if r.name]
            data_uri = f"data:image/png;base64,{base64.b64encode(png_bytes).decode('ascii')}"
            result = {
                "status": "ok",
                "image": data_uri,
                "rooms": room_names,
                "room_count": len(room_names),
            }
            cache[cache_key] = (time.monotonic(), result)
            return dict(result)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Recorded map preview render failed for %s: %s", clean_url, err)
            return {"status": "unavailable", "image": None, "rooms": [], "room_count": 0}

    async def invoke_sync(
        self,
        sn: str,
        product_key: str,
        action: str,
        params: dict[str, Any],
        *,
        raise_on_error: bool = True,
    ) -> dict[str, Any]:
        """Invoke synchronous device action with unified retry and error validation."""
        url = f"{self.base_url}/v1/iot/device/invoke_service"
        body = {
            "product_key": product_key,
            "device_name": sn,
            "identifier": action,
            "input": json.dumps(params, separators=(",", ":")),
        }
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            q = self._base_query(ts, nonce, sig)
            data = await self._request_json_with_retry(
                "post",
                url,
                operation=f"invoke_sync {action}",
                params=q,
                headers=self._headers("application/x-www-form-urlencoded"),
                data=body,
            )

            code = data.get("code")
            if code in AUTH_EXPIRED_CODES:
                if attempt == 0 and self.q and self.t:
                    await self._handle_auth_retry(failed_sid=used_sid)
                    continue
                raise BotslabAuthError(f"Auth expired: code {code}")
            if raise_on_error:
                try:
                    return _raise_on_error_no(data, action)
                except BotslabCommandError as cmd_err:
                    setattr(cmd_err, "response", data)
                    raise
            return data
        return {}

    async def set_desired_property(
        self, sn: str, product_key: str, identifier: str, value: Any
    ) -> dict[str, Any]:
        """Set desired property on device shadow."""
        url = f"{self.base_url}/v1/iot/device/set_desired_property"
        body = {
            "product_key": product_key,
            "device_name": sn,
            "items": json.dumps({identifier: value}, separators=(",", ":")),
        }
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            q = self._base_query(ts, nonce, sig)
            try:
                data = await self._request_json_with_retry(
                    "post",
                    url,
                    operation=f"set_desired_property {identifier}",
                    params=q,
                    headers=self._headers("application/x-www-form-urlencoded"),
                    data=body,
                )
                code = data.get("code")
                if code in AUTH_EXPIRED_CODES:
                    if attempt == 0 and self.q and self.t:
                        await self._handle_auth_retry(failed_sid=used_sid)
                        continue
                    raise BotslabAuthError(f"Auth expired: code {code}")
                if code != 0:
                    raise BotslabCommandError(
                        f"set_desired_property {identifier} failed: code {code} {data.get('msg')}"
                    )
                return data
            except (BotslabAuthError, BotslabCommandError):
                raise
            except Exception as err:
                _LOGGER.error(
                    "Failed to set desired property %s=%s on %s: %s",
                    identifier,
                    value,
                    sn,
                    err,
                )
                raise
        return {}

    async def invoke_async(
        self,
        sn: str,
        product_key: str,
        action: str,
        params: dict[str, Any],
        *,
        raise_on_error: bool = True,
    ) -> dict[str, Any]:
        """Invoke asynchronous device action with unified retry and error validation."""
        url = f"{self.base_url}/v1/iot/device/invoke_service_async"
        body = {
            "product_key": product_key,
            "device_name": sn,
            "identifier": action,
            "input": json.dumps(params, separators=(",", ":")),
        }
        for attempt in range(2):
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            q = self._base_query(ts, nonce, sig)
            data = await self._request_json_with_retry(
                "post",
                url,
                operation=f"invoke_async {action}",
                params=q,
                headers=self._headers("application/x-www-form-urlencoded"),
                data=body,
            )

            code = data.get("code")
            if code in AUTH_EXPIRED_CODES:
                if attempt == 0 and self.q and self.t:
                    await self._handle_auth_retry(failed_sid=used_sid)
                    continue
                raise BotslabAuthError(f"Auth expired: code {code}")
            if raise_on_error:
                try:
                    return _raise_on_error_no(data, action)
                except BotslabCommandError as cmd_err:
                    setattr(cmd_err, "response", data)
                    raise
            return data
        return {}

    async def wait_async_reply(self, request_id: str, timeout: int = 12) -> bool:
        """Wait for asynchronous command confirmation. Re-signs on every poll iteration."""
        url = f"{self.base_url}/v1/iot/device/invoke_service_reply"
        deadline = time.monotonic() + max(0.1, float(timeout))
        auth_retried = False
        while time.monotonic() < deadline:
            used_sid = self.sid
            ts, nonce, sig = self._sign()
            q = self._base_query(ts, nonce, sig)
            q["request_id"] = request_id
            try:
                data = await self._request_json_with_retry(
                    "get",
                    url,
                    operation="wait_async_reply",
                    total_timeout=min(5.0, max(1.0, deadline - time.monotonic())),
                    request_timeout=5.0,
                    params=q,
                    headers=self._headers(),
                )
                code = data.get("code")
                if code in AUTH_EXPIRED_CODES:
                    if not auth_retried and self.q and self.t:
                        auth_retried = True
                        await self._handle_auth_retry(failed_sid=used_sid)
                        continue
                    raise BotslabAuthError(f"Auth expired while waiting for reply: code {code}")
                if code == 0:
                    inner_data = data.get("data")
                    res_str = inner_data.get("result", "") if isinstance(inner_data, dict) else ""
                    if isinstance(res_str, str) and res_str:
                        try:
                            res_obj = json.loads(res_str)
                            if isinstance(res_obj, dict) and res_obj.get("ErrorNO", 0) != 0:
                                _LOGGER.warning("Async reply ErrorNO=%s: %s", res_obj.get("ErrorNO"), res_str)
                                return False
                        except (ValueError, TypeError):
                            pass
                    return True
                if code == 202016:
                    pass
                else:
                    _LOGGER.debug("wait_async_reply status code=%s: %s", code, data.get("msg"))
            except BotslabAuthError:
                raise
            except Exception as err:
                _LOGGER.debug("wait_async_reply error: %s", err)
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            await asyncio.sleep(min(1.0, remaining))
        return False

    async def start_clean(self, sn: str, product_key: str) -> None:
        """Start full/default cleaning operation."""
        await self.invoke_sync(sn, product_key, "StartDefaultClean", {"CleanTimes": 1})

    async def pause_clean(self, sn: str, product_key: str) -> None:
        """Pause current cleaning operation."""
        await self.invoke_sync(sn, product_key, "PauseRobot", {"TargetAction": 0})

    async def stop_clean(self, sn: str, product_key: str) -> None:
        """Stop current cleaning operation and return to dock."""
        await self.return_to_dock(sn, product_key)

    async def resume_clean(self, sn: str, product_key: str) -> None:
        """Resume cleaning from pause."""
        await self.invoke_sync(sn, product_key, "ResumeWork", {})

    async def return_to_dock(self, sn: str, product_key: str) -> None:
        """Send robot back to charging dock."""
        await self.invoke_sync(sn, product_key, "ReturnChargeBase", {})

    async def locate(self, sn: str, product_key: str) -> None:
        """Play sound on robot to locate it."""
        await self.invoke_sync(sn, product_key, "SeekRobot", {})

    async def set_fan_speed(self, sn: str, product_key: str, fan_speed: str) -> None:
        """Set vacuum suction power."""
        mode = FAN_SPEED_TO_MODE.get(fan_speed, 2)
        level = FAN_SPEED_TO_LEVEL.get(fan_speed, max(0, mode - 1))
        try:
            await self.invoke_sync(
                sn, product_key, "SetSuctionPowLevelWithMode", {"Mode": 0, "Level": level}
            )
        except Exception as err:
            _LOGGER.debug(
                "SetSuctionPowLevelWithMode failed (%s), falling back to SetSuctionPowLevel",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetSuctionPowLevel", {"SuctionPowLevel": mode})

    async def reset_consumable(self, sn: str, product_key: str, consumable: str) -> None:
        """Reset consumable life counter."""
        c_norm = str(consumable).lower().strip()
        if c_norm in ("sensor", "sensors", "sensor_clean", "sensor_dirtiness", "sensor_life"):
            canonical = "sensor"
            code_int = 0
            tsl_fallbacks = ["ResetSensorCleanLife", "ResetSensorLife"]
        elif c_norm in ("side_brush", "sidebrush", "edge_brush", "side_brush_life"):
            canonical = "side_brush"
            code_int = 1
            tsl_fallbacks = ["ResetSideBrushLife"]
        elif c_norm in ("filter", "hepa", "filter_life"):
            canonical = "filter"
            code_int = 2
            tsl_fallbacks = ["ResetFilterLife"]
        elif c_norm in ("main_brush", "mainbrush", "roll_brush", "brush", "main_brush_life"):
            canonical = "main_brush"
            code_int = 3
            tsl_fallbacks = ["ResetRollBrushLife", "ResetMainBrushLife"]
        else:
            canonical = c_norm
            code_int = -1
            tsl_fallbacks = []

        # 1. Primary Modern Botslab Protocol: ResetConsumablesLife service with Consumable enum
        if code_int >= 0:
            try:
                res = await self.invoke_sync(
                    sn, product_key, "ResetConsumablesLife", {"Consumable": code_int}
                )
                code = res.get("code") if isinstance(res, dict) else None
                if code in (0, "0"):
                    _LOGGER.info(
                        "Successfully reset consumable %s (code %d) on %s via ResetConsumablesLife",
                        canonical,
                        code_int,
                        sn,
                    )
                    return
                _LOGGER.debug(
                    "ResetConsumablesLife returned code %s for %s, trying fallbacks",
                    code,
                    canonical,
                )
            except Exception as err:
                _LOGGER.debug("ResetConsumablesLife exception for %s: %s", canonical, err)

        # 2. Fallback to model-specific individual TSL actions if ResetConsumablesLife is not available
        success = False
        last_error: Exception | None = None
        for action in tsl_fallbacks:
            try:
                res = await self.invoke_sync(sn, product_key, action, {})
                code = res.get("code") if isinstance(res, dict) else None
                data = res.get("data") if isinstance(res, dict) and isinstance(res.get("data"), dict) else {}
                errmsg = str(data.get("errmsg", ""))
                if code in (0, "0") and "does not exist" not in errmsg:
                    _LOGGER.info(
                        "Reset consumable %s on %s via fallback %s", canonical, sn, action
                    )
                    success = True
                    break
            except Exception as err:
                last_error = err
                continue

        if not success and (code_int < 0 or last_error is not None):
            raise BotslabCommandError(
                f"Reset consumable {canonical} failed: {last_error or 'unsupported consumable'}"
            )

    async def get_firmware_version(self, sn: str, product_key: str) -> str:
        """Fetch firmware version from Botslab OTA check."""
        if self.session is None or getattr(self.session, "closed", False):
            return "-"

        ts, nonce, sig = self._sign()
        url = f"{self.base_url}{EP_OTA_CHECK}"
        params = self._base_query(ts, nonce, sig)
        body = {
            "product_key": product_key,
            "device_name": sn,
            "group_identifier": "all_group",
            "show_upgrading_info": "2",
        }

        try:
            data = await self._request_json_with_retry(
                "post",
                url,
                operation="get_firmware_version",
                params=params,
                headers=self._headers("application/x-www-form-urlencoded"),
                data=body,
            )
            if (
                isinstance(data, dict)
                and data.get("code") == 0
                and isinstance(data.get("data"), list)
                and data["data"]
            ):
                return str(data["data"][0].get("current_version") or "-")
        except Exception as err:
            _LOGGER.debug("Failed to fetch firmware version for %s: %s", sn, err)

        return "-"

    async def clean_rooms(
        self,
        sn: str,
        product_key: str,
        room_ids: list[str],
        repeat_times: int = 1,
        fan_speed: str | None = None,
        water_level: str | None = None,
        rooms_config: dict[int | str, dict[str, Any]] | list[dict[str, Any]] | None = None,
        auto_order: bool = False,
    ) -> None:
        """Clean specific room(s) by ID via StartCleanInAreas."""
        if fan_speed:
            await self.set_fan_speed(sn, product_key, fan_speed)
        if water_level:
            await self.set_water_level(sn, product_key, water_level)

        try:
            res_sync = await self.invoke_async(
                sn, product_key, "StartSyncMapPkgToOss", {"SyncDuration": 60}
            )
            data_dict = (res_sync or {}).get("data")
            req_sync = data_dict.get("request_id") if isinstance(data_dict, dict) else None
            if req_sync:
                await self.wait_async_reply(req_sync, timeout=5)
            await asyncio.sleep(0.5)
        except Exception as sync_err:
            _LOGGER.debug("StartSyncMapPkgToOss handshake skipped/failed for %s: %s", sn, sync_err)

        map_json, props = await self.get_map_json(sn, product_key)
        if not map_json:
            raise BotslabApiError("Cannot clean rooms: current map could not be downloaded")

        raw_oss = props.get("MapPkgOssInfo")
        oss_info = json.loads(raw_oss) if isinstance(raw_oss, str) else (raw_oss or {})
        raw_map_id = (
            oss_info.get("MapID")
            or props.get("MapID")
            or map_json.get("mapId")
            or map_json.get("MapID")
        )
        if raw_map_id is None:
            raise BotslabApiError("Cannot clean rooms: active MapID is unavailable")
        try:
            map_id = int(raw_map_id)
        except (ValueError, TypeError) as err:
            raise BotslabApiError(f"Cannot clean rooms: invalid MapID {raw_map_id!r}") from err
        session_clean_id = (
            oss_info.get("CleanID")
            or map_json.get("CleanID")
            or map_json.get("cleanId")
        )
        clean_id = str(session_clean_id) if session_clean_id else f"{sn}-{int(time.time())}"

        sa = map_json.get("smartArea") or {}
        room_list = copy.deepcopy(sa.get("value", []))
        if not room_list:
            room_list = copy.deepcopy(map_json.get("value", []))

        int_room_ids: list[int] = []
        str_room_ids: set[str] = set()
        for r in room_ids:
            s = str(r).strip()
            if s and s not in str_room_ids:
                str_room_ids.add(s)
                try:
                    rid = int(s)
                    if rid not in int_room_ids:
                        int_room_ids.append(rid)
                except (ValueError, TypeError):
                    pass

        if not int_room_ids and not str_room_ids:
            raise BotslabApiError(f"No valid room IDs found in input: {room_ids}")

        try:
            repeat_times_int = max(1, int(repeat_times or 1))
        except (ValueError, TypeError):
            repeat_times_int = 1

        _LOGGER.info(
            "Starting clean_rooms on %s (map_id=%s, target_rooms=%s, repeats=%d, speed=%s, water=%s)",
            sn,
            map_id,
            int_room_ids,
            repeat_times_int,
            fan_speed,
            water_level,
        )

        norm_room_cfg: dict[str, dict[str, Any]] = {}
        if isinstance(rooms_config, dict):
            for k, v in rooms_config.items():
                if isinstance(v, dict):
                    norm_room_cfg[str(k).strip()] = v
        elif isinstance(rooms_config, list):
            for item in rooms_config:
                if isinstance(item, dict):
                    rid_key = str(item.get("room_id", item.get("id", ""))).strip()
                    if rid_key:
                        norm_room_cfg[rid_key] = item

        selected_repeats: list[int] = []
        for r in room_list:
            rid = r.get("id")
            str_rid = str(rid).strip() if rid is not None else ""
            if rid in int_room_ids or str_rid in str_room_ids:
                rcfg = norm_room_cfg.get(str_rid, {})
                raw_r_repeats = rcfg.get("repeat_times")
                try:
                    r_repeats = max(1, int(raw_r_repeats)) if raw_r_repeats is not None else repeat_times_int
                except (ValueError, TypeError):
                    r_repeats = repeat_times_int
                selected_repeats.append(r_repeats)
                r_speed = rcfg.get("fan_speed", fan_speed)
                r_water = rcfg.get("water_level", water_level)

                r["active"] = "normal"
                r["cleanTimes"] = r_repeats
                if r_speed:
                    r["windMode"] = FAN_SPEEDS_HA_TO_360.get(str(r_speed).lower(), "auto")
                if r_water is not None:
                    if isinstance(r_water, int):
                        r["waterPump"] = r_water
                    elif str(r_water).lower() in WATER_LEVEL_TO_INT:
                        r["waterPump"] = WATER_LEVEL_TO_INT[str(r_water).lower()]
            else:
                r["active"] = None

        global_clean_times = repeat_times_int
        if global_clean_times == 1 and selected_repeats and len(set(selected_repeats)) == 1:
            global_clean_times = selected_repeats[0]

        sweep_payload = {
            "mapId": map_id,
            "value": room_list,
            "activeIds": int_room_ids,
            "areaCleanActiveId": None,
            "autoOrder": bool(auto_order),
            "cleanTimes": global_clean_times,
            "isAttrOn": 1,
        }

        policies: list[dict[str, Any]] = []
        for idx, rid in enumerate(int_room_ids, start=1):
            str_rid = str(rid)
            rcfg = norm_room_cfg.get(str_rid, {})
            raw_r_repeats = rcfg.get("repeat_times")
            try:
                r_repeats = max(1, int(raw_r_repeats)) if raw_r_repeats is not None else repeat_times_int
            except (ValueError, TypeError):
                r_repeats = repeat_times_int
            r_speed = rcfg.get("fan_speed", fan_speed)
            r_noisy = (
                FAN_SPEEDS_HA_TO_360.get(str(r_speed).lower(), "auto")
                if r_speed
                else "auto"
            )
            policies.append(
                {
                    "workNoisy": r_noisy,
                    "active": False,
                    "unlock": False,
                    "period": [],
                    "smartAreaIds": [rid],
                    "cleanWater": None,
                    "index": None,
                    "cleanWorkType": None,
                    "cleanTimeType": None,
                    "cleanTimeTypeCustomStr": None,
                    "strWorkMode": None,
                    "strSweepType": None,
                    "cleaningPreference": None,
                    "hour": None,
                    "minute": None,
                    "endHour": None,
                    "endMinute": None,
                    "isMorning": None,
                    "isNotDisturb": None,
                    "isTomorrow": None,
                    "isSelectCleanTime": None,
                    "cleanMode": 0,
                    "priority": idx,
                    "orderClean": not auto_order,
                    "endTime": 28800,
                    "mapId": map_id,
                    "cleanAreas": [],
                    "activeIdAttr": None,
                    "cleanTimes": r_repeats,
                    "startTime": 79200,
                    "alternateStartTime": 79200,
                    "isAttrOn": None,
                    "msgID": None,
                }
            )

        policy = {
            "value": policies,
            "timeZone": 3.0,
            "appendMode": False,
        }

        try:
            res_policy = await self.invoke_async(
                sn,
                product_key,
                "SetCleanPolicyList",
                {"CleanPolicyList": json.dumps(policy, separators=(",", ":"))},
            )
            d_policy = res_policy.get("data") if isinstance(res_policy, dict) else None
            policy_req = d_policy.get("request_id") if isinstance(d_policy, dict) else None
            if policy_req:
                await self.wait_async_reply(policy_req, timeout=3)
        except Exception as policy_err:
            _LOGGER.debug("SetCleanPolicyList error for %s: %s", sn, policy_err)

        try:
            upload_info = await self.get_upload_config(sn, product_key)
            if not upload_info:
                raise BotslabApiError("Cannot clean rooms: OSS upload config unavailable")

            uploaded_url = await self._upload_to_oss(upload_info, sweep_payload)
            if not uploaded_url:
                raise BotslabApiError("Cannot clean rooms: OSS upload failed")

            await asyncio.sleep(1)
            _LOGGER.debug("Sending StartCleanInAreas for %s with map %s, url: %s", sn, map_id, uploaded_url)
            res = await self.invoke_async(
                sn,
                product_key,
                "StartCleanInAreas",
                {
                    "MapID": map_id,
                    "CleanID": clean_id,
                    "Url": uploaded_url,
                },
            )
            d_start = res.get("data") if isinstance(res, dict) else None
            req_id = d_start.get("request_id") if isinstance(d_start, dict) else None
            if req_id:
                reply_ok = await self.wait_async_reply(req_id, timeout=10)
                _LOGGER.debug("StartCleanInAreas reply for %s: ok=%s", sn, reply_ok)
                if not reply_ok:
                    raise BotslabCommandError(
                        f"StartCleanInAreas rejected by robot {sn} (ErrorNO=-1 or timeout)"
                    )
            _LOGGER.info("Room cleaning started successfully on %s for rooms %s", sn, int_room_ids)
        except Exception as err:
            _LOGGER.error(
                "StartCleanInAreas failed for %s (%s). No fallback available.",
                sn,
                err,
            )
            raise

    async def clean_zone(
        self,
        sn: str,
        product_key: str,
        zones: list[list[float]],
        repeat_times: int = 1,
        fan_speed: str | None = None,
        water_level: str | None = None,
    ) -> None:
        """Clean custom rectangular zone(s) via SetZones and StartCleanInZones."""
        valid_zones: list[list[int]] = []
        for z in (zones or []):
            if isinstance(z, (list, tuple)) and len(z) >= 4:
                x1, x2 = int(round(min(float(z[0]), float(z[2])))), int(round(max(float(z[0]), float(z[2]))))
                y1, y2 = int(round(min(float(z[1]), float(z[3])))), int(round(max(float(z[1]), float(z[3]))))
                if x1 != x2 and y1 != y2:
                    valid_zones.append([x1, y1, x2, y2])
        if not valid_zones:
            # Safety guard: StartCleanInZones does not validate the zone list and starts a
            # full cleaning run when it is empty.  Never send it without real zones.
            raise BotslabCommandError(
                "Cannot start zone cleaning: no valid zones were provided"
            )
        if fan_speed:
            await self.set_fan_speed(sn, product_key, fan_speed)
        if water_level:
            await self.set_water_level(sn, product_key, water_level)

        props, _ = await self.get_property_extended(sn, product_key)
        raw_oss = props.get("MapPkgOssInfo")
        oss_info = json.loads(raw_oss) if isinstance(raw_oss, str) else (raw_oss or {})
        cached_info = self.get_cached_map_info(sn)
        raw_map_id = (
            oss_info.get("MapID")
            or props.get("MapID")
            or (cached_info.map_id if cached_info else None)
            or 0
        )
        try:
            map_id = int(raw_map_id)
        except (ValueError, TypeError):
            map_id = 0
        if map_id <= 0:
            raise BotslabCommandError(
                "Cannot start zone cleaning: active map ID is unknown"
            )

        try:
            repeats = max(1, int(repeat_times or 1))
        except (ValueError, TypeError):
            repeats = 1

        wp = WATER_LEVEL_TO_INT.get(str(water_level).lower(), 0) if water_level else 0
        wind_mode = (
            FAN_SPEEDS_HA_TO_360.get(str(fan_speed).lower(), "auto")
            if fan_speed
            else "auto"
        )
        zone_active = AREA_ACTIVE_DEPTH if repeats >= 2 else AREA_ACTIVE_NORMAL
        zone_objs = []
        for i, z in enumerate(valid_zones):
            x1, y1, x2, y2 = z[0], z[1], z[2], z[3]
            zone_objs.append({
                "name": f"rect{i+1}",
                "id": i + 1,
                "mode": "default",
                "active": zone_active,
                "forbidType": AREA_TYPE_ALL,
                "windMode": wind_mode,
                "cleanTimes": repeats,
                "waterPump": wp,
                "material": 0,
                "roomType": None,
                "vertexs": [[x2, y1], [x1, y1], [x1, y2], [x2, y2]],
                "radius": 0,
                "tag": f"tag{i}",
                "relativeRoom": -1,
            })

        active_ids = [z["id"] for z in zone_objs]

        # Preserve existing forbidden areas / virtual walls: they share the same area
        # list and would otherwise be deleted by this full-list write. Start their IDs
        # strictly after max(active_ids) so they never collide with activeIds.
        next_preserved_idx = len(zone_objs) + 1
        if cached_info is not None:
            for area in cached_info.no_go_zones or []:
                if not isinstance(area, dict):
                    continue
                mapped = _ha_zone_to_map_area(area, next_preserved_idx)
                if mapped is not None:
                    zone_objs.append(mapped)
                    next_preserved_idx += 1

        zones_payload = {
            "zones": zone_objs,
            "activeIds": active_ids,
            "cleanTimes": repeats,
            "isAttrOn": 1,
        }

        res = await self.invoke_async(
            sn,
            product_key,
            "SetZones",
            {
                "MapID": map_id,
                "ZonesList": json.dumps(zones_payload, separators=(",", ":")),
            },
        )
        d_zones = res.get("data") if isinstance(res, dict) else None
        req_id = d_zones.get("request_id") if isinstance(d_zones, dict) else None
        if req_id:
            reply_ok = await self.wait_async_reply(req_id, timeout=5)
            if not reply_ok:
                raise BotslabCommandError(
                    f"SetZones failed or timed out for {sn}; aborting StartCleanInZones"
                )

        await self.invoke_sync(sn, product_key, "StartCleanInZones", {})

    async def clear_cleaning_zones(
        self, sn: str, product_key: str, map_id: int | str
    ) -> dict[str, Any]:
        """Clear custom cleaning zones from the robot cloud state.

        Only cleaning zones are removed; forbidden areas and virtual walls are kept
        because they share the same area list and ``SetZones`` replaces it entirely.
        """
        preserved: list[dict[str, Any]] = []
        cached_info = self.get_cached_map_info(sn)
        if cached_info is not None:
            for area in cached_info.no_go_zones or []:
                if not isinstance(area, dict):
                    continue
                mapped = _ha_zone_to_map_area(area, len(preserved))
                if mapped is not None:
                    preserved.append(mapped)

        zones_payload = {
            "zones": preserved,
            "activeIds": [],
            "cleanTimes": 1,
            "isAttrOn": 0,
        }
        return await self.invoke_async(
            sn,
            product_key,
            "SetZones",
            {
                "MapID": int(map_id),
                "ZonesList": json.dumps(zones_payload, separators=(",", ":")),
            },
        )

    async def goto_target(self, sn: str, product_key: str, x: int, y: int) -> None:
        """Send robot to target point coordinates."""
        props, _ = await self.get_property_extended(sn, product_key)
        raw_oss = props.get("MapPkgOssInfo")
        oss_info = json.loads(raw_oss) if isinstance(raw_oss, str) else (raw_oss or {})
        cached_info = self.get_cached_map_info(sn)
        raw_map_id = (
            oss_info.get("MapID")
            or props.get("MapID")
            or (cached_info.map_id if cached_info else None)
            or 0
        )
        try:
            map_id = int(raw_map_id)
        except (ValueError, TypeError):
            map_id = 0
        if map_id <= 0:
            raise BotslabCommandError(
                "Cannot go to target location: active map ID is unknown"
            )
        await self.invoke_sync(
            sn, product_key, "SetTargetPos", {"MapID": map_id, "Pos_X": int(x), "Pos_Y": int(y)}
        )
        await asyncio.sleep(0.5)
        await self.invoke_sync(sn, product_key, "StartGotoTarget", {})

    async def set_water_level(self, sn: str, product_key: str, level: str | int) -> None:
        """Set pad wetness / water pump flow rate."""
        val = WATER_LEVEL_TO_INT.get(str(level).lower(), int(level) if str(level).isdigit() else 2)
        try:
            await self.set_desired_property(sn, product_key, "PadWetness", val)
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property PadWetness failed (%s), falling back to SetPadWetness",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetPadWetness", {"PadWetness": val})

    async def set_mop_mode(self, sn: str, product_key: str, mode: str | int) -> None:
        """Set mop mode switching (0: Vacuum & Mop, 1: Vacuum Only, 2: Mop Only)."""
        val = MOP_MODE_TO_INT.get(str(mode).lower(), int(mode) if str(mode).isdigit() else 0)
        try:
            await self.set_desired_property(sn, product_key, "MopModeSwitching", val)
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property MopModeSwitching failed (%s), falling back to SetMopModeSwitching",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetMopModeSwitching", {"MopModeSwitching": val})

    async def set_auto_boost(self, sn: str, product_key: str, state: bool) -> None:
        """Toggle carpet auto suction boost."""
        try:
            await self.set_desired_property(sn, product_key, "AutoBoost", bool(state))
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property AutoBoost failed (%s), falling back to SetAutoBoost",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetAutoBoost", {"AutoBoost": bool(state)})

    async def set_button_backlight(self, sn: str, product_key: str, state: bool) -> None:
        """Toggle physical button LED light."""
        try:
            await self.set_desired_property(sn, product_key, "ButtonBacklight", bool(state))
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property ButtonBacklight failed (%s), falling back to SetButtonBacklight",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetButtonBacklight", {"ButtonBacklight": bool(state)})

    async def set_collision_protection(self, sn: str, product_key: str, state: bool) -> None:
        """Toggle collision protection sensor sensitivity."""
        try:
            await self.set_desired_property(sn, product_key, "CollisionProtection", bool(state))
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property CollisionProtection failed (%s), falling back to SetCollisionProtection",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetCollisionProtection", {"CollisionProtection": bool(state)})

    async def set_volume_level(self, sn: str, product_key: str, volume: int) -> None:
        """Set speaker voice volume (0-100)."""
        vol = max(0, min(100, int(volume)))
        try:
            await self.set_desired_property(sn, product_key, "VolumeLevel", vol)
        except Exception as err:
            _LOGGER.debug(
                "set_desired_property VolumeLevel failed (%s), falling back to SetVolumeLevel",
                err,
            )
            await self.invoke_sync(sn, product_key, "SetVolumeLevel", {"VolumeLevel": vol})

    async def start_sync_map_to_oss(
        self, sn: str, product_key: str, sync_duration: int = 60
    ) -> dict[str, Any]:
        """Trigger vacuum firmware to stream fresh map packages to 1days OSS every 5s with safety timeout."""
        res = await self.invoke_async(
            sn, product_key, "StartSyncMapPkgToOss", {"SyncDuration": int(sync_duration)}
        )
        inner = res.get("data") if isinstance(res, dict) else None
        req_id = inner.get("request_id") if isinstance(inner, dict) else None
        if req_id:
            await self.wait_async_reply(req_id, timeout=5)
        return res or {}

    async def stop_sync_map_to_oss(self, sn: str, product_key: str) -> dict[str, Any]:
        """Stop rapid map streaming when cleaning ends."""
        res = await self.invoke_sync(sn, product_key, "StopSyncMapPkgToOss", {})
        return res or {}

    async def start_map_sync(
        self, sn: str, product_key: str, duration_s: int = 60
    ) -> dict[str, Any]:
        """Backwards-compatible alias for start_sync_map_to_oss."""
        return await self.start_sync_map_to_oss(sn, product_key, sync_duration=duration_s)

    async def stop_map_sync(self, sn: str, product_key: str) -> dict[str, Any]:
        """Backwards-compatible alias for stop_sync_map_to_oss."""
        return await self.stop_sync_map_to_oss(sn, product_key)

    async def set_no_go_zones(
        self,
        sn: str,
        product_key: str,
        map_id: int | str,
        places: list[dict[str, Any]],
    ) -> dict[str, Any]:
        """Replace the map areas (no-go / no-mop / virtual wall) via ``SetZones``.

        The robot keeps a single list of map areas; the service is a *full list* write -
        areas missing from ``places`` are removed from the robot.  An empty list clears
        every area.

        Note: the legacy ``SetFbdPlaces`` service is deliberately not used.  It still
        exists in the product DSL but the firmware silently ignores it (the cloud answers
        ``code 0`` without any ``ErrorNO`` and nothing is written to the map).
        """
        try:
            int_map_id = int(map_id)
        except (ValueError, TypeError):
            int_map_id = 0
        if int_map_id <= 0:
            raise BotslabCommandError(
                "Cannot write map areas: the current map id is unknown"
            )

        zones: list[dict[str, Any]] = []
        for idx, place in enumerate(places or []):
            area = _ha_zone_to_map_area(place, idx)
            if area is not None:
                zones.append(area)

        payload = {"zones": zones, "activeIds": []}
        res = await self.invoke_sync(
            sn,
            product_key,
            SERVICE_SET_ZONES,
            {
                "MapID": int_map_id,
                "ZonesList": json.dumps(payload, separators=(",", ":")),
            },
        )
        _raise_on_error_no(res, SERVICE_SET_ZONES)
        return res

    async def get_clean_track(
        self, sn: str, product_key: str, start_idx: int = 0
    ) -> dict[str, Any]:
        """Fetch one page of the live cleaning track."""
        res = await self.invoke_sync(
            sn,
            product_key,
            "GetCleanTrackWithPosIdx",
            {"StartPosIndex": int(start_idx)},
        )
        inner = res.get("data") if isinstance(res, dict) else None
        raw = (inner.get("result") if isinstance(inner, dict) else None) or (
            res.get("result") if isinstance(res, dict) else None
        )
        outer = json.loads(raw) if isinstance(raw, str) else (raw or {})
        tk = outer.get("Track", outer)
        return json.loads(tk) if isinstance(tk, str) else (tk or {})

    async def get_clean_track_all(
        self, sn: str, product_key: str, max_points: int = 20000
    ) -> list[list[int]]:
        """Paginate the cleaning track into a list of [x, y] coordinates (mm)."""
        pts: list[list[int]] = []
        idx = 0
        while len(pts) < max_points:
            try:
                tk = await self.get_clean_track(sn, product_key, idx)
            except Exception:
                break
            seg = tk.get("posArray") or tk.get("PosArray") or []
            if not seg:
                break
            pts.extend(seg)
            total = int(tk.get("totalPoints") or tk.get("TotalPoints") or len(pts))
            idx = len(pts)
            if idx >= total:
                break
        return pts

    # =========================================================================
    # New Modern Core Features: TSL DSL, Base Station, Carpets, Multi-Map, etc.
    # =========================================================================

    async def get_dsl(self, product_key: str) -> dict[str, Any]:
        """Query Thing Specification Language (TSL) DSL capability schema for product_key."""
        url = f"{self.base_url}{EP_GET_DSL}"
        ts, nonce, sig = self._sign()
        q = self._base_query(ts, nonce, sig)
        body = {"product_key": product_key}
        try:
            data = await self._request_json_with_retry(
                "post",
                url,
                operation="get_dsl",
                params=q,
                headers=self._headers("application/x-www-form-urlencoded"),
                data=body,
            )
            if isinstance(data, dict) and data.get("code") == 0:
                inner = data.get("data") or {}
                if isinstance(inner, str):
                    try:
                        inner = json.loads(inner)
                    except ValueError:
                        return {}
                if isinstance(inner, dict) and "dsl" in inner:
                    raw_dsl = inner.get("dsl")
                    if isinstance(raw_dsl, str):
                        try:
                            parsed_dsl = json.loads(raw_dsl)
                            if isinstance(parsed_dsl, dict):
                                return parsed_dsl
                        except ValueError:
                            pass
                    elif isinstance(raw_dsl, dict):
                        return raw_dsl
                return inner if isinstance(inner, dict) else {}
        except Exception as err:
            _LOGGER.debug("Failed to fetch TSL DSL schema for %s: %s", product_key, err)
        return {}

    # --- Base Station Controls ---
    async def start_dust_collection(self, sn: str, product_key: str) -> dict[str, Any]:
        """Trigger base station dust extraction cyclone."""
        return await self.invoke_sync(sn, product_key, SERVICE_START_IN_DUST, {})

    async def start_mop_wash(
        self, sn: str, product_key: str, wash_type: int = 0
    ) -> dict[str, Any]:
        """Trigger mop self-cleaning wash on dock (0: standard, 1: deep)."""
        return await self.invoke_sync(
            sn, product_key, SERVICE_START_MOP_WASH, {"washType": int(wash_type)}
        )

    async def stop_mop_wash(self, sn: str, product_key: str) -> dict[str, Any]:
        """Stop mop pad self-cleaning on dock."""
        return await self.invoke_sync(sn, product_key, SERVICE_STOP_MOP_WASH, {})

    async def start_mop_drying(
        self, sn: str, product_key: str, duration_minutes: int = 120
    ) -> dict[str, Any]:
        """Trigger mop pad air drying on dock."""
        return await self.invoke_sync(
            sn, product_key, SERVICE_START_MOP_DRY, {"dryTime": int(duration_minutes)}
        )

    async def stop_mop_drying(self, sn: str, product_key: str) -> dict[str, Any]:
        """Stop mop pad air drying on dock."""
        return await self.invoke_sync(sn, product_key, SERVICE_STOP_MOP_DRY, {})

    async def get_station_info(self, sn: str, product_key: str) -> dict[str, Any]:
        """Retrieve base station telemetry (station_status, tank levels, drying time)."""
        return await self.invoke_sync(sn, product_key, SERVICE_GET_STATION_INFO, {})

    # --- Hardware Switches & Features ---
    async def set_child_lock(self, sn: str, product_key: str, enabled: bool) -> None:
        """Toggle physical button child lock."""
        await self.set_desired_property(sn, product_key, PROP_CHILD_LOCK, bool(enabled))

    async def set_dnd(
        self,
        sn: str,
        product_key: str,
        enabled: bool,
        start: str = "22:00",
        end: str = "08:00",
    ) -> None:
        """Set Do Not Disturb (DND) quiet hours schedule."""
        await self.set_desired_property(
            sn,
            product_key,
            PROP_NOT_DISTURB,
            {"enabled": bool(enabled), "start": str(start), "end": str(end)},
        )

    async def set_carpet_mode(self, sn: str, product_key: str, mode: int) -> None:
        """Set carpet behavior (0: boost, 1: avoid while mopping, 2: ignore)."""
        await self.set_desired_property(sn, product_key, PROP_CARPET_MODE, int(mode))

    # --- Multi-Floor Maps ---
    async def get_multi_maps(self, sn: str, product_key: str) -> dict[str, Any]:
        """Retrieve list of saved multi-floor maps."""
        url = f"{self.base_url}{EP_USER_MULTI_MAP}"
        ts, nonce, sig = self._sign()
        q = self._base_query(ts, nonce, sig)
        body = {"product_key": product_key, "device_name": sn}
        try:
            data = await self._request_json_with_retry(
                "post",
                url,
                operation="get_multi_maps",
                params=q,
                headers=self._headers("application/x-www-form-urlencoded"),
                data=body,
            )
            if isinstance(data, dict) and data.get("code") == 0:
                inner = data.get("data") or {}
                if isinstance(inner, str):
                    try:
                        inner = json.loads(inner)
                    except ValueError:
                        return {}
                if isinstance(inner, dict) and "dsl" in inner:
                    raw_dsl = inner.get("dsl")
                    if isinstance(raw_dsl, str):
                        try:
                            parsed_dsl = json.loads(raw_dsl)
                            if isinstance(parsed_dsl, dict):
                                return parsed_dsl
                        except ValueError:
                            pass
                    elif isinstance(raw_dsl, dict):
                        return raw_dsl
                return inner if isinstance(inner, dict) else {}
        except Exception as err:
            _LOGGER.debug("Failed to fetch multi maps for %s: %s", sn, err)
        return {}

    async def switch_floor_map(
        self,
        sn: str,
        product_key: str,
        map_id: int | str,
        map_entry: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Switch active map to a saved floor."""
        async def _probe(action: str, params: dict[str, Any]) -> dict[str, Any]:
            try:
                return await self.invoke_sync(sn, product_key, action, params)
            except BotslabCommandError as err:
                resp = getattr(err, "response", None)
                if isinstance(resp, dict):
                    return resp
                raise

        clean_id_str = str(map_id).strip()
        # 1. Primary: Modern Botslab TSL RecoverRecordedMap with CleanID
        res = await _probe(SERVICE_RECOVER_RECORDED_MAP, {"CleanID": clean_id_str})
        if _response_succeeded(res):
            return res

        # 1b. If RecoverRecordedMap exists on this model and we have full recorded-map metadata
        # (RecoverBinUrl / BinFileMd5 / FileID / Url), retry with the full descriptor.
        if not _is_missing_dsl_service(res) and isinstance(map_entry, dict):
            full_payload: dict[str, Any] = {"CleanID": clean_id_str}
            if map_entry.get("recover_bin_url"):
                full_payload["RecoverBinUrl"] = str(map_entry["recover_bin_url"])
            if map_entry.get("bin_file_md5"):
                full_payload["BinFileMd5"] = str(map_entry["bin_file_md5"])
            if map_entry.get("url"):
                full_payload["Url"] = str(map_entry["url"])
            if map_entry.get("file_id"):
                full_payload["FileID"] = str(map_entry["file_id"])
            if len(full_payload) > 1:
                res_full = await _probe(SERVICE_RECOVER_RECORDED_MAP, full_payload)
                if _response_succeeded(res_full):
                    return res_full
                res = res_full

        # Parse numeric MapID if available (do NOT send bogus mapId=0 for string CleanIDs)
        try:
            int_map_id = int(clean_id_str)
        except (ValueError, TypeError):
            int_map_id = 0

        # 2. Try with integer mapId only when map_id is actually numeric and service exists
        if int_map_id > 0 and not _is_missing_dsl_service(res):
            res_map = await _probe(SERVICE_RECOVER_RECORDED_MAP, {"mapId": int_map_id})
            if _response_succeeded(res_map):
                return res_map

        # 3. Fallback to legacy SetFromMap only when numeric MapID is available
        if int_map_id > 0:
            res_legacy = await _probe(SERVICE_SET_FROM_MAP, {"MapID": int_map_id})
            if _response_succeeded(res_legacy):
                return res_legacy
            # Never mask the real RecoverRecordedMap error when SetFromMap does not exist on this model
            if not _is_missing_dsl_service(res_legacy):
                return _raise_on_error_no(res_legacy, "switch_floor_map")

        return _raise_on_error_no(res, "switch_floor_map")

    async def save_map(self, sn: str, product_key: str, name: str) -> dict[str, Any]:
        """Save current floor map."""
        return await self.invoke_sync(
            sn, product_key, SERVICE_SAVE_MAP, {"MapName": str(name)}
        )

    async def delete_map(
        self, sn: str, product_key: str, map_id: int | str
    ) -> dict[str, Any]:
        """Delete saved floor map."""
        async def _probe(action: str, params: dict[str, Any]) -> dict[str, Any]:
            try:
                return await self.invoke_sync(sn, product_key, action, params)
            except BotslabCommandError as err:
                resp = getattr(err, "response", None)
                if isinstance(resp, dict):
                    return resp
                raise

        clean_id_str = str(map_id).strip()
        # 1. Primary: Modern Botslab TSL DeleteRecordedMap with CleanID
        res = await _probe(SERVICE_DELETE_RECORDED_MAP, {"CleanID": clean_id_str})
        if _response_succeeded(res):
            return res

        try:
            int_map_id = int(clean_id_str)
        except (ValueError, TypeError):
            int_map_id = 0

        # 2. Try with integer mapId only when numeric and service exists
        if int_map_id > 0 and not _is_missing_dsl_service(res):
            res_map = await _probe(SERVICE_DELETE_RECORDED_MAP, {"mapId": int_map_id})
            if _response_succeeded(res_map):
                return res_map

        # 3. Fallback to legacy deleteMap only when numeric
        if int_map_id > 0:
            res_legacy = await _probe(SERVICE_DELETE_MAP, {"MapID": int_map_id})
            if _response_succeeded(res_legacy):
                return res_legacy
            if not _is_missing_dsl_service(res_legacy):
                return _raise_on_error_no(res_legacy, "delete_map")

        return _raise_on_error_no(res, "delete_map")

    async def rename_map(
        self, sn: str, product_key: str, map_id: int | str, name: str
    ) -> dict[str, Any]:
        """Rename a saved floor map."""
        clean_id_str = str(map_id).strip()
        return await self.invoke_sync(
            sn,
            product_key,
            SERVICE_RENAME_RECORDED_MAP,
            {"CleanID": clean_id_str, "name": str(name)},
        )

    # --- Custom Clean Sequencing ---
    async def start_custom_clean_sequencing(
        self,
        sn: str,
        product_key: str,
        clean_order: list[dict[str, Any]],
        kitchen_toilet_last: bool = True,
    ) -> dict[str, Any]:
        """Start custom clean in specified room order."""
        return await self.invoke_sync(
            sn,
            product_key,
            SERVICE_CUSTOM_CLEAN,
            {"cleanOrder": clean_order, "kitchenToiletLast": bool(kitchen_toilet_last)},
        )

    # --- Manual Remote Driving ---
    async def set_remote_control_mode(
        self, sn: str, product_key: str, active: bool
    ) -> dict[str, Any]:
        """Enter or exit manual driving mode."""
        return await self.invoke_sync(
            sn,
            product_key,
            SERVICE_REMOTE_CONTROL_MODE,
            {"status": 1 if active else 0},
        )

    async def send_remote_drive(
        self, sn: str, product_key: str, direction: int, speed: int = 250
    ) -> dict[str, Any]:
        """Send directional movement pulse (0: stop, 1: fwd, 2: left, 3: right, 4: back)."""
        return await self.invoke_sync(
            sn,
            product_key,
            SERVICE_SEND_REMOTE_CONTROL,
            {"direction": int(direction), "headwayValue": int(speed)},
        )
