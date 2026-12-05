"""Native backup hooks for the current storage-only qualification increment."""

from .const import DOMAIN
from .runtime import get_lifecycle


async def async_pre_backup(hass) -> None:
    lifecycle = get_lifecycle(hass)
    async with lifecycle.lock:
        lifecycle.backup_active = True
        runtime = hass.data.get(DOMAIN)
        if runtime is None:
            return
        try:
            await runtime.storage.pause_for_backup()
        except BaseException:
            try:
                # No copy has started: undo even a partially cancelled barrier.
                if runtime.storage.state == "paused":
                    await runtime.storage.resume_after_backup()
            finally:
                lifecycle.backup_active = False
            raise


async def async_post_backup(hass) -> None:
    lifecycle = get_lifecycle(hass)
    async with lifecycle.lock:
        if not lifecycle.backup_active:
            return
        try:
            if (runtime := hass.data.get(DOMAIN)) is not None and runtime.accepting:
                await runtime.storage.resume_after_backup()
                if runtime.communication is not None:
                    runtime.communication.wake.set()
        finally:
            lifecycle.backup_active = False
