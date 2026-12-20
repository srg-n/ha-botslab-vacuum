"""WebSocket API commands for Botslab Vacuum."""
from __future__ import annotations

import asyncio
import logging
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
import voluptuous as vol

from .const import ATTR_ENTITY_ID, ATTR_MAP_ID, DOMAIN
from .coordinator import BotslabRuntimeData, BotslabVacuumCoordinator
from .models import floor_map_entries

_LOGGER = logging.getLogger(__name__)


def resolve_device_by_entity_id(
    hass: HomeAssistant, entity_id: str
) -> tuple[BotslabVacuumCoordinator, Any] | None:
    """Strictly resolve a Home Assistant entity_id to its Botslab coordinator and device.

    Matches via the HA Entity/Device Registry first, then exact serial/slug fallback.
    Never falls back to an unrelated single vacuum when an unknown entity_id is passed.
    """
    all_vacuums: list[tuple[BotslabVacuumCoordinator, Any]] = []
    for entry in hass.config_entries.async_entries(DOMAIN):
        runtime: BotslabRuntimeData | None = getattr(entry, "runtime_data", None)
        if runtime and runtime.coordinator and runtime.coordinator.data:
            for dev in runtime.coordinator.data.values():
                all_vacuums.append((runtime.coordinator, dev))

    if not all_vacuums:
        return None

    entities = er.async_get(hass)
    devices = dr.async_get(hass)
    registry_entry = entities.async_get(entity_id)
    if registry_entry and registry_entry.device_id:
        device_entry = devices.async_get(registry_entry.device_id)
        serial = next(
            (
                identifier
                for domain, identifier in (device_entry.identifiers if device_entry else ())
                if domain == DOMAIN
            ),
            None,
        )
        entry = (
            hass.config_entries.async_get_entry(registry_entry.config_entry_id)
            if registry_entry.config_entry_id
            else None
        )
        runtime = getattr(entry, "runtime_data", None)
        device = runtime.coordinator.data.get(serial) if runtime and serial else None
        if runtime and device:
            return (runtime.coordinator, device)

    low_id = entity_id.lower().removeprefix("vacuum.")
    for coord, dev in all_vacuums:
        sn = dev.device_name.lower()
        title = dev.device_title.lower()
        slug_title = title.replace(" ", "_").replace("-", "_")
        if (
            entity_id == dev.device_name
            or low_id == sn
            or low_id == title
            or low_id == slug_title
        ):
            return (coord, dev)

    return None


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/map_preview",
        vol.Required(ATTR_ENTITY_ID): cv.entity_id,
        vol.Optional(ATTR_MAP_ID): vol.Coerce(str),
    }
)
@websocket_api.async_response
async def ws_get_map_preview(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return on-demand cached PNG preview(s) for active and saved floor maps."""
    entity_id = msg[ATTR_ENTITY_ID]
    user = getattr(connection, "user", None)
    if user is not None and not getattr(user, "is_admin", False):
        perms = getattr(user, "permissions", None)
        if perms is not None and not perms.check_entity(entity_id, "read"):
            connection.send_error(msg["id"], "unauthorized", "Unauthorized")
            return

    resolved = resolve_device_by_entity_id(hass, entity_id)
    if resolved is None:
        connection.send_error(
            msg["id"], "not_found", f"Botslab device not found for {entity_id}"
        )
        return

    coordinator, dev = resolved
    map_id = msg.get(ATTR_MAP_ID)
    try:
        if map_id is not None and str(map_id).strip():
            result = await coordinator.async_get_map_preview(
                dev.device_name, str(map_id).strip()
            )
            connection.send_result(msg["id"], result)
            return

        entries = floor_map_entries(dev.saved_maps, dev.current_map_id)
        sem = asyncio.Semaphore(4)

        async def _fetch_one(entry_item: dict[str, Any]) -> dict[str, Any]:
            async with sem:
                return await coordinator.async_get_map_preview(
                    dev.device_name, str(entry_item["id"])
                )

        raw_results = await asyncio.gather(
            *(_fetch_one(item) for item in entries),
            return_exceptions=True,
        )
        previews: list[dict[str, Any]] = []
        for entry_item, res in zip(entries, raw_results):
            if isinstance(res, BaseException):
                _LOGGER.debug(
                    "Floor map preview failed for %s/%s: %s",
                    dev.device_name,
                    entry_item.get("id"),
                    res,
                )
                previews.append(
                    {
                        "map_id": str(entry_item.get("id", "")),
                        "status": "unavailable",
                        "image": None,
                        "rooms": [],
                        "room_count": 0,
                    }
                )
            else:
                previews.append(res)
        connection.send_result(msg["id"], {"previews": previews})
    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("ws_get_map_preview failed for %s: %s", entity_id, err)
        connection.send_error(msg["id"], "preview_failed", str(err))


def register_websocket_api(hass: HomeAssistant) -> None:
    """Register Botslab WebSocket commands once per Home Assistant instance."""
    store = hass.data.setdefault(DOMAIN, {})
    if store.get("_ws_registered"):
        return
    store["_ws_registered"] = True
    websocket_api.async_register_command(hass, ws_get_map_preview)
