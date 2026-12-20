"""Home Assistant StateVacuumEntity platform for Botslab."""
from __future__ import annotations

import logging
from typing import Any, Final

from homeassistant.components.vacuum import (
    StateVacuumEntity,
    VacuumActivity,
    VacuumEntityFeature,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import (
    FAN_SPEEDS,
    FAN_SPEEDS_360_TO_HA,
    STATUS_CLEANING,
    STATUS_DOCKED,
    STATUS_ERROR,
    STATUS_IDLE,
    STATUS_PAUSED,
    STATUS_RETURNING,
    describe_error,
)
from .coordinator import BotslabVacuumCoordinator
from .entity import BotslabVacuumEntity, register_dynamic_entities
from .models import BotslabVacuumDevice, ensure_safe_attribute_size, floor_map_entries, simplify_points

_LOGGER = logging.getLogger(__name__)

PARALLEL_UPDATES: Final = 1

# Battery is deliberately absent. Home Assistant 2026.10 removed
# VacuumEntityFeature.BATTERY and dropped battery_level from
# StateVacuumEntity entirely, so referencing either one makes this module fail
# to import and takes the whole config entry down with it. The battery is
# published as its own sensor with SensorDeviceClass.BATTERY instead, which is
# how Home Assistant expects battery to be exposed.
_FEATURES = (
    VacuumEntityFeature.START
    | VacuumEntityFeature.STOP
    | VacuumEntityFeature.PAUSE
    | VacuumEntityFeature.RETURN_HOME
    | VacuumEntityFeature.STATE
    | VacuumEntityFeature.FAN_SPEED
    | VacuumEntityFeature.LOCATE
)

_ACTIVITY_MAP: dict[str, VacuumActivity] = {
    STATUS_CLEANING: VacuumActivity.CLEANING,
    STATUS_DOCKED: VacuumActivity.DOCKED,
    STATUS_PAUSED: VacuumActivity.PAUSED,
    STATUS_IDLE: VacuumActivity.IDLE,
    STATUS_RETURNING: VacuumActivity.RETURNING,
    STATUS_ERROR: VacuumActivity.ERROR,
}


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Botslab vacuum entities from config entry."""
    coordinator = entry.runtime_data.coordinator
    register_dynamic_entities(
        entry,
        coordinator,
        async_add_entities,
        lambda device: [BotslabVacuumRobot(coordinator, device)],
    )


class BotslabVacuumRobot(BotslabVacuumEntity, StateVacuumEntity):
    """Botslab StateVacuumEntity."""

    _attr_supported_features = _FEATURES
    _attr_fan_speed_list = FAN_SPEEDS
    _unrecorded_attributes = frozenset(
        {
            "available_rooms",
            "cleaning_path",
            "no_go_zones",
            "maps",
            "current_location",
            "robot_pose",
            "dock_position",
            "active_segments",
            "ap",
        }
    )

    def __init__(self, coordinator: BotslabVacuumCoordinator, device: BotslabVacuumDevice) -> None:
        super().__init__(coordinator, device)
        self._attr_unique_id = f"{device.device_name}_vacuum"
        self._attr_name = None  # Inherit device name
        self._cached_path_key: tuple[int, int] | None = None
        self._cached_simple_path: list[list[int]] = []
        self._cached_rooms_key: tuple[int, int] | None = None
        self._cached_rooms_attrs: list[dict[str, Any]] = []

    @property
    def activity(self) -> VacuumActivity | None:
        """Return the current vacuum activity."""
        if not self.device:
            return None
        return _ACTIVITY_MAP.get(self.device.status, VacuumActivity.IDLE)

    @property
    def fan_speed(self) -> str | None:
        """Return the current suction power mode."""
        return self.device.fan_speed if self.device else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return extra state attributes."""
        if not self.device:
            return {}
        dev = self.device
        attrs = {
            # Battery & live stats for botslab-vacuum-map-card
            "battery": dev.battery_level,
            "battery_level": dev.battery_level,
            "cleaned_area": dev.cleaned_area_sqm,
            "cleaned_area_sqm": dev.cleaned_area_sqm,
            "cleaning_area": dev.cleaned_area_sqm,
            "cleaning_time": dev.cleaning_time_minutes,
            "cleaning_time_minutes": dev.cleaning_time_minutes,
            "total_cleaning_time_minutes": dev.total_cleaning_time_minutes,
            "total_cleaning_area_sqm": dev.total_cleaning_area_sqm,
            "total_cleaned_area": dev.total_cleaning_area_sqm,
            "total_cleaning_time": dev.total_cleaning_time_minutes,
            "tasks_total_count": dev.tasks_total_count,
            "cleaning_count": dev.tasks_total_count,
            # Device Info & Network for botslab-vacuum-map-card
            "firmware_version": dev.props.get("firmware_version") or dev.props.get("sw_version") or dev.raw.get("softversion") or dev.raw.get("version") or "-",
            "sw_version": dev.props.get("firmware_version") or dev.props.get("sw_version") or dev.raw.get("softversion") or dev.raw.get("version") or "-",
            "ap": dev.props.get("ap") or {
                "ssid": dev.props.get("wifi_ssid") or dev.raw.get("ssid") or "-",
                "rssi": dev.props.get("wifi_rssi") or dev.raw.get("rssi") or "-",
                "ip": dev.props.get("ip") or dev.raw.get("ip") or dev.raw.get("devIp") or "-",
            },
            "wifi_ssid": dev.props.get("wifi_ssid") or dev.raw.get("ssid") or "-",
            "wifi_rssi": dev.props.get("wifi_rssi") or dev.raw.get("rssi") or "-",
            "ip_address": dev.ip_address or dev.props.get("ip") or dev.raw.get("ip") or dev.raw.get("devIp") or "-",
            # Consumable percentages (0 - 100)
            "filter_life_pct": dev.consumables.filter_life_pct,
            "main_brush_life_pct": dev.consumables.main_brush_life_pct,
            "side_brush_life_pct": dev.consumables.side_brush_life_pct,
            "sensor_life_pct": dev.consumables.sensor_clean_pct,
            # Card consumable percentage aliases
            "filter_left": dev.consumables.filter_life_pct,
            "main_brush_left": dev.consumables.main_brush_life_pct,
            "side_brush_left": dev.consumables.side_brush_life_pct,
            "sensor_dirty_left": dev.consumables.sensor_clean_pct,
            # Card consumable remaining hours aliases
            "filter_time_left": dev.consumables.filter_left_hours,
            "main_brush_time_left": dev.consumables.main_brush_left_hours,
            "side_brush_time_left": dev.consumables.side_brush_left_hours,
            "sensor_dirty_time_left": dev.consumables.sensor_left_hours,
            # Backward-compatible hour aliases
            "filter_left_hours": dev.consumables.filter_left_hours,
            "main_brush_left_hours": dev.consumables.main_brush_left_hours,
            "side_brush_left_hours": dev.consumables.side_brush_left_hours,
            "sensor_dirty_left_hours": dev.consumables.sensor_left_hours,
            "status": dev.status,
            "started": dev.status in (STATUS_CLEANING, STATUS_PAUSED, STATUS_RETURNING),
            "segment_cleaning": (
                dev.status in (STATUS_CLEANING, STATUS_PAUSED)
                and (
                    str((dev.props or {}).get("WorkingStatus", "")).strip().lower()
                    in ("2", "cleaninareas", "room_cleaning", "segment_cleaning")
                    or bool(dev.active_segments)
                )
            ),
            "active_segments": list(dev.active_segments) if dev.status in (STATUS_CLEANING, STATUS_PAUSED) else [],
            "zone_cleaning": (
                dev.status in (STATUS_CLEANING, STATUS_PAUSED)
                and str((dev.props or {}).get("WorkingStatus", "")).strip().lower()
                in ("3", "cleaninzones", "zone_cleaning")
            ),
            "water_level": dev.water_level,
            "mop_mode": dev.mop_mode,
            "auto_boost": dev.auto_boost,
            "button_backlight": dev.button_backlight,
            "collision_protection": dev.collision_protection,
            "volume_level": dev.volume_level,
            "mopping_pad_installed": dev.mop_installed,
            "water_tank_installed": dev.water_tank_installed,
            "current_map_id": dev.current_map_id,
            "maps": floor_map_entries(dev.saved_maps, dev.current_map_id),
            "selected_map_id": self._selected_map_id(dev),
            "selected_map": self._selected_map_id(dev),
            "clean_id": dev.clean_id,
            "clean_sub_status": dev.clean_sub_status,
            "current_location": dev.current_location,
            "cleaning_path": self._simplified_path(dev.cleaning_path),
            "robot_pose": dev.robot_pose,
            "dock_position": dev.dock_position,
            "no_go_zones": dev.no_go_zones,
            "error_code": dev.error_code,
            "raw_error_code": dev.raw_error_code if isinstance(dev.raw_error_code, int) and not isinstance(dev.raw_error_code, bool) else 0,
            "error_type": describe_error(
                dev.error_code,
                dev.status,
                dev.raw_error_code,
                dev.error_message,
            ),
            "available_rooms": self._available_rooms_attrs(dev.rooms),
            "serial_number": dev.device_name,
            "product_key": dev.product_key,
        }
        return ensure_safe_attribute_size(attrs)

    def _simplified_path(self, raw_path: list[list[int]] | None) -> list[list[int]]:
        """Memoize RDP path simplification per snapshot list identity + length."""
        if not raw_path:
            return []
        key = (id(raw_path), len(raw_path))
        if self._cached_path_key != key:
            self._cached_simple_path = simplify_points(raw_path, epsilon=100.0, max_points=100)
            self._cached_path_key = key
        return self._cached_simple_path

    def _available_rooms_attrs(self, rooms: list[Any]) -> list[dict[str, Any]]:
        """Memoize room polygon simplification per snapshot list identity + length."""
        if not rooms:
            return []
        key = (id(rooms), len(rooms))
        if self._cached_rooms_key != key:
            self._cached_rooms_attrs = [
                {
                    "id": r.room_id,
                    "name": r.name,
                    "outline": simplify_points(r.outline, epsilon=50.0, max_points=80),
                }
                for r in rooms
            ]
            self._cached_rooms_key = key
        return self._cached_rooms_attrs

    @staticmethod
    def _selected_map_id(dev: BotslabVacuumDevice) -> Any:
        """Return the active map identifier matching both saved_maps entries and numeric MapIDs."""
        active_id: Any = dev.current_map_id
        if dev.saved_maps:
            cur_entry = next(
                (m for m in dev.saved_maps if isinstance(m, dict) and m.get("is_cur") == 1),
                None,
            )
            if cur_entry is not None:
                cur_mid = cur_entry.get("map_id") or cur_entry.get("clean_id")
                if cur_mid not in (None, ""):
                    active_id = cur_mid
        if active_id is not None and str(active_id).strip().isdigit():
            return int(str(active_id).strip())
        return active_id

    async def async_start(self) -> None:
        """Start or resume cleaning."""
        if not self.device:
            return
        initial_status = self.device.status
        if self.activity == VacuumActivity.PAUSED and self.device.status == STATUS_PAUSED:
            await self.coordinator.api.resume_clean(self.device.device_name, self.device.product_key)
        else:
            await self.coordinator.api.start_clean(self.device.device_name, self.device.product_key)
        await self.coordinator.async_request_refresh()
        self.coordinator.watch_state_transition(self.device.device_name, initial_status=initial_status)

    async def async_pause(self) -> None:
        """Pause cleaning."""
        if not self.device:
            return
        initial_status = self.device.status
        await self.coordinator.api.pause_clean(self.device.device_name, self.device.product_key)
        await self.coordinator.async_request_refresh()
        self.coordinator.watch_state_transition(self.device.device_name, initial_status=initial_status)

    async def async_stop(self, **kwargs: Any) -> None:
        """Stop cleaning and return to charging dock."""
        await self.async_return_to_base(**kwargs)

    async def async_return_to_base(self, **kwargs: Any) -> None:
        """Send the vacuum back to its charging dock."""
        if not self.device:
            return
        initial_status = self.device.status
        await self.coordinator.api.return_to_dock(self.device.device_name, self.device.product_key)
        await self.coordinator.async_request_refresh()
        self.coordinator.watch_state_transition(self.device.device_name, initial_status=initial_status)

    async def async_locate(self, **kwargs: Any) -> None:
        """Play sound on robot to locate it."""
        if not self.device:
            return
        await self.coordinator.api.locate(self.device.device_name, self.device.product_key)

    async def async_set_fan_speed(self, fan_speed: str, **kwargs: Any) -> None:
        """Set fan speed (quiet, standard, powerful, max)."""
        if not self.device:
            return
        normalized = str(fan_speed).strip().lower()
        normalized = FAN_SPEEDS_360_TO_HA.get(normalized, normalized)
        if normalized not in FAN_SPEEDS:
            raise ServiceValidationError(
                f"Invalid fan speed '{fan_speed}'. Expected one of: {', '.join(FAN_SPEEDS)}"
            )
        await self.coordinator.api.set_fan_speed(
            self.device.device_name, self.device.product_key, normalized
        )
        await self.coordinator.async_request_refresh()


# Alias for backward compatibility
BotslabVacuum = BotslabVacuumRobot
