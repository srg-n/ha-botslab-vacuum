"""Unit tests for dual-backend isolation (Modern Botslab vs Legacy 360),
S6 occupancy grid decoding, 2048px cap, network resilience, auth stop,
and privacy-safe diagnostics logging.

Designed to run under pytest as well as standalone ``python3``.
"""
from __future__ import annotations

import asyncio
import base64
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
import errno
import json
import logging
import socket
import struct
import sys
import types
import unittest
from unittest.mock import AsyncMock, MagicMock, patch
import zlib


def _install_minimal_stubs_if_needed() -> None:
    """Install lightweight stubs only when aiohttp/homeassistant are absent."""
    import importlib

    if "aiohttp" not in sys.modules:
        try:
            importlib.import_module("aiohttp")
        except ModuleNotFoundError:
            aiohttp_mod = types.ModuleType("aiohttp")

            class ClientError(Exception):
                pass

            class ClientConnectorError(ClientError):
                def __init__(self, os_error: OSError | None = None) -> None:
                    super().__init__(str(os_error) if os_error else "connector error")
                    self.os_error = os_error

            class ClientTimeout:
                def __init__(self, total: float | None = None) -> None:
                    self.total = total

            class ClientSession:
                pass

            class ClientWebSocketResponse:
                pass

            class WSMsgType:
                TEXT = 1
                BINARY = 2
                CLOSED = 8
                ERROR = 258

            class ServerDisconnectedError(ClientError):
                pass

            aiohttp_mod.ClientError = ClientError
            aiohttp_mod.ClientConnectorError = ClientConnectorError
            aiohttp_mod.ServerDisconnectedError = ServerDisconnectedError
            aiohttp_mod.ClientTimeout = ClientTimeout
            aiohttp_mod.ClientSession = ClientSession
            aiohttp_mod.ClientWebSocketResponse = ClientWebSocketResponse
            aiohttp_mod.WSMsgType = WSMsgType
            sys.modules["aiohttp"] = aiohttp_mod

    if "voluptuous" not in sys.modules:
        try:
            importlib.import_module("voluptuous")
        except ModuleNotFoundError:
            vol_mod = types.ModuleType("voluptuous")
            vol_mod.__getattr__ = lambda name: MagicMock()
            sys.modules["voluptuous"] = vol_mod

    if "homeassistant" not in sys.modules:
        try:
            importlib.import_module("homeassistant")
        except ModuleNotFoundError:
            import enum

            class _Finder:
                def find_spec(self, fullname, path, target=None):
                    if fullname.startswith("homeassistant"):
                        from importlib.machinery import ModuleSpec
                        return ModuleSpec(fullname, _Loader())
                    return None

            class _Loader:
                def create_module(self, spec):
                    m = types.ModuleType(spec.name)
                    m.__path__ = []
                    return m

                def exec_module(self, module):
                    module.__getattr__ = lambda name: MagicMock()

            sys.meta_path.insert(0, _Finder())

            import homeassistant.const as ha_const

            class Platform(str, enum.Enum):
                VACUUM = "vacuum"
                SENSOR = "sensor"
                BINARY_SENSOR = "binary_sensor"
                BUTTON = "button"
                SWITCH = "switch"
                SELECT = "select"
                NUMBER = "number"
                CAMERA = "camera"

            ha_const.Platform = Platform

            import homeassistant.exceptions as ha_exc

            class HomeAssistantError(Exception):
                pass

            class ConfigEntryAuthFailed(HomeAssistantError):
                pass

            class ConfigEntryNotReady(HomeAssistantError):
                pass

            ha_exc.HomeAssistantError = HomeAssistantError
            ha_exc.ConfigEntryAuthFailed = ConfigEntryAuthFailed
            ha_exc.ConfigEntryNotReady = ConfigEntryNotReady

            import homeassistant.helpers.update_coordinator as ha_coord

            class CoordinatorEntity:
                __class_getitem__ = classmethod(lambda cls, key: cls)

                def __init__(self, coordinator=None, *args, **kwargs):
                    self.coordinator = coordinator

            class DataUpdateCoordinator:
                __class_getitem__ = classmethod(lambda cls, key: cls)

                def __init__(self, hass, logger, *, config_entry=None, name=None, update_interval=None, **kwargs):
                    self.hass = hass
                    self.logger = logger
                    self.config_entry = config_entry
                    self.name = name
                    self.update_interval = update_interval
                    self.data = {}

            class UpdateFailed(Exception):
                pass

            ha_coord.CoordinatorEntity = CoordinatorEntity
            ha_coord.DataUpdateCoordinator = DataUpdateCoordinator
            ha_coord.UpdateFailed = UpdateFailed

            import homeassistant.components.camera as ha_cam

            class Camera:
                def __init__(self) -> None:
                    self._attr_is_streaming = False

            ha_cam.Camera = Camera

            import homeassistant.helpers.issue_registry as ha_ir

            class IssueSeverity(str, enum.Enum):
                ERROR = "error"
                WARNING = "warning"

            ha_ir.IssueSeverity = IssueSeverity
            ha_ir.async_create_issue = MagicMock()
            ha_ir.async_delete_issue = MagicMock()


_install_minimal_stubs_if_needed()

