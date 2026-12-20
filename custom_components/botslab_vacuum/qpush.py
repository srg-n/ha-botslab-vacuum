"""QPush realtime client (Qihoo / Botslab Push Gateway).

Wire protocol (big-endian, length-prefixed):
  dispatcher HTTPS GET -> {ip, port} -> raw TCP
  -> op2 bind (u=deviceId@appId) -> op6 bind-ACK
  -> op17 alias (sa=push_alias)
  -> heartbeat op0 (every 30s) / recv op3 push, ack op4.
"""
from __future__ import annotations

import asyncio
import base64
from collections.abc import Awaitable, Callable
import json
import logging
import re
import struct
import time
from typing import Any
import aiohttp

try:
    from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
    from cryptography.hazmat.primitives import padding
    HAVE_CRYPTOGRAPHY = True
except ImportError:
    HAVE_CRYPTOGRAPHY = False

_LOGGER = logging.getLogger(__name__)

QPUSH_APPID = "gqrwex6nq54m"
QPUSH_DISPATCHER = "https://dp.push.dc.360.cn/v1/list/ip"
QPUSH_FALLBACK_ENDPOINTS: list[tuple[str, int]] = [
    ("8.211.52.133", 443),
    ("8.211.52.133", 80),
]
QPUSH_PROTO_VERSION = 5
QPUSH_OP_PING = 0
QPUSH_OP_BIND = 2
QPUSH_OP_PUSH = 3
QPUSH_OP_ACK = 4
QPUSH_OP_BIND_ACK = 6
QPUSH_OP_ALIAS = 17
QPUSH_HEARTBEAT = 30
QPUSH_READ_TIMEOUT = 90.0
MAX_QPUSH_FRAME_BYTES = 2 * 1024 * 1024  # 2 MiB upper bound against OOM frames
REQUEST_TIMEOUT = 10
_RECONNECT_MIN = 5
_RECONNECT_MAX = 180
_AUTH_FAILED_POLL_SLEEP = 60


async def resolve_qpush_gateway(
    session: aiohttp.ClientSession, app_id: str = QPUSH_APPID
) -> list[tuple[str, int]]:
    """Resolve dynamic gateway IPs from the Qihoo GSLB dispatcher.

    Port 443 is RAW BINARY TCP without TLS/SSL as primary, Port 80 as fallback.
    If dispatcher fails, times out, or returns invalid/empty data, safely fallback
    to [("8.211.52.133", 443), ("8.211.52.133", 80)].
    """
    try:
        url = f"{QPUSH_DISPATCHER}?appId={app_id}"
        async with session.get(
            url,
            timeout=aiohttp.ClientTimeout(total=REQUEST_TIMEOUT),
        ) as resp:
            if resp.status == 200:
                data = await resp.json(content_type=None)
                if isinstance(data, dict) and data.get("errno") in (0, "0", None):
                    servers = data.get("data")
                    if isinstance(servers, list) and servers:
                        resolved: list[tuple[str, int]] = []
                        for s in servers:
                            if not isinstance(s, dict):
                                continue
                            raw_ip = s.get("ip")
                            if not isinstance(raw_ip, str):
                                continue
                            ip = raw_ip.strip()
                            if not ip or ip.lower() == "none":
                                continue
                            try:
                                port = int(s.get("p") or 443)
                            except (ValueError, TypeError):
                                port = 443
                            if 1 <= port <= 65535 and (ip, port) not in resolved:
                                resolved.append((ip, port))
                        if resolved:
                            return resolved
    except Exception as err:
        _LOGGER.debug("Dynamic QPush resolution error: %s; using Frankfurt fallback", err)

    return list(QPUSH_FALLBACK_ENDPOINTS)


def _encode(op: int, header: dict[str, str] | None = None) -> bytes:
    """Encode a QPush binary frame."""
    frame = struct.pack(">hh", QPUSH_PROTO_VERSION, op)
    if op == QPUSH_OP_PING:
        return frame
    hb = "\n".join(f"{k}:{v}" for k, v in (header or {}).items()).encode("utf-8")
    return frame + struct.pack(">H", len(hb)) + hb


