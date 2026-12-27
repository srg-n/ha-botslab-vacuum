"""Home Assistant service registration and payload validation for Botslab Vacuum."""
from __future__ import annotations

import json
import logging
from typing import Any

from homeassistant.const import ATTR_AREA_ID, ATTR_DEVICE_ID
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
import voluptuous as vol

from .const import (
    ATTR_ACTIVE,
    ATTR_CARPETS,
    ATTR_CLEAR_ALL,
    ATTR_CONSUMABLE_TYPE,
    ATTR_DAYS,
    ATTR_DIRECTION,
    ATTR_DURATION,
    ATTR_ENTITY_ID,
    ATTR_FAN_SPEED,
    ATTR_INDEX,
    ATTR_MAP_ID,
    ATTR_MODE,
    ATTR_MOP_MODE,
    ATTR_PASSES,
    ATTR_POINTS,
    ATTR_REPEAT_TIMES,
    ATTR_ROOM_IDS,
    ATTR_ROOM_NAMES,
    ATTR_SLOT,
    ATTR_SPEED,
    ATTR_SUCTION,
    ATTR_TIME,
    ATTR_WATER_LEVEL,
    ATTR_X1,
    ATTR_X2,
    ATTR_Y1,
    ATTR_Y2,
    ATTR_ZONE_TYPE,
    ATTR_ZONES,
    DOMAIN,
    SERVICE_ADD_NO_GO_ZONE,
    SERVICE_ADD_NO_MOP_ZONE,
    SERVICE_CLEAN_ROOMS,
    SERVICE_CLEAN_ZONE,
    SERVICE_CLEAR_CARPET_AREAS,
    SERVICE_CLEAR_NO_GO_ZONES,
    SERVICE_CLEAR_NO_MOP_ZONES,
    SERVICE_DELETE_FLOOR_MAP,
    SERVICE_DELETE_NO_GO_ZONE,
    SERVICE_DELETE_SCHEDULE,
    SERVICE_DRY_MOP,
    SERVICE_EMPTY_DUST_BIN,
    SERVICE_LOCATE,
    SERVICE_REFRESH_ROOMS,
    SERVICE_REMOTE_CONTROL_DRIVE,
    SERVICE_RESET_CONSUMABLE,
    SERVICE_RUN_SCHEDULE,
    SERVICE_SET_CARPET_AREAS,
    SERVICE_SET_MOP_MODE,
    SERVICE_SET_NO_GO_ZONES,
    SERVICE_SET_SCHEDULE,
    SERVICE_SET_WATER_LEVEL,
    SERVICE_SWITCH_FLOOR_MAP,
    SERVICE_SYNC_MAP,
    SERVICE_WASH_MOP,
)
from .coordinator import BotslabRuntimeData, BotslabVacuumCoordinator
from .routine_store import normalize_routine_time

_LOGGER = logging.getLogger(__name__)

# Shared target selector fields so services work with entity_id, device_id, and area_id
_TARGET_SCHEMA_FIELDS: dict[Any, Any] = {
    vol.Optional(ATTR_ENTITY_ID): cv.ensure_list,
    vol.Optional(ATTR_DEVICE_ID): cv.ensure_list,
    vol.Optional(ATTR_AREA_ID): cv.ensure_list,
}


def _parse_room_ids(raw: Any) -> list[str]:
    """Normalize various room ID inputs (int, str, JSON list, dict list) into list of str IDs."""
    if raw is None or isinstance(raw, bool):
        return []
    if isinstance(raw, (int, float)):
        return [str(int(raw))]
    if isinstance(raw, str):
        trimmed = raw.strip()
        if not trimmed:
            return []
        if trimmed.startswith("[") and trimmed.endswith("]"):
            try:
                parsed = json.loads(trimmed)
                return _parse_room_ids(parsed)
            except Exception:
                pass
        return [
            part.strip().strip("'\"")
            for part in trimmed.replace("[", "").replace("]", "").split(",")
            if part.strip().strip("'\"")
        ]
    if isinstance(raw, (list, tuple, set)):
        result: list[str] = []
        for item in raw:
            if isinstance(item, bool):
                continue
            if isinstance(item, dict):
                rid = item.get("id") if item.get("id") is not None else item.get("room_id")
                if rid is not None and not isinstance(rid, bool):
                    s = str(rid).strip()
                    if s:
                        result.append(s)
            elif isinstance(item, (list, tuple)):
                result.extend(_parse_room_ids(item))
            elif item is not None:
                s = str(item).strip().strip("'\"")
                if s:
                    result.append(s)
        return list(dict.fromkeys(result))
    return [str(raw).strip()]