from custom_components.botslab_vacuum import map_util  # noqa: E402
from custom_components.botslab_vacuum.api import BotslabVacuumApi  # noqa: E402
from custom_components.botslab_vacuum.api_base import (  # noqa: E402
    classify_transport_error,
    parse_retry_after,
)
from custom_components.botslab_vacuum.camera import BotslabMapCamera  # noqa: E402
from custom_components.botslab_vacuum.const import (  # noqa: E402
    CONF_EMAIL,
    CONF_M2,
    CONF_PASSWORD,
    CONF_REGION,
    INFO_360_COMPOSITE,
    INFO_360_LOAD_DATA,
    INFO_360_MAP_INFO,
    MAP_MAX_SIDE_PX,
)
from custom_components.botslab_vacuum.api_botslab import (  # noqa: E402
    _ha_zone_to_map_area,
    _map_area_to_ha_zone,
)
from custom_components.botslab_vacuum.coordinator import (  # noqa: E402
    BotslabVacuumCoordinator,
    _DIAGNOSTIC_LOGGER,
    _log_api_error,
    _normalize_no_go_zone,
)
from custom_components.botslab_vacuum.exceptions import (  # noqa: E402
    BotslabAuthError,
    BotslabError,
)
from custom_components.botslab_vacuum.models import (  # noqa: E402
    BotslabMapInfo,
    BotslabVacuumDevice,
)
from custom_components.botslab_vacuum.qpush import decode_china_push  # noqa: E402


# ---------------------------------------------------------------- helpers
def _lz4_literal_only(data: bytes) -> bytes:
    """Encode arbitrary bytes as a valid single-sequence literal-only LZ4 block."""
    length = len(data)
    if length < 15:
        return bytes([length << 4]) + data
    out = bytearray([0xF0])
    remaining = length - 15
    while remaining >= 255:
        out.append(0xFF)
        remaining -= 255
    out.append(remaining)
    out += data
    return bytes(out)


def _decode_png_rgb(png_bytes: bytes) -> tuple[int, int, list[list[tuple[int, int, int]]]]:
    """Decode an uncompressed/zlib PNG (RGB or RGBA) with filter 0 using stdlib only."""
    assert png_bytes.startswith(b"\x89PNG\r\n\x1a\n")
    pos = 8
    width = height = color_type = 0
    idat = bytearray()
    while pos < len(png_bytes):
        chunk_len = struct.unpack(">I", png_bytes[pos : pos + 4])[0]
        ctype = png_bytes[pos + 4 : pos + 8]
        cdata = png_bytes[pos + 8 : pos + 8 + chunk_len]
        pos += 12 + chunk_len
        if ctype == b"IHDR":
            width, height, _bit_depth, color_type = struct.unpack(">IIBB", cdata[:10])
        elif ctype == b"IDAT":
            idat.extend(cdata)
        elif ctype == b"IEND":
            break
    raw = zlib.decompress(bytes(idat))
    bpp = 4 if color_type == 6 else 3
    stride = 1 + width * bpp
    rows: list[list[tuple[int, int, int]]] = []
    for y in range(height):
        row_start = y * stride
        assert raw[row_start] == 0
        row_pixels = []
        for x in range(width):
            p = row_start + 1 + x * bpp
            row_pixels.append((raw[p], raw[p + 1], raw[p + 2]))
        rows.append(row_pixels)
    return width, height, rows


class _MockResponse:
    """Async context manager mimicking aiohttp.ClientResponse."""

    def __init__(
        self,
        *,
        status: int = 200,
        json_data: dict | None = None,
        text_data: str | None = None,
        headers: dict[str, str] | None = None,
    ) -> None:
        self.status = status
        self._json_data = json_data
        self._text_data = text_data if text_data is not None else json.dumps(json_data or {})
        self.headers = headers or {}

    async def __aenter__(self):
        return self

    async def __aexit__(self, exc_type, exc, tb):
        return False

    async def text(self) -> str:
        return self._text_data

    async def json(self, content_type=None):
        if self._json_data is not None:
            return self._json_data
        return json.loads(self._text_data)


def _make_legacy_api(session: MagicMock | None = None) -> BotslabVacuumApi:
    sess = session or MagicMock()
    api = BotslabVacuumApi(
        session=sess,
        region="cn",
        q="qtok",
        t="ttok",
        m2="m" * 32,
    )
    api.sid = "legacy-sid"
    api.qid = "legacy-qid"
    api.push_alias = "legacy-alias"
    return api


def _make_modern_api(session: MagicMock | None = None) -> BotslabVacuumApi:
    sess = session or MagicMock()
    api = BotslabVacuumApi(
        session=sess,
        region="eu1",
        q="qtok",
        t="ttok",
        m2="m" * 32,
    )
    api.sid = "modern-sid"
    api.qid = "modern-qid"
    api.push_alias = "modern-alias"
    return api


# ---------------------------------------------------------------- 1. Map / LZ4 / S6
def test_normalize_base64_spaces_and_padding() -> None:
    """Space-mangled and unpadded base64 payloads decode cleanly."""
    payload = b"\xfb\xff\xfe\xfb\xff\xfe\x01"  # contains '+' in standard base64
    encoded = base64.b64encode(payload).decode("ascii")
    assert "+" in encoded
    mangled = encoded.replace("+", " ").rstrip("=")
    assert map_util.decode_base64_payload(mangled) == payload


def test_lz4_overlapping_match_copy_divmod() -> None:
    """Overlapping LZ4 match (offset < match_len) repeats pattern accurately."""
    # Sequence: 1 literal ('A'), offset=1, match_len nibble=15 + extra 1 => match_len = 4 + 15 + 1 = 20
    # Total output = 1 + 20 = 21 bytes of 'A'
    block = bytes([0x1F, 0x41, 0x01, 0x00, 0x01])
    assert map_util.decompress_lz4_block(block, 21) == b"A" * 21

    # 2-byte repeating pattern ('AB'), offset=2, match_len nibble=6 => 4 + 6 = 10 -> total 12 bytes
    block2 = bytes([0x26, 0x41, 0x42, 0x02, 0x00])
    assert map_util.decompress_lz4_block(block2, 12) == b"AB" * 6


