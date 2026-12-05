"""Resources owned by the single loaded Config Entry."""

import asyncio
from dataclasses import dataclass, field

from .communication import Communication
from .auth import Authorization
from .storage import SQLiteWorker
from .preferences import Preferences


@dataclass
class Lifecycle:
    """Keep the backup barrier even while no Config Entry is loaded."""

    lock: asyncio.Lock = field(default_factory=asyncio.Lock)
    backup_active: bool = False


def get_lifecycle(hass) -> Lifecycle:
    if (lifecycle := hass.data.get("telepath_lifecycle")) is None:
        lifecycle = hass.data["telepath_lifecycle"] = Lifecycle()
    return lifecycle


@dataclass
class TelepathRuntime:
    authorization: Authorization
    storage: SQLiteWorker
    lifecycle: Lifecycle
    preferences: Preferences | None = None
    accepting: bool = True
    communication: Communication | None = None

    @property
    def backup_active(self) -> bool:
        return self.lifecycle.backup_active
