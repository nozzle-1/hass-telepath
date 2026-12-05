"""Single-thread SQLite worker; no dependency on the HA event loop internals.

This foundation is qualified independently before exposing business operations.
Only this worker owns the connection, including checkpoint and shutdown.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import sqlite3
from typing import TypeVar

T = TypeVar("T")


class StorageUnavailable(RuntimeError):
    """Storage is closed, quiescing, or paused for backup."""


class StorageBusy(StorageUnavailable):
    """The bounded admission queue is full."""


class SQLiteWorker:
    """Bound submissions before they reach the executor's unbounded queue.

    Instantiate and call asynchronous methods on one event loop. Operations must
    return detached values, never cursors, generators, or connection references.
    Cancelling a caller does not cancel an admitted transaction: its eventual
    result remains observed and it still precedes backup and shutdown barriers.
    """

    def __init__(self, path: Path, *, capacity: int = 256) -> None:
        if capacity < 1:
            raise ValueError("capacity must be positive")
        self.path = path
        self.capacity = capacity
        self._executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="telepath-db")
        self._connection: sqlite3.Connection | None = None
        self._state = "new"
        self._pending: set[asyncio.Future] = set()
        self._lifecycle_lock = asyncio.Lock()

    @property
    def state(self) -> str:
        """Expose technical availability, never a business success claim."""
        return self._state

    @property
    def pending_count(self) -> int:
        return len(self._pending)

    async def open(self) -> None:
        async with self._lifecycle_lock:
            if self._state != "new":
                raise StorageUnavailable("worker already started")
            try:
                await self._run_control(self._connect)
            except BaseException:
                await self._run_control(self._force_close)
                self._state = "error"
                raise
            self._state = "ready"

    def _connect(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        connection = sqlite3.connect(self.path, isolation_level=None)
        try:
            mode = connection.execute("PRAGMA journal_mode=WAL").fetchone()[0]
            connection.execute("PRAGMA synchronous=FULL")
            connection.execute("PRAGMA foreign_keys=ON")
            connection.execute("PRAGMA busy_timeout=5000")
            if mode.lower() != "wal":
                raise StorageUnavailable("WAL is not available")
            if connection.execute("PRAGMA foreign_keys").fetchone()[0] != 1:
                raise StorageUnavailable("foreign keys unavailable")
            if connection.execute("PRAGMA synchronous").fetchone()[0] != 2:
                raise StorageUnavailable("FULL durability unavailable")
        except BaseException:
            connection.close()
            raise
        self._connection = connection

    async def run(self, operation: Callable[[sqlite3.Connection], T], *, write: bool = False) -> T:
        """Admit an operation immediately or reject without executing any SQL."""
        if self._state != "ready":
            raise StorageUnavailable(self._state)
        if len(self._pending) >= self.capacity:
            raise StorageBusy("admission capacity reached")
        future = asyncio.get_running_loop().run_in_executor(
            self._executor, self._execute, operation, write
        )
        self._pending.add(future)
        future.add_done_callback(self._completed)
        return await asyncio.shield(future)

    def _completed(self, future: asyncio.Future) -> None:
        self._pending.discard(future)
        # Retrieve errors even if a caller was cancelled while the SQL continued.
        if not future.cancelled():
            future.exception()

    def _execute(self, operation: Callable[[sqlite3.Connection], T], write: bool) -> T:
        connection = self._connection
        if connection is None:
            raise StorageUnavailable("connection is closed")
        if not write:
            return operation(connection)
        connection.execute("BEGIN IMMEDIATE")
        try:
            result = operation(connection)
            connection.execute("COMMIT")
            return result
        except BaseException:
            if connection.in_transaction:
                connection.execute("ROLLBACK")
            raise

    async def _run_control(self, operation: Callable[[], T]) -> T:
        future = asyncio.get_running_loop().run_in_executor(self._executor, operation)
        try:
            return await asyncio.shield(future)
        except asyncio.CancelledError:
            # A lifecycle barrier cannot be undone before its disk work finishes.
            await asyncio.shield(future)
            raise

    def _close_connection(self) -> None:
        connection = self._connection
        if connection is None:
            return
        busy, _, _ = connection.execute("PRAGMA wal_checkpoint(TRUNCATE)").fetchone()
        if busy:
            raise StorageBusy("checkpoint could not finish")
        connection.close()
        self._connection = None

    async def pause_for_backup(self) -> None:
        """Reject admissions, drain earlier SQL, checkpoint and close the file."""
        async with self._lifecycle_lock:
            if self._state == "paused":
                return
            if self._state != "ready":
                raise StorageUnavailable(self._state)
            self._state = "quiescing"
            try:
                # The single worker processes this after all admitted operations.
                await self._run_control(self._close_connection)
            except BaseException:
                self._state = "ready" if self._connection is not None else "paused"
                raise
            self._state = "paused"

    async def resume_after_backup(self) -> None:
        """Idempotent recovery, only after the external copy has really ended."""
        async with self._lifecycle_lock:
            if self._state == "ready":
                return
            if self._state not in ("paused", "error"):
                raise StorageUnavailable(self._state)
            try:
                await self._run_control(self._connect)
            except BaseException:
                await self._run_control(self._force_close)
                self._state = "error"
                raise
            self._state = "ready"

    async def close(self) -> None:
        """Drain admitted operations and stop the worker without blocking HA."""
        async with self._lifecycle_lock:
            if self._state == "closed":
                return
            self._state = "closing"
            try:
                await self._run_control(self._force_close)
            finally:
                # All earlier jobs have completed before _force_close finishes.
                await asyncio.to_thread(self._executor.shutdown, wait=True)
                self._state = "closed"

    def _force_close(self) -> None:
        if self._connection is not None:
            self._connection.close()
            self._connection = None
