"""Qualification guard for Companion actions; no event listener or delivery yet.

Bindings belong to the future transactional repository. Tokens are opaque random
values; only their digest is retained in a binding. Validation does not consume
an action: the repository must validate revision and commit the transition in
one transaction, including duplicate/conflict handling.
"""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import hmac
import math
import secrets
from collections.abc import Callable
from time import time

from .auth import AccessDenied, Actor, Authorization, Operation


@dataclass(frozen=True, repr=False)
class ActionBinding:
    """Server-owned correlation metadata, never constructed from event data."""

    token_digest: bytes
    instance_id: str
    revision: int
    owner_id: str
    recipient_id: str
    operation: Operation
    action_id: str
    expires_at: float


def issue_action(*, instance_id: str, revision: int, owner_id: str,
                 recipient_id: str, operation: Operation, action_id: str,
                 expires_at: float) -> tuple[str, ActionBinding]:
    """Create one unguessable capability, without identity in its visible value."""
    if (
        operation not in (Operation.ACKNOWLEDGE, Operation.RESPOND)
        or not isinstance(operation, Operation)
        or type(revision) is not int or revision < 1
        or not all(isinstance(value, str) and value.strip()
                   for value in (instance_id, owner_id, recipient_id, action_id))
        or owner_id == recipient_id
        or not math.isfinite(expires_at)
    ):
        raise ValueError("invalid action binding")
    token = secrets.token_urlsafe(32)
    return token, ActionBinding(
        hashlib.sha256(token.encode("ascii")).digest(), instance_id, revision,
        owner_id, recipient_id, operation, action_id, expires_at,
    )


async def authorize_action(
    authorization: Authorization, *, authenticated_user_id: str | None,
    token: object, binding: ActionBinding, current_revision: int,
    instance_open: bool, clock: Callable[[], float] = time,
) -> Actor:
    """Use event.context.user_id only; payload identity/device grants no rights.

    The caller must reload the binding and instance inside its serialized
    transition path. Recheck revision after any asynchronous work before commit.
    No exception contains the token or communication metadata.
    """
    if (not isinstance(token, str) or len(token) != 43
        or not token.isascii()
        or not hmac.compare_digest(
            hashlib.sha256(token.encode("ascii")).digest(), binding.token_digest
        )):
        raise AccessDenied("access denied")
    actor = await authorization.require(
        authenticated_user_id, binding.operation,
        owner_id=binding.owner_id, recipient_id=binding.recipient_id,
    )
    now = clock()
    if (not math.isfinite(now) or instance_open is not True or type(current_revision) is not int
        or current_revision != binding.revision
        or now >= binding.expires_at):
        raise AccessDenied("access denied")
    return actor
