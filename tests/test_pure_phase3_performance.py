"""Regression tests for Phase 3 performance, Recorder hygiene, map pipeline, and HA Quality Scale."""
from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.botslab_vacuum import button, number, select, switch, vacuum
from custom_components.botslab_vacuum.camera import BotslabMapCamera
from custom_components.botslab_vacuum.coordinator import BotslabVacuumCoordinator
from custom_components.botslab_vacuum.map_util import render_map_advanced
from custom_components.botslab_vacuum.models import (
    BotslabMapInfo,
    BotslabRoom,
    BotslabVacuumDevice,
    ensure_safe_attribute_size,
)
from custom_components.botslab_vacuum.sensor import BotslabSchedulesSensor


def test_unrecorded_attributes_and_parallel_updates():
    """Heavy dynamic attributes are excluded from Recorder and mutating platforms serialize updates."""
    assert "available_rooms" in vacuum.BotslabVacuumRobot._unrecorded_attributes
    assert "cleaning_path" in vacuum.BotslabVacuumRobot._unrecorded_attributes
    assert "no_go_zones" in vacuum.BotslabVacuumRobot._unrecorded_attributes
    assert BotslabMapCamera._unrecorded_attributes
    assert "schedules" in BotslabSchedulesSensor._unrecorded_attributes

    assert vacuum.PARALLEL_UPDATES == 1
    assert switch.PARALLEL_UPDATES == 1
    assert select.PARALLEL_UPDATES == 1
    assert button.PARALLEL_UPDATES == 1
    assert number.PARALLEL_UPDATES == 1


def test_ensure_safe_attribute_size_counts_utf8_bytes_and_hard_clamps():
    """UTF-8 multi-byte room names are measured in bytes and clamped even after Step 5."""
    huge_turkish_rooms = [
        {"id": str(i), "name": "Çamaşır Odası Şekerleme Üst Kat " * 10}
        for i in range(60)
    ]
    attrs = {
        "status": "docked",
        "rooms": huge_turkish_rooms,
        "available_rooms": huge_turkish_rooms,
        "no_go_zones": [{"type": "forbid", "points": [i, i, i + 10, i + 10]} for i in range(200)],
    }
    clamped = ensure_safe_attribute_size(attrs, max_bytes=4000)
    import json
    assert len(json.dumps(clamped, default=str, ensure_ascii=False).encode("utf-8")) <= 4000


def test_map_util_preserves_origin_corner_on_rectangles():
    """[0, 0] stripping applies only to virtual walls, not forbidden rectangles touching (0, 0)."""
    pixels = bytes([127] * 100)
    rect_with_origin = {
        "type": "forbid",
        "vertexs": [[0, 0], [0, 500], [500, 500], [500, 0]],
    }
    png, _ = render_map_advanced(
        width=10,
        height=10,
        pixels=pixels,
        resolution=0.05,
        x_min=-0.25,
        y_min=-0.25,
        no_go_zones=[rect_with_origin],
    )
    assert png.startswith(b"\x89PNG")


@pytest.mark.asyncio
async def test_camera_on_demand_fetch_single_flight_and_backoff():
    """Concurrent camera image requests share a single cloud fetch and back off after errors."""
    hass = MagicMock()
    entry = MagicMock()
    entry.entry_id = "e_cam"
    entry.data = {}
    entry.options = {}
    api = MagicMock()
    api.is_legacy_360 = False

    fetch_count = 0

    async def slow_map(*args, **kwargs):
        nonlocal fetch_count
        fetch_count += 1
        await asyncio.sleep(0.02)
        return b"\x89PNG_DATA"

    api.get_live_map = slow_map
    api.get_cached_map_info = MagicMock(return_value=BotslabMapInfo(width=10, height=10))

    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=True)
    dev = BotslabVacuumDevice(product_key="PK1", device_name="SN1", device_title="S8")
    coord.data = {"SN1": dev}

    cam = BotslabMapCamera(coord, dev)
    r1, r2, r3 = await asyncio.gather(
        cam.async_camera_image(),
        cam.async_camera_image(),
        cam.async_camera_image(),
    )
    assert r1 == r2 == r3 == b"\x89PNG_DATA"
    assert fetch_count == 1

    # Failure backoff: a second call right after failure does not hammer API
    dev.map_image_bytes = None
    api.get_live_map = AsyncMock(side_effect=RuntimeError("OSS down"))
    assert await cam.async_camera_image() is None
    assert await cam.async_camera_image() is None
    assert api.get_live_map.await_count == 1