def _normalize_rect_zone(coords: list[float]) -> list[float] | None:
    """Return canonical [min_x, min_y, max_x, max_y] or None if degenerate."""
    x1, y1, x2, y2 = float(coords[0]), float(coords[1]), float(coords[2]), float(coords[3])
    min_x, max_x = min(x1, x2), max(x1, x2)
    min_y, max_y = min(y1, y2), max(y1, y2)
    if min_x == max_x or min_y == max_y:
        return None
    return [min_x, min_y, max_x, max_y]


def _parse_zones(raw: Any) -> list[list[float]]:
    """Normalize zone inputs (nested list, flat 4-tuple, JSON string, dict) into list of [x1, y1, x2, y2]."""
    if raw is None:
        return []
    if isinstance(raw, str):
        trimmed = raw.strip()
        if not trimmed:
            return []
        try:
            parsed = json.loads(trimmed)
            return _parse_zones(parsed)
        except Exception:
            return []
    if isinstance(raw, dict):
        raw = [raw]
    if isinstance(raw, (list, tuple)):
        if not raw:
            return []
        if len(raw) == 4 and all(
            isinstance(c, (int, float)) and not isinstance(c, bool) for c in raw
        ):
            rect = _normalize_rect_zone([float(c) for c in raw])
            return [rect] if rect is not None else []
        zones: list[list[float]] = []
        for item in raw:
            if isinstance(item, (list, tuple)) and len(item) >= 4:
                try:
                    rect = _normalize_rect_zone(
                        [float(item[0]), float(item[1]), float(item[2]), float(item[3])]
                    )
                    if rect is not None:
                        zones.append(rect)
                except (ValueError, TypeError):
                    pass
            elif isinstance(item, dict):
                x1 = item.get("x1", item.get("x_min", item.get("p1_x")))
                y1 = item.get("y1", item.get("y_min", item.get("p1_y")))
                x2 = item.get("x2", item.get("x_max", item.get("p2_x")))
                y2 = item.get("y2", item.get("y_max", item.get("p2_y")))
                if None not in (x1, y1, x2, y2):
                    try:
                        rect = _normalize_rect_zone([float(x1), float(y1), float(x2), float(y2)])
                        if rect is not None:
                            zones.append(rect)
                    except (ValueError, TypeError):
                        pass
        return zones
    return []


def _validate_clean_zones(value: Any) -> list[list[float]]:
    """Voluptuous validator for clean_zone ``zones`` field."""
    if isinstance(value, (list, tuple)):
        if len(value) == 4 and all(
            isinstance(c, (int, float)) and not isinstance(c, bool) for c in value
        ):
            rect = _normalize_rect_zone([float(c) for c in value])
            if rect is None:
                raise vol.Invalid("Zone must have non-zero width and height")
            return [rect]
        if not value:
            raise vol.Invalid("At least one zone is required")
        parsed: list[list[float]] = []
        for item in value:
            if isinstance(item, (list, tuple)):
                if len(item) != 4:
                    raise vol.Invalid(
                        f"Each zone must have exactly 4 coordinates [x1, y1, x2, y2], got {len(item)}"
                    )
                try:
                    coords = [float(c) for c in item]
                except (ValueError, TypeError) as err:
                    raise vol.Invalid("Zone coordinates must be numbers") from err
                rect = _normalize_rect_zone(coords)
                if rect is None:
                    raise vol.Invalid("Zone must have non-zero width and height")
                parsed.append(rect)
            elif isinstance(item, dict):
                pts = item.get("points")
                if isinstance(pts, (list, tuple)) and len(pts) == 4:
                    try:
                        coords = [float(c) for c in pts]
                    except (ValueError, TypeError) as err:
                        raise vol.Invalid("Zone coordinates must be numbers") from err
                else:
                    x1 = item.get("x1", item.get("x_min", item.get("p1_x")))
                    y1 = item.get("y1", item.get("y_min", item.get("p1_y")))
                    x2 = item.get("x2", item.get("x_max", item.get("p2_x")))
                    y2 = item.get("y2", item.get("y_max", item.get("p2_y")))
                    if None in (x1, y1, x2, y2):
                        raise vol.Invalid("Zone dict must contain x1, y1, x2, and y2 or points")
                    try:
                        coords = [float(x1), float(y1), float(x2), float(y2)]
                    except (ValueError, TypeError) as err:
                        raise vol.Invalid("Zone coordinates must be numbers") from err
                rect = _normalize_rect_zone(coords)
                if rect is None:
                    raise vol.Invalid("Zone must have non-zero width and height")
                parsed.append(rect)
            else:
                raise vol.Invalid("Invalid zone entry; expected [x1, y1, x2, y2]")
        return parsed
    raise vol.Invalid("Expected a list of [x1, y1, x2, y2] zone rectangles")


