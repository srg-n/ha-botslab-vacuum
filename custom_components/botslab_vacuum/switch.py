"""Switch platform for Botslab vacuum robot toggles."""
from __future__ import annotations

from collections.abc import Callable, Coroutine
from dataclasses import dataclass
from typing import Any, Final

from homeassistant.components.switch import SwitchEntity, SwitchEntityDescription
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity import EntityCategory
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import BotslabVacuumCoordinator
from .entity import BotslabVacuumEntity, register_dynamic_entities
from .models import BotslabVacuumDevice

PARALLEL_UPDATES: Final = 1


@dataclass(frozen=True, kw_only=True)
class BotslabSwitchEntityDescription(SwitchEntityDescription):
    """Describes Botslab switch entity."""
    is_on_fn: Callable[[BotslabVacuumDevice], bool]
    set_fn: Callable[[BotslabVacuumCoordinator, BotslabVacuumDevice, bool], Coroutine[Any, Any, None]]


SWITCH_DESCRIPTIONS: tuple[BotslabSwitchEntityDescription, ...] = (
    BotslabSwitchEntityDescription(
        key="auto_boost",
        translation_key="auto_boost",
        icon="mdi:fan-plus",
        is_on_fn=lambda dev: dev.auto_boost,
        set_fn=lambda coord, dev, state: coord.api.set_auto_boost(
            dev.device_name, dev.product_key, state
        ),
    ),
    BotslabSwitchEntityDescription(
        key="button_backlight",
        translation_key="button_backlight",
        icon="mdi:lightbulb-outline",
        entity_category=EntityCategory.CONFIG,
        is_on_fn=lambda dev: dev.button_backlight,
        set_fn=lambda coord, dev, state: coord.api.set_button_backlight(
            dev.device_name, dev.product_key, state
        ),
    ),
    BotslabSwitchEntityDescription(
        key="collision_protection",
        translation_key="collision_protection",
        icon="mdi:shield-car",
        entity_category=EntityCategory.CONFIG,
        is_on_fn=lambda dev: dev.collision_protection,
        set_fn=lambda coord, dev, state: coord.api.set_collision_protection(
            dev.device_name, dev.product_key, state
        ),
    ),
    BotslabSwitchEntityDescription(
        key="child_lock",
        translation_key="child_lock",
        icon="mdi:account-lock",
        entity_category=EntityCategory.CONFIG,
        is_on_fn=lambda dev: dev.child_lock,
        set_fn=lambda coord, dev, state: coord.async_set_child_lock(
            dev.device_name, state
        ),
    ),
    BotslabSwitchEntityDescription(
        key="dnd_enabled",
        translation_key="dnd_enabled",
        icon="mdi:bell-cancel",
        entity_category=EntityCategory.CONFIG,
        is_on_fn=lambda dev: dev.dnd_enabled,
        set_fn=lambda coord, dev, state: coord.async_set_dnd(
            dev.device_name,
            state,
            start=dev.dnd_start or "22:00",
            end=dev.dnd_end or "08:00",
        ),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Botslab switch entities."""
    coordinator = entry.runtime_data.coordinator
    if coordinator.api.is_legacy_360:
        return

    def _build_for_device(device: BotslabVacuumDevice) -> list[SwitchEntity]:
        entities: list[SwitchEntity] = []
        for desc in SWITCH_DESCRIPTIONS:
            if desc.key == "child_lock" and not device.has_child_lock:
                continue
            if desc.key == "dnd_enabled" and not device.has_dnd:
                continue
            entities.append(BotslabSwitch(coordinator, device, desc))
        return entities

    register_dynamic_entities(entry, coordinator, async_add_entities, _build_for_device)


class BotslabSwitch(BotslabVacuumEntity, SwitchEntity):
    """Representation of a Botslab switch toggle."""

    entity_description: BotslabSwitchEntityDescription

    def __init__(
        self,
        coordinator: BotslabVacuumCoordinator,
        device: BotslabVacuumDevice,
        description: BotslabSwitchEntityDescription,
    ) -> None:
        super().__init__(coordinator, device)
        self.entity_description = description
        self._attr_unique_id = f"{device.device_name}_{description.key}"
        self._attr_translation_key = description.translation_key

    @property
    def is_on(self) -> bool:
        """Return true if switch is on."""
        if not self.device:
            return False
        return self.entity_description.is_on_fn(self.device)

    async def async_turn_on(self, **kwargs: Any) -> None:
        """Turn switch on."""
        if not self.device:
            return
        await self.entity_description.set_fn(self.coordinator, self.device, True)
        await self.coordinator.async_request_refresh()

    async def async_turn_off(self, **kwargs: Any) -> None:
        """Turn switch off."""
        if not self.device:
            return
        await self.entity_description.set_fn(self.coordinator, self.device, False)
        await self.coordinator.async_request_refresh()
