"""Real SQLite pulse transactions, fan-out and idempotency; no external sends."""

import asyncio
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch
from uuid import uuid4

from custom_components.telepath.auth import Authorization, Operation, ParticipantPair
from custom_components.telepath.communication import Communication, AdmissionFull
from custom_components.telepath.repository import Repository, CommandConflict, InvalidSignal, command_fingerprint
from custom_components.telepath.storage import SQLiteWorker, StorageUnavailable


class CommunicationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.worker = SQLiteWorker(Path(self.directory.name) / 'telepath.db')
        await self.worker.open()
        self.repository = Repository(self.worker)
        self.users = {key: SimpleNamespace(id=key, is_active=True, is_admin=False)
                      for key in ('a', 'b')}
        async def resolve(key):
            return self.users.get(key)
        self.auth = Authorization(ParticipantPair('a', 'b'), resolve)
        self.notify = AsyncMock(return_value='called')
        self.communication = Communication(self.repository, self.auth, {
            'a': ('notify.mobile_app_a',),
            'b': ('notify.mobile_app_b', 'notify.mobile_app_tablet'),
        }, self.notify, timeout=.03, commit_wait=.01)
        await self.communication.initialize()
        for index in range(6):
            await self.communication.edit_signal(label=f"Test signal {index + 1}",
                message=f"Test message {index + 1}", icon="mdi:heart-outline")
        self.actor = await self.auth.require('a', Operation.SEND)
        self.signal = self.communication.catalogue[0]

    async def asyncTearDown(self):
        await self.communication.close()
        await self.worker.close()
        self.directory.cleanup()

    def payload(self, **overrides):
        return dict(command_id=str(uuid4()), signal_id=self.signal['id'],
                    version=self.signal['version'], **overrides)

    async def drain(self):
        await asyncio.gather(*(item.task for item in self.communication.commands.values()))

    async def count(self, table):
        return await self.worker.run(lambda db: db.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0])

    async def test_clear_history_preserves_catalogue_and_removes_cache(self):
        await self.communication.send(self.actor, **self.payload())
        await self.drain()
        self.assertEqual(await self.count('events'), 1)
        catalogue = await self.repository.catalogue()
        await self.communication.clear_history()
        for table in ('events', 'pulse_commands', 'notification_attempts'):
            self.assertEqual(await self.count(table), 0)
        self.assertEqual(await self.repository.catalogue(), catalogue)
        self.assertFalse(self.communication.commands)
        await self.communication.clear_history()

    async def test_clear_history_refuses_unfinished_send(self):
        started, release = asyncio.Event(), asyncio.Event()
        async def notify(*args):
            started.set()
            await release.wait()
            return 'called'
        self.communication.notify = notify
        sending = asyncio.create_task(self.communication.send(self.actor, **self.payload()))
        await started.wait()
        with self.assertRaises(AdmissionFull):
            await self.communication.clear_history()
        release.set()
        await sending
        await self.drain()
        self.assertEqual(await self.count('events'), 1)

    async def test_debug_targets_self_or_peer_without_history(self):
        from custom_components.telepath.auth import AccessDenied
        payload = dict(signal_id=self.signal['id'], version=self.signal['version'])
        for recipient, expected in [('a', 1), ('b', 2)]:
            self.notify.reset_mock()
            result = await self.communication.debug_notify(self.actor, recipient_id=recipient, **payload)
            self.assertEqual(len(result['notifications']), expected)
            self.assertEqual(self.notify.await_count, expected)
            for call in self.notify.await_args_list:
                self.assertIn('TEST', call.args[1]['title'])
                self.assertIn(call.args[0], self.communication.targets[recipient])
        self.assertEqual(await self.count('events'), 0)
        with self.assertRaises(AccessDenied):
            await self.communication.debug_notify(self.actor, recipient_id='third', **payload)
        self.users['b'].is_active = False
        with self.assertRaises(AccessDenied):
            await self.communication.debug_notify(self.actor, recipient_id='a', **payload)

    async def test_drag_order_rotates_range_and_checks_target(self):
        original = list(self.communication.catalogue)
        source, target = original[0], original[3]
        payload = dict(signal_id=source['id'], version=1, move_to=target['id'], target_version=1)
        for invalid in ({'target_version': 2}, {'move_to': 'missing'}, {'move_to': source['id']}, {'move': 1}):
            with self.assertRaises((InvalidSignal, CommandConflict)):
                await self.communication.edit_signal(**{**payload, **invalid})
            self.assertEqual(await self.repository.catalogue(), original)
        await self.communication.edit_signal(**payload)
        current = self.communication.catalogue
        self.assertEqual([s['id'] for s in current], [s['id'] for s in original[1:4] + original[:1] + original[4:]])
        self.assertEqual([s['version'] for s in current], [2, 2, 2, 2, 1, 1])
        await self.communication.edit_signal(signal_id=source['id'], version=2, move_to=original[1]['id'], target_version=2)
        self.assertEqual([s['id'] for s in await self.repository.catalogue()], [s['id'] for s in original])
        self.notify.assert_not_called()

    async def test_order_is_atomic_versioned_and_durable(self):
        first, second = self.communication.catalogue[:2]
        for invalid in (True, 0, 2, 1.5):
            with self.assertRaises(InvalidSignal):
                await self.communication.edit_signal(signal_id=first['id'], version=1, move=invalid)
        with self.assertRaises(InvalidSignal):
            await self.communication.edit_signal(signal_id=first['id'], version=1, move=-1)
        await self.communication.edit_signal(signal_id=first['id'], version=1, move=1)
        catalogue = self.communication.catalogue
        self.assertEqual([item['id'] for item in catalogue[:2]], [second['id'], first['id']])
        self.assertEqual([item['version'] for item in catalogue[:2]], [2, 2])
        self.assertEqual(catalogue[1], {**first, 'version': 2})
        with self.assertRaises(CommandConflict):
            await self.communication.edit_signal(signal_id=second['id'], version=1, move=1)
        await self.communication.initialize()
        self.assertEqual(self.communication.catalogue, catalogue)
        self.notify.assert_not_called()

    async def test_catalogue_versions_archive_and_historical_retry(self):
        payload = self.payload()
        first = await self.communication.send(self.actor, **payload)
        await self.drain()
        definition = dict(signal_id=self.signal['id'], version=1, label='Nouveau',
                          message='Autre message', icon='mdi:heart', intensity_min=1, intensity_max=5)
        await self.communication.edit_signal(**definition)
        updated = self.communication.catalogue[0]
        self.assertEqual(updated['version'], 2)
        with self.assertRaises(CommandConflict):
            await self.communication.edit_signal(**definition)
        with self.assertRaises(InvalidSignal):
            await self.communication.send(self.actor, **self.payload())
        historical = await self.worker.run(lambda db: db.execute(
            "SELECT d.message FROM pulse_commands c JOIN signal_definitions d ON d.signal_id=c.signal_id AND d.version=c.signal_version").fetchone()[0])
        self.assertEqual(historical, self.signal['message'])
        await self.communication.edit_signal(signal_id=updated['id'], version=2, archived=True)
        self.assertTrue(self.communication.catalogue[0]['archived'])
        retry = await self.communication.send(self.actor, **payload)
        self.assertEqual(retry['instance_id'], first['instance_id'])
        with self.assertRaises(InvalidSignal):
            await self.communication.send(self.actor, **{**self.payload(), 'version': 2})
        self.assertEqual(self.notify.await_count, 2)

    async def test_restore_preserves_definition_and_rejects_stale_sends(self):
        identity = self.signal['id']
        with self.assertRaises(InvalidSignal):
            await self.communication.edit_signal(signal_id=identity, version=1, restore=True)
        await self.communication.edit_signal(signal_id=identity, version=1, archived=True)
        with self.assertRaises(CommandConflict):
            await self.communication.edit_signal(signal_id=identity, version=2, restore=True)
        with self.assertRaises(InvalidSignal):
            await self.communication.edit_signal(signal_id=identity, version=1, archived=True, restore=True)
        await self.communication.edit_signal(signal_id=identity, version=1, restore=True)
        restored = self.communication.catalogue[0]
        self.assertEqual(restored, {**self.signal, 'version': 2})
        self.notify.assert_not_awaited()
        with self.assertRaises(InvalidSignal):
            await self.communication.send(self.actor, **self.payload())
        await self.communication.initialize()
        self.assertEqual(self.communication.catalogue[0], restored)
        await self.communication.send(self.actor, **{**self.payload(), 'version': 2})
        await self.drain()
        self.assertEqual(self.notify.await_count, 2)
        self.assertEqual(await self.count('signal_definitions'), 7)

    async def test_catalogue_creation_validation_and_backup_refusal(self):
        definition = dict(label='Signal libre', message='Message libre', icon='mdi:heart',
                          intensity_min=1, intensity_max=3)
        await self.communication.edit_signal(**definition)
        created = self.communication.catalogue[-1]
        result = await self.communication.send(self.actor, command_id=str(uuid4()),
            signal_id=created['id'], version=1, intensity=2)
        self.assertEqual(result['persistence'], 'persisted')
        await self.drain()
        for invalid in ({'label': ' '}, {'message': 'x' * 501}, {'icon': '<script>'},
                        {'intensity_min': True}, {'intensity_max': 6}, {'intensity_min': None}):
            with self.assertRaises(InvalidSignal):
                await self.communication.edit_signal(**{**definition, **invalid})
        self.assertEqual(len(self.communication.catalogue), 7)
        await self.worker.pause_for_backup()
        with self.assertRaises(StorageUnavailable):
            await self.communication.edit_signal(**definition)
        self.assertEqual(len(self.communication.catalogue), 7)
        await self.worker.resume_after_backup()

    async def test_disconnected_editor_still_publishes_committed_catalogue(self):
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.repository.edit_signal
        async def delayed(**definition):
            entered.set()
            await release.wait()
            return await original(**definition)
        with patch.object(self.repository, 'edit_signal', delayed):
            caller = asyncio.create_task(self.communication.edit_signal(
                label='Après déconnexion', message='Message', icon='mdi:heart'))
            await entered.wait()
            caller.cancel()
            with self.assertRaises(asyncio.CancelledError):
                await caller
            edits = list(self.communication._edits)
            release.set()
            await asyncio.gather(*edits)
        self.assertEqual(self.communication.catalogue[-1]['label'], 'Après déconnexion')
        self.assertEqual(self.communication.catalogue, await self.repository.catalogue())

    async def test_catalogue_concurrent_edits_have_one_winner(self):
        definition = dict(signal_id=self.signal['id'], version=1, label='Nouveau',
                          message='Message', icon='mdi:heart')
        results = await asyncio.gather(*(self.communication.edit_signal(**definition)
                                        for _ in range(2)), return_exceptions=True)
        self.assertEqual(sum(isinstance(item, CommandConflict) for item in results), 1)
        self.assertEqual(self.communication.catalogue[0]['version'], 2)

    async def test_one_event_and_two_attempts_routed_to_peer(self):
        result = await self.communication.send(self.actor, **self.payload())
        await self.drain()
        self.assertEqual(result['persistence'], 'persisted')
        self.assertEqual(result['notifications'], {
            'notify.mobile_app_b': 'called', 'notify.mobile_app_tablet': 'called'})
        self.assertEqual(await self.count('events'), 1)
        self.assertEqual(await self.count('notification_attempts'), 2)
        for call in self.notify.await_args_list:
            self.assertEqual(call.args[1]['message'], self.signal['message'])
            self.assertEqual(call.args[2], 'a')
        self.assertEqual(await self.worker.run(lambda db: db.execute('PRAGMA foreign_key_check').fetchall()), [])

    async def test_b_to_a_and_intentional_repeat_is_new_event(self):
        actor = await self.auth.require('b', Operation.SEND)
        for _ in range(2):
            result = await self.communication.send(actor, **self.payload())
            self.assertEqual(result['notifications'], {'notify.mobile_app_a': 'called'})
        await self.drain()
        self.assertEqual(await self.count('events'), 2)

    async def test_concurrent_replay_and_replay_after_restart_never_renotify(self):
        payload = self.payload()
        first, second = await asyncio.gather(*(
            self.communication.send(self.actor, **payload) for _ in range(2)))
        self.assertEqual(first, second)
        await self.drain()
        await self.communication.close()
        await self.worker.close()
        self.worker = SQLiteWorker(Path(self.directory.name) / 'telepath.db')
        await self.worker.open()
        self.repository = Repository(self.worker)
        self.communication = Communication(self.repository, self.auth,
                                           {'a': (), 'b': ()}, self.notify)
        await self.communication.initialize()
        third = await self.communication.send(self.actor, **payload)
        self.assertEqual(third['instance_id'], first['instance_id'])
        self.assertEqual(self.notify.await_count, 2)
        self.assertEqual(await self.count('events'), 1)
        with self.assertRaises(CommandConflict):
            await self.communication.send(self.actor, **{**payload, 'version': 2})

    async def test_unknown_and_old_version_refused_without_notification(self):
        for overrides in ({'signal_id': 'missing'}, {'version': 2}):
            payload = {**self.payload(), **overrides}
            with self.assertRaises(InvalidSignal):
                await self.communication.send(self.actor, **payload)
        self.notify.assert_not_awaited()
        self.assertEqual(await self.count('events'), 0)

    async def test_one_missing_failed_or_timed_out_target_does_not_block_another(self):
        async def notify(target, payload, actor):
            if target.endswith('tablet'):
                raise RuntimeError('private content')
            return 'called'
        self.communication.notify = notify
        result = await self.communication.send(self.actor, **self.payload())
        self.assertEqual(set(result['notifications'].values()), {'called', 'failed'})
        async def timeout(target, payload, actor):
            if target.endswith('tablet'):
                await asyncio.sleep(10)
            return 'called'
        self.communication.notify = timeout
        result = await self.communication.send(self.actor, **self.payload())
        self.assertEqual(set(result['notifications'].values()), {'called', 'timeout'})
        await self.drain()
        self.assertEqual(await self.count('events'), 2)

    async def test_cancelled_client_does_not_cancel_admitted_send(self):
        started = asyncio.Event()
        release = asyncio.Event()
        async def notify(*args):
            started.set()
            await release.wait()
            return 'called'
        self.communication.notify = notify
        payload = self.payload()
        caller = asyncio.create_task(self.communication.send(self.actor, **payload))
        await started.wait()
        caller.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await caller
        release.set()
        await self.drain()
        replay = await self.communication.send(self.actor, **payload)
        self.assertEqual(set(replay['notifications'].values()), {'called'})
        self.assertEqual(await self.count('events'), 1)

    async def test_pending_commit_recovers_without_renotification(self):
        original = self.repository.record
        release = asyncio.Event()
        async def delayed(**args):
            await release.wait()
            await original(**args)
        with patch.object(self.repository, 'record', delayed):
            payload = self.payload()
            result = await self.communication.send(self.actor, **payload)
            self.assertEqual(result['persistence'], 'pending')
            self.assertEqual(self.notify.await_count, 2)
            self.communication.capacity = 1
            with self.assertRaises(AdmissionFull):
                await self.communication.send(self.actor, **self.payload())
            release.set()
            await self.drain()
        status = await self.communication.status(self.actor.user_id, **payload)
        self.assertEqual(status['persistence'], 'persisted')
        self.assertEqual(self.notify.await_count, 2)

    async def test_disk_failure_after_admission_retries_without_renotification(self):
        original = self.repository.record
        async def fail_once(**kwargs):
            self.repository.record = original
            raise OSError('disk full')
        self.repository.record = fail_once
        result = await self.communication.send(self.actor, **self.payload())
        self.assertEqual(result['persistence'], 'pending')
        self.communication.wake.set()
        await self.drain()
        self.assertEqual(await self.count('events'), 1)
        self.assertEqual(self.notify.await_count, 2)

    async def test_new_unknown_command_refused_during_backup(self):
        await self.worker.pause_for_backup()
        with self.assertRaises(StorageUnavailable):
            await self.communication.send(self.actor, **self.payload())
        self.notify.assert_not_awaited()
        await self.worker.resume_after_backup()

    async def test_transaction_rolls_back_event_and_attempts_together(self):
        await self.worker.run(lambda db: db.execute("""CREATE TRIGGER reject_attempt
            BEFORE INSERT ON notification_attempts BEGIN SELECT RAISE(ABORT,'injected'); END""").rowcount,
                              write=True)
        with self.assertRaises(Exception):
            await self.repository.record(
                actor_id='a', recipient_id='b', command_id=str(uuid4()),
                fingerprint='test', instance_id=str(uuid4()), signal=self.signal,
                targets=('notify.mobile_app_b',), created_at=1)
        self.assertEqual(await self.count('pulse_commands'), 0)
        self.assertEqual(await self.count('events'), 0)

    async def test_colors_survive_definition_changes_and_can_be_cleared(self):
        result = await self.repository.edit_category(label='Care', color='#123abc')
        category = result['categories'][0]
        catalogue = await self.repository.edit_signal(label='Hello', message='Hi',
            icon='mdi:heart', category_id=category['id'], color='#abcdef')
        signal = catalogue[-1]
        result = await self.repository.edit_category(category_id=category['id'],
            version=category['version'], label='Renamed', color='#654321')
        signal = next(s for s in result['catalogue'] if s['id'] == signal['id'])
        self.assertEqual(signal['color'], '#abcdef')
        await self.repository.edit_signal(signal_id=signal['id'], version=signal['version'], archived=True)
        catalogue = await self.repository.edit_signal(signal_id=signal['id'], version=signal['version'], restore=True)
        signal = next(s for s in catalogue if s['id'] == signal['id'])
        self.assertEqual(signal['color'], '#abcdef')
        catalogue = await self.repository.edit_signal(signal_id=signal['id'], version=signal['version'],
            label='Hello', message='Hi', icon='mdi:heart', category_id=category['id'], color=None)
        self.assertIsNone(next(s for s in catalogue if s['id'] == signal['id'])['color'])
        for color in ('red', '#fff', '#123456;display:none', 42):
            with self.assertRaises(InvalidSignal):
                await self.repository.edit_category(label='Invalid', color=color)
        await self.repository.initialize()
        self.assertEqual((await self.repository.categories())[0]['color'], '#654321')

    async def test_future_schema_refused_without_seeding(self):
        await self.worker.run(lambda db: db.execute('PRAGMA user_version=6').rowcount, write=True)
        with self.assertRaisesRegex(ValueError, 'unsupported'):
            await self.repository.initialize()
        self.assertEqual(await self.count('signals'), 6)
        self.assertEqual(await self.worker.run(lambda db: db.execute('PRAGMA user_version').fetchone()[0]), 6)

    async def test_close_drains_already_admitted_command_before_storage_closes(self):
        original = self.repository.record
        admitted, release = asyncio.Event(), asyncio.Event()
        async def hold(**args):
            admitted.set()
            await release.wait()
            await original(**args)
        self.repository.record = hold
        caller = asyncio.create_task(self.communication.send(self.actor, **self.payload()))
        await admitted.wait()
        close = asyncio.create_task(self.communication.close())
        await asyncio.sleep(0)
        release.set()
        result = await caller
        await close
        self.assertEqual(set(result['notifications'].values()), {'called'})
        self.assertEqual(await self.count('events'), 1)

    async def test_fanout_is_bounded_across_commands(self):
        active, peak = 0, 0
        four_started, release = asyncio.Event(), asyncio.Event()
        async def notify(*args):
            nonlocal active, peak
            active += 1
            peak = max(peak, active)
            if active == 4:
                four_started.set()
            await release.wait()
            active -= 1
            return 'called'
        self.communication.notify = notify
        self.communication.timeout = 2
        callers = [asyncio.create_task(self.communication.send(self.actor, **self.payload()))
                   for _ in range(3)]
        await asyncio.wait_for(four_started.wait(), 2)
        self.assertEqual(peak, 4)
        release.set()
        await asyncio.gather(*callers)
        await self.drain()
        self.assertEqual(await self.count('events'), 3)
        self.assertEqual(peak, 4)

    async def test_notification_intensity_emoji(self):
        signal = {**self.signal, 'intensity_min': 1, 'intensity_max': 5}
        for intensity, emoji in ((1, '🟢'), (2, '🟢'), (3, '🟡'), (4, '🟠'), (5, '🔴')):
            with self.subTest(intensity=intensity):
                await self.communication._notify('notify.mobile_app_a', signal,
                    str(uuid4()), 'a', intensity)
                self.assertEqual(self.notify.await_args.args[1]['title'],
                    f"{emoji} Telepath - {signal['label']}")
                self.assertEqual(self.notify.await_args.args[1]['message'],
                    f"{signal['message']}\n{emoji} Intensity: {intensity}/5.")
        await self.communication._notify('notify.mobile_app_a', self.signal,
            str(uuid4()), 'a', None)
        self.assertEqual(self.notify.await_args.args[1]['message'], self.signal['message'])
        self.assertEqual(self.notify.await_args.args[1]['title'], f"Telepath — {self.signal['label']}")

    async def test_intensity_is_optional_validated_frozen_and_idempotent(self):
        # A version can declare a scale; test pulses deliberately have none.
        for value in (0, 3, True, 2.5):
            with self.assertRaises(InvalidSignal):
                await self.communication.send(self.actor, **self.payload(intensity=value))
        self.notify.assert_not_awaited()
        await self.worker.run(lambda db: db.execute(
            "UPDATE signal_definitions SET intensity_min=1,intensity_max=5 WHERE signal_id=?",
            (self.signal['id'],)).rowcount, write=True)
        self.communication.catalogue = await self.repository.catalogue()
        for value in (0, 6, True, 2.5):
            with self.assertRaises(InvalidSignal):
                await self.communication.send(self.actor, **self.payload(intensity=value))
        payload = self.payload(intensity=3)
        first = await self.communication.send(self.actor, **payload)
        await self.drain()
        self.assertIn('Intensity: 3/5.', self.notify.await_args.args[1]['message'])
        self.assertEqual(await self.worker.run(lambda db: db.execute(
            'SELECT intensity FROM events').fetchall()), [(3,)])
        with self.assertRaises(CommandConflict):
            await self.communication.send(self.actor, **{**payload, 'intensity': 4})
        await self.communication.close()
        self.communication = Communication(self.repository, self.auth, {'a': (), 'b': ()}, self.notify)
        await self.communication.initialize()
        self.assertEqual((await self.communication.send(self.actor, **payload))['instance_id'], first['instance_id'])
        self.assertEqual(self.notify.await_count, 2)
        await self.communication.send(self.actor, **self.payload())
        await self.drain()
        self.assertEqual(await self.worker.run(lambda db: db.execute(
            'SELECT intensity FROM events ORDER BY rowid').fetchall()), [(3,), (None,)])

    async def test_v1_migration_preserves_old_command_keys_and_history(self):
        payload = self.payload()
        first = await self.communication.send(self.actor, **payload)
        await self.drain()
        # Reconstruct the prior schema with an actual recorded emission.
        def downgrade(db):
            db.execute('ALTER TABLE signal_definitions DROP COLUMN color')
            db.execute('ALTER TABLE signal_definitions DROP COLUMN category_id')
            db.execute('ALTER TABLE signal_definitions DROP COLUMN category_label')
            db.execute('DROP TABLE categories')
            for table, column in (('events', 'intensity'), ('pulse_commands', 'intensity'),
                                  ('signal_definitions', 'intensity_max'),
                                  ('signal_definitions', 'intensity_min')):
                db.execute(f'ALTER TABLE {table} DROP COLUMN {column}')
            db.execute('PRAGMA user_version=1')
        await self.worker.run(downgrade, write=True)
        await self.repository.initialize()
        await self.repository.initialize()
        result = await self.repository.lookup('a', payload['command_id'],
            command_fingerprint(
                payload['signal_id'], payload['version']))
        self.assertEqual(result['instance_id'], first['instance_id'])
        self.assertEqual(await self.count('events'), 1)
        self.assertEqual(await self.count('signals'), 6)
        self.assertEqual(await self.worker.run(lambda db: db.execute(
            'SELECT intensity FROM events').fetchall()), [(None,)])
