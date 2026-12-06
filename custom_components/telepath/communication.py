"""Bounded pulse admission and independent Companion notification attempts.

No replay on startup. Only this process's admitted commands retry persistence;
notification calls are never retried, including after a timeout or disk error.
"""

import asyncio
from collections import OrderedDict
from dataclasses import dataclass, field
import sqlite3
import logging
from uuid import uuid4

from .auth import Authorization, Operation
from .repository import (
    CommandConflict,
    InvalidSignal,
    Repository,
    command_fingerprint,
    timestamp_ms,
    validate_intensity,
)
from .storage import StorageUnavailable


_LOGGER = logging.getLogger(__name__)


class AdmissionFull(RuntimeError):
    """All bounded command slots are occupied by unfinished work."""


@dataclass
class Pending:
    fingerprint: str
    result: dict
    notified: asyncio.Event = field(default_factory=asyncio.Event)
    task: asyncio.Task | None = None


class Communication:
    def __init__(
        self,
        repository: Repository,
        authorization: Authorization,
        targets: dict[str, tuple[str, ...]],
        notify,
        *,
        capacity=256,
        timeout=10,
        commit_wait=0.5,
    ):
        self.repository = repository
        self.authorization = authorization
        self.targets = targets
        self.notify = notify
        self.capacity = capacity
        self.timeout = timeout
        self.commit_wait = commit_wait
        self.catalogue: list[dict] = []
        self.categories: list[dict] = []
        self.commands: OrderedDict[tuple[str, str], Pending] = OrderedDict()
        self._admission = asyncio.Lock()
        self._admitting = 0
        self._edits: set[asyncio.Task] = set()
        self._fanout = asyncio.Semaphore(4)
        self.accepting = True
        self.wake = asyncio.Event()
        self.unpersisted_at_stop = 0

    async def initialize(self):
        await self.repository.initialize()
        self.catalogue = await self.repository.catalogue()
        self.categories = await self.repository.categories()

    async def edit_category(self, **definition):
        return await self.edit_signal(_category=True, **definition)

    async def edit_signal(self, _category=False, _delete=False, **definition):
        # Shield commit + cache publication together from a disconnected caller.
        async def edit():
            async with self._admission:
                if not self.accepting:
                    raise StorageUnavailable("communication stopped")
                if _delete:
                    result = await self.repository.delete_definition(**definition)
                    self.catalogue = result["catalogue"]
                    self.categories = result["categories"]
                    return result
                if _category:
                    result = await self.repository.edit_category(**definition)
                    self.catalogue = result["catalogue"]
                    self.categories = result["categories"]
                    return result
                self.catalogue = await self.repository.edit_signal(**definition)
                return self.catalogue

        if len(self._edits) >= self.capacity:
            raise StorageUnavailable("catalogue queue full")
        task = asyncio.create_task(edit(), name="telepath-catalogue")
        self._edits.add(task)
        task.add_done_callback(self._edits.discard)
        task.add_done_callback(self._observe)
        return await asyncio.shield(task)

    async def clear_history(self):
        async def clear():
            async with self._admission:
                if not self.accepting:
                    raise StorageUnavailable("communication stopped")
                # Refuse while an admitted send could still repopulate history.
                if any(
                    item.task is not None and not item.task.done()
                    for item in self.commands.values()
                ):
                    raise AdmissionFull("send in progress")
                await self.repository.clear_history()
                self.commands.clear()

        task = asyncio.create_task(clear(), name="telepath-clear-history")
        self._edits.add(task)
        task.add_done_callback(self._edits.discard)
        task.add_done_callback(self._observe)
        await asyncio.shield(task)

    async def debug_notify(
        self, actor, *, recipient_id, signal_id, version, intensity=None
    ):
        """Test configured notification routes without creating an emission."""
        actor = await self.authorization.require(actor.user_id, Operation.DEBUG_NOTIFY)
        if recipient_id not in (actor.participant_id, actor.recipient_id):
            from .auth import AccessDenied

            raise AccessDenied("access denied")
        if not self.accepting:
            raise StorageUnavailable("communication stopped")
        signal = next(
            (
                item
                for item in self.catalogue
                if item["id"] == signal_id
                and item["version"] == version
                and not item["archived"]
                and item["kind"] == "pulse"
            ),
            None,
        )
        if signal is None:
            raise InvalidSignal("invalid signal")
        validate_intensity(
            intensity, signal.get("intensity_min"), signal.get("intensity_max")
        )
        if self._admitting >= self.capacity:
            raise AdmissionFull("communication queue full")
        self._admitting += 1
        try:
            signal = {**signal, "label": f"{signal['label']} - TEST"}
            targets = self.targets[recipient_id]
            results = await asyncio.gather(
                *(
                    self._notify(
                        target,
                        signal,
                        str(uuid4()),
                        actor.user_id,
                        intensity,
                        operation=Operation.DEBUG_NOTIFY,
                    )
                    for target in targets
                )
            )
            return {"notifications": dict(zip(targets, results))}
        finally:
            self._admitting -= 1

    async def send(self, actor, *, command_id, signal_id, version, intensity=None):
        if self._admitting >= self.capacity:
            raise AdmissionFull("communication queue full")
        self._admitting += 1
        try:
            return await self._send(
                actor,
                command_id=command_id,
                signal_id=signal_id,
                version=version,
                intensity=intensity,
            )
        finally:
            self._admitting -= 1

    async def _send(self, actor, *, command_id, signal_id, version, intensity=None):
        fingerprint = command_fingerprint(signal_id, version, intensity)
        key = (actor.user_id, command_id)
        async with self._admission:
            if not self.accepting:
                raise StorageUnavailable("communication stopped")
            pending = self.commands.get(key)
            if pending is not None:
                if pending.fingerprint != fingerprint:
                    raise CommandConflict("command conflict")
            else:
                # Disk lookup prevents renotification across reload/restart.
                # Unknown commands require a lookup before dispatch, including
                # during backup: never mistake an old retry for a new emission.
                existing = await self.repository.lookup(*key, fingerprint)
                if existing is not None:
                    return existing
                if not self.accepting:
                    raise StorageUnavailable("communication stopped")
                signal = next(
                    (
                        item
                        for item in self.catalogue
                        if item["id"] == signal_id
                        and item["version"] == version
                        and item["kind"] == "pulse"
                        and not item["archived"]
                    ),
                    None,
                )
                if signal is None:
                    raise InvalidSignal("invalid signal")
                validate_intensity(
                    intensity, signal.get("intensity_min"), signal.get("intensity_max")
                )
                while len(self.commands) >= self.capacity:
                    finished = next(
                        (
                            key
                            for key, value in self.commands.items()
                            if value.task is not None
                            and value.task.done()
                            and value.result["persistence"] == "persisted"
                        ),
                        None,
                    )
                    if finished is None:
                        raise AdmissionFull("communication queue full")
                    self.commands.pop(finished)
                instance_id = str(uuid4())
                pending = Pending(
                    fingerprint,
                    {
                        "instance_id": instance_id,
                        "persistence": "pending",
                        "notifications": {},
                    },
                )
                self.commands[key] = pending
                pending.task = asyncio.create_task(
                    self._perform(
                        pending,
                        actor,
                        command_id,
                        dict(signal),
                        timestamp_ms(),
                        intensity,
                    ),
                    name="telepath-pulse",
                )
                pending.task.add_done_callback(self._observe)
        # Disconnecting the client must not cancel an admitted command.
        await pending.notified.wait()
        return self._snapshot(pending)

    @staticmethod
    def _observe(task):
        if not task.cancelled():
            task.exception()

    @staticmethod
    def _snapshot(pending):
        return {
            **pending.result,
            "notifications": dict(pending.result["notifications"]),
        }

    async def status(self, actor_id, command_id, signal_id, version, intensity=None):
        fingerprint = command_fingerprint(signal_id, version, intensity)
        pending = self.commands.get((actor_id, command_id))
        if pending is not None:
            if pending.fingerprint != fingerprint:
                raise CommandConflict("command conflict")
            return self._snapshot(pending)
        return await self.repository.lookup(actor_id, command_id, fingerprint)

    async def _retry_write(self, operation):
        delay = 1
        while True:
            try:
                return await operation()
            except sqlite3.Error as error:
                if (getattr(error, "sqlite_errorcode", 0) & 255) not in (
                    sqlite3.SQLITE_BUSY,
                    sqlite3.SQLITE_LOCKED,
                    sqlite3.SQLITE_FULL,
                    sqlite3.SQLITE_IOERR,
                    sqlite3.SQLITE_CANTOPEN,
                    sqlite3.SQLITE_READONLY,
                ):
                    raise
            except (StorageUnavailable, OSError):
                pass
            self.wake.clear()
            try:
                await asyncio.wait_for(self.wake.wait(), delay)
            except TimeoutError:
                pass
            delay = min(delay * 2, 30)

    async def _perform(self, pending, actor, command_id, signal, created_at, intensity):
        targets = self.targets[actor.recipient_id]
        instance_id = pending.result["instance_id"]
        persistence = asyncio.create_task(
            self._retry_write(
                lambda: self.repository.record(
                    actor_id=actor.user_id,
                    recipient_id=actor.recipient_id,
                    command_id=command_id,
                    fingerprint=pending.fingerprint,
                    instance_id=instance_id,
                    signal=signal,
                    targets=targets,
                    created_at=created_at,
                    intensity=intensity,
                )
            )
        )
        try:
            try:
                await asyncio.wait_for(asyncio.shield(persistence), self.commit_wait)
                pending.result["persistence"] = "persisted"
            except TimeoutError:
                pass
            # Revalidate accounts after any persistence wait. Never trust a
            # cached Actor as a continuing session capability.
            await self.authorization.require(actor.user_id, Operation.SEND)
            results = await asyncio.gather(
                *(
                    self._notify(target, signal, instance_id, actor.user_id, intensity)
                    for target in targets
                )
            )
            pending.result["notifications"] = dict(zip(targets, results))
            pending.notified.set()
            await persistence
            pending.result["persistence"] = "persisted"
            await self._retry_write(
                lambda: self.repository.record_attempts(
                    instance_id, pending.result["notifications"]
                )
            )
        except asyncio.CancelledError:
            raise
        except Exception:
            # Generic error only; service exceptions can contain private payloads.
            pending.result["error"] = "send_failed"
        finally:
            if not persistence.done():
                persistence.cancel()
            await asyncio.gather(persistence, return_exceptions=True)
            pending.notified.set()

    async def _notify(
        self,
        target,
        signal,
        instance_id,
        user_id,
        intensity,
        *,
        operation=Operation.SEND,
    ):
        async with self._fanout:
            try:
                async with asyncio.timeout(self.timeout):
                    await self.authorization.require(user_id, operation)
                    emoji = (
                        (
                            "🟢"
                            if intensity <= 2
                            else "🟡"
                            if intensity == 3
                            else "🟠"
                            if intensity == 4
                            else "🔴"
                        )
                        if intensity is not None
                        else ""
                    )
                    return await self.notify(
                        target,
                        {
                            "title": f"Telepath | {emoji} {signal['label']}"
                            if emoji
                            else f"Telepath | {signal['label']}",
                            "message": signal["message"]
                            + (
                                # f"\n{emoji}"
                                f"\nIntensité: {intensity}/{signal['intensity_max']}."
                                if intensity is not None
                                else ""
                            ),
                            "data": {
                                "tag": instance_id,
                                "notification_icon": signal["icon"],
                                "push": {"sound": "default"},
                            },
                        },
                        user_id,
                    )
            except TimeoutError:
                return "timeout"
            except Exception:
                return "failed"

    async def close(self):
        self.accepting = False
        if self._edits:
            await asyncio.gather(*self._edits, return_exceptions=True)
        tasks = [
            pending.task
            for pending in self.commands.values()
            if pending.task is not None and not pending.task.done()
        ]
        if tasks:
            _, unfinished = await asyncio.wait(tasks, timeout=self.timeout + 1)
            for task in unfinished:
                task.cancel()
            await asyncio.gather(*tasks, return_exceptions=True)
        self.unpersisted_at_stop = sum(
            item.result["persistence"] != "persisted" for item in self.commands.values()
        )
        if self.unpersisted_at_stop:
            _LOGGER.warning(
                "Telepath stopped with %d commands not confirmed durable",
                self.unpersisted_at_stop,
            )
