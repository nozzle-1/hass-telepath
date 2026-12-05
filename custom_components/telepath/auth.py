"""Shared, fail-closed authorization policy from ADR-0003.

Entry points must supply the server-authenticated user ID, never payload fields.
The resolver is HA's async_get_user at runtime; keeping it injected lets the
policy be qualified without impersonating a Home Assistant installation.
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from enum import StrEnum
from typing import Protocol


class AccessDenied(PermissionError):
    """Generic refusal, without exposing accounts or communication metadata."""


class User(Protocol):
    id: str
    is_active: bool
    is_admin: bool


class Operation(StrEnum):
    READ = "read"
    SEND = "send"
    DEBUG_NOTIFY = "debug_notify"
    CATALOGUE = "catalogue"
    SHARED_SETTINGS = "shared_settings"
    PREFERENCES = "preferences"
    UPDATE_STATE = "update_state"
    END_STATE = "end_state"
    RESOLVE_REQUEST = "resolve_request"
    CANCEL_REQUEST = "cancel_request"
    ACKNOWLEDGE = "acknowledge"
    RESPOND = "respond"
    DELETE_DEFINITION = "delete_definition"
    ERASE_COMMUNICATIONS = "erase_communications"


@dataclass(frozen=True)
class ParticipantPair:
    first: str
    second: str

    def __post_init__(self) -> None:
        if (
            not isinstance(self.first, str)
            or not isinstance(self.second, str)
            or not self.first.strip()
            or not self.second.strip()
            or self.first != self.first.strip()
            or self.second != self.second.strip()
            or self.first == self.second
        ):
            raise ValueError("two distinct stable user IDs are required")

    def other(self, user_id: str) -> str:
        if user_id == self.first:
            return self.second
        if user_id == self.second:
            return self.first
        raise AccessDenied("access denied")


@dataclass(frozen=True)
class Actor:
    user_id: str
    recipient_id: str
    participant_id: str = ""
    can_send: bool = True


_SHARED = frozenset({Operation.READ, Operation.SEND, Operation.CATALOGUE,
                     Operation.SHARED_SETTINGS, Operation.DEBUG_NOTIFY})
_OWNED = frozenset({Operation.PREFERENCES, Operation.UPDATE_STATE,
                    Operation.END_STATE, Operation.RESOLVE_REQUEST,
                    Operation.CANCEL_REQUEST})
_RECIPIENT = frozenset({Operation.ACKNOWLEDGE, Operation.RESPOND})


class Authorization:
    """Revalidate both accounts on every call, including subscription delivery.

    A missing or inactive participant suspends the entire pair. No account is
    cached. Administrators may manage the pair without sending as a participant. Construct a new
    policy on explicit pair reconfiguration; do not retain Actor as a session
    capability. Resource IDs below must come from the server-side repository.
    """

    def __init__(self, pair: ParticipantPair,
                 resolve_user: Callable[[str], Awaitable[User | None]]) -> None:
        self._pair = pair
        self._resolve_user = resolve_user

    async def require(
        self,
        authenticated_user_id: str | None,
        operation: Operation,
        *,
        owner_id: str | None = None,
        recipient_id: str | None = None,
        confirmed: bool = False,
    ) -> Actor:
        """Authorize one operation; callers must separately validate revisions.

        Companion responses also need their correlation/token checks. This
        policy never treats a token, parent context or device as an identity.
        """
        if not isinstance(authenticated_user_id, str):
            raise AccessDenied("access denied")
        actor = await self._resolve_user(authenticated_user_id)
        if actor is None or actor.id != authenticated_user_id or not actor.is_active:
            raise AccessDenied("access denied")
        participant = authenticated_user_id in (self._pair.first, self._pair.second)
        if not participant and not actor.is_admin:
            raise AccessDenied("access denied")
        for user_id in (self._pair.first, self._pair.second):
            user = await self._resolve_user(user_id)
            if user is None or user.id != user_id or not user.is_active:
                raise AccessDenied("access denied")
        viewpoint = actor.id if participant else self._pair.first
        other = self._pair.other(viewpoint)
        if not participant:
            allowed = isinstance(operation, Operation) and (
                operation in {Operation.READ, Operation.CATALOGUE,
                              Operation.SHARED_SETTINGS, Operation.DEBUG_NOTIFY}
                or (operation is Operation.PREFERENCES and owner_id == actor.id)
                or (operation in {Operation.ERASE_COMMUNICATIONS, Operation.DELETE_DEFINITION} and confirmed is True)
            )
            if not allowed:
                raise AccessDenied("access denied")
            return Actor(actor.id, other, viewpoint, False)

        allowed = False
        # Reject unknown values even if a string happens to match an enum value.
        if isinstance(operation, Operation):
            if operation in _SHARED:
                allowed = True
            elif operation in _OWNED:
                allowed = owner_id == actor.id
            elif operation in _RECIPIENT:
                allowed = owner_id == other and recipient_id == actor.id
            elif operation in {Operation.ERASE_COMMUNICATIONS, Operation.DELETE_DEFINITION}:
                allowed = actor.is_admin and confirmed is True
        if not allowed:
            raise AccessDenied("access denied")
        return Actor(actor.id, other, viewpoint)
