"""Base API client for Botslab / Qihoo 360 robot vacuums."""
from __future__ import annotations

import asyncio
import base64
from collections.abc import Mapping
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import errno
import hashlib
import json
import logging
import math
import secrets
import socket
import time
from typing import Any
import aiohttp

from .const import (
    APP_KEY,
    APP_SECRET,
    APP_VER,
    COOKIE_Q_360,
    LEGACY_360_USER_AGENT,
    REGIONS,
    REQUEST_TIMEOUT,
    STATUS_CLEANING,
    STATUS_DOCKED,
    STATUS_ERROR,
    STATUS_IDLE,
    STATUS_PAUSED,
    STATUS_RETURNING,
    USER_AGENT,
)
from .exceptions import BotslabApiError
from .quc_login import derive_qid

_LOGGER = logging.getLogger(__name__)

_TRANSIENT_NETWORK_ERRNOS: frozenset[int] = frozenset(
    getattr(errno, name)
    for name in (
        "EHOSTUNREACH",
        "ENETUNREACH",
        "ECONNREFUSED",
        "ECONNRESET",
        "ETIMEDOUT",
        "WSAEHOSTUNREACH",
        "WSAENETUNREACH",
        "WSAECONNREFUSED",
        "WSAECONNRESET",
        "WSAETIMEDOUT",
    )
    if hasattr(errno, name)
)

_RETRY_BACKOFFS: dict[str, tuple[float | None, float | None]] = {
    "network_error": (2.0, 5.0),
    "connect_timeout": (2.0, 5.0),
    "dns_temporary": (2.0, 5.0),
    "http_server_error": (1.0, 3.0),
    "http_rate_limited": (1.0, None),
}

_MAX_RETRY_AFTER_SECONDS = 3600.0


def parse_retry_after(header_value: str | None) -> float | None:
    """Parse HTTP Retry-After header (seconds or HTTP-date) into positive wait seconds."""
    if not header_value or not isinstance(header_value, str):
        return None
    raw = header_value.strip()
    if not raw:
        return None
    try:
        secs = float(raw)
        if math.isfinite(secs) and secs > 0:
            return min(secs, _MAX_RETRY_AFTER_SECONDS)
        return None
    except ValueError:
        pass
    try:
        dt = parsedate_to_datetime(raw)
    except (TypeError, ValueError, IndexError):
        return None
    if dt is None:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    delta = (dt - datetime.now(timezone.utc)).total_seconds()
    if math.isfinite(delta) and delta > 0:
        return min(delta, _MAX_RETRY_AFTER_SECONDS)
    return None


def classify_transport_error(err: BaseException) -> tuple[str | None, str, int | None]:
    """Classify a transport exception into (retry_reason, phase, os_errno)."""
    if isinstance(err, (asyncio.TimeoutError, TimeoutError)):
        return ("connect_timeout", "timeout", None)

    seen: set[int] = set()
    cur: BaseException | None = err
    while cur is not None and id(cur) not in seen:
        seen.add(id(cur))
        if isinstance(cur, (asyncio.TimeoutError, TimeoutError)):
            return ("connect_timeout", "timeout", None)
        if isinstance(cur, socket.gaierror):
            return ("dns_temporary", "transport", getattr(cur, "errno", None))
        os_err = getattr(cur, "os_error", None)
        if isinstance(os_err, OSError):
            if isinstance(os_err, socket.gaierror):
                return ("dns_temporary", "transport", os_err.errno)
            if os_err.errno in _TRANSIENT_NETWORK_ERRNOS:
                return ("network_error", "transport", os_err.errno)
        if isinstance(cur, OSError):
            if cur.errno in _TRANSIENT_NETWORK_ERRNOS:
                return ("network_error", "transport", cur.errno)
        if isinstance(cur, aiohttp.ServerDisconnectedError):
            return ("network_error", "transport", None)
        cur = cur.__cause__ or cur.__context__

    return (None, "transport", None)

_ROOM_COLORS: tuple[tuple[int, int, int], ...] = (
    (38, 62, 104),
    (44, 78, 92),
    (62, 58, 96),
    (46, 88, 74),
    (96, 66, 52),
    (58, 72, 116),
    (88, 60, 84),
)


def _room_color(index: int) -> tuple[int, int, int]:
    """Return a stable fill colour for the nth room."""
    return _ROOM_COLORS[index % len(_ROOM_COLORS)]