def test_decode_lz4_map_grid_validation_and_bounds() -> None:
    """decode_lz4_map_grid enforces cell bounds, lz4_len check, and exact size."""
    grid = bytes([255, 0, 127, 255] * 4)
    compressed = _lz4_literal_only(grid)
    b64 = base64.b64encode(compressed).decode("ascii").replace("+", " ").rstrip("=")

    assert map_util.decode_lz4_map_grid(b64, 4, 4, lz4_len=len(compressed)) == grid
    # lz4_len mismatch rejected
    for kwargs in (
        {"width": 4, "height": 4, "lz4_len": len(compressed) + 1},
        {"width": 2000, "height": 1000},
        {"width": 0, "height": 4},
    ):
        try:
            map_util.decode_lz4_map_grid(b64, **kwargs)
            raise AssertionError(f"Expected ValueError for {kwargs}")
        except ValueError:
            pass


def test_pixel_encoding_and_orientation_isolation() -> None:
    """Modern Botslab and Legacy 360 use strictly isolated pixel semantics & axes."""
    # 4x3 grid:
    # row 0: [col0=FLOOR, col1=WALL, col2=UNKNOWN, col3=UNKNOWN]
    # Modern: floor=127, wall=0, unknown=255; mirror_x=False, flip_y=True
    modern_grid = bytearray([255] * (4 * 3))
    modern_grid[0] = 127  # (col=0, row=0) -> Modern bottom-left (x=0, y=2)
    modern_grid[1] = 0    # (col=1, row=0) -> Modern bottom (x=1, y=2)

    modern_png = map_util.render_map_png(
        4,
        3,
        bytes(modern_grid),
        pixel_encoding=map_util.PIXEL_ENCODING_MODERN,
        mirror_x=False,
        flip_y=True,
    )
    mw, mh, mrows = _decode_png_rgb(modern_png)
    assert (mw, mh) == (4, 3)
    assert mrows[2][0] == map_util.C_FLOOR[:3]
    assert mrows[2][1] == map_util.C_OBSTACLE[:3]
    assert mrows[2][2] == map_util.C_UNKNOWN[:3]
    assert mrows[0][3] == map_util.C_UNKNOWN[:3]

    # Legacy 360 S6: floor=255, wall=0, unknown=127; mirror_x=True, flip_y=False
    legacy_grid = bytearray([127] * (4 * 3))
    legacy_grid[0] = 255  # (col=0, row=0) -> Legacy top-right (x=3, y=0)
    legacy_grid[1] = 0    # (col=1, row=0) -> Legacy top (x=2, y=0)

    legacy_png = map_util.render_map_png(
        4,
        3,
        bytes(legacy_grid),
        pixel_encoding=map_util.PIXEL_ENCODING_LEGACY_360,
        mirror_x=True,
        flip_y=False,
    )
    lw, lh, lrows = _decode_png_rgb(legacy_png)
    assert (lw, lh) == (4, 3)
    assert lrows[0][3] == map_util.C_FLOOR[:3]
    assert lrows[0][2] == map_util.C_OBSTACLE[:3]
    assert lrows[0][1] == map_util.C_UNKNOWN[:3]
    assert lrows[2][0] == map_util.C_UNKNOWN[:3]


def test_map_info_legacy_360_orientation_and_calibration_roundtrip() -> None:
    """Legacy 360 (mirror_x=True, flip_y=False) and Modern (mirror_x=False, flip_y=True) calibrate accurately."""
    # Legacy S6 grid: 166x92, x_min=-4.0, y_min=-2.0, resolution=0.05
    legacy = BotslabMapInfo(
        width=166,
        height=92,
        x_min=-4.0,
        y_min=-2.0,
        resolution=0.05,
        cmin=10,
        cmax=150,
        rmin=5,
        rmax=85,
        scale=4.0,
        mirror_x=True,
        flip_y=False,
    )
    # Origin (x_min, y_min) corresponds to col=0, row=0 -> right side, top side
    px_origin, py_origin = legacy.robot_to_pixel(-4000.0, -2000.0)
    px_east, py_north = legacy.robot_to_pixel(-3000.0, -1000.0)
    # Increasing X moves LEFT (mirrored); increasing Y moves DOWN (row 0 at top)
    assert px_east < px_origin
    assert py_north > py_origin

    cal = legacy.calibration_points()
    assert len(cal) == 3
    for pt in cal:
        vx, vy = pt["vacuum"]["x"], pt["vacuum"]["y"]
        px, py = legacy.robot_to_pixel(vx, vy)
        assert abs(px - pt["map"]["x"]) < 1e-4
        assert abs(py - pt["map"]["y"]) < 1e-4

    # Modern Botslab non-regression
    modern = BotslabMapInfo(
        width=100,
        height=80,
        x_min=-2.0,
        y_min=-3.0,
        resolution=0.05,
        mirror_x=False,
        flip_y=True,
    )
    assert modern.robot_to_pixel(-2000.0, -3000.0) == (0.0, 80.0)
    for pt in modern.calibration_points():
        px, py = modern.robot_to_pixel(pt["vacuum"]["x"], pt["vacuum"]["y"])
        assert abs(px - pt["map"]["x"]) < 1e-4
        assert abs(py - pt["map"]["y"]) < 1e-4


