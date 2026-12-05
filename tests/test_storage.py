"""Real disk/WAL qualification, independent of an installed Home Assistant."""

import asyncio
from pathlib import Path
import shutil
import sqlite3
import tempfile
import threading
import unittest

from custom_components.telepath.storage import SQLiteWorker, StorageBusy, StorageUnavailable


class StorageTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.path = Path(self.directory.name) / "telepath" / "telepath.db"
        self.worker = SQLiteWorker(self.path, capacity=2)
        await self.worker.open()
        await self.worker.run(
            lambda db: db.execute("CREATE TABLE events (id INTEGER PRIMARY KEY, value TEXT NOT NULL)").rowcount,
            write=True,
        )

    async def asyncTearDown(self):
        await self.worker.close()
        self.directory.cleanup()

    async def test_pragmas_and_thread_affinity(self):
        main_thread = threading.get_ident()
        info = await self.worker.run(lambda db: (
            threading.get_ident(),
            db.execute("PRAGMA journal_mode").fetchone()[0],
            db.execute("PRAGMA synchronous").fetchone()[0],
            db.execute("PRAGMA foreign_keys").fetchone()[0],
        ))
        self.assertNotEqual(info[0], main_thread)
        self.assertEqual(info[1:], ("wal", 2, 1))
        self.assertEqual(await self.worker.run(lambda db: threading.get_ident()), info[0])

    async def test_failed_transaction_rolls_back(self):
        def broken(db):
            db.execute("INSERT INTO events VALUES (1, 'first')")
            db.execute("INSERT INTO events VALUES (1, 'duplicate')")
        with self.assertRaises(sqlite3.IntegrityError):
            await self.worker.run(broken, write=True)
        count = await self.worker.run(lambda db: db.execute("SELECT count(*) FROM events").fetchone()[0])
        self.assertEqual(count, 0)

    async def test_backup_copies_stable_database_and_resumes(self):
        for number in range(10):
            await self.worker.run(lambda db, n=number: db.execute(
                "INSERT INTO events VALUES (?, ?)", (n, "retained")
            ).rowcount, write=True)
        await self.worker.pause_for_backup()
        await self.worker.pause_for_backup()
        with self.assertRaises(StorageUnavailable):
            await self.worker.run(lambda db: None)
        snapshot = Path(self.directory.name) / "restored.db"
        await asyncio.to_thread(shutil.copyfile, self.path, snapshot)
        def inspect():
            db = sqlite3.connect(snapshot)
            try:
                return db.execute("PRAGMA integrity_check").fetchone()[0], db.execute("SELECT count(*) FROM events").fetchone()[0]
            finally:
                db.close()
        self.assertEqual(await asyncio.to_thread(inspect), ("ok", 10))
        await self.worker.resume_after_backup()
        await self.worker.resume_after_backup()
        await self.worker.run(lambda db: db.execute("INSERT INTO events VALUES (10, 'after')").rowcount, write=True)
        self.assertEqual(await asyncio.to_thread(inspect), ("ok", 10))

    async def test_cancelled_caller_does_not_cancel_commit_or_backup_barrier(self):
        entered = threading.Event()
        release = threading.Event()
        def slow(db):
            entered.set()
            if not release.wait(5):
                raise TimeoutError("test release not received")
            db.execute("INSERT INTO events VALUES (1, 'committed')")
        task = asyncio.create_task(self.worker.run(slow, write=True))
        try:
            self.assertTrue(await asyncio.to_thread(entered.wait, 2))
            task.cancel()
            with self.assertRaises(asyncio.CancelledError):
                await task
            pause = asyncio.create_task(self.worker.pause_for_backup())
            await asyncio.sleep(0)
            self.assertFalse(pause.done())
        finally:
            release.set()
        await pause
        await self.worker.resume_after_backup()
        self.assertEqual(await self.worker.run(lambda db: db.execute("SELECT count(*) FROM events").fetchone()[0]), 1)

    async def test_capacity_is_bounded_before_executor_submission(self):
        entered = threading.Event()
        release = threading.Event()
        def slow(db):
            entered.set()
            if not release.wait(5):
                raise TimeoutError("test release not received")
        first = asyncio.create_task(self.worker.run(slow))
        second = None
        try:
            self.assertTrue(await asyncio.to_thread(entered.wait, 2))
            second = asyncio.create_task(self.worker.run(lambda db: "second"))
            await asyncio.sleep(0)
            with self.assertRaises(StorageBusy):
                await self.worker.run(lambda db: "must not run")
            self.assertEqual(self.worker.pending_count, 2)
        finally:
            release.set()
            await first
            if second is not None:
                self.assertEqual(await second, "second")

    async def test_close_drains_and_is_idempotent(self):
        await self.worker.close()
        await self.worker.close()
        self.assertEqual(self.worker.state, "closed")
        with self.assertRaises(StorageUnavailable):
            await self.worker.run(lambda db: None)


if __name__ == "__main__":
    unittest.main()
