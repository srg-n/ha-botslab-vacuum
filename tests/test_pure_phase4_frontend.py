"""Phase 4 regression tests: WebSocket permissions & frontend card contracts."""
from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest


ROOT = Path(__file__).parent.parent


@pytest.mark.asyncio
async def test_ws_map_preview_rejects_unauthorized_non_admin():
    """Non-admin HA users without entity read permission must be denied map preview."""
    from custom_components.botslab_vacuum import websocket as ws_mod

    perms = MagicMock()
    perms.check_entity.return_value = False
    user = SimpleNamespace(is_admin=False, permissions=perms)
    connection = MagicMock()
    connection.user = user

    hass = MagicMock()
    msg = {"id": 42, "type": "botslab_vacuum/map_preview", "entity_id": "vacuum.botslab_s8"}

    # Unwrap websocket_api decorators if present
    fn = ws_mod.ws_get_map_preview
    while hasattr(fn, "__wrapped__"):
        fn = fn.__wrapped__

    await fn(hass, connection, msg)

    perms.check_entity.assert_called_once_with("vacuum.botslab_s8", "read")
    connection.send_error.assert_called_once_with(42, "unauthorized", "Unauthorized")
    connection.send_result.assert_not_called()


@pytest.mark.asyncio
async def test_ws_map_preview_allows_authorized_non_admin(monkeypatch):
    """Non-admin HA users WITH entity read permission can fetch map preview."""
    from custom_components.botslab_vacuum import websocket as ws_mod

    perms = MagicMock()
    perms.check_entity.return_value = True
    user = SimpleNamespace(is_admin=False, permissions=perms)
    connection = MagicMock()
    connection.user = user

    coord = MagicMock()
    coord.async_get_map_preview = AsyncMock(
        return_value={"map_id": "10", "status": "ok", "image": "data:image/png;base64,AA==", "rooms": ["Kitchen"]}
    )
    dev = SimpleNamespace(device_name="SN123", saved_maps=[], current_map_id="10")
    monkeypatch.setattr(ws_mod, "resolve_device_by_entity_id", lambda _h, _e: (coord, dev))

    fn = ws_mod.ws_get_map_preview
    while hasattr(fn, "__wrapped__"):
        fn = fn.__wrapped__

    await fn(
        MagicMock(),
        connection,
        {"id": 7, "type": "botslab_vacuum/map_preview", "entity_id": "vacuum.botslab_s8", "map_id": "10"},
    )

    perms.check_entity.assert_called_once_with("vacuum.botslab_s8", "read")
    coord.async_get_map_preview.assert_awaited_once_with("SN123", "10")
    connection.send_result.assert_called_once()
    connection.send_error.assert_not_called()


def test_routines_card_shadow_dom_and_no_mwc_button():
    """Routines card uses Shadow DOM, semantic buttons (no mwc-button), and multi-vacuum sensor matching."""
    card_path = ROOT / "custom_components" / "botslab_vacuum" / "www" / "botslab-routines-card.js"
    content = card_path.read_text(encoding="utf-8")

    assert 'attachShadow({ mode: "open" })' in content
    assert "mwc-button" not in content
    assert "matchSchedulesSensorForVacuum" in content
    assert "disconnectedCallback" in content
    assert 'aria-pressed' in content
    assert "getStubConfig" in content
    assert "getConfigForm" in content
    assert 'throw new Error("Entity is required' not in content


def test_react_card_has_no_dreame_vacuum_service_calls():
    """Card source must not call nonexistent dreame_vacuum.* services."""
    card_src = ROOT / "card" / "src"
    for ts_file in card_src.rglob("*.ts*"):
        if ts_file.name == "dreame-entities.ts":
            continue
        text = ts_file.read_text(encoding="utf-8")
        assert "callService('dreame_vacuum'" not in text, f"Found dreame_vacuum call in {ts_file}"
        assert 'callService("dreame_vacuum"' not in text, f"Found dreame_vacuum call in {ts_file}"