def test_2048px_safe_max_side_cap() -> None:
    """Normal homes preserve 4x scale; oversized grids downscale safely to <= 2048px."""
    # Oversized 700x500 floor grid (700*4 = 2800 > 2048)
    w, h = 700, 500
    grid = bytes([255] * (w * h))
    png, crop_info = map_util.render_map_advanced(
        w,
        h,
        grid,
        0.05,
        -10.0,
        -8.0,
        scale=4,
        pixel_encoding=map_util.PIXEL_ENCODING_LEGACY_360,
        mirror_x=True,
        flip_y=False,
        max_side_px=MAP_MAX_SIDE_PX,
    )
    cmin, cmax, rmin, rmax, eff_scale = crop_info
    assert eff_scale < 4.0
    assert (cmax - cmin) * eff_scale <= MAP_MAX_SIDE_PX + 1
    assert (rmax - rmin) * eff_scale <= MAP_MAX_SIDE_PX + 1
    assert png.startswith(b"\x89PNG\r\n\x1a\n")

    # Verify fractional capped scale calibration math directly (e.g., 2048 / 700)
    capped_scale = MAP_MAX_SIDE_PX / float(w)
    info = BotslabMapInfo(
        width=w,
        height=h,
        x_min=-10.0,
        y_min=-8.0,
        resolution=0.05,
        cmin=0,
        cmax=w - 1,
        rmin=0,
        rmax=h - 1,
        scale=capped_scale,
        mirror_x=True,
        flip_y=False,
    )
    rw, rh = info.rendered_size()
    assert max(rw, rh) <= MAP_MAX_SIDE_PX
    for pt in info.calibration_points():
        px, py = info.robot_to_pixel(pt["vacuum"]["x"], pt["vacuum"]["y"])
        assert abs(px - pt["map"]["x"]) < 1e-3
        assert abs(py - pt["map"]["y"]) < 1e-3


def test_s6_map_info_payload_zero_rooms_and_strict_dock_validation() -> None:
    """S6 MapInfo with absent cleanId/smartArea and empty area=[] renders cleanly with 0 rooms."""
    width, height = 16, 12
    grid = bytearray([127] * (width * height))
    for r in range(2, 10):
        for c in range(2, 14):
            grid[r * width + c] = 255
    grid[2 * width + 2] = 0
    compressed = _lz4_literal_only(bytes(grid))
    b64_map = base64.b64encode(compressed).decode("ascii").replace("+", " ").rstrip("=")

    s6_doc = {
        "SN": "S6TEST0000000001",
        "AreaSettingId": 1,
        "mapId": 4242,
        "pathId": 99,
        "width": width,
        "height": height,
        "resolution": 0.05,
        "x_min": -0.4,
        "y_min": -0.3,
        "map": b64_map,
        "lz4_len": len(compressed),
        "base64_len": len(b64_map),
        "area": [],
        "chargeHandlePos": [100, 150],
        "chargeHandlePhi": 90,
        "chargeHandleState": "find",
    }

    api = _make_legacy_api()
    info = api._build_map_info(s6_doc)
    assert info.rooms == []
    assert info.map_id == "4242"
    assert info.dock_position == (100.0, 150.0)
    assert info.mirror_x is True
    assert info.flip_y is False

    modern_info = _make_modern_api()._build_map_info(s6_doc)
    assert modern_info.mirror_x is False
    assert modern_info.flip_y is True

    # Invalid chargeHandlePos (booleans, NaN, bad shape) must be ignored
    for bad_pos in ([True, 100], [float("nan"), 0], [100], ["bad", 2]):
        bad_doc = dict(s6_doc, chargeHandlePos=bad_pos)
        bad_info = api._build_map_info(bad_doc)
        assert bad_info.dock_position is None

    # End-to-end get_live_map on Legacy 360
    api.get_map_json = AsyncMock(return_value=(s6_doc, {}))
    png = asyncio.run(api.get_live_map("S6TEST0000000001", "legacy_360"))
    assert png is not None and png.startswith(b"\x89PNG\r\n\x1a\n")
    cached = api.get_cached_map_info("S6TEST0000000001")
    assert cached is not None
    assert cached.mirror_x is True
    assert cached.flip_y is False
    assert cached.rooms == []
    assert cached.image_width > 0 and cached.image_height > 0


# ---------------------------------------------------------------- 2. Legacy 360 push & 30000
def test_decode_china_push_preserves_push_data_url_and_json_string_data() -> None:
    """decode_china_push handles pushDataUrl envelopes and JSON-string inner data."""
    def _wrap_envelope(frame: dict) -> bytes:
        b64_frame = base64.b64encode(json.dumps(frame).encode("utf-8")).decode("ascii")
        return json.dumps({"encrypt": 0, "data": b64_frame}).encode("utf-8")

    env1 = _wrap_envelope(
        {
            "sn": "S6SN1",
            "data": {
                "infoType": INFO_360_MAP_INFO,
                "data": "",
                "pushDataUrl": "https://cdn.example.com/map/123",
            },
        }
    )
    res1 = decode_china_push(env1, "0123456789abcdef", allow_plaintext=True)
    assert res1 is not None
    sn1, status1 = res1
    assert sn1 == "S6SN1"
    assert status1.get("infoType") == INFO_360_MAP_INFO
    assert status1.get("pushDataUrl") == "https://cdn.example.com/map/123"

    env2 = _wrap_envelope(
        {
            "sn": "S6SN1",
            "data": {
                "infoType": INFO_360_COMPOSITE,
                "data": json.dumps(
                    {"cmds": [{"infoType": 20002, "data": {"mapId": 77, "width": 10, "height": 10, "map": "AA"}}]}
                ),
            },
        }
    )
    res2 = decode_china_push(env2, "0123456789abcdef", allow_plaintext=True)
    assert res2 is not None
    sn2, status2 = res2
    assert sn2 == "S6SN1"
    assert isinstance(status2, dict)
    assert "cmds" in status2


