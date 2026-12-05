"""Personal settings persisted with HA Store; writes complete before publication."""

import asyncio
from copy import deepcopy


class Preferences:
    def __init__(self, store):
        self.store = store
        self.lock = asyncio.Lock()
        self.data = {}

    async def load(self):
        self.data = await self.store.async_load() or {}

    def get(self, user_id):
        return deepcopy(self.data.get(user_id, {
            'favorites': [], 'send_category': 'all', 'favorites_only': False,
        }))

    async def update(self, user_id, changes):
        async with self.lock:
            value = {**self.get(user_id), **changes}
            updated = {**self.data, user_id: value}
            task = asyncio.create_task(self.store.async_save(updated))
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError:
                # Keep the lifecycle barrier until the admitted write finishes.
                await task
                self.data = updated
                raise
            self.data = updated
            return deepcopy(value)
