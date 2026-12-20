"""Home Assistant integration for Botslab Vacuum Robots."""
from __future__ import annotations

import asyncio
import logging
from typing import Any, TypeAlias

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.typing import ConfigType

from .api import BotslabVacuumApi
from .const import (
    ACTIVE_STATUSES,
    CONF_ENABLE_MAP,
    CONF_M2,
    CONF_POLL_INTERVAL_ACTIVE,
    CONF_POLL_INTERVAL_IDLE,
    CONF_Q,
    CONF_QID,
    CONF_REGION,
    CONF_T,
    DEFAULT_REGION,
    DOMAIN,
    PLATFORMS,
)
from .coordinator import BotslabRuntimeData, BotslabVacuumCoordinator
from .frontend import _CARDS, register_frontend
from .qpush import BotslabChinaQPush, BotslabQPush
from .routine_store import normalize_routine_time
from .services import register_services as _register_services
from .websocket import (
    register_websocket_api as _register_websocket_api,
    resolve_device_by_entity_id as _resolve_device_by_entity_id,
    ws_get_map_preview,
)

__all__ = [
    "BotslabConfigEntry",
    "CONFIG_SCHEMA",
    "_CARDS",
    "_async_options_updated",
    "_register_services",
    "_register_websocket_api",
    "_resolve_device_by_entity_id",
    "_run_due_routines",
    "async_remove_config_entry_device",
    "async_setup",
    "async_setup_entry",
    "async_unload_entry",
    "ws_get_map_preview",
]

_LOGGER = logging.getLogger(__name__)

BotslabConfigEntry: TypeAlias = "ConfigEntry[BotslabRuntimeData]"

