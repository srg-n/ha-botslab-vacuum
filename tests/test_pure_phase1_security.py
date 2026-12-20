"""Regression tests for Phase 1 security, auth concurrency, QPush, and transport hardening."""
from __future__ import annotations

import asyncio
import base64
import json
import logging
import struct
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.botslab_vacuum.api import BotslabVacuumApi
from custom_components.botslab_vacuum.api_legacy_360 import _is_safe_push_data_url
from custom_components.botslab_vacuum.const import QUC_RSA_PUBKEY_B64
from custom_components.botslab_vacuum.coordinator import BotslabVacuumCoordinator
from custom_components.botslab_vacuum.crypto import des_cbc_decrypt, des_cbc_encrypt, rsa_encrypt_pkcs1
from custom_components.botslab_vacuum.exceptions import BotslabCommandError
from custom_components.botslab_vacuum.lan_remote import BotslabLanRemoteControl
from custom_components.botslab_vacuum.qpush import (
    MAX_QPUSH_FRAME_BYTES,
    QPUSH_OP_PING,
    QPUSH_OP_PUSH,
    QPUSH_PROTO_VERSION,
    BotslabQPush,
    _ChinaPushFrameBuffer,
    decode_china_push,
)
from custom_components.botslab_vacuum.quc_login import BotslabAuthError


@pytest.mark.asyncio
async def test_double_checked_auth_retry_prevents_thundering_herd():
    """Five concurrent auth failures with the same expired sid trigger only ONE app_login."""
    session = MagicMock()
    api = BotslabVacuumApi(session, "eu1", "m2", "qtok", "ttok")
    api.sid = "expired_sid"

    login_calls = 0

    async def fake_app_login():
        nonlocal login_calls
        login_calls += 1
        await asyncio.sleep(0.02)
        api.sid = "fresh_sid"
        return {"sid": "fresh_sid"}

    api.app_login = fake_app_login

    await asyncio.gather(*(api._handle_auth_retry(failed_sid="expired_sid") for _ in range(5)))
    assert login_calls == 1
    assert api.sid == "fresh_sid"


@pytest.mark.asyncio
async def test_ensure_valid_session_does_not_loop_when_push_alias_empty():
    """Empty push_alias must NOT cause repeated full email/password logins."""
    hass = MagicMock()
    entry = MagicMock()
    entry.entry_id = "e1"
    entry.data = {"email": "a@b.com", "password": "pw", "region": "eu1"}
    entry.options = {}

    api = MagicMock()
    api.sid = "active_sid"
    api.push_alias = ""  # Empty push_alias
    api.q = "q"
    api.t = "t"
    api.app_login = AsyncMock()

    coord = BotslabVacuumCoordinator(hass, entry, api)
    await coord.ensure_valid_session()
    api.app_login.assert_not_awaited()


@pytest.mark.asyncio
async def test_invoke_sync_and_async_raise_on_envelope_and_device_errors():
    """invoke_sync/invoke_async validate envelope code and inner ErrorNO by default."""
    session = MagicMock()
    api = BotslabVacuumApi(session, "eu1", "m2", "qtok", "ttok")
    api.sid = "sid1"

    api._request_json_with_retry = AsyncMock(return_value={"code": 5001, "msg": "Service missing"})
    with pytest.raises(BotslabCommandError):
        await api.invoke_sync("SN1", "PK1", "SomeAction", {})

    api._request_json_with_retry = AsyncMock(
        return_value={"code": 0, "data": {"result": json.dumps({"ErrorNO": -1})}}
    )
    with pytest.raises(BotslabCommandError):
        await api.invoke_async("SN1", "PK1", "SetZones", {})


@pytest.mark.asyncio
async def test_clean_zone_aborts_start_when_set_zones_fails():
    """clean_zone must not call StartCleanInZones if SetZones reply fails."""
    session = MagicMock()
    api = BotslabVacuumApi(session, "eu1", "m2", "qtok", "ttok")
    api.get_property_extended = AsyncMock(return_value=({"MapID": 42}, {}))
    api.invoke_async = AsyncMock(return_value={"code": 0, "data": {"request_id": "req1"}})
    api.wait_async_reply = AsyncMock(return_value=False)
    api.invoke_sync = AsyncMock()

    with pytest.raises(BotslabCommandError):
        await api.clean_zone("SN1", "PK1", [[0, 0, 1000, 1000]], repeat_times=2)

    api.invoke_sync.assert_not_awaited()


@pytest.mark.asyncio
async def test_wait_async_reply_reraises_auth_error():
    """wait_async_reply must not silently swallow BotslabAuthError."""
    session = MagicMock()
    api = BotslabVacuumApi(session, "eu1", "m2", "qtok", "ttok")
    api.sid = "sid1"
    api._request_json_with_retry = AsyncMock(return_value={"code": 100003, "msg": "expired"})
    api._handle_auth_retry = AsyncMock()

    with pytest.raises(BotslabAuthError):
        await api.wait_async_reply("req123", timeout=5)