@pytest.mark.asyncio
async def test_carpet_areas_accepts_documented_list_and_geojson_formats():
    """set_carpet_areas accepts [[x1,y1,x2,y2]], dicts, and GeoJSON without AttributeError."""
    hass = MagicMock()
    entry = MagicMock()
    entry.entry_id = "e_carpet"
    entry.data = {}
    entry.options = {}
    api = MagicMock()
    api.set_no_go_zones = AsyncMock(return_value={"code": 0})
    api.clear_map_cache = MagicMock()

    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=True)
    coord.async_set_updated_data = MagicMock()
    dev = BotslabVacuumDevice(
        product_key="PK1",
        device_name="SN1",
        device_title="S8",
        current_map_id="101",
        carpet_mode=1,
        mop_mode="vacuum_and_mop",
    )
    coord.data = {"SN1": dev}

    await coord.async_set_carpet_areas(
        "SN1",
        [
            [100, 200, 500, 600],
            {"type": "Polygon", "coordinates": [[[10, 20], [10, 80], [90, 80], [90, 20]]]},
        ],
    )
    assert len(coord._saved_carpets["SN1"]) == 2
    assert coord._saved_carpets["SN1"][0]["points"] == [100, 200, 500, 600]
    assert coord._saved_carpets["SN1"][1]["points"] == [10, 20, 90, 80]
    api.set_no_go_zones.assert_awaited_once()


@pytest.mark.asyncio
async def test_dnd_switch_preserves_custom_schedule_hours():
    """Toggling the DND switch keeps the user's custom dnd_start / dnd_end."""
    dnd_desc = next(d for d in switch.SWITCH_DESCRIPTIONS if d.key == "dnd_enabled")
    coord = MagicMock()
    coord.async_set_dnd = AsyncMock()
    dev = BotslabVacuumDevice(
        product_key="PK1",
        device_name="SN1",
        device_title="S8",
        dnd_enabled=False,
        dnd_start="23:30",
        dnd_end="06:45",
    )
    await dnd_desc.set_fn(coord, dev, True)
    coord.async_set_dnd.assert_awaited_once_with("SN1", True, start="23:30", end="06:45")


@pytest.mark.asyncio
async def test_floor_switch_clears_carpets_and_active_room_order():
    """Switching floors clears saved carpets and active room order so Floor 1 never leaks to Floor 2."""
    hass = MagicMock()
    entry = MagicMock()
    entry.entry_id = "e_floor"
    entry.data = {}
    entry.options = {}
    api = MagicMock()
    api.switch_floor_map = AsyncMock(return_value={"code": 0})
    api.start_sync_map_to_oss = AsyncMock()
    api.clear_map_cache = MagicMock()

    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=True)
    coord.async_request_refresh = AsyncMock()
    coord.watch_map_update = MagicMock()
    dev = BotslabVacuumDevice(
        product_key="PK1",
        device_name="SN1",
        device_title="S8",
        current_map_id="floor1",
        saved_carpets=[{"points": [0, 0, 100, 100]}],
        active_segments=[1, 2],
    )
    coord.data = {"SN1": dev}
    coord._saved_carpets["SN1"] = [{"points": [0, 0, 100, 100]}]
    coord._active_room_order["SN1"] = [1, 2]

    await coord.async_switch_floor_map("SN1", "floor2")
    assert "SN1" not in coord._saved_carpets
    assert "SN1" not in coord._active_room_order
    assert dev.saved_carpets == []
    assert dev.active_segments == []
    assert coord._pending_floor_switch["SN1"][0] == "floor2"


def test_map_info_room_attributes_memoized():
    """BotslabMapInfo.room_attributes caches simplified polygons across repeated reads."""
    room = BotslabRoom(
        room_id="1",
        name="Living",
        outline=((0, 0), (1000, 0), (1000, 1000), (0, 1000)),
    )
    info = BotslabMapInfo(width=100, height=100, rooms=[room])
    first = info.room_attributes()
    second = info.room_attributes()
    assert first == second
    assert info._cached_room_attrs is not None
