"""HA 2026.11 objects and registered handlers; no HAOS or physical devices.

Install requirements-test.txt under Python 3.14 to run this qualification suite.
Only the WebSocket transport boundary is replaced by a recording connection.
"""

import importlib.util
import asyncio
from pathlib import Path
import tempfile
from types import MappingProxyType, SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

HAS_HA = importlib.util.find_spec("homeassistant") is not None
if HAS_HA:
    import probatio
    from homeassistant.auth import auth_manager_from_config
    from homeassistant.auth.const import GROUP_ID_ADMIN
    from homeassistant.config_entries import ConfigEntries, ConfigEntry
    from homeassistant.core import HomeAssistant, EVENT_HOMEASSISTANT_STOP
    from homeassistant.exceptions import ConfigEntryNotReady
    from homeassistant.helpers import device_registry
    from custom_components.telepath import async_setup, async_setup_entry, async_unload_entry
    from custom_components.telepath.backup import async_pre_backup, async_post_backup
    from custom_components.telepath.config_flow import TelepathConfigFlow
    from custom_components.telepath.const import DOMAIN


@unittest.skipUnless(HAS_HA, "requires Home Assistant; install requirements-test.txt")
class HomeAssistantTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.hass = HomeAssistant(self.directory.name)
        self.hass.http = SimpleNamespace(async_register_static_paths=AsyncMock())
        device_registry.async_setup(self.hass)
        self.hass.auth = await auth_manager_from_config(self.hass, [], [])
        self.hass.config_entries = ConfigEntries(self.hass, {})
        self.a = await self.hass.auth.async_create_user("A")
        self.b = await self.hass.auth.async_create_user("B")
        self.third = await self.hass.auth.async_create_user("Admin third", group_ids=[GROUP_ID_ADMIN])
        self.data = {
            "first_user_id": self.a.id, "second_user_id": self.b.id,
            "first_targets": ["notify.mobile_app_a"],
            "second_targets": ["notify.mobile_app_b"],
        }
        for service in ("mobile_app_a", "mobile_app_b", "other"):
            self.hass.services.async_register("notify", service, lambda call: None)
        self.entry = ConfigEntry(
            domain=DOMAIN, title="Telepath", data=self.data, options={},
            source="user", unique_id=DOMAIN, version=1, minor_version=1,
            discovery_keys=MappingProxyType({}), subentries_data=[],
        )
        await async_setup(self.hass, {})

    async def setup_with_signals(self):
        await async_setup_entry(self.hass, self.entry)
        communication = self.entry.runtime_data.communication
        if not communication.catalogue:
            for index in range(6):
                await communication.edit_signal(label=f"Test signal {index + 1}",
                    message=f"Test message {index + 1}", icon="mdi:heart-outline")

    async def test_fresh_setup_has_no_default_signals(self):
        await async_setup_entry(self.hass, self.entry)
        result, errors = await self.bootstrap(self.a)
        self.assertFalse(errors)
        self.assertEqual(result[0]['catalogue'], [])
        await async_unload_entry(self.hass, self.entry)
        await self.entry._async_process_on_unload(self.hass)
        await async_setup_entry(self.hass, self.entry)
        result, errors = await self.bootstrap(self.a)
        self.assertFalse(errors)
        self.assertEqual(result[0]['catalogue'], [])

    async def asyncTearDown(self):
        if (runtime := self.hass.data.get(DOMAIN)) is not None:
            if runtime.backup_active:
                await async_post_backup(self.hass)
            await async_unload_entry(self.hass, self.entry)
        await self.entry._async_process_on_unload(self.hass)
        await self.hass.async_stop(force=True)
        self.directory.cleanup()

    async def test_hot_reload_import_runs_outside_event_loop(self):
        import threading
        from importlib import import_module

        loop_thread = threading.get_ident()
        import_threads = []

        def tracked_import(name):
            import_threads.append(threading.get_ident())
            return import_module(name)

        with patch("custom_components.telepath.import_module", tracked_import):
            await async_setup_entry(self.hass, self.entry)
            await async_unload_entry(self.hass, self.entry)
        self.assertEqual(len(import_threads), 2)
        self.assertTrue(all(thread != loop_thread for thread in import_threads))

    async def test_personal_preferences_survive_reload_and_reject_third(self):
        await self.setup_with_signals()
        signal = self.entry.runtime_data.communication.catalogue[0]['id']
        _, errors = await self.communication_command(self.third, 'telepath/preferences', favorites=[signal])
        self.assertEqual(errors, [])
        result, errors = await self.communication_command(self.a, 'telepath/preferences', favorites=[signal, signal], favorites_only=True)
        self.assertFalse(errors)
        self.assertEqual(result[0]['favorites'], [signal])
        result, _ = await self.bootstrap(self.b)
        self.assertEqual(result[0]['preferences']['favorites'], [])
        _, errors = await self.communication_command(self.a, 'telepath/preferences', favorites=['missing'])
        self.assertEqual(errors, ['invalid_signal'])
        await async_unload_entry(self.hass, self.entry)
        await async_setup_entry(self.hass, self.entry)
        result, _ = await self.bootstrap(self.a)
        self.assertEqual(result[0]['preferences']['favorites'], [signal])
        self.assertTrue(result[0]['preferences']['favorites_only'])
        await async_pre_backup(self.hass)
        _, errors = await self.communication_command(self.a, 'telepath/preferences', favorites=[])
        self.assertEqual(errors, ['storage_unavailable'])
        await async_post_backup(self.hass)

    async def test_categories_private_api_and_cache_publication(self):
        await self.setup_with_signals()
        result, errors = await self.communication_command(self.third, 'telepath/category/edit', label='Émotions')
        self.assertFalse(errors)
        category = result[0]['categories'][0]
        signal = result[0]['catalogue'][0]
        result, errors = await self.communication_command(self.b, 'telepath/catalogue/edit',
            signal_id=signal['id'], version=signal['version'], label=signal['label'],
            message=signal['message'], icon=signal['icon'], category_id=category['id'])
        self.assertFalse(errors)
        result, errors = await self.communication_command(self.a, 'telepath/category/edit',
            category_id=category['id'], version=1, label='Ressentis')
        self.assertFalse(errors)
        runtime = self.entry.runtime_data.communication
        self.assertEqual(runtime.categories[0]['label'], 'Ressentis')
        self.assertEqual(runtime.catalogue[0]['category_label'], 'Ressentis')
        _, errors = await self.communication_command(self.b, 'telepath/category/edit',
            category_id=category['id'], version=1, label='Périmé')
        self.assertEqual(errors[0], 'conflict')

    async def test_statistics_private_handler(self):
        await async_setup_entry(self.hass, self.entry)
        results, errors = await self.communication_command(self.a,
            'telepath/statistics', start=100, end=200)
        self.assertEqual(errors, [])
        self.assertEqual(results[0]['total'], 0)
        admin_results, errors = await self.communication_command(self.third,
            'telepath/statistics', start=100, end=200)
        self.assertEqual(errors, [])
        self.assertEqual(admin_results, results)
        for user in (None,):
            results, errors = await self.communication_command(user,
                'telepath/statistics', start=100, end=200)
            self.assertEqual(results, [])
            self.assertEqual(errors, ['unauthorized'])
        results, errors = await self.communication_command(self.a,
            'telepath/statistics', start=200, end=100)
        self.assertEqual(errors, ['invalid_period'])

    def flow(self):
        flow = TelepathConfigFlow()
        flow.hass = self.hass
        flow.handler = DOMAIN
        flow.context = {"source": "user"}
        return flow

    async def bootstrap(self, user, **payload):
        result = []
        errors = []
        connection = SimpleNamespace(
            user=user,
            send_result=lambda message_id, data: result.append(data),
            send_error=lambda message_id, code, message: errors.append(code),
            async_handle_exception=lambda msg, err: errors.append(type(err).__name__),
        )
        handler, schema = self.hass.data["websocket_api"]["telepath/bootstrap"]
        msg = schema({"id": 1, "type": "telepath/bootstrap", **payload})
        handler(self.hass, connection, msg)
        await self.hass.async_block_till_done()
        return result, errors

    async def communication_command(self, user, command_type="telepath/send", **payload):
        results, errors = [], []
        done = asyncio.Event()
        connection = SimpleNamespace(
            user=user,
            send_result=lambda message_id, data: (results.append(data), done.set()),
            send_error=lambda message_id, code, message: (errors.append(code), done.set()),
            async_handle_exception=lambda msg, err: (errors.append(type(err).__name__), done.set()),
        )
        handler, schema = self.hass.data["websocket_api"][command_type]
        handler(self.hass, connection, schema({"id": 2, "type": command_type, **payload}))
        await asyncio.wait_for(done.wait(), 2)
        return results, errors

    async def test_debug_notification_api_restricts_recipients(self):
        await self.setup_with_signals()
        signal = self.entry.runtime_data.communication.catalogue[0]
        payload = dict(signal_id=signal['id'], version=signal['version'], recipient_id=self.a.id)
        result, errors = await self.communication_command(self.a, 'telepath/debug/notify', **payload)
        self.assertEqual(errors, [])
        self.assertIn('notifications', result[0])
        for user, recipient in [(None, self.a.id), (self.a, self.third.id)]:
            result, errors = await self.communication_command(user, 'telepath/debug/notify',
                **{**payload, 'recipient_id': recipient})
            self.assertEqual(result, [])
            self.assertEqual(errors, ['unauthorized'])

    async def test_admin_debug_notification_calls_configured_routes(self):
        calls = []
        self.hass.services.async_register("notify", "user1", calls.append)
        await self.setup_with_signals()
        communication = self.entry.runtime_data.communication
        communication.targets[self.a.id] = ("notify.user1",)
        signal = communication.catalogue[0]
        results, errors = await self.communication_command(
            self.third, "telepath/debug/notify", recipient_id=self.a.id,
            signal_id=signal["id"], version=signal["version"],
        )
        self.assertEqual(errors, [])
        self.assertEqual(results[0]["notifications"], {"notify.user1": "called"})
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0].context.user_id, self.third.id)
        self.assertTrue(calls[0].data["title"].startswith("Telepath — TEST — "))

    async def test_catalogue_move_api(self):
        await self.setup_with_signals()
        signal = self.entry.runtime_data.communication.catalogue[0]
        payload = dict(signal_id=signal['id'], version=signal['version'], move=1)
        result, errors = await self.communication_command(self.third, 'telepath/catalogue/edit', **payload)
        self.assertFalse(errors)
        self.assertEqual(result[0]['catalogue'][1]['id'], signal['id'])
        self.assertEqual(result[0]['catalogue'][1]['version'], 2)

    async def test_catalogue_api_participants_conflicts_and_revocation(self):
        await self.setup_with_signals()
        definition = dict(label='Libre', message='Message', icon='mdi:heart',
                          intensity_min=1, intensity_max=5)
        result, errors = await self.communication_command(self.third, 'telepath/catalogue/edit', **definition)
        self.assertEqual(errors, [])
        signal = result[0]['catalogue'][-1]
        update = dict(signal_id=signal['id'], version=1, **definition)
        result, errors = await self.communication_command(self.b, 'telepath/catalogue/edit', **update)
        self.assertEqual(result[0]['catalogue'][-1]['version'], 2)
        _, errors = await self.communication_command(self.a, 'telepath/catalogue/edit', **update)
        self.assertEqual(errors, ['conflict'])
        _, errors = await self.communication_command(self.a, 'telepath/catalogue/edit', version=1, **definition)
        self.assertEqual(errors, ['invalid_signal'])
        self.b.is_active = False
        _, errors = await self.communication_command(self.a, 'telepath/catalogue/edit', **definition)
        self.assertEqual(errors, ['unauthorized'])

    def send_payload(self):
        from uuid import uuid4
        signal = self.entry.runtime_data.communication.catalogue[0]
        return {"command_id": str(uuid4()), "signal_id": signal['id'], "version": signal['version']}

    async def test_send_uses_registered_notify_services_and_authenticated_routing(self):
        await self.setup_with_signals()
        calls = []
        async def receive(call):
            calls.append(call)
        self.hass.services.async_register("notify", "mobile_app_b", receive)
        payload = self.send_payload()
        results, errors = await self.communication_command(self.a, **payload)
        self.assertEqual(errors, [])
        self.assertEqual(results[0]['notifications'], {'notify.mobile_app_b': 'called'})
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0].context.user_id, self.a.id)
        self.assertTrue(calls[0].data['title'].startswith('Telepath'))
        self.assertEqual(calls[0].data['data']['push']['sound'], 'none')
        await self.communication_command(self.a, **payload)
        self.assertEqual(len(calls), 1)
        status, errors = await self.communication_command(self.a, "telepath/command", **payload)
        self.assertEqual(errors, [])
        self.assertEqual(status[0]['instance_id'], results[0]['instance_id'])
        other, _ = await self.communication_command(self.b, "telepath/command", **payload)
        self.assertEqual(other, [None])

    async def test_intensity_roundtrip_through_registered_api(self):
        await self.setup_with_signals()
        runtime = self.entry.runtime_data
        payload = self.send_payload()
        self.assertEqual(await self.communication_command(self.a, **payload, intensity=3),
                         ([], ['invalid_signal']))
        await runtime.storage.run(lambda db: db.execute(
            "UPDATE signal_definitions SET intensity_min=1,intensity_max=5 WHERE signal_id=?",
            (payload['signal_id'],)).rowcount, write=True)
        runtime.communication.catalogue = await runtime.communication.repository.catalogue()
        result, errors = await self.communication_command(self.a, **payload, intensity=3)
        self.assertEqual(errors, [])
        status, errors = await self.communication_command(self.a, 'telepath/command', **payload, intensity=3)
        self.assertEqual(errors, [])
        self.assertEqual(status[0]['instance_id'], result[0]['instance_id'])
        self.assertEqual(await self.communication_command(self.a, **payload, intensity=4),
                         ([], ['conflict']))
        self.assertEqual(await runtime.storage.run(lambda db: db.execute(
            'SELECT intensity FROM events').fetchall()), [(3,)])

    async def test_send_and_status_refuse_third_admin_and_payload_identity(self):
        await self.setup_with_signals()
        payload = self.send_payload()
        for command in ('telepath/send', 'telepath/command'):
            for user in (None, self.third):
                self.assertEqual(await self.communication_command(user, command, **payload),
                                 ([], ['unauthorized']))
            for extra in ({'sender': self.a.id}, {'recipient': self.b.id},
                          {'target': 'notify.mobile_app_a'}, {'message': 'injected'}):
                with self.assertRaises(probatio.Invalid):
                    await self.communication_command(self.a, command, **payload, **extra)
        self.assertEqual(await self.entry.runtime_data.storage.run(
            lambda db: db.execute('SELECT COUNT(*) FROM events').fetchone()[0]), 0)

    async def test_send_rejects_invalid_uuid_revision_and_unavailable_targets(self):
        await self.setup_with_signals()
        payload = self.send_payload()
        for override in ({'command_id': 'bad'}, {'version': True}, {'version': 0}, {'version': 1.0}, {'intensity': True}, {'intensity': 1.5},
                         {'intensity': 0}, {'intensity': '3'}):
            with self.assertRaises(probatio.Invalid):
                await self.communication_command(self.a, **{**payload, **override})
        self.hass.services.async_remove('notify', 'mobile_app_b')
        results, errors = await self.communication_command(self.a, **payload)
        self.assertEqual(errors, [])
        self.assertEqual(results[0]['notifications'], {'notify.mobile_app_b': 'missing'})

    async def test_revoked_account_cannot_send_and_backup_refusal_is_explicit(self):
        await self.setup_with_signals()
        payload = self.send_payload()
        await async_pre_backup(self.hass)
        self.assertEqual(await self.communication_command(self.a, **payload),
                         ([], ['storage_unavailable']))
        await async_post_backup(self.hass)
        await self.hass.auth.async_deactivate_user(self.b)
        self.assertEqual(await self.communication_command(self.a, **payload),
                         ([], ['unauthorized']))

    async def test_panel_load_unload_reload_registers_static_route_once(self):
        from homeassistant.components.frontend import DATA_PANELS
        await async_setup_entry(self.hass, self.entry)
        panel = self.hass.data[DATA_PANELS][DOMAIN]
        self.assertFalse(panel.require_admin)
        self.assertEqual(panel.config["_panel_custom"]["module_url"],
                         "/telepath_static/telepath-panel.js")
        self.hass.http.async_register_static_paths.assert_awaited_once()
        await async_unload_entry(self.hass, self.entry)
        await self.entry._async_process_on_unload(self.hass)
        self.assertNotIn(DOMAIN, self.hass.data[DATA_PANELS])
        await async_setup_entry(self.hass, self.entry)
        self.hass.http.async_register_static_paths.assert_awaited_once()
        self.assertIn(DOMAIN, self.hass.data[DATA_PANELS])

    async def test_panel_failure_closes_storage_without_exposing_runtime(self):
        self.hass.http.async_register_static_paths.side_effect = OSError("injected")
        with self.assertRaises(OSError):
            await async_setup_entry(self.hass, self.entry)
        self.assertNotIn(DOMAIN, self.hass.data)

    async def test_config_flow_validates_and_creates_stable_pair(self):
        flow = self.flow()
        form = await flow.async_step_user()
        self.assertEqual(form["type"], "form")
        validated = form["data_schema"](self.data)
        result = await flow.async_step_user(validated)
        self.assertEqual(result["type"], "create_entry")
        self.assertEqual(result["data"], self.data)
        self.assertEqual(flow.unique_id, DOMAIN)

    async def test_config_rejects_duplicate_inactive_and_missing_users(self):
        system = await self.hass.auth.async_create_system_user("System")
        for user_id in (self.a.id, "missing", system.id):
            result = await self.flow().async_step_user({**self.data, "second_user_id": user_id})
            self.assertEqual(result["errors"]["base"], "invalid_pair")
        await self.hass.auth.async_deactivate_user(self.b)
        result = await self.flow().async_step_user(self.data)
        self.assertEqual(result["errors"]["base"], "invalid_pair")

    async def test_config_rejects_generic_missing_and_empty_targets(self):
        for targets in ([], ["notify.send_message"], ["notify.notify"], ["notify.reload"], ["notify.mobile_app_missing"]):
            result = await self.flow().async_step_user({**self.data, "first_targets": targets})
            self.assertEqual(result["errors"]["first_targets"], "invalid_targets")

    async def test_config_and_send_support_notification_groups(self):
        calls = []

        async def receive(call):
            calls.append(call)

        self.hass.services.async_register("notify", "user1", receive)
        data = {**self.data, "second_targets": ["notify.user1"]}
        flow = self.flow()
        form = await flow.async_step_user()
        validated = form["data_schema"](data)
        result = await flow.async_step_user(validated)
        self.assertEqual(result["type"], "create_entry")
        self.assertEqual(result["data"], data)
        self.hass.config_entries._entries[self.entry.entry_id] = self.entry
        self.hass.config_entries.async_update_entry(self.entry, data=data)
        await self.setup_with_signals()
        results, errors = await self.communication_command(self.a, **self.send_payload())
        self.assertEqual(errors, [])
        self.assertEqual(results[0]["notifications"], {"notify.user1": "called"})
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0].context.user_id, self.a.id)

    async def test_second_pair_is_refused(self):
        self.hass.config_entries._entries[self.entry.entry_id] = self.entry
        result = await self.flow().async_step_user()
        self.assertEqual(result["reason"], "single_instance_allowed")

    async def test_reconfigure_changes_routing_but_refuses_identity_reassignment(self):
        self.hass.config_entries._entries[self.entry.entry_id] = self.entry
        flow = self.flow()
        flow.context = {"source": "reconfigure", "entry_id": self.entry.entry_id}
        result = await flow.async_step_reconfigure({**self.data, "second_user_id": self.third.id})
        self.assertEqual(result["reason"], "identity_change_not_supported")
        with patch.object(self.hass.config_entries, "async_schedule_reload") as reload:
            result = await flow.async_step_reconfigure({**self.data, "first_targets": ["notify.mobile_app_b"]})
        self.assertEqual(result["type"], "abort")
        self.assertEqual(self.entry.data["first_targets"], ["notify.mobile_app_b"])
        reload.assert_called_once_with(self.entry.entry_id)

    async def test_bootstrap_uses_authenticated_user_and_allows_admin_third(self):
        await async_setup_entry(self.hass, self.entry)
        for user, peer in ((self.a, self.b), (self.b, self.a)):
            result, errors = await self.bootstrap(user)
            self.assertEqual(errors, [])
            self.assertEqual(result[0]["recipient_id"], peer.id)
        result, errors = await self.bootstrap(self.third)
        self.assertEqual(errors, [])
        self.assertFalse(result[0]["can_send"])
        self.assertEqual({user["id"] for user in result[0]["participants"]},
                         {self.a.id, self.b.id})
        for user in (None,):
            result, errors = await self.bootstrap(user)
            self.assertEqual(result, [])
            self.assertEqual(errors, ["unauthorized"])

    async def test_identity_injection_is_rejected_by_registered_schema(self):
        await async_setup_entry(self.hass, self.entry)
        with self.assertRaises(probatio.Invalid):
            await self.bootstrap(self.third, sender=self.a.id)

    async def test_revocation_is_checked_on_next_command(self):
        await async_setup_entry(self.hass, self.entry)
        await self.hass.auth.async_deactivate_user(self.b)
        self.assertEqual(await self.bootstrap(self.a), ([], ["unauthorized"]))

    async def test_unloaded_api_refuses_and_reload_preserves_database(self):
        self.assertEqual(await self.bootstrap(self.a), ([], ["not_loaded"]))
        for _ in range(2):
            await async_setup_entry(self.hass, self.entry)
            worker = self.entry.runtime_data.storage
            await worker.run(lambda db: db.execute("CREATE TABLE IF NOT EXISTS retained (id INTEGER)").rowcount, write=True)
            self.assertTrue(await async_unload_entry(self.hass, self.entry))
            await self.entry._async_process_on_unload(self.hass)
            self.assertEqual(worker.state, "closed")
        self.assertTrue(Path(self.directory.name, "telepath", "telepath.db").exists())
        self.assertEqual(await self.bootstrap(self.a), ([], ["not_loaded"]))

    async def test_backup_hooks_freeze_storage_and_routing_reconfiguration(self):
        await async_setup_entry(self.hass, self.entry)
        await async_pre_backup(self.hass)
        await async_pre_backup(self.hass)
        self.assertEqual(self.entry.runtime_data.storage.state, "paused")
        self.assertFalse(await async_unload_entry(self.hass, self.entry))
        result = await self.flow().async_step_user(self.data)
        self.assertEqual(result["reason"], "backup_in_progress")
        await async_post_backup(self.hass)
        await async_post_backup(self.hass)
        self.assertFalse(self.entry.runtime_data.backup_active)
        self.assertEqual(self.entry.runtime_data.storage.state, "ready")

    async def test_cancelled_pre_hook_undoes_partial_pause(self):
        await async_setup_entry(self.hass, self.entry)
        worker = self.entry.runtime_data.storage
        pause = worker.pause_for_backup

        async def cancelled_after_pause():
            await pause()
            raise asyncio.CancelledError

        with patch.object(worker, "pause_for_backup", cancelled_after_pause):
            with self.assertRaises(asyncio.CancelledError):
                await async_pre_backup(self.hass)
        self.assertEqual(worker.state, "ready")
        self.assertFalse(self.entry.runtime_data.backup_active)

    async def test_backup_without_loaded_entry_prevents_new_storage_open(self):
        await async_pre_backup(self.hass)
        with self.assertRaises(ConfigEntryNotReady):
            await async_setup_entry(self.hass, self.entry)
        self.assertFalse(Path(self.directory.name, "telepath").exists())
        result = await self.flow().async_step_user(self.data)
        self.assertEqual(result["reason"], "backup_in_progress")
        await async_post_backup(self.hass)
        await async_setup_entry(self.hass, self.entry)

    async def test_backup_waits_for_in_progress_setup_before_closing_database(self):
        from custom_components.telepath.storage import SQLiteWorker
        original_open = SQLiteWorker.open
        opened = asyncio.Event()
        release = asyncio.Event()

        async def hold_open(worker):
            await original_open(worker)
            opened.set()
            await release.wait()

        with patch.object(SQLiteWorker, "open", hold_open):
            setup = asyncio.create_task(async_setup_entry(self.hass, self.entry))
            try:
                await asyncio.wait_for(opened.wait(), 2)
                backup = asyncio.create_task(async_pre_backup(self.hass))
                await asyncio.sleep(0)
                self.assertFalse(backup.done())
            finally:
                release.set()
                await setup
            await backup
        self.assertEqual(self.entry.runtime_data.storage.state, "paused")
        await async_post_backup(self.hass)

    async def test_failed_post_hook_exits_backup_mode_with_storage_error(self):
        await async_setup_entry(self.hass, self.entry)
        worker = self.entry.runtime_data.storage
        await async_pre_backup(self.hass)
        with patch.object(worker, "_connect", side_effect=OSError("injected")):
            with self.assertRaises(OSError):
                await async_post_backup(self.hass)
        self.assertEqual(worker.state, "error")
        self.assertFalse(self.entry.runtime_data.backup_active)

    async def test_setup_failure_closes_worker_without_exposing_runtime(self):
        from custom_components.telepath.storage import SQLiteWorker
        original_open = SQLiteWorker.open
        workers = []

        async def fail_after_open(worker):
            workers.append(worker)
            await original_open(worker)
            raise OSError("injected disk failure")

        with patch.object(SQLiteWorker, "open", fail_after_open):
            with self.assertRaises(ConfigEntryNotReady):
                await async_setup_entry(self.hass, self.entry)
        self.assertNotIn(DOMAIN, self.hass.data)
        self.assertEqual(workers[0].state, "closed")

    async def test_ha_stop_closes_worker(self):
        await async_setup_entry(self.hass, self.entry)
        self.hass.bus.async_fire(EVENT_HOMEASSISTANT_STOP)
        await self.hass.async_block_till_done()
        self.assertEqual(self.entry.runtime_data.storage.state, "closed")

    async def test_post_backup_never_reopens_stopped_runtime(self):
        await async_setup_entry(self.hass, self.entry)
        await async_pre_backup(self.hass)
        self.hass.bus.async_fire(EVENT_HOMEASSISTANT_STOP)
        await self.hass.async_block_till_done()
        await async_post_backup(self.hass)
        self.assertEqual(self.entry.runtime_data.storage.state, "closed")
