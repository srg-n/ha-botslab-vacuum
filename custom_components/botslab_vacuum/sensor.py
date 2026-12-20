"""Sensor platform for Botslab vacuum robot metrics & consumables."""
from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any, Final

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, UnitOfArea, UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity import EntityCategory
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import ERROR_CODE_OPTIONS, describe_error, resolve_error_option
from .coordinator import BotslabVacuumCoordinator
from .entity import BotslabVacuumEntity, register_dynamic_entities
from .models import BotslabVacuumDevice

PARALLEL_UPDATES: Final = 0


def _error_code_state(dev: BotslabVacuumDevice) -> str:
    """Map device fault state to a valid error_code ENUM option."""
    return resolve_error_option(dev.error_code or 0, dev.status)


@dataclass(frozen=True, kw_only=True)
class BotslabSensorEntityDescription(SensorEntityDescription):
    """Describes Botslab sensor entity."""
    value_fn: Callable[[BotslabVacuumDevice], Any]


SENSOR_DESCRIPTIONS: tuple[BotslabSensorEntityDescription, ...] = (
    BotslabSensorEntityDescription(
        key="battery",
        translation_key="battery",
        native_unit_of_measurement=PERCENTAGE,
        device_class=SensorDeviceClass.BATTERY,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda dev: dev.battery_level,
    ),
    BotslabSensorEntityDescription(
        key="clean_time",
        translation_key="clean_time",
        native_unit_of_measurement=UnitOfTime.MINUTES,
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:timer-outline",
        value_fn=lambda dev: dev.cleaning_time_minutes,
    ),
    BotslabSensorEntityDescription(
        key="clean_area",
        translation_key="clean_area",
        native_unit_of_measurement=UnitOfArea.SQUARE_METERS,
        device_class=SensorDeviceClass.AREA,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:texture-box",
        value_fn=lambda dev: dev.cleaned_area_sqm,
    ),
    BotslabSensorEntityDescription(
        key="filter_life",
        translation_key="filter_life",
        native_unit_of_measurement=PERCENTAGE,
        entity_category=EntityCategory.DIAGNOSTIC,
        icon="mdi:air-filter",
        value_fn=lambda dev: dev.consumables.filter_life_pct,
    ),
    BotslabSensorEntityDescription(
        key="main_brush_life",
        translation_key="main_brush_life",
        native_unit_of_measurement=PERCENTAGE,
        entity_category=EntityCategory.DIAGNOSTIC,
        icon="mdi:brush",
        value_fn=lambda dev: dev.consumables.main_brush_life_pct,
    ),
    BotslabSensorEntityDescription(
        key="side_brush_life",
        translation_key="side_brush_life",
        native_unit_of_measurement=PERCENTAGE,
        entity_category=EntityCategory.DIAGNOSTIC,
        icon="mdi:fan",
        value_fn=lambda dev: dev.consumables.side_brush_life_pct,
    ),
    BotslabSensorEntityDescription(
        key="sensor_dirtiness",
        translation_key="sensor_dirtiness",
        native_unit_of_measurement=PERCENTAGE,
        entity_category=EntityCategory.DIAGNOSTIC,
        icon="mdi:radar",
        value_fn=lambda dev: dev.consumables.sensor_clean_pct,
    ),
    BotslabSensorEntityDescription(
        key="total_clean_area",
        translation_key="total_clean_area",
        native_unit_of_measurement=UnitOfArea.SQUARE_METERS,
        device_class=SensorDeviceClass.AREA,
        state_class=SensorStateClass.TOTAL_INCREASING,
        icon="mdi:chart-areaspline",
        value_fn=lambda dev: dev.total_cleaning_area_sqm,
    ),
    BotslabSensorEntityDescription(
        key="total_clean_time",
        translation_key="total_clean_time",
        native_unit_of_measurement=UnitOfTime.MINUTES,
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.TOTAL_INCREASING,
        icon="mdi:history",
        value_fn=lambda dev: dev.total_cleaning_time_minutes,
    ),
    BotslabSensorEntityDescription(
        key="tasks_count",
        translation_key="tasks_count",
        # A bare counter has no unit of measurement, so it must not claim a
        # state class: Home Assistant would try to build long-term statistics
        # from a total it cannot express.
        entity_category=EntityCategory.DIAGNOSTIC,
        icon="mdi:counter",
        value_fn=lambda dev: dev.tasks_total_count,
    ),
    BotslabSensorEntityDescription(
        key="clean_id",
        translation_key="clean_id",
        icon="mdi:identifier",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda dev: dev.clean_id,
    ),
    BotslabSensorEntityDescription(
        key="error_code",
        translation_key="error_code",
        icon="mdi:alert-circle-outline",
        device_class=SensorDeviceClass.ENUM,
        options=ERROR_CODE_OPTIONS,
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=_error_code_state,
    ),
    BotslabSensorEntityDescription(
        key="mop_installed",
        translation_key="mop_installed",
        icon="mdi:water-check",
        device_class=SensorDeviceClass.ENUM,
        options=["installed", "removed"],
        value_fn=lambda dev: (
            None if dev.mop_installed is None
            else ("installed" if dev.mop_installed else "removed")
        ),
    ),
    BotslabSensorEntityDescription(
        key="water_tank_installed",
        translation_key="water_tank_installed",
        icon="mdi:cup-water",
        device_class=SensorDeviceClass.ENUM,
        options=["installed", "removed"],
        value_fn=lambda dev: "installed" if dev.water_tank_installed else "removed",
    ),
)

