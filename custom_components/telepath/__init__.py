"""Telepath's Home Assistant lifecycle.

HA imports are deferred so storage and policy tests remain dependency-free.
"""

from __future__ import annotations

from importlib import import_module
from pathlib import Path
import sqlite3
from typing import TYPE_CHECKING

from .auth import Authorization, ParticipantPair
from .const import (
    CONF_FIRST_USER,
    CONF_SECOND_USER,
    CONF_FIRST_TARGETS,
    CONF_SECOND_TARGETS,
    DATABASE_PATH,
    NON_TARGET_NOTIFY_SERVICES,
    DOMAIN,
)
from .runtime import TelepathRuntime, get_lifecycle
from .storage import SQLiteWorker, StorageUnavailable


if TYPE_CHECKING:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers.typing import ConfigType

    type TelepathConfigEntry = ConfigEntry[TelepathRuntime]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register dispatchers once; they refuse calls without a loaded entry."""
    from .api import async_register_api

    async_register_api(hass)
    from .dev_reload import async_start_watcher

    await async_start_watcher(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: TelepathConfigEntry) -> bool:
    """Serialize setup with backup so no worker opens during an external copy."""
    from homeassistant.exceptions import ConfigEntryNotReady

    # hot_reload reads and hashes files at import time. Keep that I/O off
    # the event loop, including the first load before any code reload.
    hot_reload = await hass.async_add_import_executor_job(
        import_module, f"{__package__}.hot_reload"
    )
    hot_reload.async_register(hass)
    lifecycle = get_lifecycle(hass)
    async with lifecycle.lock:
        if lifecycle.backup_active:
            raise ConfigEntryNotReady("Telepath backup in progress")
        loaded = await _async_setup_entry(hass, entry)
    if loaded:
        await hot_reload.async_setup_entry_done(hass)
    return loaded


async def _async_setup_entry(hass: HomeAssistant, entry: TelepathConfigEntry) -> bool:
    """Open storage before making the runtime available to API commands."""
    from homeassistant.exceptions import ConfigEntryError, ConfigEntryNotReady

    if DOMAIN in hass.data:
        raise ConfigEntryError("Only one Telepath pair is supported")
    try:
        pair = ParticipantPair(
            entry.data[CONF_FIRST_USER], entry.data[CONF_SECOND_USER]
        )
    except (KeyError, ValueError) as err:
        raise ConfigEntryError("Invalid participant configuration") from err

    storage = SQLiteWorker(Path(hass.config.path(*DATABASE_PATH)))
    try:
        await storage.open()
    except BaseException as err:
        await storage.close()
        if isinstance(err, (OSError, sqlite3.Error, StorageUnavailable)):
            raise ConfigEntryNotReady("Telepath storage unavailable") from err
        raise

    runtime = TelepathRuntime(
        Authorization(pair, hass.auth.async_get_user), storage, get_lifecycle(hass)
    )
    from .communication import Communication
    from .repository import Repository
    from homeassistant.core import Context

    async def notify(target, payload, user_id):
        domain, _, service = target.partition(".")
        if domain != "notify" or service in NON_TARGET_NOTIFY_SERVICES:
            return "missing"
        if not hass.services.has_service(domain, service):
            return "missing"
        await hass.services.async_call(
            domain, service, payload, blocking=True, context=Context(user_id=user_id)
        )
        return "called"

    communication = Communication(
        Repository(storage),
        runtime.authorization,
        {
            pair.first: tuple(dict.fromkeys(entry.data[CONF_FIRST_TARGETS])),
            pair.second: tuple(dict.fromkeys(entry.data[CONF_SECOND_TARGETS])),
        },
        notify,
    )
    runtime.communication = communication
    try:
        await communication.initialize()
        from homeassistant.helpers.storage import Store
        from .preferences import Preferences

        runtime.preferences = Preferences(Store(hass, 1, "telepath.preferences"))
        await runtime.preferences.load()
    except BaseException as err:
        await storage.close()
        if isinstance(err, (OSError, sqlite3.Error, StorageUnavailable)):
            raise ConfigEntryNotReady("Telepath catalogue unavailable") from err
        if isinstance(err, ValueError):
            raise ConfigEntryError("Unsupported Telepath database") from err
        raise

    from homeassistant.const import EVENT_HOMEASSISTANT_STOP

    async def stop_worker(event) -> None:
        async with runtime.lifecycle.lock:
            runtime.accepting = False
            await communication.close()
            await storage.close()

    from .panel import async_register_panel, async_remove_panel

    panel_registered = False
    try:
        await async_register_panel(hass)
        panel_registered = True
        entry.async_on_unload(
            hass.bus.async_listen(EVENT_HOMEASSISTANT_STOP, stop_worker)
        )
    except BaseException:
        if panel_registered:
            async_remove_panel(hass)
        await communication.close()
        await storage.close()
        raise
    entry.runtime_data = runtime
    hass.data[DOMAIN] = runtime
    return True


async def async_unload_entry(hass: HomeAssistant, entry: TelepathConfigEntry) -> bool:
    """Serialize unload with backup and setup."""
    async with get_lifecycle(hass).lock:
        unloaded = await _async_unload_entry(hass, entry)
    if unloaded:
        hot_reload = await hass.async_add_import_executor_job(
            import_module, f"{__package__}.hot_reload"
        )
        hot_reload.unload_entry_done(hass, entry)
    return unloaded


async def _async_unload_entry(hass: HomeAssistant, entry: TelepathConfigEntry) -> bool:
    """Remove admission before draining the worker; never erase its database."""
    runtime = entry.runtime_data
    if runtime.backup_active:
        # A reload could reopen the database in the middle of an external copy.
        return False
    from .panel import async_remove_panel

    runtime.accepting = False
    async_remove_panel(hass)
    try:
        if runtime.communication is not None:
            await runtime.communication.close()
        await runtime.storage.close()
    finally:
        if hass.data.get(DOMAIN) is runtime:
            hass.data.pop(DOMAIN)
    return True
