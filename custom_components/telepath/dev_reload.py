"""Opt-in polling for the local Docker bind mount, including atomic saves."""

import asyncio
import hashlib
import logging
import os
from time import monotonic
from pathlib import Path

from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.exceptions import HomeAssistantError

_LOGGER = logging.getLogger(__name__)
_TASK_KEY = "telepath_dev_reload_task"


def _signature():
    root = Path(__file__).parent
    return tuple(
        (str(path.relative_to(root)), hashlib.sha256(path.read_bytes()).digest())
        for path in sorted(root.rglob("*"))
        if path.is_file()
        and path.suffix in {".py", ".json", ".yaml"}
        and "__pycache__" not in path.parts
    )


async def async_start_watcher(hass):
    """Keep one observer across module swaps; HA shutdown cancels it."""
    if os.environ.get("TELEPATH_DEV_RELOAD") != "1" or _TASK_KEY in hass.data:
        return
    initial = await hass.async_add_executor_job(_signature)

    async def watch():
        applied = candidate = initial
        while True:
            await asyncio.sleep(1)
            try:
                current = await hass.async_add_executor_job(_signature)
                if current != candidate:
                    candidate = current
                    continue
                if current == applied or "telepath" not in hass.data:
                    continue
                # Record before calling: broken code is retried on the next edit.
                before, after = dict(applied), dict(current)
                changed = sorted(
                    name for name in before.keys() | after.keys()
                    if before.get(name) != after.get(name)
                )
                applied = current
                started = monotonic()
                # WARNING is intentional for this opt-in dev tool: HA defaults
                # to WARNING, so Docker logs must show reloads without config edits.
                _LOGGER.warning(
                    "[dev hot reload] Starting Telepath reload; changed files: %s",
                    ", ".join(changed),
                )
                await hass.services.async_call(
                    "telepath", "reload_code", {}, blocking=True
                )
                _LOGGER.warning(
                    "[dev hot reload] Telepath reload completed successfully in %.2fs",
                    monotonic() - started,
                )
            except (OSError, HomeAssistantError):
                _LOGGER.exception(
                    "[dev hot reload] Telepath reload FAILED; save again after fixing the code"
                )

    task = hass.async_create_background_task(watch(), "telepath dev hot reload")
    hass.data[_TASK_KEY] = task
    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, lambda event: task.cancel())
    _LOGGER.warning(
        "[dev hot reload] Watching %s (Python/JSON/YAML); "
        "automatic reload after approximately 2 seconds of stability",
        Path(__file__).parent,
    )
