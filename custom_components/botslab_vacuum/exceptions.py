"""Exceptions for the Botslab Vacuum integration."""
from __future__ import annotations

from homeassistant.exceptions import HomeAssistantError

from .const import DOMAIN


class BotslabError(HomeAssistantError):
    """Base exception for Botslab Vacuum errors."""

    translation_domain = DOMAIN

    def __init__(
        self,
        *args: object,
        phase: str | None = None,
        status_code: int | None = None,
        errno: int | None = None,
        response_errno: int | None = None,
        error_code: int | None = None,
        safe_message: str | None = None,
        translation_domain: str | None = None,
        translation_key: str | None = None,
        translation_placeholders: dict[str, str] | None = None,
    ) -> None:
        resolved_domain = translation_domain or getattr(type(self), "translation_domain", DOMAIN)
        resolved_key = translation_key or getattr(type(self), "translation_key", None)
        try:
            super().__init__(
                *args,
                translation_domain=resolved_domain,
                translation_key=resolved_key,
                translation_placeholders=translation_placeholders,
            )
        except TypeError:
            # Pure-Python unit tests without real Home Assistant stub HomeAssistantError(Exception)
            super().__init__(*args)
            self.translation_domain = resolved_domain
            self.translation_key = resolved_key
            self.translation_placeholders = translation_placeholders
        self.phase = phase
        self.status_code = status_code
        self.errno = errno
        self.response_errno = response_errno
        self.error_code = error_code
        self.safe_message = safe_message


class BotslabAuthError(BotslabError):
    """Exception raised when authentication fails."""

    translation_key = "invalid_auth"

    def __init__(
        self,
        *args: object,
        phase: str | None = "authentication",
        status_code: int | None = None,
        errno: int | None = None,
        response_errno: int | None = None,
        error_code: int | None = None,
        safe_message: str | None = None,
    ) -> None:
        super().__init__(
            *args,
            phase=phase,
            status_code=status_code,
            errno=errno,
            response_errno=response_errno,
            error_code=error_code,
            safe_message=safe_message,
        )


class BotslabCaptchaRequired(BotslabAuthError):
    """Exception raised when QUC login requires solving a graphic captcha."""

    translation_key = "captcha_required"

    def __init__(
        self,
        message: str = "Graphic captcha required",
        sc: str = "",
        captcha_type: str = "graph",
    ) -> None:
        super().__init__(message, phase="captcha", safe_message="Graphic captcha required")
        self.sc = sc
        self.captcha_type = captcha_type


class BotslabApiError(BotslabError):
    """Exception raised when communication with Botslab API fails."""

    translation_key = "cannot_connect"


class BotslabCommandError(BotslabError):
    """Exception raised when a command sent to the vacuum fails."""

    translation_key = "command_failed"


class BotslabDeviceOfflineError(BotslabError):
    """Exception raised when the vacuum is offline."""

    translation_key = "device_offline"