def test_ssrf_url_guard_blocks_unsafe_targets():
    """Only trusted HTTPS Botslab/360/OSS hosts are accepted for pushDataUrl."""
    assert _is_safe_push_data_url("https://cdn.360.cn/map/1.json") is True
    assert _is_safe_push_data_url("https://bucket.oss-eu-central-1.aliyuncs.com/m.json") is True
    assert _is_safe_push_data_url("https://eu1-sapp-api.botslab.com/map.json") is True

    # Blocked SSRF / downgrade / arbitrary host vectors
    for bad in (
        "http://cdn.360.cn/map.json",
        "https://127.0.0.1/admin",
        "https://169.254.169.254/latest/meta-data/",
        "https://192.168.1.1/status",
        "https://[::1]/secret",
        "https://localhost/internal",
        "https://evil.example.com/map.json",
        "https://user:pass@cdn.360.cn/map.json",
        "https://cdn.360.cn:8443/map.json",
        "file:///etc/passwd",
    ):
        assert _is_safe_push_data_url(bad) is False, f"Expected SSRF URL to be blocked: {bad}"


@pytest.mark.asyncio
async def test_qpush_frame_size_cap_and_ping_handling():
    """BotslabQPush handles headerless PING frames and rejects oversized >2 MiB bodies."""
    qpush = BotslabQPush(
        session=MagicMock(),
        device_id="m2",
        get_alias=lambda: "alias",
        on_push=lambda _p: None,
        ensure_session=AsyncMock(),
    )

    # PING frame (4 bytes only, no hlen)
    ping_reader = asyncio.StreamReader()
    ping_reader.feed_data(struct.pack(">hh", QPUSH_PROTO_VERSION, QPUSH_OP_PING))
    op, hdr, body = await qpush._read_msg(ping_reader)
    assert op == QPUSH_OP_PING and hdr == {} and body == b""

    # Oversized PUSH frame triggers ConnectionError without allocating gigabytes
    evil_reader = asyncio.StreamReader()
    evil_reader.feed_data(
        struct.pack(">hhH", QPUSH_PROTO_VERSION, QPUSH_OP_PUSH, 0)
        + struct.pack(">I", MAX_QPUSH_FRAME_BYTES + 1)
    )
    with pytest.raises(ConnectionError, match="too large"):
        await qpush._read_msg(evil_reader)


def test_china_push_downgrade_rejected_and_buffer_bounded():
    """decode_china_push rejects encrypt=0 by default; buffer caps runaway memory."""
    inner = json.dumps({"sn": "SN1", "data": {"mode": "clean"}}).encode("utf-8")
    env = json.dumps({"encrypt": 0, "data": base64.b64encode(inner).decode("ascii")})
    assert decode_china_push(env, "secret_push_key") is None

    buf = _ChinaPushFrameBuffer(max_buffer_bytes=64)
    assert buf.feed(b"\x99" * 100) == []
    assert len(buf._buffer) == 0


def test_crypto_pkcs7_validation_and_rsa_der_strictness():
    """DES decrypt rejects bad lengths/padding; RSA rejects corrupt DER keys."""
    key = b"12345678"
    enc = des_cbc_encrypt(b"hello world", key, key)
    assert des_cbc_decrypt(enc, key, key) == b"hello world"

    with pytest.raises(ValueError, match="length"):
        des_cbc_decrypt(b"short", key, key)

    # Valid QUC key encrypts cleanly to 128 bytes
    cipher = rsa_encrypt_pkcs1(b"secret_material", QUC_RSA_PUBKEY_B64)
    assert len(cipher) == 128

    # Corrupt key raises ValueError instead of silently falling back to a hardcoded modulus
    with pytest.raises(ValueError):
        rsa_encrypt_pkcs1(b"secret", base64.b64encode(b"not-a-valid-der-key").decode("ascii"))


def test_lan_remote_pack_id_increment_and_direction_normalization():
    """LAN remote increments packId by +1, normalizes case, and rejects unknown directions."""
    BotslabLanRemoteControl._pack_id = 1000
    p1 = BotslabLanRemoteControl.build_payload("Forward", 250)
    p2 = BotslabLanRemoteControl.build_payload(" LEFT ", 250)
    assert p1["packId"] == 1001
    assert p2["packId"] == 1002
    assert p1["data"]["ctrlParams"]["direction"] == 1
    assert p2["data"]["ctrlParams"]["direction"] == 3

    with pytest.raises(ValueError, match="Unsupported"):
        BotslabLanRemoteControl.build_payload("sideways_bogus", 250)


@pytest.mark.asyncio
async def test_legacy_360_login_does_not_log_push_key(caplog):
    """Legacy 360 login must not leak pushKey characters into logs."""
    session = MagicMock()
    api = BotslabVacuumApi(session, "cn", "m2", "qtok", "ttok")
    secret_key = "SUPERSECRET12345"
    api._legacy_client._request_json_with_retry = AsyncMock(
        return_value={"errno": 0, "data": {"sid": "sid_secret_999", "pushKey": secret_key}}
    )
    with caplog.at_level(logging.DEBUG):
        await api._legacy_360_login()
    assert "SUPERSEC" not in caplog.text
    assert secret_key not in caplog.text
