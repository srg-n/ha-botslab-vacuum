"""Regression tests for Phase 0 critical correctness and data-loss fixes."""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.botslab_vacuum import _async_options_updated, _run_due_routines
from custom_components.botslab_vacuum.const import (
    CONF_ENABLE_MAP,
    CONF_POLL_INTERVAL_ACTIVE,
    CONF_POLL_INTERVAL_IDLE,
    DOMAIN,
    FAN_SPEED_QUIET,
    STATUS_CLEANING,
    STATUS_DOCKED,
)
from custom_components.botslab_vacuum.coordinator import (
    BotslabRuntimeData,
    BotslabVacuumCoordinator,
    _set_device_areas,
)
from custom_components.botslab_vacuum.models import BotslabMapInfo, BotslabVacuumDevice
from custom_components.botslab_vacuum.routine_store import (
    BotslabRoutineStore,
    normalize_routine_time,
)


def _make_mock_env(options: dict | None = None):
    hass = MagicMock()
    hass.config_entries = MagicMock()
    hass.config_entries.async_reload = AsyncMock()
    hass.config_entries.async_update_entry = MagicMock()
    hass.async_create_task = lambda coro, name=None: asyncio.create_task(coro, name=name)

    entry = MagicMock()
    entry.entry_id = "entry_phase0"
    entry.data = {}
    entry.options = dict(options or {})

    api = MagicMock()
    api.is_legacy_360 = False
    api.sid = "valid_sid"
    api.push_alias = "alias"
    api.session = MagicMock()
    api.session.closed = False
    api.start_sync_map_to_oss = AsyncMock()
    api.stop_sync_map_to_oss = AsyncMock()
    api.start_map_sync = AsyncMock()
    api.get_devices = AsyncMock(
        return_value=[
            {
                "device_name": "SN1",
                "product_key": "PK1",
                "device_title": "Botslab S8",
                "online": True,
            }
        ]
    )
    api.get_property_extended = AsyncMock(return_value=({"WorkingStatus": 7, "BatteryLevel": 95}, {}))
    api.get_firmware_version = AsyncMock(return_value="1.0.0")
    api.get_live_map = AsyncMock(return_value=b"png")
    api.get_cached_map_info = MagicMock(return_value=None)
    api.get_cached_rooms = MagicMock(return_value=[])
    api.get_dsl = AsyncMock(return_value={})
    api.get_multi_maps = AsyncMock(return_value={})
    api.get_clean_track_all = AsyncMock(return_value=[])
    api.clear_map_cache = MagicMock()
    api.clean_rooms = AsyncMock()
    api.start_clean = AsyncMock()
    api.set_fan_speed = AsyncMock()
    return hass, entry, api


def test_normalize_routine_time_handles_hhmmss():
    """Time selector strings with seconds normalize cleanly to HH:MM."""
    assert normalize_routine_time("08:30:00") == "08:30"
    assert normalize_routine_time("8:05:59") == "08:05"
    assert normalize_routine_time("23:59") == "23:59"
    assert normalize_routine_time("") == ""


@pytest.mark.asyncio
async def test_routine_store_migrates_legacy_options_and_persists():
    """Legacy entry.options['routines'] migrates once to Store and survives option updates."""
    hass, entry, _ = _make_mock_env(
        options={
            CONF_POLL_INTERVAL_ACTIVE: 20,
            "routines": [
                {
                    "time": "09:15:00",
                    "days": [1, 3, 5],
                    "room_ids": ["1", "2"],
                    "suction": "standard",
                    "passes": 2,
                    "active": True,
                }
            ],
        }
    )

    store = BotslabRoutineStore(hass, entry)
    loaded = await store.async_load()
    assert len(loaded) == 1
    assert loaded[0]["time"] == "09:15"
    assert loaded[0]["passes"] == 2
    # Legacy key removed from entry.options while keeping user poll interval
    hass.config_entries.async_update_entry.assert_called_once()
    updated_opts = hass.config_entries.async_update_entry.call_args.kwargs["options"]
    assert "routines" not in updated_opts
    assert updated_opts[CONF_POLL_INTERVAL_ACTIVE] == 20