def test_resolve_legacy_map_push_variants_and_url_scheme_guard() -> None:
    """resolve_legacy_map_push extracts 20002, nested 30000 cmds, valid HTTPS URL, and blocks unsafe URLs."""
    session = MagicMock()
    fetched_map = {"mapId": 555, "width": 10, "height": 10, "map": "AAAA"}
    session.get = MagicMock(return_value=_MockResponse(status=200, json_data=fetched_map))
    api = _make_legacy_api(session)

    # Direct 20002
    direct = asyncio.run(
        api.resolve_legacy_map_push(
            {"sn": "S6", "infoType": "20002", "data": {"mapId": 11, "width": 8, "height": 8, "map": "AA"}}
        )
    )
    assert direct is not None and direct["mapId"] == 11

    # Composite 30000 nested cmds
    nested = asyncio.run(
        api.resolve_legacy_map_push(
            {
                "sn": "S6",
                "infoType": "30000",
                "data": {"cmds": [{"infoType": 20002, "data": {"mapId": 22, "width": 8, "height": 8, "map": "AA"}}]},
            }
        )
    )
    assert nested is not None and nested["mapId"] == 22

    # Valid https pushDataUrl on trusted 360 CDN host
    from_url = asyncio.run(
        api.resolve_legacy_map_push(
            {"sn": "S6", "infoType": "20002", "data": {}, "pushDataUrl": "https://cdn.360.cn/map.json"}
        )
    )
    assert from_url is not None and from_url["mapId"] == 555

    # Unsafe scheme / untrusted host rejected without calling session.get
    session.get.reset_mock()
    rejected = asyncio.run(
        api.resolve_legacy_map_push(
            {"sn": "S6", "infoType": "20002", "data": {}, "pushDataUrl": "file:///etc/passwd"}
        )
    )
    assert rejected is None
    session.get.assert_not_called()


def test_legacy_360_live_map_30000_request_and_zone_clean_map_id_priority() -> None:
    """request_legacy_live_map sends 30000 LOAD_DATA and _clean_zone_legacy_360 uses live mapId first."""
    api = _make_legacy_api()
    sent_cmds: list[tuple[str, str, dict]] = []

    async def fake_send_cmd(sn: str, info_type: str, data: dict) -> dict:
        sent_cmds.append((sn, info_type, data))
        if info_type == INFO_360_COMPOSITE and data == INFO_360_LOAD_DATA:
            api._legacy_live_maps[sn] = {"mapId": 9876, "width": 10, "height": 10, "map": "AA"}
            ev = api._legacy_map_events.get(sn)
            if ev is not None:
                ev.set()
        return {"errno": 0}

    api.send_legacy_360_cmd = fake_send_cmd  # type: ignore[method-assign]
    api.get_latest_clean_record = AsyncMock(return_value={"mapId": 1111})
    api._legacy_client.get_latest_clean_record = api.get_latest_clean_record

    res = asyncio.run(api.request_legacy_live_map("S6SN", wait_timeout=1.0))
    assert res is not None and res["mapId"] == 9876
    assert sent_cmds[0] == ("S6SN", INFO_360_COMPOSITE, INFO_360_LOAD_DATA)

    # start_map_sync on legacy_360 sends 30000 LOAD_DATA
    sent_cmds.clear()
    asyncio.run(api.start_map_sync("S6SN", "legacy_360"))
    assert sent_cmds[0] == ("S6SN", INFO_360_COMPOSITE, INFO_360_LOAD_DATA)

    # _clean_zone_legacy_360 uses live mapId 9876 without calling get_latest_clean_record
    sent_cmds.clear()
    asyncio.run(api._legacy_client._clean_zone_legacy_360("S6SN", [(0, 0, 1000, 1000)]))
    api.get_latest_clean_record.assert_not_awaited()
    assert sent_cmds[0][2]["cmds"][0]["data"]["mapId"] == 9876


# ---------------------------------------------------------------- 3. Network Resilience
def test_parse_retry_after_numeric_and_http_date() -> None:
    """parse_retry_after parses both integer seconds and HTTP-date headers."""
    assert parse_retry_after("45") == 45.0
    assert parse_retry_after("0") is None
    assert parse_retry_after("not-a-date") is None

    future = datetime.now(timezone.utc) + timedelta(seconds=30)
    parsed = parse_retry_after(format_datetime(future, usegmt=True))
    assert parsed is not None and 20.0 <= parsed <= 35.0


def test_transient_http_503_and_socket_retry_vs_permanent_500() -> None:
    """HTTP 503 and transient socket errors retry; HTTP 500 fails immediately."""
    session = MagicMock()
    calls = 0

    def post_503_then_ok(*args, **kwargs):
        nonlocal calls
        calls += 1
        if calls == 1:
            return _MockResponse(status=503, text_data="Service Unavailable")
        return _MockResponse(status=200, json_data={"errno": 0, "data": {"ok": True}})

    session.post = MagicMock(side_effect=post_503_then_ok)
    api = _make_modern_api(session)

    with patch("custom_components.botslab_vacuum.api_base.asyncio.sleep", new=AsyncMock()) as sleep_mock:
        res = asyncio.run(
            api._request_json_with_retry("POST", "https://example.test/api", operation="test_503")
        )
    assert res == {"errno": 0, "data": {"ok": True}}
    assert calls == 2
    sleep_mock.assert_awaited_once()

    # Permanent HTTP 500 must NOT retry
    calls_500 = 0

    def post_500(*args, **kwargs):
        nonlocal calls_500
        calls_500 += 1
        return _MockResponse(status=500, text_data="Internal Server Error")

    session.post = MagicMock(side_effect=post_500)
    with patch("custom_components.botslab_vacuum.api_base.asyncio.sleep", new=AsyncMock()) as sleep_mock:
        try:
            asyncio.run(
                api._request_json_with_retry("POST", "https://example.test/api", operation="test_500")
            )
            raise AssertionError("Expected BotslabError for HTTP 500")
        except BotslabError as err:
            assert err.status_code == 500
    assert calls_500 == 1
    sleep_mock.assert_not_awaited()

    # Transient socket ECONNRESET / gaierror retries and recovers
    assert classify_transport_error(OSError(errno.ECONNRESET, "reset"))[0] == "network_error"
    assert classify_transport_error(socket.gaierror(-3, "temp dns"))[0] == "dns_temporary"
    assert classify_transport_error(ValueError("bad"))[0] is None

    net_calls = 0

    def post_reset_then_ok(*args, **kwargs):
        nonlocal net_calls
        net_calls += 1
        if net_calls == 1:
            raise OSError(errno.ECONNRESET, "connection reset by peer")
        return _MockResponse(status=200, json_data={"code": 0})

    session.post = MagicMock(side_effect=post_reset_then_ok)
    with patch("custom_components.botslab_vacuum.api_base.asyncio.sleep", new=AsyncMock()):
        res2 = asyncio.run(
            api._request_json_with_retry("POST", "https://example.test/api", operation="test_reset")
        )
    assert res2 == {"code": 0}
    assert net_calls == 2