def working_status_to_state(status_code: Any) -> str:
    """Map Botslab / 360 working status code to standard status string."""
    code_str = str(status_code).strip().lower()
    # Cleaning states
    # TSL numeric: 1: DefaultClean, 2: CleanInAreas, 3: CleanInZones, 10: InRemoteControl
    if code_str in (
        "1",
        "2",
        "3",
        "10",
        "clean",
        "cleaning",
        "sweep",
        "sweeping",
        "smartclean",
        "reappointclean",
        "aroundclean",
        "spotclean",
        "totalclean",
        "mop",
        "defaultclean",
        "cleaninareas",
        "cleaninzones",
        "inremotecontrol",
    ):
        return STATUS_CLEANING

    # Docked states
    # TSL numeric: 6: Charging, 7: ChargeDone, 11: InDustCollecting
    if code_str in (
        "6",
        "7",
        "11",
        "charge",
        "charging",
        "docked",
        "dock",
        "fullcharge",
        "chargedone",
        "industcollecting",
    ):
        return STATUS_DOCKED

    # Paused states
    # TSL numeric: 4: Paused
    if code_str in ("4", "pause", "paused"):
        return STATUS_PAUSED

    # Returning states
    # TSL numeric: 5: GotoChargeBase
    if code_str in (
        "5",
        "goback",
        "go_charging",
        "returning",
        "chargeback",
        "backcharge",
        "return",
        "gocharge",
        "gotochargebase",
    ):
        return STATUS_RETURNING

    # Error states
    # TSL numeric: 9: InTrouble
    if code_str in ("9", "error", "fault", "warn", "introuble"):
        return STATUS_ERROR

    # Idle states
    # TSL numeric: 0: StandBy, 8: Dormant
    if code_str in ("0", "8", "idle", "standby", "dormant"):
        return STATUS_IDLE

    return STATUS_IDLE


def _coerce_battery_level(val: Any) -> int | None:
    """Safely coerce raw battery value (int, float, or string like '82' or '82%') to integer 0-100."""
    if val is None or isinstance(val, bool):
        return None
    if isinstance(val, (int, float)):
        try:
            if isinstance(val, float) and (math.isnan(val) or math.isinf(val)):
                return None
            b_val = int(val)
            return b_val if 0 <= b_val <= 100 else None
        except (ValueError, OverflowError):
            return None
    if isinstance(val, str):
        cleaned = val.strip().rstrip("%").strip()
        if not cleaned:
            return None
        try:
            b_val = int(cleaned)
            return b_val if 0 <= b_val <= 100 else None
        except (ValueError, TypeError):
            try:
                fb_val = float(cleaned)
                if not math.isnan(fb_val) and not math.isinf(fb_val):
                    b_val = int(fb_val)
                    return b_val if 0 <= b_val <= 100 else None
            except (ValueError, TypeError):
                return None
    return None