def _extract_area_coords(
    call: ServiceCall, service_name: str
) -> tuple[float, float, float, float]:
    """Extract [x1, y1, x2, y2] coordinates from either points or individual fields."""
    pts = call.data.get(ATTR_POINTS)
    if pts is not None:
        if not isinstance(pts, (list, tuple)) or len(pts) < 4:
            raise ServiceValidationError(
                f"{service_name} requires 4 coordinates in points [x1, y1, x2, y2]"
            )
        return float(pts[0]), float(pts[1]), float(pts[2]), float(pts[3])
    x1 = call.data.get(ATTR_X1)
    y1 = call.data.get(ATTR_Y1)
    x2 = call.data.get(ATTR_X2)
    y2 = call.data.get(ATTR_Y2)
    if None in (x1, y1, x2, y2):
        raise ServiceValidationError(
            f"{service_name} requires either points=[x1, y1, x2, y2] or x1, y1, x2, y2"
        )
    return float(x1), float(y1), float(x2), float(y2)


def register_services(hass: HomeAssistant) -> None:
    """Register custom vacuum services in Home Assistant."""
    if hass.services.has_service(DOMAIN, SERVICE_CLEAN_ROOMS):
        return

    def _targets(call: ServiceCall) -> list[tuple[BotslabVacuumCoordinator, Any]]:
        """Strictly resolve a service call (entity_id, device_id, or area_id) to target devices."""

        def _as_str_list(raw: Any) -> list[str]:
            if isinstance(raw, str):
                return [e.strip() for e in raw.split(",") if e.strip()]
            if isinstance(raw, (list, tuple, set)):
                return [str(e).strip() for e in raw if e]
            return []

        entity_ids = _as_str_list(
            call.data.get(ATTR_ENTITY_ID)
            or call.data.get("entity_ids")
            or call.data.get("entity")
            or []
        )
        device_ids = _as_str_list(call.data.get(ATTR_DEVICE_ID) or [])
        area_ids = _as_str_list(call.data.get(ATTR_AREA_ID) or [])

        all_vacuums: list[tuple[BotslabVacuumCoordinator, Any]] = []
        by_sn: dict[str, tuple[BotslabVacuumCoordinator, Any]] = {}
        for entry in hass.config_entries.async_entries(DOMAIN):
            runtime: BotslabRuntimeData | None = getattr(entry, "runtime_data", None)
            if runtime and runtime.coordinator and runtime.coordinator.data:
                for dev in runtime.coordinator.data.values():
                    pair = (runtime.coordinator, dev)
                    all_vacuums.append(pair)
                    by_sn[dev.device_name] = pair

        if not entity_ids and not device_ids and not area_ids:
            _LOGGER.warning(
                "%s was called without a target entity, device, or area, so it was ignored. "
                "Pass entity_id, device_id, or area_id to choose which robot should run the command.",
                call.service,
            )
            return []

        entities = er.async_get(hass)
        devices = dr.async_get(hass)

        selected: list[tuple[BotslabVacuumCoordinator, Any]] = []
        selected_sns: set[str] = set()
        unknown: list[str] = []

        def _add_pair(pair: tuple[BotslabVacuumCoordinator, Any]) -> None:
            sn = pair[1].device_name
            if sn not in selected_sns:
                selected_sns.add(sn)
                selected.append(pair)

        def _resolve_device_entry(device_entry: dr.DeviceEntry | None) -> bool:
            if not device_entry:
                return False
            serial = next(
                (
                    identifier
                    for domain, identifier in device_entry.identifiers
                    if domain == DOMAIN
                ),
                None,
            )
            if serial and serial in by_sn:
                _add_pair(by_sn[serial])
                return True
            return False

        for area_id in area_ids:
            area_matched = False
            for dev_entry in dr.async_entries_for_area(devices, area_id):
                if _resolve_device_entry(dev_entry):
                    area_matched = True
            for ent_entry in er.async_entries_for_area(entities, area_id):
                if ent_entry.platform == DOMAIN and ent_entry.device_id:
                    if _resolve_device_entry(devices.async_get(ent_entry.device_id)):
                        area_matched = True
            if not area_matched:
                unknown.append(f"area:{area_id}")

        for device_id in device_ids:
            if not _resolve_device_entry(devices.async_get(device_id)):
                unknown.append(f"device:{device_id}")

        for entity_id in entity_ids:
            matched = False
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
                    _add_pair((runtime.coordinator, device))
                    matched = True

            if not matched:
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
                        _add_pair((coord, dev))
                        matched = True
                        break

            if not matched:
                unknown.append(entity_id)

        if unknown:
            _LOGGER.error(
                "%s failed: could not resolve target entity/device: %s",
                call.service,
                ", ".join(unknown),
            )
            raise ServiceValidationError(
                f"Unknown or offline target entity for {call.service}: {', '.join(unknown)}"
            )

        return selected

    async def handle_clean_rooms(call: ServiceCall) -> None:
        raw_rooms = None
        for key in (ATTR_ROOM_IDS, "segments", "room_id", "rooms", "selection"):
            val = call.data.get(key)
            if val is not None and val != "" and val != []:
                raw_rooms = val
                break
        room_names = call.data.get(ATTR_ROOM_NAMES)
        repeat = call.data.get(ATTR_REPEAT_TIMES) or call.data.get("repeats") or 1
        try:
            repeat = int(repeat)
        except (ValueError, TypeError):
            repeat = 1
        speed = call.data.get(ATTR_FAN_SPEED)
        water = call.data.get(ATTR_WATER_LEVEL)
        rooms_config = call.data.get("rooms_config")
        auto_order = bool(call.data.get("auto_order", False))

        room_ids = _parse_room_ids(raw_rooms)
        wanted_names = [n.strip().lower() for n in (room_names or []) if n and n.strip()]

        if not room_ids and not wanted_names:
            raise ServiceValidationError("clean_rooms called without room IDs or room names")

        for coordinator, dev in _targets(call):
            target_ids = list(room_ids)
            if wanted_names:
                name_map = {r.name.lower(): r.room_id for r in dev.rooms}
                missing = [n for n in wanted_names if n not in name_map]
                if missing:
                    _LOGGER.warning(
                        "Unknown room name(s) for %s: %s", dev.device_name, ", ".join(missing)
                    )
                for name in wanted_names:
                    rid = name_map.get(name)
                    if rid is not None and str(rid).strip() != "" and str(rid) not in target_ids:
                        target_ids.append(str(rid))

            target_ids = list(dict.fromkeys(target_ids))
            if not target_ids:
                continue

            _LOGGER.info(
                "handle_clean_rooms dispatching to %s (%s): rooms=%s, repeats=%d, speed=%s, water=%s",
                dev.device_title,
                dev.device_name,
                target_ids,
                repeat,
                speed,
                water,
            )
            initial_status = dev.status
            await coordinator.api.clean_rooms(
                sn=dev.device_name,
                product_key=dev.product_key,
                room_ids=target_ids,
                repeat_times=repeat,
                fan_speed=speed,
                water_level=water,
                rooms_config=rooms_config,
                auto_order=auto_order,
            )
            if hasattr(coordinator, "set_active_room_order"):
                coordinator.set_active_room_order(dev.device_name, target_ids)
            coordinator.clear_map_cache(dev.device_name)
            await coordinator.async_request_refresh()
            coordinator.watch_state_transition(dev.device_name, initial_status=initial_status)

    async def handle_clean_zone(call: ServiceCall) -> None:
        raw_zones = (
            call.data.get(ATTR_ZONES)
            or call.data.get("zone")
            or call.data.get("selection")
            or []
        )
        zones = _parse_zones(raw_zones)
        repeat = call.data.get(ATTR_REPEAT_TIMES) or call.data.get("repeats") or 1
        try:
            repeat = int(repeat)
        except (ValueError, TypeError):
            repeat = 1
        speed = call.data.get(ATTR_FAN_SPEED)
        water = call.data.get(ATTR_WATER_LEVEL)

        if not zones:
            raise ServiceValidationError(f"clean_zone called without valid zones: {raw_zones}")

        for coordinator, dev in _targets(call):
            _LOGGER.info(
                "handle_clean_zone dispatching to %s (%s): zones=%s, repeats=%d, speed=%s, water=%s",
                dev.device_title,
                dev.device_name,
                zones,
                repeat,
                speed,
                water,
            )
            initial_status = dev.status
            await coordinator.api.clean_zone(
                sn=dev.device_name,
                product_key=dev.product_key,
                zones=zones,
                repeat_times=repeat,
                fan_speed=speed,
                water_level=water,
            )
            coordinator.clear_map_cache(dev.device_name)
            await coordinator.async_request_refresh()
            coordinator.watch_state_transition(dev.device_name, initial_status=initial_status)

    async def handle_set_water_level(call: ServiceCall) -> None:
        water = call.data.get(ATTR_WATER_LEVEL)
        for coordinator, dev in _targets(call):
            await coordinator.api.set_water_level(dev.device_name, dev.product_key, water)
            await coordinator.async_request_refresh()

    async def handle_set_mop_mode(call: ServiceCall) -> None:
        mode = call.data.get(ATTR_MOP_MODE)
        for coordinator, dev in _targets(call):
            await coordinator.api.set_mop_mode(dev.device_name, dev.product_key, mode)
            await coordinator.async_request_refresh()

    async def handle_refresh_rooms(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_refresh_rooms(dev.device_name)

    async def handle_sync_map(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_sync_map(dev.device_name)

    async def handle_locate(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.api.locate(dev.device_name, dev.product_key)

    async def handle_reset_consumable(call: ServiceCall) -> None:
        consumable = call.data.get(ATTR_CONSUMABLE_TYPE) or call.data.get("consumable")
        if not consumable:
            raise ServiceValidationError("reset_consumable requires a consumable_type")
        for coordinator, dev in _targets(call):
            await coordinator.reset_consumable(dev.device_name, consumable)

    async def handle_set_no_go_zones(call: ServiceCall) -> None:
        zones = call.data.get(ATTR_ZONES, [])
        mode = call.data.get(ATTR_MODE, "replace")
        zone_type = call.data.get(ATTR_ZONE_TYPE, "forbid")

        for coordinator, dev in _targets(call):
            if mode == "clear":
                await coordinator.async_clear_no_go_zones(dev.device_name)
                continue

            parsed_zones: list[dict[str, Any]] = []
            for z in zones or []:
                if isinstance(z, dict):
                    parsed_zones.append(z)
                elif isinstance(z, (list, tuple)) and len(z) >= 4:
                    x1, y1, x2, y2 = float(z[0]), float(z[1]), float(z[2]), float(z[3])
                    min_x, max_x = int(round(min(x1, x2))), int(round(max(x1, x2)))
                    min_y, max_y = int(round(min(y1, y2))), int(round(max(y1, y2)))
                    entry_zone: dict[str, Any] = {
                        "type": zone_type,
                        "points": [min_x, min_y, max_x, max_y],
                    }
                    if zone_type in ("line", "wall", "virtual_wall"):
                        entry_zone["vertexs"] = [
                            [int(round(x1)), int(round(y1))],
                            [int(round(x2)), int(round(y2))],
                        ]
                    parsed_zones.append(entry_zone)

            if mode == "add":
                saved_zones = getattr(coordinator, "_saved_no_go_zones", {})
                if dev.device_name in saved_zones:
                    existing = list(saved_zones[dev.device_name])
                else:
                    existing = list(dev.no_go_zones)
                known = {
                    (str(z.get("type") or ""), tuple(z.get("points") or []))
                    for z in existing
                }
                combined = existing + [
                    z
                    for z in parsed_zones
                    if (str(z.get("type") or ""), tuple(z.get("points") or [])) not in known
                ]
                await coordinator.async_set_no_go_zones(dev.device_name, combined)
            else:
                await coordinator.async_set_no_go_zones(dev.device_name, parsed_zones)

    async def handle_add_no_go_zone(call: ServiceCall) -> None:
        zone_type = call.data.get(ATTR_ZONE_TYPE, "forbid")
        x1, y1, x2, y2 = _extract_area_coords(call, SERVICE_ADD_NO_GO_ZONE)
        for coordinator, dev in _targets(call):
            await coordinator.async_add_no_go_zone(
                dev.device_name, x1, y1, x2, y2, zone_type=zone_type
            )

    async def handle_add_no_mop_zone(call: ServiceCall) -> None:
        x1, y1, x2, y2 = _extract_area_coords(call, SERVICE_ADD_NO_MOP_ZONE)
        for coordinator, dev in _targets(call):
            await coordinator.async_add_no_go_zone(
                dev.device_name, x1, y1, x2, y2, zone_type="mop"
            )

    async def handle_delete_no_go_zone(call: ServiceCall) -> None:
        index = call.data.get(ATTR_INDEX)
        zone_type = call.data.get(ATTR_ZONE_TYPE)
        points = call.data.get(ATTR_POINTS)
        clear_all = call.data.get(ATTR_CLEAR_ALL, False)
        for coordinator, dev in _targets(call):
            await coordinator.async_delete_no_go_zone(
                dev.device_name,
                index=index,
                zone_type=zone_type,
                points=points,
                clear_all=clear_all,
            )

    async def handle_clear_no_go_zones(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_clear_no_go_zones(dev.device_name, zone_type="forbid")

    async def handle_clear_no_mop_zones(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_clear_no_go_zones(dev.device_name, zone_type="mop")

    async def handle_set_schedule(call: ServiceCall) -> None:
        time_str = normalize_routine_time(call.data[ATTR_TIME])
        days = call.data[ATTR_DAYS]
        room_ids = call.data.get(ATTR_ROOM_IDS, [])
        suction = call.data.get(ATTR_SUCTION, "auto")
        passes = call.data.get(ATTR_PASSES, 1)
        active = call.data.get(ATTR_ACTIVE, True)
        slot = call.data.get(ATTR_SLOT, -1)

        seen_coords: set[int] = set()
        for coordinator, dev in _targets(call):
            coord_key = id(coordinator)
            if coord_key in seen_coords:
                continue
            seen_coords.add(coord_key)
            routine: dict[str, Any] = {
                "time": time_str,
                "days": [int(d) for d in (days or [])],
                "room_ids": [str(r) for r in (room_ids or [])],
                "suction": suction,
                "passes": 2 if int(passes) == 2 else 1,
                "active": bool(active),
            }
            if dev is not None and getattr(dev, "device_name", None):
                routine["device_sn"] = dev.device_name
            routines = list(coordinator.routines)
            if 0 <= slot < len(routines):
                routines[slot] = routine
            else:
                routines.append(routine)
            await coordinator.save_routines(routines)

    async def handle_delete_schedule(call: ServiceCall) -> None:
        slot = int(call.data[ATTR_SLOT])
        seen_coords: set[int] = set()
        for coordinator, _ in _targets(call):
            coord_key = id(coordinator)
            if coord_key in seen_coords:
                continue
            seen_coords.add(coord_key)
            routines = list(coordinator.routines)
            if 0 <= slot < len(routines):
                routines.pop(slot)
                await coordinator.save_routines(routines)
            else:
                _LOGGER.warning("delete_schedule: slot %d out of range", slot)

    async def handle_run_schedule(call: ServiceCall) -> None:
        slot = int(call.data[ATTR_SLOT])
        seen_coords: set[int] = set()
        for coordinator, _ in _targets(call):
            coord_key = id(coordinator)
            if coord_key in seen_coords:
                continue
            seen_coords.add(coord_key)
            routines = coordinator.routines
            if 0 <= slot < len(routines):
                await coordinator.async_run_routine(routines[slot])
            else:
                _LOGGER.warning("run_schedule: slot %d out of range", slot)

    async def handle_empty_dust_bin(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_empty_dust_bin(dev.device_name)

    async def handle_wash_mop(call: ServiceCall) -> None:
        wash_type = int(call.data.get("wash_type", 0))
        for coordinator, dev in _targets(call):
            await coordinator.async_wash_mop(dev.device_name, wash_type=wash_type)

    async def handle_dry_mop(call: ServiceCall) -> None:
        duration = int(call.data.get("duration", 120))
        for coordinator, dev in _targets(call):
            await coordinator.async_dry_mop(dev.device_name, duration_minutes=duration)

    async def handle_set_carpet_areas(call: ServiceCall) -> None:
        carpets = call.data.get(ATTR_CARPETS, [])
        for coordinator, dev in _targets(call):
            await coordinator.async_set_carpet_areas(dev.device_name, carpets)

    async def handle_clear_carpet_areas(call: ServiceCall) -> None:
        for coordinator, dev in _targets(call):
            await coordinator.async_clear_carpet_areas(dev.device_name)

    async def handle_switch_floor_map(call: ServiceCall) -> None:
        map_id = call.data[ATTR_MAP_ID]
        for coordinator, dev in _targets(call):
            await coordinator.async_switch_floor_map(dev.device_name, map_id)

    async def handle_delete_floor_map(call: ServiceCall) -> None:
        map_id = call.data[ATTR_MAP_ID]
        for coordinator, dev in _targets(call):
            await coordinator.async_delete_floor_map(dev.device_name, map_id)

    async def handle_remote_control_drive(call: ServiceCall) -> None:
        direction = call.data[ATTR_DIRECTION]
        speed = int(call.data.get(ATTR_SPEED, 250))
        for coordinator, dev in _targets(call):
            await coordinator.async_remote_control_drive(
                dev.device_name, direction, speed
            )

    clean_rooms_schema = vol.Schema(
        {
            **_TARGET_SCHEMA_FIELDS,
            vol.Optional(ATTR_ROOM_IDS): cv.ensure_list,
            vol.Optional("segments"): cv.ensure_list,
            vol.Optional(ATTR_ROOM_NAMES): vol.All(cv.ensure_list, [cv.string]),
            vol.Optional(ATTR_REPEAT_TIMES, default=1): vol.All(
                vol.Coerce(int), vol.Range(min=1, max=10)
            ),
            vol.Optional("repeats"): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
            vol.Optional(ATTR_FAN_SPEED): cv.string,
            vol.Optional(ATTR_WATER_LEVEL): cv.string,
            vol.Optional("rooms_config"): vol.Any(dict, list),
            vol.Optional("auto_order", default=False): cv.boolean,
        },
        extra=vol.ALLOW_EXTRA,
    )
    clean_zone_schema = vol.Schema(
        {
            **_TARGET_SCHEMA_FIELDS,
            vol.Required(ATTR_ZONES): _validate_clean_zones,
            vol.Optional(ATTR_REPEAT_TIMES, default=1): vol.All(
                vol.Coerce(int), vol.Range(min=1, max=10)
            ),
            vol.Optional(ATTR_FAN_SPEED): cv.string,
            vol.Optional(ATTR_WATER_LEVEL): cv.string,
        },
        extra=vol.ALLOW_EXTRA,
    )
    clean_zone_alias_schema = vol.Schema(
        {
            **_TARGET_SCHEMA_FIELDS,
            vol.Optional(ATTR_ZONES): _validate_clean_zones,
            vol.Optional("zone"): _validate_clean_zones,
            vol.Optional(ATTR_REPEAT_TIMES, default=1): vol.All(
                vol.Coerce(int), vol.Range(min=1, max=10)
            ),
            vol.Optional("repeats"): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
            vol.Optional(ATTR_FAN_SPEED): cv.string,
            vol.Optional(ATTR_WATER_LEVEL): cv.string,
        },
        extra=vol.ALLOW_EXTRA,
    )

    hass.services.async_register(
        DOMAIN, SERVICE_CLEAN_ROOMS, handle_clean_rooms, schema=clean_rooms_schema
    )
    hass.services.async_register(
        DOMAIN, SERVICE_CLEAN_ZONE, handle_clean_zone, schema=clean_zone_schema
    )
    hass.services.async_register(
        DOMAIN, "vacuum_clean_segment", handle_clean_rooms, schema=clean_rooms_schema
    )
    hass.services.async_register(
        DOMAIN, "vacuum_clean_zone", handle_clean_zone, schema=clean_zone_alias_schema
    )

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_WATER_LEVEL,
        handle_set_water_level,
        schema=vol.Schema(
            {**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_WATER_LEVEL): cv.string}
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_MOP_MODE,
        handle_set_mop_mode,
        schema=vol.Schema(
            {**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_MOP_MODE): cv.string}
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_REFRESH_ROOMS,
        handle_refresh_rooms,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SYNC_MAP,
        handle_sync_map,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_LOCATE,
        handle_locate,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )

    reset_consumable_schema = vol.Schema(
        {
            **_TARGET_SCHEMA_FIELDS,
            vol.Optional(ATTR_CONSUMABLE_TYPE): cv.string,
            vol.Optional("consumable"): cv.string,
        }
    )
    hass.services.async_register(
        DOMAIN, SERVICE_RESET_CONSUMABLE, handle_reset_consumable, schema=reset_consumable_schema
    )
    hass.services.async_register(
        DOMAIN, "vacuum_reset_consumable", handle_reset_consumable, schema=reset_consumable_schema
    )

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_NO_GO_ZONES,
        handle_set_no_go_zones,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Optional(ATTR_ZONES, default=[]): vol.All(cv.ensure_list),
                vol.Optional(ATTR_MODE, default="replace"): vol.In(["replace", "add", "clear"]),
                vol.Optional(ATTR_ZONE_TYPE, default="forbid"): vol.In(
                    ["forbid", "mop", "line", "carpet_rect"]
                ),
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_ADD_NO_GO_ZONE,
        handle_add_no_go_zone,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Optional(ATTR_X1): vol.Coerce(float),
                vol.Optional(ATTR_Y1): vol.Coerce(float),
                vol.Optional(ATTR_X2): vol.Coerce(float),
                vol.Optional(ATTR_Y2): vol.Coerce(float),
                vol.Optional(ATTR_POINTS): vol.All(cv.ensure_list, [vol.Coerce(float)]),
                vol.Optional(ATTR_ZONE_TYPE, default="forbid"): vol.In(
                    ["forbid", "mop", "line", "carpet_rect"]
                ),
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_ADD_NO_MOP_ZONE,
        handle_add_no_mop_zone,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Optional(ATTR_X1): vol.Coerce(float),
                vol.Optional(ATTR_Y1): vol.Coerce(float),
                vol.Optional(ATTR_X2): vol.Coerce(float),
                vol.Optional(ATTR_Y2): vol.Coerce(float),
                vol.Optional(ATTR_POINTS): vol.All(cv.ensure_list, [vol.Coerce(float)]),
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DELETE_NO_GO_ZONE,
        handle_delete_no_go_zone,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Optional(ATTR_INDEX): vol.Coerce(int),
                vol.Optional(ATTR_ZONE_TYPE): vol.In(
                    ["forbid", "mop", "line", "carpet_rect"]
                ),
                vol.Optional(ATTR_POINTS): vol.All(cv.ensure_list, [vol.Coerce(float)]),
                vol.Optional(ATTR_CLEAR_ALL, default=False): cv.boolean,
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_CLEAR_NO_GO_ZONES,
        handle_clear_no_go_zones,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_CLEAR_NO_MOP_ZONES,
        handle_clear_no_mop_zones,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_SCHEDULE,
        handle_set_schedule,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Required(ATTR_TIME): cv.string,
                vol.Required(ATTR_DAYS): vol.All(
                    cv.ensure_list, [vol.All(vol.Coerce(int), vol.Range(min=0, max=6))]
                ),
                vol.Optional(ATTR_ROOM_IDS, default=[]): vol.All(cv.ensure_list, [cv.string]),
                vol.Optional(ATTR_SUCTION, default="auto"): vol.In(
                    ["quiet", "standard", "powerful", "max", "auto"]
                ),
                vol.Optional(ATTR_PASSES, default=1): vol.In([1, 2]),
                vol.Optional(ATTR_ACTIVE, default=True): cv.boolean,
                vol.Optional(ATTR_SLOT, default=-1): vol.Coerce(int),
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DELETE_SCHEDULE,
        handle_delete_schedule,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_SLOT): vol.Coerce(int)}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_RUN_SCHEDULE,
        handle_run_schedule,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_SLOT): vol.Coerce(int)}),
    )

    hass.services.async_register(
        DOMAIN,
        SERVICE_EMPTY_DUST_BIN,
        handle_empty_dust_bin,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_WASH_MOP,
        handle_wash_mop,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Optional("wash_type", default=0): vol.All(vol.Coerce(int), vol.In([0, 1])),
            }
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DRY_MOP,
        handle_dry_mop,
        schema=vol.Schema(
            {**_TARGET_SCHEMA_FIELDS, vol.Optional(ATTR_DURATION, default=120): vol.Coerce(int)}
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_CARPET_AREAS,
        handle_set_carpet_areas,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_CARPETS): cv.ensure_list}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_CLEAR_CARPET_AREAS,
        handle_clear_carpet_areas,
        schema=vol.Schema({**_TARGET_SCHEMA_FIELDS}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SWITCH_FLOOR_MAP,
        handle_switch_floor_map,
        schema=vol.Schema(
            {**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_MAP_ID): vol.Any(int, cv.string)}
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DELETE_FLOOR_MAP,
        handle_delete_floor_map,
        schema=vol.Schema(
            {**_TARGET_SCHEMA_FIELDS, vol.Required(ATTR_MAP_ID): vol.Any(int, cv.string)}
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_REMOTE_CONTROL_DRIVE,
        handle_remote_control_drive,
        schema=vol.Schema(
            {
                **_TARGET_SCHEMA_FIELDS,
                vol.Required(ATTR_DIRECTION): vol.Any(
                    vol.All(vol.Coerce(int), vol.Range(min=0, max=4)),
                    cv.string,
                ),
                vol.Optional(ATTR_SPEED, default=250): vol.Coerce(int),
            }
        ),
    )