def test_http_429_retry_after_triggers_shared_client_cooldown() -> None:
    """HTTP 429 Retry-After triggers client-wide cooldown across both facade and legacy client."""
    session = MagicMock()
    session.post = MagicMock(
        return_value=_MockResponse(
            status=429,
            text_data="Too Many Requests",
            headers={"Retry-After": "120"},
        )
    )
    api = _make_legacy_api(session)

    # First call hits 429 with Retry-After=120 (exceeds retry budget -> immediate raise & cooldown set)
    try:
        asyncio.run(
            api._request_json_with_retry(
                "POST",
                "https://example.test/status",
                operation="status_poll",
                is_status_poll=True,
            )
        )
        raise AssertionError("Expected BotslabError on 429")
    except BotslabError as err:
        assert err.status_code == 429
        assert err.phase == "http"
        assert err.safe_message == "Cloud API returned an HTTP error"

    assert session.post.call_count == 1

    # Subsequent status poll via legacy client fails promptly with ZERO network traffic
    try:
        asyncio.run(
            api._legacy_client._request_json_with_retry(
                "POST",
                "https://example.test/status",
                operation="status_poll",
                is_status_poll=True,
            )
        )
        raise AssertionError("Expected cooldown BotslabError")
    except BotslabError as err:
        assert err.phase == "http-cooldown"
        assert err.safe_message == "Robot status request deferred by Retry-After"

    assert session.post.call_count == 1  # No network request made during cooldown


# ---------------------------------------------------------------- 4. Auth Stop & Safe Diagnostics
def test_auth_failure_stops_background_watches_and_camera_fetches() -> None:
    """_handle_auth_failure_issue cancels burst tasks and blocks watch/camera cloud calls until reauth."""
    hass = MagicMock()
    entry = MagicMock()
    entry.entry_id = "entry_1"
    entry.data = {CONF_EMAIL: "u@example.com", CONF_PASSWORD: "pw", CONF_REGION: "eu1", CONF_M2: "m" * 32}

    api = _make_modern_api()
    api.get_live_map = AsyncMock(return_value=b"\x89PNG...")
    coord = BotslabVacuumCoordinator(hass, entry, api)
    dev = BotslabVacuumDevice(device_name="SN1", product_key="pk1", device_title="Test Vacuum")
    coord.data = {"SN1": dev}

    fake_task = MagicMock()
    fake_task.done.return_value = False
    coord._burst_poll_tasks["SN1"] = fake_task

    coord._handle_auth_failure_issue(BotslabAuthError("invalid sid", phase="authentication", status_code=401))
    assert coord._auth_failed is True
    fake_task.cancel.assert_called_once()
    assert coord._burst_poll_tasks == {}

    # Background watchers refuse to schedule new tasks while auth is failed
    coord.watch_map_update("SN1", expected_map_id="1")
    coord.watch_state_transition("SN1", initial_status="7")
    assert coord._burst_poll_tasks == {}

    # Camera on-demand fetch refuses to call api.get_live_map while auth is failed
    cam = BotslabMapCamera(coord, dev)
    img = asyncio.run(cam.async_camera_image())
    assert img is None
    api.get_live_map.assert_not_awaited()


def test_privacy_safe_diagnostics_logger_redacts_secrets() -> None:
    """_log_api_error never leaks raw exception text, tokens, cookies, or URLs."""
    records: list[str] = []

    class _CaptureHandler(logging.Handler):
        def emit(self, record: logging.LogRecord) -> None:
            records.append(record.getMessage())

    handler = _CaptureHandler()
    _DIAGNOSTIC_LOGGER.addHandler(handler)
    old_level = _DIAGNOSTIC_LOGGER.level
    _DIAGNOSTIC_LOGGER.setLevel(logging.DEBUG)
    try:
        secret_err = BotslabError(
            "Failed https://secret.host/path?sid=SUPERSECRET_TOKEN&q=COOKIE_Q",
            phase="http",
            status_code=503,
            response_errno=-1,
            safe_message="Cloud API returned an HTTP error",
        )
        _log_api_error("session", secret_err)

        unallowlisted_err = BotslabError(
            "Leaked password=hunter2 token=xyz123",
            phase="unknown_phase",
            safe_message="arbitrary_secret_message",
        )
        _log_api_error("poll", unallowlisted_err)
    finally:
        _DIAGNOSTIC_LOGGER.removeHandler(handler)
        _DIAGNOSTIC_LOGGER.setLevel(old_level)

    assert len(records) == 2
    assert "SUPERSECRET_TOKEN" not in records[0]
    assert "COOKIE_Q" not in records[0]
    assert "https://" not in records[0]
    assert "phase=http" in records[0]
    assert "status_code=503" in records[0]
    assert "message=Cloud API returned an HTTP error" in records[0]

    assert "hunter2" not in records[1]
    assert "xyz123" not in records[1]
    assert "arbitrary_secret_message" not in records[1]
    assert "message=[redacted]" in records[1]


