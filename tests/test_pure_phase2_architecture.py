"""Regression tests for Phase 2 modular decomposition and dual-backend cleanup."""
from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.botslab_vacuum.api import BotslabVacuumApi
from custom_components.botslab_vacuum.const import DOMAIN, EP_GET_DSL, EP_USER_MULTI_MAP
from custom_components.botslab_vacuum.coordinator import BotslabRuntimeData
from custom_components.botslab_vacuum.exceptions import BotslabApiError, BotslabAuthError
from custom_components.botslab_vacuum.models import BotslabVacuumDevice
from custom_components.botslab_vacuum.websocket import resolve_device_by_entity_id, ws_get_map_preview


def test_api_qid_synchronizes_to_legacy_client():
    """Updating api.qid must propagate to the Legacy 360 backend."""
    api = BotslabVacuumApi(MagicMock(), "cn", "m2", "q1", "t1", qid="old_qid")
    assert api.qid == "old_qid"
    assert api._legacy_client.qid == "old_qid"

    api.qid = "new_qid_999"
    assert api.qid == "new_qid_999"
    assert api._legacy_client.qid == "new_qid_999"


@pytest.mark.asyncio
async def test_dead_404_endpoints_are_negatively_cached():
    """HTTP 404 on EP_GET_DSL and EP_USER_MULTI_MAP stops repeated polling."""
    api = BotslabVacuumApi(MagicMock(), "eu1", "m2", "q", "t")
    api._request_json_with_retry = AsyncMock(
        side_effect=BotslabApiError("404", phase="http", status_code=404)
    )

    assert await api.get_dsl("PK1") == {}
    assert EP_GET_DSL in api._unsupported_endpoints
    assert await api.get_dsl("PK1") == {}
    assert api._request_json_with_retry.await_count == 1

    api._request_json_with_retry.reset_mock()
    assert await api.get_multi_maps("SN1", "PK1") == {}
    assert EP_USER_MULTI_MAP in api._unsupported_endpoints
    assert await api.get_multi_maps("SN1", "PK1") == {}
    assert api._request_json_with_retry.await_count == 1


@pytest.mark.asyncio
async def test_cross_robot_map_bytes_do_not_leak():
    """Robot B must never receive Robot A's cached PNG bytes when its map is unavailable."""
    api = BotslabVacuumApi(MagicMock(), "eu1", "m2", "q", "t")
    api._cached_map_bytes = b"ROBOT_A_PNG"
    api._cached_render_by_sn["SN_A"] = {"bytes": b"ROBOT_A_PNG"}
    api.get_map_json = AsyncMock(return_value=(None, {}))

    assert await api.get_live_map("SN_B", "PK1") is None
    assert await api.get_live_map("SN_A", "PK1") == b"ROBOT_A_PNG"


def test_exceptions_preserve_translation_keys():
    """BotslabError subclasses keep their HA translation_domain and translation_key."""
    err = BotslabAuthError("bad creds")
    assert err.translation_domain == DOMAIN
    assert err.translation_key == "invalid_auth"


def test_strict_device_resolution_rejects_unknown_entity():
    """resolve_device_by_entity_id must NOT fall back to an unrelated single vacuum."""
    dev = BotslabVacuumDevice(product_key="PK1", device_name="SN_REAL", device_title="Living Room")
    coord = MagicMock()
    coord.data = {"SN_REAL": dev}

    entry = MagicMock()
    entry.runtime_data = BotslabRuntimeData(api=MagicMock(), coordinator=coord)

    hass = MagicMock()
    hass.config_entries.async_entries.return_value = [entry]

    mock_er = MagicMock()
    mock_er.async_get.return_value = None
    mock_dr = MagicMock()

    with (
        patch("custom_components.botslab_vacuum.websocket.er.async_get", return_value=mock_er),
        patch("custom_components.botslab_vacuum.websocket.dr.async_get", return_value=mock_dr),
    ):
        # Unknown entity must return None even when only 1 vacuum exists
        assert resolve_device_by_entity_id(hass, "vacuum.unrelated_other_brand") is None
        # Exact serial or slug match still succeeds
        assert resolve_device_by_entity_id(hass, "vacuum.living_room") == (coord, dev)


@pytest.mark.asyncio
async def test_ws_get_map_preview_handles_partial_errors():
    """One failing floor preview must not crash the entire WebSocket preview response."""
    dev = BotslabVacuumDevice(
        product_key="PK1",
        device_name="SN1",
        device_title="S8",
        current_map_id="m1",
        saved_maps=[
            {"map_id": "m1", "map_name": "Floor 1", "is_cur": 1},
            {"map_id": "m2", "map_name": "Floor 2", "is_cur": 0},
        ],
    )
    coord = MagicMock()
    coord.data = {"SN1": dev}

    async def fake_preview(_sn, map_id):
        if map_id == "m2":
            raise RuntimeError("OSS timeout")
        return {"map_id": map_id, "status": "ok", "image": "data:image/png;base64,AA=="}

    coord.async_get_map_preview = AsyncMock(side_effect=fake_preview)

    conn = MagicMock()
    conn.user = None
    fn = ws_get_map_preview
    while hasattr(fn, "__wrapped__"):
        fn = fn.__wrapped__
    with patch(
        "custom_components.botslab_vacuum.websocket.resolve_device_by_entity_id",
        return_value=(coord, dev),
    ):
        await fn(
            MagicMock(), conn, {"id": 7, "type": f"{DOMAIN}/map_preview", "entity_id": "vacuum.s8"}
        )

    conn.send_result.assert_called_once()
    payload = conn.send_result.call_args.args[1]
    assert len(payload["previews"]) == 2
    assert payload["previews"][0]["status"] == "ok"
    assert payload["previews"][1]["status"] == "unavailable"


def test_dead_option_a_methods_and_services_removed():
    """Option A dead TSL methods are removed while clean_rooms remains intact."""
    assert not hasattr(BotslabVacuumApi, "save_map")
    assert not hasattr(BotslabVacuumApi, "goto_target")
    assert not hasattr(BotslabVacuumApi, "start_custom_clean_sequencing")
    assert not hasattr(BotslabVacuumApi, "set_remote_control_mode")
    assert not hasattr(BotslabVacuumApi, "send_remote_drive")
    assert hasattr(BotslabVacuumApi, "clean_rooms")
    assert hasattr(BotslabVacuumApi, "clean_zone")
    assert hasattr(BotslabVacuumApi, "switch_floor_map")
    assert hasattr(BotslabVacuumApi, "delete_map")