@pytest.mark.asyncio
async def test_options_update_listener_skips_reload_for_data_only_updates():
    """Token persistence in entry.data must NOT trigger integration reload."""
    hass, entry, api = _make_mock_env(
        options={CONF_POLL_INTERVAL_ACTIVE: 20, CONF_POLL_INTERVAL_IDLE: 180, CONF_ENABLE_MAP: True}
    )
    coord = BotslabVacuumCoordinator(hass, entry, api, poll_interval_active=20, poll_interval_idle=180)
    entry.runtime_data = BotslabRuntimeData(
        api=api,
        coordinator=coord,
        applied_options={
            CONF_POLL_INTERVAL_ACTIVE: 20,
            CONF_POLL_INTERVAL_IDLE: 180,
            CONF_ENABLE_MAP: True,
        },
    )

    # Simulate token refresh updating entry.data (options unchanged)
    entry.data["q"] = "new_q"
    await _async_options_updated(hass, entry)
    hass.config_entries.async_reload.assert_not_awaited()

    # Now change a reload-relevant option -> reload fires
    entry.options[CONF_POLL_INTERVAL_ACTIVE] = 45
    await _async_options_updated(hass, entry)
    hass.config_entries.async_reload.assert_awaited_once_with(entry.entry_id)


@pytest.mark.asyncio
async def test_run_due_routines_hhmmss_dst_dedup_and_per_device_busy():
    """Routines with HH:MM:SS fire once per minute and do not block other idle vacuums."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api)
    dev_a = BotslabVacuumDevice(product_key="PK1", device_name="SN_A", device_title="A", status=STATUS_CLEANING)
    dev_b = BotslabVacuumDevice(product_key="PK1", device_name="SN_B", device_title="B", status=STATUS_DOCKED)
    coord.data = {"SN_A": dev_a, "SN_B": dev_b}
    coord.async_run_routine = AsyncMock()
    await coord._routine_store.async_save(
        [
            {
                "time": "08:30:00",
                "days": [1],  # Monday (weekday=0 -> (0+1)%7 == 1)
                "room_ids": ["1"],
                "suction": "standard",
                "passes": 1,
                "active": True,
                "device_sn": "SN_B",
            }
        ]
    )

    now = datetime(2026, 12, 21, 8, 30, 0)  # Monday
    await _run_due_routines(hass, coord, now)
    assert coord.async_run_routine.await_count == 1

    # Simulated DST repeat of the exact same wall-clock minute -> deduplicated
    await _run_due_routines(hass, coord, now)
    assert coord.async_run_routine.await_count == 1


@pytest.mark.asyncio
async def test_custom_poll_intervals_online_and_enable_map_guards():
    """User-configured poll intervals are honored; offline & enable_map=False are respected."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(
        hass, entry, api, poll_interval_active=15, poll_interval_idle=180, enable_map=False
    )

    # Cleaning + online -> uses custom 15s interval, but enable_map=False skips map sync
    api.get_property_extended = AsyncMock(return_value=({"WorkingStatus": 2, "BatteryLevel": 80}, {}))
    await coord._async_update_data()
    assert coord.update_interval == timedelta(seconds=15)
    api.start_sync_map_to_oss.assert_not_awaited()

    # Cleaning + offline -> treated as not active, uses custom 180s idle interval
    api.get_devices = AsyncMock(
        return_value=[{"device_name": "SN1", "product_key": "PK1", "device_title": "S8", "online": False}]
    )
    await coord._async_update_data()
    assert coord.update_interval == timedelta(seconds=180)


@pytest.mark.asyncio
async def test_transient_property_error_preserves_previous_snapshot():
    """Transient get_property_extended error must not zero TOTAL_INCREASING or fake battery=100."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=False)

    api.get_property_extended = AsyncMock(
        return_value=(
            {
                "WorkingStatus": 2,
                "BatteryLevel": 42,
                "TotalCleaningArea": 125.5,
                "TotalCleaningTime": 3600,
                "SuctionPowLevel": 0,
                "VolumeLevel": 0,
            },
            {},
        )
    )
    first = await coord._async_update_data()
    coord.data = first
    assert first["SN1"].battery_level == 42
    assert first["SN1"].total_cleaning_area_sqm == 125.5
    assert first["SN1"].fan_speed == FAN_SPEED_QUIET
    assert first["SN1"].volume_level == 0

    # Transient cloud failure on next poll
    api.get_property_extended = AsyncMock(side_effect=RuntimeError("502 Bad Gateway"))
    second = await coord._async_update_data()
    assert second["SN1"].battery_level == 42
    assert second["SN1"].total_cleaning_area_sqm == 125.5
    assert second["SN1"].status == STATUS_CLEANING


@pytest.mark.asyncio
async def test_falsy_zero_and_malformed_json_telemetry():
    """Suction=0, Volume=0, and malformed MapPkgOssInfo/CurrentLocation parse safely."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=False)

    api.get_property_extended = AsyncMock(
        return_value=(
            {
                "WorkingStatus": 7,
                "SuctionPowLevel": 0,
                "VolumeLevel": 0,
                "MapPkgOssInfo": "{broken json",
                "CurrentLocation": "not-a-list",
                "TotalCleaningArea": "NaN",
            },
            {},
        )
    )
    data = await coord._async_update_data()
    dev = data["SN1"]
    assert dev.fan_speed == FAN_SPEED_QUIET
    assert dev.volume_level == 0
    assert dev.total_cleaning_area_sqm == 0.0
    assert dev.robot_pose is None


