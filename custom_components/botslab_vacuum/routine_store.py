"""Persistent storage for Botslab cleaning routines.

Routines were historically stored inside ``ConfigEntry.options["routines"]``,
which caused two bugs:
1. Saving the integration OptionsFlow overwrote ``entry.options`` and wiped all
   user routines.
2. Saving or editing any routine triggered ``async_update_entry`` and reloaded
   the entire integration.

Moving routines into Home Assistant's ``Store`` isolates routine mutations from
config entry options while migrating any pre-existing routines once on startup.
"""
from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1


def normalize_routine_time(raw: Any) -> str:
    """Normalize a schedule time string (e.g. ``HH:MM:SS`` or ``H:MM``) to ``HH:MM``."""
    text = str(raw or "").strip()
    if not text:
        return ""
    parts = text.split(":")
    if len(parts) >= 2:
        try:
            hour = int(parts[0])
            minute = int(parts[1])
            if 0 <= hour <= 23 and 0 <= minute <= 59:
                return f"{hour:02d}:{minute:02d}"
        except (ValueError, TypeError):
            pass
    return text[:5] if len(text) >= 5 else text


def normalize_routine(raw: dict[str, Any]) -> dict[str, Any]:
    """Return a clean, normalized copy of a routine definition."""
    days: list[int] = []
    for d in raw.get("days") or []:
        try:
            day_i = int(d)
            if 0 <= day_i <= 6 and day_i not in days:
                days.append(day_i)
        except (ValueError, TypeError):
            continue

    passes_raw = raw.get("passes", 1)
    try:
        passes = 2 if int(passes_raw) == 2 else 1
    except (ValueError, TypeError):
        passes = 1

    normalized: dict[str, Any] = {
        "time": normalize_routine_time(raw.get("time")),
        "days": days,
        "room_ids": [str(r) for r in (raw.get("room_ids") or [])],
        "suction": str(raw.get("suction") or "auto"),
        "passes": passes,
        "active": bool(raw.get("active", True)),
    }
    device_sn = str(raw.get("device_sn") or "").strip()
    if device_sn:
        normalized["device_sn"] = device_sn
    return normalized


class BotslabRoutineStore:
    """Per-config-entry persistent storage for HA-driven cleaning routines."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self._hass = hass
        self._entry = entry
        self._routines: list[dict[str, Any]] = []
        self._loaded: bool = False
        self._store: Store[dict[str, Any]] | None = None
        try:
            # In pure unit tests ``hass`` may be a MagicMock without real storage.
            if hass is not None and entry is not None and getattr(entry, "entry_id", None):
                store = Store(
                    hass,
                    STORAGE_VERSION,
                    f"{DOMAIN}.routines.{entry.entry_id}",
                )
                if hasattr(store, "async_load") and hasattr(store, "async_save"):
                    self._store = store
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Routine Store unavailable, falling back to memory: %s", err)
            self._store = None

    @property
    def routines(self) -> list[dict[str, Any]]:
        """Return a shallow copy of currently cached routines."""
        if not self._loaded and self._entry is not None:
            opts = getattr(self._entry, "options", None)
            if isinstance(opts, dict) and isinstance(opts.get("routines"), list):
                return [
                    normalize_routine(r)
                    for r in opts["routines"]
                    if isinstance(r, dict)
                ]
        return [dict(r) for r in self._routines]

    async def async_load(self) -> list[dict[str, Any]]:
        """Load routines from HA Store and migrate legacy ``entry.options['routines']``."""
        stored_list: list[dict[str, Any]] = []
        if self._store is not None:
            try:
                raw = await self._store.async_load()
                if isinstance(raw, dict) and isinstance(raw.get("routines"), list):
                    stored_list = [
                        normalize_routine(r)
                        for r in raw["routines"]
                        if isinstance(r, dict)
                    ]
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Failed loading routine store: %s", err)

        # One-time migration from legacy entry.options["routines"]
        legacy_opts = getattr(self._entry, "options", None) if self._entry else None
        if isinstance(legacy_opts, dict) and "routines" in legacy_opts:
            legacy_raw = legacy_opts.get("routines")
            if isinstance(legacy_raw, list) and not stored_list:
                stored_list = [
                    normalize_routine(r)
                    for r in legacy_raw
                    if isinstance(r, dict)
                ]
                if stored_list:
                    await self._async_persist(stored_list)
            # Clean legacy key out of entry.options so OptionsFlow never collides with it
            cleaned_options = {k: v for k, v in legacy_opts.items() if k != "routines"}
            config_entries = getattr(self._hass, "config_entries", None)
            if config_entries is not None and hasattr(config_entries, "async_update_entry"):
                try:
                    config_entries.async_update_entry(self._entry, options=cleaned_options)
                except Exception as err:  # noqa: BLE001
                    _LOGGER.debug("Failed cleaning legacy routines from entry.options: %s", err)

        self._routines = stored_list
        self._loaded = True
        return self.routines

    async def _async_persist(self, routines: list[dict[str, Any]]) -> None:
        """Write routines to HA Store if available."""
        if self._store is None:
            return
        try:
            await self._store.async_save({"routines": routines})
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Failed persisting routines to storage: %s", err)

    async def async_save(self, routines: list[dict[str, Any]]) -> None:
        """Normalize and persist the routine list."""
        normalized = [
            normalize_routine(r)
            for r in (routines or [])
            if isinstance(r, dict)
        ]
        self._routines = normalized
        self._loaded = True
        await self._async_persist(normalized)