# ---------------------------------------------------------------- 5. Area Cleaning & 2x Repeat Fixes
def test_area_cleaning_never_becomes_forbidden_zone_and_roundtrips() -> None:
    """Normal and 2x depth cleaning areas (even with forbidType='all'/'mop') stay clean_zones, never no_go_zones."""
    normal_all = {
        "active": "normal",
        "forbidType": "all",
        "cleanTimes": 1,
        "vertexs": [[100, 200], [100, 400], [300, 400], [300, 200]],
    }
    depth_all = {
        "active": "depth",
        "forbidType": "all",
        "cleanTimes": 2,
        "vertexs": [[150, 250], [150, 450], [350, 450], [350, 250]],
    }
    normal_mop = {
        "active": "normal",
        "forbidType": "mop",
        "vertexs": [[0, 0], [0, 50], [50, 50], [50, 0]],
    }
    real_forbid = {
        "active": "forbid",
        "forbidType": "all",
        "vertexs": [[500, 500], [500, 700], [700, 700], [700, 500]],
    }

    assert _map_area_to_ha_zone(normal_all) is None
    assert _map_area_to_ha_zone(depth_all) is None
    assert _map_area_to_ha_zone(normal_mop) is None
    mapped_forbid = _map_area_to_ha_zone(real_forbid)
    assert mapped_forbid is not None and mapped_forbid["type"] == "forbid"

    assert _normalize_no_go_zone(normal_all, 0) == {}
    assert _normalize_no_go_zone(depth_all, 0) == {}
    assert _normalize_no_go_zone({"type": "clean", "points": [0, 0, 10, 10]}, 0) == {}
    assert _normalize_no_go_zone({"type": "zone", "points": [0, 0, 10, 10]}, 0) == {}

    preserved = _ha_zone_to_map_area({"type": "normal", "points": [10, 20, 30, 40], "cleanTimes": 2}, 2)
    assert preserved is not None
    assert preserved["active"] == "normal"
    assert "type" not in preserved
    assert preserved["cleanTimes"] == 2

    preserved_depth = _ha_zone_to_map_area({"active": "depth", "points": [10, 20, 30, 40]}, 3)
    assert preserved_depth is not None
    assert preserved_depth["active"] == "depth"

    api = _make_modern_api()
    info = api._build_map_info(
        {
            "width": 100,
            "height": 100,
            "resolution": 0.05,
            "x_min": -2.5,
            "y_min": -2.5,
            "area": [normal_all, depth_all, normal_mop, real_forbid],
        }
    )
    assert info is not None
    assert len(info.no_go_zones) == 1
    assert info.no_go_zones[0]["type"] == "forbid"
    assert len(info.clean_zones) == 3


def test_modern_clean_zone_sets_is_attr_on_1_and_repeats_and_wind_mode() -> None:
    """Modern clean_zone sets active='depth' for 2x ('normal' for 1x), isAttrOn=1, cleanTimes, and windMode."""
    api = _make_modern_api()
    client = api
    client.set_fan_speed = AsyncMock()
    client.set_water_level = AsyncMock()
    client.get_property_extended = AsyncMock(
        return_value=({"MapPkgOssInfo": json.dumps({"MapID": 42})}, {})
    )
    invoked_async: list[tuple[str, dict]] = []
    invoked_sync: list[tuple[str, dict]] = []

    async def fake_invoke_async(sn: str, pk: str, method: str, args: dict) -> dict:
        invoked_async.append((method, args))
        return {"code": 0, "data": {"request_id": "req-1"}}

    async def fake_invoke_sync(sn: str, pk: str, method: str, args: dict) -> dict:
        invoked_sync.append((method, args))
        return {"code": 0, "data": {}}

    client.invoke_async = fake_invoke_async  # type: ignore[method-assign]
    client.invoke_sync = fake_invoke_sync  # type: ignore[method-assign]
    client.wait_async_reply = AsyncMock(return_value=True)

    # 2x clean: firmware expects active="depth" alongside cleanTimes=2
    asyncio.run(
        client.clean_zone(
            "SN_MOD",
            "pk1",
            [[100.0, 200.0, 500.0, 600.0]],
            repeat_times=2,
            fan_speed="powerful",
            water_level="high",
        )
    )

    assert len(invoked_async) == 1
    assert invoked_async[0][0] == "SetZones"
    assert invoked_async[0][1]["MapID"] == 42
    zones_payload = json.loads(invoked_async[0][1]["ZonesList"])
    assert zones_payload["isAttrOn"] == 1
    assert zones_payload["cleanTimes"] == 2
    assert zones_payload["activeIds"] == [1]
    assert len(zones_payload["zones"]) == 1
    z0 = zones_payload["zones"][0]
    assert z0["active"] == "depth"
    assert z0["mode"] == "default"
    assert z0["forbidType"] == "all"
    assert z0["cleanTimes"] == 2
    assert z0["windMode"] == "strong"
    assert z0["waterPump"] == 3

    assert invoked_sync == [("StartCleanInZones", {})]

    # 1x clean: firmware expects active="normal"
    invoked_async.clear()
    invoked_sync.clear()
    asyncio.run(
        client.clean_zone(
            "SN_MOD",
            "pk1",
            [[100.0, 200.0, 500.0, 600.0]],
            repeat_times=1,
        )
    )
    zones_payload_1x = json.loads(invoked_async[0][1]["ZonesList"])
    assert zones_payload_1x["zones"][0]["active"] == "normal"
    assert zones_payload_1x["zones"][0]["cleanTimes"] == 1
    assert invoked_sync == [("StartCleanInZones", {})]