# Only changes to these option keys require reloading the config entry.
# Updating entry.data (such as persisting refreshed Q/T auth tokens) or
# cleaning legacy option keys must NOT trigger a full mid-poll reload.
_RELOAD_OPTION_KEYS: tuple[str, ...] = (
    CONF_POLL_INTERVAL_ACTIVE,
    CONF_POLL_INTERVAL_IDLE,
    CONF_ENABLE_MAP,
)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def _run_due_routines(
    hass: HomeAssistant, coordinator: BotslabVacuumCoordinator, now: Any
) -> None:
    """Evaluate and run scheduled HA-driven routines matching current time."""
    day = (now.weekday() + 1) % 7  # 0=Sunday .. 6=Saturday
    hhmm = now.strftime("%H:%M")
    minute_key = now.strftime("%Y-%m-%d %H:%M")
    devices = coordinator.data or {}

    for idx, r in enumerate(coordinator.routines):
        if not r.get("active") or normalize_routine_time(r.get("time")) != hhmm:
            continue
        days = r.get("days") or []
        if days and day not in days:
            continue
        # Prevent duplicate execution in the same wall-clock minute (e.g. DST fall-back)
        if not coordinator.claim_routine_run(idx, minute_key):
            continue
        target_sn = str(r.get("device_sn") or "").strip()
        target_dev = devices.get(target_sn) if target_sn else next(iter(devices.values()), None)
        if target_dev is None:
            _LOGGER.warning("Botslab routine '%s' skipped: target vacuum unavailable", hhmm)
            continue
        if target_dev.status in ACTIVE_STATUSES:
            _LOGGER.info(
                "Botslab routine '%s' skipped: vacuum %s is already active",
                hhmm,
                target_dev.device_name,
            )
            continue
        try:
            await coordinator.async_run_routine(r)
            _LOGGER.info(
                "Botslab routine fired at %s for %s (rooms=%s)",
                hhmm,
                target_dev.device_name,
                r.get("room_ids"),
            )
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Botslab routine run failed: %s", err)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the Botslab Vacuum domain once per Home Assistant instance."""
    _register_services(hass)
    _register_websocket_api(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: BotslabConfigEntry) -> bool:
    """Set up Botslab Vacuum from a config entry."""
    _register_websocket_api(hass)
    await register_frontend(hass)
    session = async_get_clientsession(hass)
    region = entry.data.get(CONF_REGION, DEFAULT_REGION)
    m2 = entry.data[CONF_M2]
    q = entry.data.get(CONF_Q, "")
    t = entry.data.get(CONF_T, "")
    qid = entry.data.get(CONF_QID, "")

    poll_interval_active = entry.options.get(
        CONF_POLL_INTERVAL_ACTIVE,
        entry.data.get(CONF_POLL_INTERVAL_ACTIVE),
    )
    poll_interval_idle = entry.options.get(
        CONF_POLL_INTERVAL_IDLE,
        entry.data.get(CONF_POLL_INTERVAL_IDLE),
    )
    enable_map = entry.options.get(
        CONF_ENABLE_MAP, entry.data.get(CONF_ENABLE_MAP, True)
    )

    api = BotslabVacuumApi(
        session=session,
        region=region,
        m2=m2,
        q=q,
        t=t,
        qid=qid,
        hass=hass,
    )

    coordinator = BotslabVacuumCoordinator(
        hass=hass,
        entry=entry,
        api=api,
        poll_interval_active=poll_interval_active,
        poll_interval_idle=poll_interval_idle,
        enable_map=enable_map,
    )

    # Load routines from HA Store (migrating legacy options if present) before platforms read them.
    await coordinator.async_load_routines()

    # Initial data load
    await coordinator.async_config_entry_first_refresh()

    applied_options = {k: entry.options.get(k) for k in _RELOAD_OPTION_KEYS}

    # Platforms read their shared objects from runtime_data instead of hass.data.
    entry.runtime_data = BotslabRuntimeData(
        api=api,
        coordinator=coordinator,
        applied_options=applied_options,
    )

    # Register platforms BEFORE launching background QPush listener so a
    # platform setup error cannot leak an orphaned push task.
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Launch real-time push socket listener in background
    qpush: BotslabQPush | BotslabChinaQPush | None = None
    qpush_task = None
    if api.is_legacy_360:
        qpush = BotslabChinaQPush(
            get_sid=lambda: api.sid,
            get_push_key=lambda: api.push_key,
            on_push=lambda payload: hass.async_create_task(coordinator.async_on_push(payload)),
            ensure_session=coordinator.ensure_valid_session,
            is_auth_failed=lambda: coordinator.auth_failed,
        )
        qpush_task = hass.async_create_background_task(
            qpush.run(), name=f"china_qpush_{entry.entry_id}"
        )
    else:
        qpush = BotslabQPush(
            session=session,
            device_id=m2,
            get_alias=lambda: api.push_alias,
            on_push=lambda payload: hass.async_create_task(coordinator.async_on_push(payload)),
            ensure_session=coordinator.ensure_valid_session,
            is_auth_failed=lambda: coordinator.auth_failed,
        )
        qpush_task = hass.async_create_background_task(
            qpush.run(), name=f"qpush_{entry.entry_id}"
        )

    entry.runtime_data.qpush = qpush
    entry.runtime_data.qpush_task = qpush_task

    # HA-driven routine runner: evaluate once every minute
    @callback
    def _tick(now: Any) -> None:
        hass.async_create_task(_run_due_routines(hass, coordinator, now))

    entry.async_on_unload(async_track_time_change(hass, _tick, second=0))

    # Reload only when reload-relevant options change (polling intervals / enable_map).
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    return True


async def _async_options_updated(hass: HomeAssistant, entry: BotslabConfigEntry) -> None:
    """Reload the entry only when reload-relevant options actually changed."""
    runtime: BotslabRuntimeData | None = getattr(entry, "runtime_data", None)
    current = {k: entry.options.get(k) for k in _RELOAD_OPTION_KEYS}
    if runtime is not None and runtime.applied_options == current:
        return
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: BotslabConfigEntry) -> bool:
    """Unload a config entry and cancel all background listeners."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        runtime: BotslabRuntimeData | None = getattr(entry, "runtime_data", None)
        if runtime is not None:
            if runtime.coordinator is not None:
                await runtime.coordinator.async_shutdown()
            if runtime.qpush is not None:
                await runtime.qpush.stop()
            if runtime.qpush_task and not runtime.qpush_task.done():
                runtime.qpush_task.cancel()
                await asyncio.gather(runtime.qpush_task, return_exceptions=True)
        entry.runtime_data = None

    return unload_ok


async def async_remove_config_entry_device(
    hass: HomeAssistant,
    config_entry: BotslabConfigEntry,
    device_entry: dr.DeviceEntry,
) -> bool:
    """Allow removing a stale Botslab device from the HA Device Registry."""
    runtime: BotslabRuntimeData | None = getattr(config_entry, "runtime_data", None)
    if not runtime or not runtime.coordinator or not runtime.coordinator.data:
        return True
    active_sns = set(runtime.coordinator.data.keys())
    return not any(
        domain == DOMAIN and identifier in active_sns
        for domain, identifier in device_entry.identifiers
    )
