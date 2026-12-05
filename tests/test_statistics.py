"""Analytics use real events, historical definitions and HA calendar days."""

from datetime import datetime
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from uuid import uuid4

from custom_components.telepath.repository import Repository
from custom_components.telepath.statistics import pulse_statistics, StatisticsLimit
from custom_components.telepath.storage import SQLiteWorker


class StatisticsTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.worker = SQLiteWorker(Path(self.directory.name) / 'stats.db')
        await self.worker.open()
        self.repository = Repository(self.worker)
        await self.repository.initialize()
        await self.repository.edit_signal(label="Test signal", message="Test message", icon="mdi:heart-outline")
        self.signal = (await self.repository.catalogue())[0]

    async def asyncTearDown(self):
        await self.worker.close()
        self.directory.cleanup()

    async def emit(self, timestamp, actor='a', signal=None, intensity=None):
        await self.repository.record(actor_id=actor, recipient_id='b' if actor == 'a' else 'a',
            command_id=str(uuid4()), fingerprint=str(uuid4()), instance_id=str(uuid4()),
            signal=signal or self.signal, targets=('phone', 'tablet'),
            created_at=timestamp * 1000, intensity=intensity)

    async def query(self, **kwargs):
        return await pulse_statistics(self.worker, actor_id='a', recipient_id='b',
            start=100, end=200, **kwargs)

    async def test_category_history_survives_rename_reassignment_and_archive(self):
        from custom_components.telepath.repository import CommandConflict, InvalidSignal
        result = await self.repository.edit_category(label='Proximité')
        category = result['categories'][0]
        await self.emit(105)
        definitions = await self.repository.edit_signal(signal_id=self.signal['id'], version=1,
            label='Signal', message='Message', icon='mdi:heart', category_id=category['id'])
        signal = next(s for s in definitions if s['id'] == self.signal['id'])
        await self.emit(110, signal=signal)
        result = await self.repository.edit_category(category_id=category['id'], version=1, label='Affection')
        renamed = next(s for s in result['catalogue'] if s['id'] == signal['id'])
        self.assertEqual(renamed['version'], 3)
        await self.emit(120, signal=renamed)
        with self.assertRaises(CommandConflict):
            await self.repository.edit_category(category_id=category['id'], version=1, label='Périmé')
        with self.assertRaises(CommandConflict):
            await self.repository.edit_signal(signal_id=signal['id'], version=2,
                label='Signal', message='Message', icon='mdi:heart')
        await self.repository.edit_signal(signal_id=signal['id'], version=3,
            label='Signal', message='Message', icon='mdi:heart')
        await self.repository.edit_category(category_id=category['id'], version=2, label='Affection', archived=True)
        with self.assertRaises(InvalidSignal):
            await self.repository.edit_signal(label='Signal', message='Message', icon='mdi:heart', category_id=category['id'])
        stats = await self.query(category_id=category['id'])
        self.assertEqual(stats['total'], 2)
        self.assertEqual({s['category_label'] for s in stats['signals']}, {'Proximité', 'Affection'})
        self.assertEqual((await self.query(category_id=None))['total'], 1)
        self.assertEqual((await self.query())['total'], 3)
        self.assertEqual((await self.query(category_id='unknown'))['total'], 0)
        await self.repository.initialize()
        self.assertEqual((await self.repository.categories())[0]['archived'], 1)

    async def test_category_icons_migrate_persist_and_validate(self):
        from custom_components.telepath.repository import InvalidSignal
        result = await self.repository.edit_category(label='Émotions', icon='mdi:heart')
        category = result['categories'][0]
        def downgrade(db):
            db.execute('ALTER TABLE signal_definitions DROP COLUMN color')
            db.execute('ALTER TABLE categories DROP COLUMN color')
            db.execute('ALTER TABLE categories DROP COLUMN icon')
            db.execute('PRAGMA user_version=3')
        await self.worker.run(downgrade, write=True)
        await self.repository.initialize()
        migrated = (await self.repository.categories())[0]
        self.assertEqual(migrated['id'], category['id'])
        self.assertEqual(migrated['label'], 'Émotions')
        self.assertEqual(migrated['icon'], 'mdi:folder-outline')
        result = await self.repository.edit_category(category_id=category['id'], version=1,
            label='Émotions', icon='mdi:heart')
        self.assertEqual(result['categories'][0]['icon'], 'mdi:heart')
        await self.repository.edit_category(category_id=category['id'], version=2, label='Ressentis')
        await self.repository.initialize()
        self.assertEqual((await self.repository.categories())[0]['icon'], 'mdi:heart')
        for icon in ('heart', 'mdi:', 'mdi:heart<script>', 5):
            with self.assertRaises(InvalidSignal):
                await self.repository.edit_category(label='Invalide', icon=icon)

    async def test_schema_two_migration_keeps_events_uncategorized(self):
        await self.emit(110)
        def downgrade(db):
            db.execute('ALTER TABLE signal_definitions DROP COLUMN color')
            db.execute('ALTER TABLE signal_definitions DROP COLUMN category_id')
            db.execute('ALTER TABLE signal_definitions DROP COLUMN category_label')
            db.execute('DROP TABLE categories')
            db.execute('PRAGMA user_version=2')
        await self.worker.run(downgrade, write=True)
        await self.repository.initialize()
        self.assertEqual((await self.query(category_id=None))['total'], 1)
        self.assertEqual(await self.repository.categories(), [])

    async def test_boundaries_direction_and_fanout(self):
        await self.emit(99)
        await self.emit(100)
        await self.emit(199, actor='b')
        await self.emit(200)
        both = await self.query()
        self.assertEqual((both['total'], both['sent'], both['received']), (2, 1, 1))
        self.assertEqual((await self.query(direction='received'))['total'], 1)
        self.assertEqual((await self.query(direction='sent'))['total'], 1)
        with patch('custom_components.telepath.statistics.MAX_EVENTS', 1):
            with self.assertRaises(StatisticsLimit):
                await self.query()

    async def test_historical_definition_and_missing_intensity(self):
        await self.emit(110)
        await self.repository.edit_signal(signal_id=self.signal['id'], version=1,
            label='Nouveau', message='Message', icon='mdi:heart', intensity_min=1, intensity_max=5)
        updated = (await self.repository.catalogue())[0]
        await self.emit(120, signal=updated, intensity=2)
        await self.emit(130, signal=updated, intensity=4)
        await self.emit(140, signal=updated)
        rows = (await self.query())['signals']
        self.assertEqual(rows[0]['label'], 'Nouveau')
        self.assertEqual((rows[0]['intensity_mean'], rows[0]['intensity_count'], rows[0]['intensity_missing']), (3, 2, 1))
        self.assertEqual(rows[1]['label'], self.signal['label'])
        self.assertIsNone(rows[1]['intensity_mean'])

    async def test_dst_local_dates_and_empty_days(self):
        start = int(datetime.fromisoformat('2026-03-28T23:00:00+00:00').timestamp())
        end = int(datetime.fromisoformat('2026-03-30T22:00:00+00:00').timestamp())
        await self.emit(start)
        await self.emit(start + 23 * 3600)
        stats = await pulse_statistics(self.worker, actor_id='a', recipient_id='b',
            start=start, end=end, time_zone='Europe/Paris')
        self.assertEqual(stats['daily'], [{'date': '2026-03-29', 'count': 1}, {'date': '2026-03-30', 'count': 1}])
        empty = await self.query()
        self.assertEqual(empty['daily'], [{'date': '1970-01-01', 'count': 0}])

    async def test_repeated_hour_heatmap_and_timeline_keep_offsets(self):
        first = int(datetime.fromisoformat('2026-10-25T00:30:00+00:00').timestamp())
        await self.emit(first)
        await self.emit(first + 3600, actor='b')
        await self.emit(first + 7200)  # excluded upper boundary
        stats = await pulse_statistics(self.worker, actor_id='a', recipient_id='b',
            start=first, end=first + 7200, time_zone='Europe/Paris')
        self.assertEqual(len(stats['heatmap']), 168)
        self.assertEqual(sum(cell['count'] for cell in stats['heatmap']), 2)
        self.assertEqual(next(cell['count'] for cell in stats['heatmap']
                              if cell['weekday'] == 7 and cell['hour'] == 2), 2)
        self.assertEqual([event['local_time'] for event in stats['timeline']],
                         ['2026-10-25T02:30:00+02:00', '2026-10-25T02:30:00+01:00'])
        self.assertEqual([event['direction'] for event in stats['timeline']], ['sent', 'received'])
        received = await pulse_statistics(self.worker, actor_id='a', recipient_id='b',
            start=first, end=first + 7200, direction='received', time_zone='Europe/Paris')
        self.assertEqual(len(received['timeline']), received['total'])
        self.assertEqual(sum(cell['count'] for cell in received['heatmap']), received['total'])

    async def test_invalid_queries(self):
        for start, end in ((True, 200), (0, 0), (-1, 10), (0, 367 * 86400)):
            with self.assertRaises(ValueError):
                await pulse_statistics(self.worker, actor_id='a', recipient_id='b', start=start, end=end)

    async def test_delete_signal_preserves_exchange_history(self):
        from custom_components.telepath.repository import CommandConflict
        await self.emit(105)
        with self.assertRaises(CommandConflict):
            await self.repository.delete_definition(kind='signal', definition_id=self.signal['id'], version=2)
        result = await self.repository.delete_definition(kind='signal', definition_id=self.signal['id'], version=1)
        self.assertEqual(result['catalogue'], [])
        self.assertEqual((await self.query())['total'], 1)

    async def test_delete_category_detaches_signals_and_checks_revisions(self):
        result = await self.repository.edit_category(label='Category')
        category = result['categories'][0]
        await self.repository.edit_signal(signal_id=self.signal['id'], version=1,
            label='Signal', message='Message', icon='mdi:heart', category_id=category['id'])
        result = await self.repository.delete_definition(kind='category', definition_id=category['id'], version=1)
        self.assertEqual(result['categories'], [])
        self.assertIsNone(result['catalogue'][0]['category_id'])
        self.assertIsNone(result['catalogue'][0]['category_label'])
        self.assertEqual(result['catalogue'][0]['version'], 3)