def test_modern_clean_rooms_repeat_times_and_rooms_config() -> None:
    """Modern clean_rooms applies repeat_times (and room-level 2x overrides) to SetCleanPolicyList & OSS payload."""
    api = _make_modern_api()
    client = api
    client.set_fan_speed = AsyncMock()
    client.set_water_level = AsyncMock()
    client.wait_async_reply = AsyncMock(return_value=True)
    client.get_upload_config = AsyncMock(return_value={"bucket": "b"})

    sample_map = {
        "mapId": 77,
        "cleanId": "cid-77",
        "smartArea": {
            "value": [
                {"id": 1, "name": "Kitchen"},
                {"id": 2, "name": "Hallway"},
            ]
        },
    }
    client.get_map_json = AsyncMock(return_value=(sample_map, {"MapPkgOssInfo": {"MapID": 77}}))

    policies_sent: list[dict] = []
    oss_payloads: list[dict] = []

    async def fake_invoke_async(sn: str, pk: str, method: str, args: dict) -> dict:
        if method == "SetCleanPolicyList":
            policies_sent.append(json.loads(args["CleanPolicyList"]))
        return {"code": 0, "data": {"request_id": f"req-{method}"}}

    async def fake_upload_oss(upload_info: dict, payload: dict) -> str:
        oss_payloads.append(payload)
        return "aliyun://b.oss/path.txt"

    client.invoke_async = fake_invoke_async  # type: ignore[method-assign]
    client._upload_to_oss = fake_upload_oss  # type: ignore[method-assign]

    # Case 1: global repeat_times=2
    asyncio.run(
        client.clean_rooms(
            "SN_MOD",
            "pk1",
            ["1"],
            repeat_times=2,
            fan_speed="standard",
        )
    )
    assert policies_sent[-1]["value"][0]["cleanTimes"] == 2
    assert policies_sent[-1]["value"][0]["workNoisy"] == "auto"
    assert oss_payloads[-1]["cleanTimes"] == 2
    assert oss_payloads[-1]["isAttrOn"] == 1
    assert oss_payloads[-1]["value"][0]["cleanTimes"] == 2
    assert oss_payloads[-1]["value"][1]["active"] is None

    # Case 2: global repeat_times=1 with all selected rooms configured for 2x
    asyncio.run(
        client.clean_rooms(
            "SN_MOD",
            "pk1",
            ["1"],
            repeat_times=1,
            rooms_config={"1": {"repeat_times": 2, "fan_speed": "powerful"}},
        )
    )
    assert policies_sent[-1]["value"][0]["cleanTimes"] == 2
    assert policies_sent[-1]["value"][0]["workNoisy"] == "strong"
    assert oss_payloads[-1]["cleanTimes"] == 2
    assert oss_payloads[-1]["value"][0]["cleanTimes"] == 2
    assert oss_payloads[-1]["value"][0]["windMode"] == "strong"


def test_legacy_360_clean_zone_propagates_repeat_times() -> None:
    """Legacy 360 _clean_zone_legacy_360 sets active=depth for 2x and normal for 1x plus cleanTimes."""
    api = _make_legacy_api()
    api._legacy_live_maps["S6SN"] = {"mapId": 9876, "width": 10, "height": 10, "map": "AA"}
    sent_cmds: list[tuple[str, str, dict]] = []

    async def fake_send_cmd(sn: str, info_type: str, data: dict) -> dict:
        sent_cmds.append((sn, info_type, data))
        return {"errno": 0}

    api.send_legacy_360_cmd = fake_send_cmd  # type: ignore[method-assign]
    asyncio.run(api._legacy_client._clean_zone_legacy_360("S6SN", [[100, 200, 300, 400]], repeat_times=1))
    asyncio.run(api._legacy_client._clean_zone_legacy_360("S6SN", [[100, 200, 300, 400]], repeat_times=2))

    assert len(sent_cmds) == 2
    _, _, payload_1x = sent_cmds[0]
    assert payload_1x["cmds"][0]["data"]["extraAreas"][0]["active"] == "normal"
    assert payload_1x["cmds"][0]["data"]["extraAreas"][0]["cleanTimes"] == 1

    sn, info_type, payload = sent_cmds[1]
    assert sn == "S6SN"
    assert info_type == INFO_360_COMPOSITE
    cmd_21023 = payload["cmds"][0]
    cmd_21005 = payload["cmds"][1]
    assert cmd_21023["infoType"] == "21023"
    assert cmd_21023["data"]["cleanTimes"] == 2
    assert cmd_21023["data"]["extraAreas"][0]["cleanTimes"] == 2
    assert cmd_21023["data"]["extraAreas"][0]["active"] == "depth"
    assert cmd_21005["infoType"] == "21005"
    assert cmd_21005["data"]["mode"] == "reAppointClean"
    assert cmd_21005["data"]["globalCleanTimes"] == 2


# ---------------------------------------------------------------- Standalone runner
class DualBackendResilienceTests(unittest.TestCase):
    def test_all(self) -> None:
        test_normalize_base64_spaces_and_padding()
        test_lz4_overlapping_match_copy_divmod()
        test_decode_lz4_map_grid_validation_and_bounds()
        test_pixel_encoding_and_orientation_isolation()
        test_map_info_legacy_360_orientation_and_calibration_roundtrip()
        test_2048px_safe_max_side_cap()
        test_s6_map_info_payload_zero_rooms_and_strict_dock_validation()
        test_decode_china_push_preserves_push_data_url_and_json_string_data()
        test_resolve_legacy_map_push_variants_and_url_scheme_guard()
        test_legacy_360_live_map_30000_request_and_zone_clean_map_id_priority()
        test_parse_retry_after_numeric_and_http_date()
        test_transient_http_503_and_socket_retry_vs_permanent_500()
        test_http_429_retry_after_triggers_shared_client_cooldown()
        test_auth_failure_stops_background_watches_and_camera_fetches()
        test_privacy_safe_diagnostics_logger_redacts_secrets()
        test_area_cleaning_never_becomes_forbidden_zone_and_roundtrips()
        test_modern_clean_zone_sets_is_attr_on_1_and_repeats_and_wind_mode()
        test_modern_clean_rooms_repeat_times_and_rooms_config()
        test_legacy_360_clean_zone_propagates_repeat_times()


if __name__ == "__main__":
    unittest.main(verbosity=2)