BASE_STATION_SENSORS: tuple[BotslabSensorEntityDescription, ...] = (
    BotslabSensorEntityDescription(
        key="base_station_status",
        translation_key="base_station_status",
        icon="mdi:home-analytics",
        device_class=SensorDeviceClass.ENUM,
        options=["idle", "washing_mop", "drying_mop", "dust_collecting", "error"],
        value_fn=lambda dev: dev.base_station.status if dev.base_station else "idle",
    ),
    BotslabSensorEntityDescription(
        key="clean_water_tank",
        translation_key="clean_water_tank",
        icon="mdi:water",
        device_class=SensorDeviceClass.ENUM,
        options=["ok", "empty", "missing"],
        value_fn=lambda dev: dev.base_station.clean_water_tank if dev.base_station else "ok",
    ),
    BotslabSensorEntityDescription(
        key="dirty_water_tank",
        translation_key="dirty_water_tank",
        icon="mdi:water-alert",
        device_class=SensorDeviceClass.ENUM,
        options=["ok", "full", "missing"],
        value_fn=lambda dev: dev.base_station.dirty_water_tank if dev.base_station else "ok",
    ),
    BotslabSensorEntityDescription(
        key="dust_bag_status",
        translation_key="dust_bag_status",
        icon="mdi:bag-personal",
        device_class=SensorDeviceClass.ENUM,
        options=["ok", "full", "missing"],
        value_fn=lambda dev: dev.base_station.dust_bag_status if dev.base_station else "ok",
    ),
    BotslabSensorEntityDescription(
        key="mop_drying_remaining_time",
        translation_key="mop_drying_remaining_time",
        icon="mdi:progress-clock",
        native_unit_of_measurement=UnitOfTime.SECONDS,
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda dev: dev.base_station.mop_dry_remain_seconds if dev.base_station else 0,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Botslab sensor entities."""
    coordinator = entry.runtime_data.coordinator

    def _build_for_device(device: BotslabVacuumDevice) -> list[SensorEntity]:
        entities: list[SensorEntity] = [
            BotslabSensor(coordinator, device, description)
            for description in SENSOR_DESCRIPTIONS
        ]
        entities.append(BotslabSchedulesSensor(coordinator, device))
        if device.has_base_station:
            entities.append(BotslabSensor(coordinator, device, BASE_STATION_SENSORS[0]))
        if device.has_mop_wash:
            entities.append(BotslabSensor(coordinator, device, BASE_STATION_SENSORS[1]))
            entities.append(BotslabSensor(coordinator, device, BASE_STATION_SENSORS[2]))
        if device.has_dust_collection:
            entities.append(BotslabSensor(coordinator, device, BASE_STATION_SENSORS[3]))
        if device.has_mop_drying:
            entities.append(BotslabSensor(coordinator, device, BASE_STATION_SENSORS[4]))
        return entities

    register_dynamic_entities(entry, coordinator, async_add_entities, _build_for_device)


class BotslabSensor(BotslabVacuumEntity, SensorEntity):
    """Botslab sensor entity."""

    entity_description: BotslabSensorEntityDescription

    def __init__(
        self,
        coordinator: BotslabVacuumCoordinator,
        device: BotslabVacuumDevice,
        description: BotslabSensorEntityDescription,
    ) -> None:
        super().__init__(coordinator, device)
        self.entity_description = description
        self._attr_unique_id = f"{device.device_name}_{description.key}"
        self._attr_translation_key = description.translation_key

    @property
    def native_value(self) -> Any:
        """Return sensor value."""
        if not self.device:
            return None
        return self.entity_description.value_fn(self.device)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra state attributes for consumables."""
        if not self.device:
            return None
        c = self.device.consumables
        if self.entity_description.key == "filter_life":
            return {"remaining_hours": c.filter_left_hours, "used_hours": c.filter_used_hours}
        if self.entity_description.key == "main_brush_life":
            return {"remaining_hours": c.main_brush_left_hours, "used_hours": c.main_brush_used_hours}
        if self.entity_description.key == "side_brush_life":
            return {"remaining_hours": c.side_brush_left_hours, "used_hours": c.side_brush_used_hours}
        if self.entity_description.key == "sensor_dirtiness":
            return {"remaining_hours": c.sensor_left_hours, "used_hours": c.sensor_used_hours}
        if self.entity_description.key == "error_code":
            code = self.device.error_code or 0
            attrs: dict[str, Any] = {
                "error_code": code,
                "error_type": describe_error(
                    code,
                    self.device.status,
                    self.device.raw_error_code,
                    self.device.error_message,
                ),
                "status": self.device.status,
            }
            if self.device.raw_error_code and self.device.raw_error_code != code:
                attrs["raw_error_code"] = self.device.raw_error_code
            return attrs
        return None


class BotslabSchedulesSensor(BotslabVacuumEntity, SensorEntity):
    """Exposes HA-driven cleaning routines for dashboard cards."""

    _attr_has_entity_name = True
    _attr_translation_key = "schedules"
    _attr_icon = "mdi:calendar-clock"
    _unrecorded_attributes = frozenset({"schedules", "rooms"})

    def __init__(
        self,
        coordinator: BotslabVacuumCoordinator,
        device: BotslabVacuumDevice,
    ) -> None:
        super().__init__(coordinator, device)
        self._attr_unique_id = f"{device.device_name}_schedules"

    @property
    def native_value(self) -> int:
        """Return the count of configured routines."""
        return len(self.coordinator.routines)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Publish routine definitions and room names for the frontend card."""
        routines_out = []
        for i, r in enumerate(self.coordinator.routines):
            routines_out.append({
                "slot": i,
                "time": r.get("time"),
                "days": r.get("days", []),
                "room_ids": r.get("room_ids", []),
                "suction": r.get("suction", "auto"),
                "passes": r.get("passes", 1),
                "active": r.get("active", True),
            })
        rooms_dict = {
            str(rm.room_id): rm.name
            for rm in (self.device.rooms if self.device else [])
        }
        return {
            "schedules": routines_out,
            "rooms": rooms_dict,
        }
