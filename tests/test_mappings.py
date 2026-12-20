"""Raw value mappings for mop mode and pad wetness.

The tables come from an S8 Plus checked against the official Botslab app
(issue #2), where the values turned out not to be ordered by strength. These
tests pin both directions so a future "tidy up" cannot silently swap them back.
"""
from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.core import HomeAssistant

from custom_components.botslab_vacuum.api_botslab import BotslabModernClient
from custom_components.botslab_vacuum.const import (
    INT_TO_MOP_MODE,
    INT_TO_PADWETNESS,
    MOP_MODE_MOP_ONLY,
    MOP_MODE_TO_INT,
    MOP_MODE_VACUUM_AND_MOP,
    MOP_MODE_VACUUM_ONLY,
    PADWETNESS_TO_INT,
    WATER_LEVEL_HIGH,
    WATER_LEVEL_LOW,
    WATER_LEVEL_MEDIUM,
)

from .conftest import make_config_entry, patch_api, setup_entry, state_for

PADWETNESS_CASES = [
    (WATER_LEVEL_HIGH, 1),
    (WATER_LEVEL_LOW, 2),
    (WATER_LEVEL_MEDIUM, 3),
]

MOP_MODE_CASES = [
    (MOP_MODE_VACUUM_AND_MOP, 1),
    (MOP_MODE_VACUUM_ONLY, 0),
    (MOP_MODE_MOP_ONLY, 2),
]


@pytest.mark.parametrize(("level", "raw"), PADWETNESS_CASES)
def test_padwetness_mapping(level: str, raw: int) -> None:
    """The app's high/low/medium map to 1/2/3, not 3/1/2."""
    assert PADWETNESS_TO_INT[level] == raw
    assert INT_TO_PADWETNESS[raw] == level


@pytest.mark.parametrize(("mode", "raw"), MOP_MODE_CASES)
def test_mop_mode_mapping(mode: str, raw: int) -> None:
    """Vacuum & mop is 1 and vacuum only is 0."""
    assert MOP_MODE_TO_INT[mode] == raw
    assert INT_TO_MOP_MODE[raw] == mode


def _client() -> BotslabModernClient:
    client = BotslabModernClient(MagicMock(), "eu1", "m2", "q", "t")
    client.set_desired_property = AsyncMock(return_value=None)
    client.invoke_sync = AsyncMock(return_value={})
    return client


@pytest.mark.parametrize(("level", "raw"), PADWETNESS_CASES)
async def test_set_water_level_sends_padwetness_value(level: str, raw: int) -> None:
    """Writing a water level sends the same raw value the app reports."""
    client = _client()
    await client.set_water_level("SN", "pk", level)
    client.set_desired_property.assert_awaited_once_with("SN", "pk", "PadWetness", raw)


@pytest.mark.parametrize(("mode", "raw"), MOP_MODE_CASES)
async def test_set_mop_mode_sends_raw_value(mode: str, raw: int) -> None:
    """Writing a mop mode sends the value the app shows for it."""
    client = _client()
    await client.set_mop_mode("SN", "pk", mode)
    client.set_desired_property.assert_awaited_once_with(
        "SN", "pk", "MopModeSwitching", raw
    )


async def test_selects_reflect_raw_device_properties(hass: HomeAssistant) -> None:
    """The fixture reports PadWetness=1 and MopModeSwitching=0."""
    patch_api()
    await setup_entry(hass, make_config_entry())

    water = state_for(hass, "select", "water_level")
    mop = state_for(hass, "select", "mop_mode")

    assert water is not None
    assert mop is not None
    assert water.state == WATER_LEVEL_HIGH
    assert mop.state == MOP_MODE_VACUUM_ONLY