@pytest.mark.asyncio
async def test_clearing_all_no_go_zones_does_not_resurrect_stale_cloud_zones():
    """Empty _saved_no_go_zones[sn] = [] during grace must NOT fall back to cloud_no_go."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=True)

    stale_cloud_map = BotslabMapInfo(
        width=100,
        height=100,
        no_go_zones=[{"type": "forbid", "points": [100, 100, 500, 500]}],
    )
    api.get_cached_map_info = MagicMock(return_value=stale_cloud_map)
    coord._saved_no_go_zones["SN1"] = []
    coord._pending_area_writes["SN1"] = 9999999999.0

    data = await coord._async_update_data()
    assert data["SN1"].no_go_zones == []
    assert data["SN1"].map_info.no_go_zones == []
    # Original API cached map_info object was NOT mutated in-place
    assert len(stale_cloud_map.no_go_zones) == 1

    # Also verify _set_device_areas does not mutate shared map_info in-place
    dev = BotslabVacuumDevice(
        product_key="PK1", device_name="SN1", device_title="S8", map_info=stale_cloud_map
    )
    _set_device_areas(dev, [])
    assert dev.map_info is not stale_cloud_map
    assert dev.map_info.no_go_zones == []
    assert len(stale_cloud_map.no_go_zones) == 1


@pytest.mark.asyncio
async def test_stale_device_removal_requires_three_consecutive_misses():
    """Transiently omitted devices are not immediately deleted; 3 misses remove and prune."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=False)
    coord._firmware_cache["GONE"] = "1.0"

    dev_entry = MagicMock()
    dev_entry.id = "dev_gone_id"
    dev_entry.identifiers = {(DOMAIN, "GONE")}
    mock_dr = MagicMock()
    mock_dr.async_remove_device = MagicMock()

    with (
        patch("custom_components.botslab_vacuum.coordinator.dr.async_get", return_value=mock_dr),
        patch(
            "custom_components.botslab_vacuum.coordinator.dr.async_entries_for_config_entry",
            return_value=[dev_entry],
        ),
    ):
        # Transient empty device list -> never deletes
        api.get_devices = AsyncMock(return_value=[])
        await coord._async_update_data()
        mock_dr.async_remove_device.assert_not_called()

        # Non-empty list omitting GONE: misses 1 and 2 defer deletion
        api.get_devices = AsyncMock(
            return_value=[{"device_name": "SN1", "product_key": "PK1", "device_title": "S8"}]
        )
        await coord._async_update_data()
        await coord._async_update_data()
        mock_dr.async_remove_device.assert_not_called()

        # Miss 3 removes device and prunes caches
        await coord._async_update_data()
        mock_dr.async_remove_device.assert_called_once_with("dev_gone_id")
        assert "GONE" not in coord._firmware_cache


@pytest.mark.asyncio
async def test_burst_poll_replacement_and_async_shutdown():
    """Cancelling an old watcher must not pop its replacement, and async_shutdown awaits cleanly."""
    hass, entry, api = _make_mock_env()
    coord = BotslabVacuumCoordinator(hass, entry, api, enable_map=False)
    coord.async_refresh = AsyncMock()

    coord.watch_state_transition("SN1", initial_status=STATUS_DOCKED, max_attempts=5, interval=10.0)
    first_task = coord._burst_poll_tasks["SN1"]

    coord.watch_state_transition("SN1", initial_status=STATUS_CLEANING, max_attempts=5, interval=10.0)
    second_task = coord._burst_poll_tasks["SN1"]
    assert second_task is not first_task

    # Yield to event loop so cancelled first_task runs its finally block
    await asyncio.sleep(0)
    assert coord._burst_poll_tasks.get("SN1") is second_task

    await coord.async_shutdown()
    assert second_task.cancelled() or second_task.done()
    assert coord._burst_poll_tasks == {}