def _parse_header(raw: str) -> dict[str, str]:
    """Parse colon-separated header lines."""
    out: dict[str, str] = {}
    for line in raw.split("\n"):
        if ":" in line:
            key, val = line.split(":", 1)
            out[key] = val
    return out


class BotslabQPush:
    """Maintains a persistent QPush TCP connection and delivers push events."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        device_id: str,
        get_alias: Callable[[], str],
        on_push: Callable[[dict[str, Any]], None],
        ensure_session: Callable[[], Awaitable[None]],
        is_auth_failed: Callable[[], bool] | None = None,
    ) -> None:
        self._session = session
        self._device_id = device_id
        self._get_alias = get_alias
        self._on_push = on_push
        self._ensure_session = ensure_session
        self._is_auth_failed = is_auth_failed
        self._writer: asyncio.StreamWriter | None = None
        self._closing = False
        self._connected = False

    @property
    def is_connected(self) -> bool:
        """Return True while the TCP push socket is actively connected."""
        return self._connected and not self._closing

    async def stop(self) -> None:
        """Stop the client and close the TCP connection."""
        self._closing = True
        await self._async_close_writer()

    def _close_writer(self) -> None:
        self._connected = False
        if self._writer:
            try:
                self._writer.close()
            except Exception:
                pass
            self._writer = None

    async def _async_close_writer(self) -> None:
        self._connected = False
        writer = self._writer
        self._writer = None
        if writer is not None:
            try:
                writer.close()
                wait_closed = getattr(writer, "wait_closed", None)
                if callable(wait_closed):
                    await asyncio.wait_for(wait_closed(), timeout=2.0)
            except Exception:
                pass

    async def run(self) -> None:
        """Background connection loop with exponential backoff reconnect."""
        backoff = _RECONNECT_MIN
        while not self._closing:
            if self._is_auth_failed is not None and self._is_auth_failed():
                await asyncio.sleep(_AUTH_FAILED_POLL_SLEEP)
                continue
            try:
                await self._session_once()
                backoff = _RECONNECT_MIN
            except asyncio.CancelledError:
                break
            except Exception as err:
                _LOGGER.debug("QPush connection error: %s (retry in %ss)", err, backoff)
            finally:
                await self._async_close_writer()

            if self._closing:
                break
            await asyncio.sleep(backoff)
            backoff = min(backoff * 2, _RECONNECT_MAX)

    async def _get_server(self) -> tuple[str, int]:
        """Fetch push gateway (IP and port) using dynamic resolution or fallback."""
        endpoints = await resolve_qpush_gateway(self._session, QPUSH_APPID)
        return endpoints[0]

    async def _session_once(self) -> None:
        """Single connection lifecycle: connect, bind, alias, listen."""
        await self._ensure_session()
        alias = self._get_alias()
        if not alias:
            raise ConnectionError("No push_alias available yet")

        endpoints = await resolve_qpush_gateway(self._session, QPUSH_APPID)
        reader: asyncio.StreamReader | None = None
        writer: asyncio.StreamWriter | None = None
        last_error: Exception | None = None

        for ip, port in endpoints:
            _LOGGER.debug("QPush connecting to %s:%s (raw TCP, ssl=None)", ip, port)
            try:
                reader, writer = await asyncio.wait_for(
                    asyncio.open_connection(ip, port, ssl=None),
                    timeout=REQUEST_TIMEOUT,
                )
                _LOGGER.debug("QPush connected successfully to %s:%s", ip, port)
                break
            except Exception as err:
                last_error = err
                _LOGGER.debug("Failed connecting to QPush endpoint %s:%s: %s", ip, port, err)

        if reader is None or writer is None:
            raise ConnectionError(
                f"Failed to connect to any QPush endpoint {endpoints}: {last_error}"
            ) from last_error

        self._writer = writer
        self._connected = True

        # OP_BIND
        bind_hdr = {
            "u": f"{self._device_id}@{QPUSH_APPID}",
            "ts": str(int(time.time() * 1000)),
            "t": "180",
            "di": "home-assistant",
            "db": "GOOGLE",
            "net": "1",
        }
        writer.write(_encode(QPUSH_OP_BIND, bind_hdr))
        await writer.drain()

        hb_task: asyncio.Task[None] | None = None
        try:
            while not self._closing:
                op, header, body = await self._read_msg(reader)
                if op == QPUSH_OP_BIND_ACK:
                    if header.get("r") != "0":
                        raise ConnectionError(f"QPush bind rejected: {header}")
                    # OP_ALIAS
                    writer.write(_encode(QPUSH_OP_ALIAS, {"sa": alias}))
                    await writer.drain()
                    if hb_task is None or hb_task.done():
                        hb_task = asyncio.create_task(self._heartbeat(writer))
                elif op == QPUSH_OP_ALIAS:
                    _LOGGER.info("QPush connected and successfully bound to Botslab account")
                elif op == QPUSH_OP_PUSH:
                    await self._handle_push(header, body, writer)
        finally:
            self._connected = False
            if hb_task:
                hb_task.cancel()
                await asyncio.gather(hb_task, return_exceptions=True)

    async def _heartbeat(self, writer: asyncio.StreamWriter) -> None:
        """Send periodic ping frames to keep connection alive."""
        try:
            while not self._closing:
                await asyncio.sleep(QPUSH_HEARTBEAT)
                writer.write(_encode(QPUSH_OP_PING))
                await writer.drain()
        except asyncio.CancelledError:
            raise
        except Exception as err:
            _LOGGER.debug("QPush heartbeat failed, closing socket to reconnect: %s", err)
            self._close_writer()

    async def _read_msg(
        self, reader: asyncio.StreamReader
    ) -> tuple[int, dict[str, str], bytes]:
        """Read and decode a QPush binary frame with timeout and size caps."""
        head = await asyncio.wait_for(reader.readexactly(4), timeout=QPUSH_READ_TIMEOUT)
        _ver, op = struct.unpack(">hh", head)
        if op in (QPUSH_OP_PING, 1):  # PING / PONG frames carry no header or body
            return op, {}, b""
        hlen = struct.unpack(
            ">H",
            await asyncio.wait_for(reader.readexactly(2), timeout=QPUSH_READ_TIMEOUT),
        )[0]
        header = _parse_header(
            (
                await asyncio.wait_for(reader.readexactly(hlen), timeout=QPUSH_READ_TIMEOUT)
            ).decode("utf-8", "replace")
        )
        body = b""
        if op == QPUSH_OP_PUSH:
            blen = struct.unpack(
                ">I",
                await asyncio.wait_for(reader.readexactly(4), timeout=QPUSH_READ_TIMEOUT),
            )[0]
            if blen > MAX_QPUSH_FRAME_BYTES:
                raise ConnectionError(f"QPush frame body too large ({blen} bytes)")
            if blen:
                body = await asyncio.wait_for(
                    reader.readexactly(blen), timeout=QPUSH_READ_TIMEOUT
                )
        return op, header, body

    async def _handle_push(
        self, header: dict[str, str], body: bytes, writer: asyncio.StreamWriter
    ) -> None:
        """Parse incoming push payload, notify callback, and acknowledge."""
        text = body.decode("utf-8", "replace")
        _LOGGER.debug("QPush received payload: %s", text)
        try:
            payload = json.loads(text)
        except ValueError:
            payload = {"raw": text}

        try:
            self._on_push(payload)
        except Exception:
            _LOGGER.exception("Error in QPush callback")

        ack = header.get("ack")
        if ack:
            writer.write(_encode(QPUSH_OP_ACK, {"ack": ack}))
            await writer.drain()


# ---------------------------------------------------------------------------
# Legacy Qihoo 360 China Realtime Push Gateway (q.smart.360.cn / 360 S6 / S7)
# ---------------------------------------------------------------------------
CHINA_PUSH_HOST = "47.254.151.104"
CHINA_PUSH_PORT = 443
CHINA_PUSH_PRODUCT = "60009"
CHINA_PUSH_HEARTBEAT = 25

PUSH_PROTOCOL_VERSION = 5
PUSH_OP_PING = 0
PUSH_OP_PONG = 1
PUSH_OP_BIND_ACK = 2
PUSH_OP_MESSAGE = 3
PUSH_OP_ACK = 4


_VERSION_PREFIX = PUSH_PROTOCOL_VERSION.to_bytes(2, "big")


class _ChinaPushFrameBuffer:
    """Split Qihoo transport frames by length prefix with bounded memory and O(N) resync."""

    def __init__(self, max_buffer_bytes: int = MAX_QPUSH_FRAME_BYTES) -> None:
        self._buffer = bytearray()
        self._max_buffer_bytes = max_buffer_bytes

    def feed(self, chunk: bytes) -> list[tuple[int, bytes]]:
        self._buffer.extend(chunk)
        if len(self._buffer) > self._max_buffer_bytes:
            _LOGGER.warning(
                "China QPush frame buffer exceeded %d bytes; resetting buffer",
                self._max_buffer_bytes,
            )
            self._buffer.clear()
            return []

        frames: list[tuple[int, bytes]] = []
        offset = 0
        buf_len = len(self._buffer)

        while buf_len - offset >= 4:
            version = int.from_bytes(self._buffer[offset : offset + 2], "big")
            opcode = int.from_bytes(self._buffer[offset + 2 : offset + 4], "big")
            if version != PUSH_PROTOCOL_VERSION:
                next_pos = self._buffer.find(_VERSION_PREFIX, offset + 1)
                if next_pos == -1:
                    # Retain trailing byte in case it is the first byte of the next prefix
                    offset = max(offset + 1, buf_len - 1)
                    break
                offset = next_pos
                continue

            if opcode in (PUSH_OP_PING, PUSH_OP_PONG):
                frame_length = 4
            else:
                if buf_len - offset < 6:
                    break
                property_length = int.from_bytes(self._buffer[offset + 4 : offset + 6], "big")
                frame_length = 6 + property_length
                if opcode == PUSH_OP_MESSAGE:
                    if buf_len - offset < frame_length + 4:
                        break
                    data_length = int.from_bytes(
                        self._buffer[offset + frame_length : offset + frame_length + 4], "big"
                    )
                    if data_length > self._max_buffer_bytes:
                        _LOGGER.warning("China QPush frame data_length too large (%d); resyncing", data_length)
                        offset += 2
                        continue
                    frame_length += 4 + data_length

            if buf_len - offset < frame_length:
                break
            frames.append((opcode, bytes(self._buffer[offset : offset + frame_length])))
            offset += frame_length

        if offset > 0:
            del self._buffer[:offset]
        return frames


def _parse_push_message_frame(frame: bytes) -> tuple[bytes, list[bytes]] | None:
    """Parse opcode 3 frame into prefix (for ACK) and list of application body envelopes."""
    if len(frame) < 10:
        return None
    property_length = int.from_bytes(frame[4:6], "big")
    property_end = 6 + property_length
    if len(frame) < property_end + 4:
        return None
    payload_length = int.from_bytes(frame[property_end : property_end + 4], "big")
    payload_start = property_end + 4
    payload_end = payload_start + payload_length
    if payload_end > len(frame):
        return None

    prefix = frame[:property_end]
    bodies: list[bytes] = []
    offset = payload_start
    while offset < payload_end:
        if payload_end - offset < 16:
            break
        body_length = int.from_bytes(frame[offset + 12 : offset + 16], "big")
        offset += 16
        if body_length <= 0 or offset + body_length > payload_end:
            break
        bodies.append(frame[offset : offset + body_length])
        offset += body_length

    return prefix, bodies


def _build_push_ack(prefix: bytes) -> bytes | None:
    """Build binary ACK frame (opcode 4) from message prefix if ack header requested."""
    if len(prefix) < 6:
        return None
    property_length = int.from_bytes(prefix[4:6], "big")
    property_end = 6 + property_length
    if len(prefix) < property_end:
        return None
    property_lines = prefix[6:property_end].split(b"\n")
    if not any(
        line.partition(b":")[0] == b"ack" and line.partition(b":")[2]
        for line in property_lines
    ):
        return None
    ack = bytearray(prefix[:property_end])
    ack[2:4] = (PUSH_OP_ACK).to_bytes(2, "big")
    return bytes(ack)


def decode_china_push(
    data: str | bytes, push_key: str, *, allow_plaintext: bool = False
) -> tuple[str, dict[str, Any]] | None:
    """Decode and decrypt a 360 China push frame payload (AES-128-CBC)."""
    if not data or not push_key:
        return None

    raw_str = data.decode("utf-8", "replace") if isinstance(data, bytes) else str(data)

    raw_b64 = None
    encrypt = 1
    if "{" in raw_str and "}" in raw_str:
        try:
            parsed = json.loads(raw_str[raw_str.find("{") : raw_str.rfind("}") + 1])
            if isinstance(parsed, dict) and "data" in parsed:
                raw_b64 = parsed["data"]
                encrypt = parsed.get("encrypt", 1)
        except Exception:
            pass

    if not raw_b64:
        match = re.search(r'"data"\s*:\s*"([^"]*)"', raw_str)
        if match:
            raw_b64 = match.group(1)

    if not raw_b64:
        return None

    try:
        if str(encrypt) in ("0", 0):
            if not allow_plaintext:
                _LOGGER.warning("Rejected unencrypted China push downgrade frame (encrypt=0)")
                return None
            plain_text = base64.b64decode(raw_b64).decode("utf-8")
        else:
            key_iv = push_key.encode("utf-8")[:16].ljust(16, b"\x00")
            if len(key_iv) != 16:
                return None
            cipher_bytes = base64.b64decode(raw_b64)
            if HAVE_CRYPTOGRAPHY:
                decipher = Cipher(algorithms.AES(key_iv), modes.CBC(key_iv)).decryptor()
                padded = decipher.update(cipher_bytes) + decipher.finalize()
                unpadder = padding.PKCS7(128).unpadder()
                plain_text = (unpadder.update(padded) + unpadder.finalize()).decode("utf-8")
            else:
                return None

        frame = json.loads(plain_text)
        if not isinstance(frame, dict) or not frame.get("sn"):
            return None

        body = frame.get("data")
        if isinstance(body, str):
            try:
                body = json.loads(body)
            except Exception:
                pass

        inner = body.get("data") if isinstance(body, dict) else None
        if isinstance(inner, str) and inner.strip().startswith("{"):
            try:
                inner = json.loads(inner)
            except Exception:
                pass

        if isinstance(inner, dict):
            status = dict(inner)
            if isinstance(body, dict) and body.get("pushDataUrl") and "pushDataUrl" not in status:
                status["pushDataUrl"] = body["pushDataUrl"]
        elif isinstance(body, dict):
            status = dict(body)
        else:
            status = None

        if isinstance(status, dict):
            if frame.get("pushDataUrl") and "pushDataUrl" not in status:
                status["pushDataUrl"] = frame["pushDataUrl"]
            info_type = str(
                status.get("infoType")
                or (body.get("infoType") if isinstance(body, dict) else None)
                or frame.get("infoType")
                or ""
            )
            if info_type:
                status.setdefault("infoType", info_type)
            return str(frame["sn"]), status
    except Exception as err:
        _LOGGER.debug("Could not decrypt or parse China push frame: %s", err)
    return None


class BotslabChinaQPush:
    """Maintains a persistent TCP push connection to Qihoo 360 China push gateway."""

    def __init__(
        self,
        get_sid: Callable[[], str | None],
        get_push_key: Callable[[], str | None],
        on_push: Callable[[dict[str, Any]], None],
        ensure_session: Callable[[], Awaitable[None]],
        host: str = CHINA_PUSH_HOST,
        port: int = CHINA_PUSH_PORT,
        is_auth_failed: Callable[[], bool] | None = None,
    ) -> None:
        self._get_sid = get_sid
        self._get_push_key = get_push_key
        self._on_push = on_push
        self._ensure_session = ensure_session
        self._host = host
        self._port = port
        self._is_auth_failed = is_auth_failed
        self._writer: asyncio.StreamWriter | None = None
        self._closing = False
        self._connected = False

    @property
    def is_connected(self) -> bool:
        """Return True while the China TCP push socket is actively connected."""
        return self._connected and not self._closing

    async def stop(self) -> None:
        """Stop the client and close the TCP connection."""
        self._closing = True
        await self._async_close_writer()

    def _close_writer(self) -> None:
        self._connected = False
        if self._writer:
            try:
                self._writer.close()
            except Exception:
                pass
            self._writer = None

    async def _async_close_writer(self) -> None:
        self._connected = False
        writer = self._writer
        self._writer = None
        if writer is not None:
            try:
                writer.close()
                wait_closed = getattr(writer, "wait_closed", None)
                if callable(wait_closed):
                    await asyncio.wait_for(wait_closed(), timeout=2.0)
            except Exception:
                pass

    async def run(self) -> None:
        """Background connection loop with exponential backoff reconnect."""
        backoff = _RECONNECT_MIN
        while not self._closing:
            if self._is_auth_failed is not None and self._is_auth_failed():
                await asyncio.sleep(_AUTH_FAILED_POLL_SLEEP)
                continue
            try:
                await self._session_once()
                backoff = _RECONNECT_MIN
            except asyncio.CancelledError:
                break
            except Exception as err:
                _LOGGER.debug("China QPush connection error: %s (retry in %ss)", err, backoff)
            finally:
                await self._async_close_writer()

            if self._closing:
                break
            await asyncio.sleep(backoff)
            backoff = min(backoff * 2, _RECONNECT_MAX)

    async def _session_once(self) -> None:
        """Single connection lifecycle: connect, handshake, keepalive, dispatch."""
        await self._ensure_session()
        sid = self._get_sid()
        push_key = self._get_push_key()
        if not sid or not push_key:
            _LOGGER.debug("China QPush waiting for active sid and pushKey")
            await asyncio.sleep(5)
            return

        _LOGGER.debug("China QPush connecting to %s:%s", self._host, self._port)
        reader, writer = await asyncio.wait_for(
            asyncio.open_connection(self._host, self._port),
            timeout=REQUEST_TIMEOUT,
        )
        self._writer = writer
        self._connected = True

        # Handshake: \x00\x05\x00\x02 + length + cv:1.7\nt:30\nu:{sid}@60009\nts:{timestamp}
        ts = str(int(time.time() * 1000))
        handshake_text = f"cv:1.7\nt:30\nu:{sid}@{CHINA_PUSH_PRODUCT}\nts:{ts}".encode("ascii")
        handshake = struct.pack(">hhH", PUSH_PROTOCOL_VERSION, PUSH_OP_BIND_ACK, len(handshake_text)) + handshake_text
        writer.write(handshake)
        await writer.drain()

        hb_task = asyncio.create_task(self._heartbeat(writer))
        try:
            frame_buffer = _ChinaPushFrameBuffer()
            while not self._closing:
                chunk = await asyncio.wait_for(reader.read(65536), timeout=QPUSH_READ_TIMEOUT)
                if not chunk:
                    break
                frames = frame_buffer.feed(chunk)
                for opcode, frame_bytes in frames:
                    if opcode == PUSH_OP_MESSAGE:
                        parsed = _parse_push_message_frame(frame_bytes)
                        if parsed:
                            prefix, bodies = parsed
                            ack_bytes = _build_push_ack(prefix)
                            if ack_bytes:
                                try:
                                    writer.write(ack_bytes)
                                    await writer.drain()
                                except Exception:
                                    pass
                            for body in bodies:
                                decoded = decode_china_push(body, push_key)
                                if decoded:
                                    sn, status = decoded
                                    info_type = str(status.get("infoType") or "")
                                    try:
                                        self._on_push(
                                            {
                                                "sn": sn,
                                                "status": status,
                                                "info_type": info_type,
                                                "is_legacy_360": True,
                                            }
                                        )
                                    except Exception:
                                        _LOGGER.exception("Error in China QPush on_push callback")
        finally:
            self._connected = False
            hb_task.cancel()
            await asyncio.gather(hb_task, return_exceptions=True)

    async def _heartbeat(self, writer: asyncio.StreamWriter) -> None:
        """Send periodic ping frames to keep connection alive."""
        try:
            while not self._closing:
                await asyncio.sleep(CHINA_PUSH_HEARTBEAT)
                writer.write(struct.pack(">hh", PUSH_PROTOCOL_VERSION, PUSH_OP_PING))
                await writer.drain()
        except asyncio.CancelledError:
            raise
        except Exception as err:
            _LOGGER.debug("China QPush heartbeat failed, closing socket to reconnect: %s", err)
            self._close_writer()