class BotslabBaseApiClient:
    """Shared HTTP session, query signing, and credentials base client."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        region: str,
        m2: str,
        q: str,
        t: str,
        qid: str | None = None,
        hass: Any = None,
    ) -> None:
        self.session = session
        self.region = region
        self.m2 = m2
        self.q = q
        self.t = t
        self.qid: str | None = qid or derive_qid(q)
        self.sid: str | None = None
        self.push_alias: str = ""
        self.push_key: str | None = None
        self.hass: Any = hass

        reg_info = REGIONS.get(region, REGIONS["eu1"])
        self.base_url = f"https://{reg_info['api']}"
        self.is_legacy_360: bool = bool(reg_info.get("legacy", False))
        self._auth_lock: asyncio.Lock = asyncio.Lock()
        self.session_refresher: Any | None = None

        # Shared caching dictionaries
        self._cached_upload_id: str = ""
        self._cached_map_bytes: bytes | None = None
        self._cached_robot_pose: list[float] | None = None
        self._cached_is_active: bool = False
        self._cached_render_by_sn: dict[str, dict[str, Any]] = {}
        self._cached_rooms: dict[str, Any] = {}
        self._cached_map_info: dict[str, Any] = {}
        self.cached_s3_signs: dict[str, str] = {}
        self._cached_s3_signs_by_sn: dict[str, dict[str, str]] = {}
        self._map_preview_cache: dict[tuple[str, str], tuple[float, dict[str, Any]]] = {}
        self._firmware_cache: dict[str, str] = {}
        self._unsupported_endpoints: set[str] = set()

        # Legacy 360 caches
        self._legacy_cached_status: dict[str, str] = {}
        self._legacy_live_status: dict[str, dict[str, Any]] = {}
        self._legacy_live_maps: dict[str, dict[str, Any]] = {}
        self._legacy_map_events: dict[str, asyncio.Event] = {}
        self._legacy_consumables: dict[str, dict[str, Any]] = {}
        self._legacy_device_cache: dict[str, dict[str, Any]] = {}

        # Client-wide Retry-After cooldown state: [until_monotonic, status_code]
        self._status_cooldown_state: list[Any] = [0.0, 0]

    def check_status_cooldown(self) -> None:
        """Raise immediately if an active HTTP 429/503 Retry-After cooldown is in effect."""
        until = float(self._status_cooldown_state[0] or 0.0)
        status_code = int(self._status_cooldown_state[1] or 0)
        if until <= 0.0:
            return
        remaining = until - time.monotonic()
        if remaining <= 0.0:
            self._status_cooldown_state[0] = 0.0
            self._status_cooldown_state[1] = 0
            return
        _LOGGER.debug(
            "Status cooldown active: http_status=%d remaining_s=%.2f reason=retry_after",
            status_code,
            remaining,
        )
        raise BotslabApiError(
            "Robot status request deferred by Retry-After",
            phase="http-cooldown",
            status_code=status_code,
            safe_message="Robot status request deferred by Retry-After",
        )

    def record_retry_after(self, status_code: int, retry_after_s: float) -> None:
        """Record or extend the client-wide status cooldown from Retry-After."""
        if not math.isfinite(retry_after_s) or retry_after_s <= 0.0:
            return
        until = time.monotonic() + min(retry_after_s, _MAX_RETRY_AFTER_SECONDS)
        if until > float(self._status_cooldown_state[0] or 0.0):
            self._status_cooldown_state[0] = until
            self._status_cooldown_state[1] = int(status_code)

    async def _request_json_with_retry(
        self,
        method: str,
        url: str,
        *,
        operation: str,
        is_status_poll: bool = False,
        total_timeout: float = 25.0,
        request_timeout: float = REQUEST_TIMEOUT,
        **kwargs: Any,
    ) -> dict[str, Any]:
        """Execute an HTTP JSON request with bounded transient retry and Retry-After cooldown."""
        if is_status_poll:
            self.check_status_cooldown()

        deadline = time.monotonic() + max(1.0, float(total_timeout))
        req_fn = getattr(self.session, method.lower())
        max_attempts = 3

        for attempt in range(1, max_attempts + 1):
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise BotslabApiError(
                    f"{operation} exceeded its total time budget",
                    phase="timeout",
                    safe_message="Request exceeded its total time budget",
                )

            per_call_timeout = min(float(request_timeout), max(1.0, remaining))
            call_kwargs = dict(kwargs)
            call_kwargs.setdefault(
                "timeout", aiohttp.ClientTimeout(total=per_call_timeout)
            )

            try:
                async with req_fn(url, **call_kwargs) as resp:
                    status = getattr(resp, "status", None)
                    headers = getattr(resp, "headers", None)
                    retry_after_s = (
                        parse_retry_after(headers.get("Retry-After"))
                        if isinstance(headers, Mapping)
                        else None
                    )

                    if isinstance(status, int) and not isinstance(status, bool):
                        if status in (429, 503) and retry_after_s is not None:
                            self.record_retry_after(status, retry_after_s)

                        if status in (502, 503, 504, 429):
                            reason = (
                                "http_rate_limited" if status == 429 else "http_server_error"
                            )
                            backoff = (
                                _RETRY_BACKOFFS[reason][attempt - 1]
                                if attempt <= 2
                                else None
                            )
                            if status == 429:
                                # Retry HTTP 429 at most once, only with a valid Retry-After fitting budget
                                delay = (
                                    max(backoff, retry_after_s)
                                    if (backoff is not None and retry_after_s is not None)
                                    else None
                                )
                            else:
                                delay = backoff
                                if delay is not None and status == 503 and retry_after_s is not None:
                                    delay = max(delay, retry_after_s)

                            if (
                                delay is not None
                                and attempt < max_attempts
                                and (deadline - time.monotonic()) > delay + 1.0
                            ):
                                _LOGGER.debug(
                                    "Transient HTTP %d on %s (attempt %d/%d); retrying in %.2fs",
                                    status,
                                    operation,
                                    attempt,
                                    max_attempts,
                                    delay,
                                )
                                await asyncio.sleep(delay)
                                continue

                            raise BotslabApiError(
                                f"{operation} returned HTTP {status}",
                                phase="http",
                                status_code=status,
                                safe_message="Cloud API returned an HTTP error",
                            )

                        if status >= 400:
                            raise BotslabApiError(
                                f"{operation} returned HTTP {status}",
                                phase="http",
                                status_code=status,
                                safe_message="Cloud API returned an HTTP error",
                            )

                    try:
                        data = await resp.json(content_type=None)
                    except Exception as json_err:
                        raise BotslabApiError(
                            f"{operation} returned invalid JSON",
                            phase="json",
                            status_code=status if isinstance(status, int) else None,
                            safe_message="Cloud API returned invalid JSON",
                        ) from json_err

                    if not isinstance(data, dict):
                        raise BotslabApiError(
                            f"{operation} returned unexpected response format",
                            phase="response-validation",
                            safe_message="Cloud API returned an invalid response",
                        )
                    return data

            except BotslabApiError:
                raise
            except asyncio.CancelledError:
                raise
            except Exception as err:
                reason, phase, os_errno = classify_transport_error(err)
                backoff = (
                    _RETRY_BACKOFFS[reason][attempt - 1]
                    if (reason in _RETRY_BACKOFFS and attempt <= 2)
                    else None
                )
                if (
                    backoff is not None
                    and attempt < max_attempts
                    and (deadline - time.monotonic()) > backoff + 1.0
                ):
                    _LOGGER.debug(
                        "Transient transport error on %s (%s, errno=%s, attempt %d/%d); retrying in %.2fs",
                        operation,
                        type(err).__name__,
                        os_errno,
                        attempt,
                        max_attempts,
                        backoff,
                    )
                    await asyncio.sleep(backoff)
                    continue
                raise BotslabApiError(
                    f"{operation} failed: {err}",
                    phase=phase,
                    errno=os_errno,
                    safe_message="Cloud API request failed",
                ) from err

        raise BotslabApiError(
            f"{operation} failed after retries",
            phase="transport",
            safe_message="Cloud API request failed",
        )

    def _sign(self) -> tuple[str, str, str]:
        """Generate timestamp, nonce, and MD5 signature for API requests."""
        ts = str(int(time.time()))
        nonce = secrets.token_hex(16)
        raw = f"{APP_KEY}{self.m2}{ts}{nonce}{APP_SECRET}".encode("utf-8")
        sig = hashlib.md5(raw).hexdigest()
        return ts, nonce, sig

    def _base_query(self, ts: str, nonce: str, sig: str) -> dict[str, str]:
        """Return standard base query dictionary attached to Botslab API requests."""
        return {
            "appkey": APP_KEY,
            "m2": self.m2,
            "sign": sig,
            "sign_ts": ts,
            "sign_no": nonce,
            "ts": ts,
            "no": nonce,
            "appver": APP_VER,
            "app_ver": APP_VER,
            "os": "android",
            "ci_model": "Pixel 7",
            "ci_brand": "Google",
            "ci_net": "wifi",
            "ci_osver": "33",
            "appch": "botslabadr",
            "ci_lang": "en-US",
            "ci_tz": "UTC+3",
            "app_type_id": "1",
            "ci_cy": "DE",
            "appflag": "online",
        }

    def _headers(self, content_type: str | None = None) -> dict[str, str]:
        """Build request headers for legacy Qihoo 360 or modern Botslab API."""
        if self.is_legacy_360:
            q_val = self.q if self.q else COOKIE_Q_360
            cookie_parts = [f"q={q_val}"]
            if self.t:
                cookie_parts.append(f"t={self.t}")
            if self.qid:
                cookie_parts.append(f"qid={self.qid}")
            if self.sid:
                cookie_parts.append(f"sid={self.sid}")
            cookie_str = "; ".join(cookie_parts)
            hdrs: dict[str, str] = {
                "User-Agent": LEGACY_360_USER_AGENT,
                "Accept": "*/*",
                "Cookie": cookie_str,
            }
            if content_type:
                hdrs["Content-Type"] = content_type
            return hdrs

        hdrs = {
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
            "Accept-Encoding": "gzip",
        }
        if self.q and self.t:
            payload: dict[str, str] = {"Q": self.q, "T": self.t}
            if self.sid:
                payload["sid"] = self.sid
            blob = base64.b64encode(
                json.dumps(payload, separators=(",", ":")).encode("utf-8")
            ).decode("utf-8")
            hdrs["Authorization"] = f"jws {blob}"

        cookies: list[str] = []
        if self.sid:
            cookies.append(f"sid={self.sid}")
        if self.q:
            cookies.append(f"q={self.q}")
        if self.t:
            cookies.append(f"t={self.t}")
        if cookies:
            hdrs["Cookie"] = "; ".join(cookies)

        if content_type:
            hdrs["Content-Type"] = content_type
        return hdrs
