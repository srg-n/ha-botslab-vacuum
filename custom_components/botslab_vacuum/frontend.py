"""Bundled Lovelace frontend card registration for Botslab Vacuum."""
from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

# Frontend cards bundled in ./www and auto-registered so dashboards work zero-config
_CARDS = ["botslab-routines-card.js", "botslab-vacuum-map-card.js"]


def _stat_card_mtimes(www: Path, cards: list[str]) -> dict[str, int]:
    """Read file modification timestamps off the event loop."""
    mtimes: dict[str, int] = {}
    for card in cards:
        card_file = www / card
        mtimes[card] = int(card_file.stat().st_mtime) if card_file.exists() else 0
    return mtimes


async def _register_resources(
    hass: HomeAssistant, base: str, ver: str, mtimes: dict[str, int]
) -> bool:
    """Register bundled frontend cards in Lovelace resources."""
    data = hass.data.get("lovelace")
    resources = getattr(data, "resources", None)
    if resources is None and isinstance(data, dict):
        resources = data.get("resources")
    if resources is None or not hasattr(resources, "async_create_item"):
        return False
    try:
        if not getattr(resources, "loaded", True):
            await resources.async_load()
            resources.loaded = True
        for item in list(resources.async_items()):
            u = item["url"].split("?")[0]
            if u.startswith(f"{base}/"):
                card_name = u[len(base) + 1 :]
                if card_name not in _CARDS:
                    await resources.async_delete_item(item["id"])
        by_base = {item["url"].split("?")[0]: item for item in resources.async_items()}
        for c in _CARDS:
            mtime = mtimes.get(c, 0)
            url = f"{base}/{c}"
            full = f"{url}?v={ver}.{mtime}"
            item = by_base.get(url)
            if item is None:
                await resources.async_create_item({"res_type": "module", "url": full})
            elif item.get("url") != full:
                await resources.async_update_item(
                    item["id"], {"res_type": "module", "url": full}
                )
        return True
    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Botslab resource registration failed: %s", err)
        return False


async def register_frontend(hass: HomeAssistant) -> None:
    """Register static path and Lovelace resources for bundled frontend cards."""
    store = hass.data.setdefault(DOMAIN, {})
    if store.get("_frontend_registered"):
        return
    store["_frontend_registered"] = True
    www = Path(__file__).parent / "www"
    base = f"/{DOMAIN}/www"
    try:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(f"{base}/{c}", str(www / c), True) for c in _CARDS]
        )
    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Botslab static path registration failed: %s", err)
        return
    try:
        ver = (await async_get_integration(hass, DOMAIN)).version or "0"
    except Exception:  # noqa: BLE001
        ver = "0"
    if hasattr(hass, "async_add_executor_job"):
        mtimes = await hass.async_add_executor_job(_stat_card_mtimes, www, _CARDS)
    else:
        mtimes = _stat_card_mtimes(www, _CARDS)
    if not await _register_resources(hass, base, ver, mtimes):
        if "frontend" in hass.config.components:
            for c in _CARDS:
                mtime = mtimes.get(c, 0)
                try:
                    add_extra_js_url(hass, f"{base}/{c}?v={ver}.{mtime}")
                except Exception:  # noqa: BLE001
                    pass
    _LOGGER.debug("Botslab bundled frontend cards registered")
