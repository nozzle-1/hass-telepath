"""Private WebSocket API, using only the connection's authenticated identity."""

import probatio as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .auth import AccessDenied, Operation
from .const import DOMAIN
from .runtime import TelepathRuntime


@callback
def async_register_api(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, websocket_bootstrap)
    websocket_api.async_register_command(hass, websocket_preferences)
    websocket_api.async_register_command(hass, websocket_statistics)
    websocket_api.async_register_command(hass, websocket_catalogue_edit)
    websocket_api.async_register_command(hass, websocket_category_edit)
    websocket_api.async_register_command(hass, websocket_send)
    websocket_api.async_register_command(hass, websocket_debug_notify)
    websocket_api.async_register_command(hass, websocket_delete_definition)
    websocket_api.async_register_command(hass, websocket_clear_history)
    websocket_api.async_register_command(hass, websocket_command_status)


@websocket_api.websocket_command(vol.All(vol.Schema({"type": "telepath/bootstrap"})))
@websocket_api.async_response
async def websocket_bootstrap(hass, connection, msg) -> None:
    """Expose private connection status and the currently supported catalogue."""
    runtime: TelepathRuntime | None = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        actor = await runtime.authorization.require(
            connection.user.id if connection.user else None, Operation.READ
        )
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
        return
    # Account resolution yields: do not answer from a stale runtime after reload.
    if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    connection.send_result(
        msg["id"],
        {
            "user_id": actor.user_id,
            "recipient_id": actor.recipient_id,
            "can_send": actor.can_send,
            "participants": [
                {"id": user.id, "name": user.name or user.id}
                for user in [
                    await hass.auth.async_get_user(actor.participant_id),
                    await hass.auth.async_get_user(actor.recipient_id),
                ]
                if user is not None
            ],
            "storage_state": runtime.storage.state,
            "backup_active": runtime.backup_active,
            "development": True,
            "preferences": runtime.preferences.get(actor.user_id)
            if runtime.preferences
            else {},
            "categories": runtime.communication.categories
            if runtime.communication
            else [],
            "catalogue": runtime.communication.catalogue
            if runtime.communication
            else [],
        },
    )


# Strict bounded payloads: no sender, recipient, message or notify target from
# the browser. The server owns every part of routing and notification content.
def _positive_version(value):
    if type(value) is not int or not 1 <= value <= 2147483647:
        raise vol.Invalid("invalid version")
    return value


def _move_direction(value):
    if type(value) is not int or value not in (-1, 1):
        raise vol.Invalid("invalid move")
    return value


def _intensity(value):
    if value is not None and (type(value) is not int or not 1 <= value <= 2147483647):
        raise vol.Invalid("invalid intensity")
    return value


_COMMAND_FIELDS = {
    vol.Optional("intensity"): _intensity,
    vol.Required("command_id"): vol.All(
        str,
        vol.Match(
            r"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z"
        ),
    ),
    vol.Required("signal_id"): vol.All(str, vol.Length(min=1, max=64)),
    vol.Required("version"): _positive_version,
}


async def _communication_command(hass, connection, msg, *, status=False):
    from .communication import AdmissionFull
    from .repository import CommandConflict, InvalidSignal
    from .storage import StorageUnavailable
    import sqlite3

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.communication is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        actor = await runtime.authorization.require(
            connection.user.id if connection.user else None,
            Operation.SEND,
        )
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
            return
        payload = {key: msg[key] for key in ("command_id", "signal_id", "version")}
        payload["intensity"] = msg.get("intensity")
        if status:
            result = await runtime.communication.status(actor.user_id, **payload)
        else:
            result = await runtime.communication.send(actor, **payload)
        # Authorization may have changed during notify/disk waits.
        await runtime.authorization.require(actor.user_id, Operation.READ)
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
            return
        connection.send_result(msg["id"], result)
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except CommandConflict:
        connection.send_error(msg["id"], "conflict", "Command conflict")
    except InvalidSignal:
        connection.send_error(msg["id"], "invalid_signal", "Signal unavailable")
    except AdmissionFull:
        connection.send_error(msg["id"], "busy", "Telepath is busy")
    except (StorageUnavailable, sqlite3.Error, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(
    vol.All(vol.Schema({"type": "telepath/send", **_COMMAND_FIELDS}))
)
@websocket_api.async_response
async def websocket_send(hass, connection, msg):
    await _communication_command(hass, connection, msg)


@websocket_api.websocket_command(
    vol.All(
        vol.Schema(
            {
                "type": "telepath/debug/notify",
                vol.Required("signal_id"): vol.All(str, vol.Length(min=1, max=64)),
                vol.Required("version"): _positive_version,
                vol.Optional("intensity"): _intensity,
                vol.Required("recipient_id"): vol.All(str, vol.Length(min=1, max=64)),
            }
        )
    )
)
@websocket_api.async_response
async def websocket_debug_notify(hass, connection, msg):
    from .communication import AdmissionFull
    from .repository import InvalidSignal
    from .storage import StorageUnavailable

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.communication is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        actor = await runtime.authorization.require(
            connection.user.id if connection.user else None, Operation.DEBUG_NOTIFY
        )
        if (
            hass.data.get(DOMAIN) is not runtime
            or not runtime.accepting
            or runtime.backup_active
        ):
            raise StorageUnavailable("runtime unavailable")
        result = await runtime.communication.debug_notify(
            actor,
            **{key: value for key, value in msg.items() if key not in ("id", "type")},
        )
        await runtime.authorization.require(actor.user_id, Operation.READ)
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            raise StorageUnavailable("runtime unavailable")
        connection.send_result(msg["id"], result)
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except InvalidSignal:
        connection.send_error(msg["id"], "invalid_signal", "Signal unavailable")
    except AdmissionFull:
        connection.send_error(msg["id"], "busy", "Telepath is busy")
    except (StorageUnavailable, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(
    vol.All(vol.Schema({"type": "telepath/command", **_COMMAND_FIELDS}))
)
@websocket_api.async_response
async def websocket_command_status(hass, connection, msg):
    await _communication_command(hass, connection, msg, status=True)


@websocket_api.websocket_command(
    vol.All(
        vol.Schema(
            {
                "type": "telepath/catalogue/edit",
                vol.Optional("category_id"): vol.Any(
                    None, vol.All(str, vol.Length(min=1, max=64))
                ),
                vol.Optional("signal_id"): vol.All(str, vol.Length(min=1, max=64)),
                vol.Optional("version"): _positive_version,
                vol.Optional("archived", default=False): bool,
                vol.Optional("restore", default=False): bool,
                vol.Optional("move"): _move_direction,
                vol.Optional("move_to"): vol.All(str, vol.Length(min=1, max=64)),
                vol.Optional("target_version"): _positive_version,
                vol.Optional("label"): vol.All(str, vol.Length(min=1, max=80)),
                vol.Optional("message"): vol.All(str, vol.Length(min=1, max=500)),
                vol.Optional("color"): vol.Any(None, vol.All(str, vol.Match(r"^#[0-9a-fA-F]{6}$"))),
                vol.Optional("icon"): vol.All(str, vol.Length(min=1, max=80)),
                vol.Optional("intensity_min"): vol.Any(None, _intensity),
                vol.Optional("intensity_max"): vol.Any(None, _intensity),
            }
        )
    )
)
@websocket_api.async_response
async def websocket_catalogue_edit(hass, connection, msg):
    await _edit_catalogue(hass, connection, msg)


async def _edit_catalogue(hass, connection, msg):
    from .repository import CommandConflict, InvalidSignal
    from .storage import StorageUnavailable
    import sqlite3

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.communication is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        actor = await runtime.authorization.require(
            connection.user.id if connection.user else None, Operation.CATALOGUE
        )
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            raise StorageUnavailable("runtime changed")
        if (
            ("category_id" if msg["type"] == "telepath/category/edit" else "signal_id")
            in msg
        ) != ("version" in msg):
            raise InvalidSignal("invalid revision")
        result = await (
            runtime.communication.edit_category
            if msg["type"] == "telepath/category/edit"
            else runtime.communication.edit_signal
        )(**{key: value for key, value in msg.items() if key not in ("id", "type")})
        await runtime.authorization.require(actor.user_id, Operation.READ)
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            raise StorageUnavailable("runtime changed")
        connection.send_result(
            msg["id"],
            result
            if msg["type"] == "telepath/category/edit"
            else {"catalogue": result},
        )
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except CommandConflict:
        connection.send_error(msg["id"], "conflict", "Definition conflict")
    except InvalidSignal:
        connection.send_error(msg["id"], "invalid_signal", "Invalid definition")
    except (StorageUnavailable, sqlite3.Error, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(
    vol.All(
        vol.Schema(
            {
                "type": "telepath/category/edit",
                vol.Optional("category_id"): vol.All(str, vol.Length(min=1, max=64)),
                vol.Optional("version"): _positive_version,
                vol.Required("label"): vol.All(str, vol.Length(min=1, max=80)),
                vol.Optional("color"): vol.Any(None, vol.All(str, vol.Match(r"^#[0-9a-fA-F]{6}$"))),
                vol.Optional("icon"): vol.All(
                    str, vol.Length(min=5, max=80), vol.Match(r"^mdi:[a-z0-9-]+$")
                ),
                vol.Optional("archived", default=False): bool,
            }
        )
    )
)
@websocket_api.async_response
async def websocket_category_edit(hass, connection, msg):
    await _edit_catalogue(hass, connection, msg)


@websocket_api.websocket_command(
    vol.All(
        vol.Schema(
            {
                "type": "telepath/statistics",
                vol.Required("start"): vol.All(int, vol.Range(min=0)),
                vol.Required("end"): vol.All(int, vol.Range(min=1)),
                vol.Optional("category_id"): vol.Any(
                    None, vol.All(str, vol.Length(min=1, max=64))
                ),
                vol.Optional("direction", default="both"): vol.In(
                    ("both", "sent", "received")
                ),
            }
        )
    )
)
@websocket_api.async_response
async def websocket_statistics(hass, connection, msg):
    from .statistics import pulse_statistics, StatisticsLimit
    from .storage import StorageUnavailable
    import sqlite3

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        actor = await runtime.authorization.require(
            connection.user.id if connection.user else None, Operation.READ
        )
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            raise StorageUnavailable("runtime changed")
        result = await pulse_statistics(
            runtime.storage,
            actor_id=actor.participant_id,
            recipient_id=actor.recipient_id,
            start=msg["start"],
            end=msg["end"],
            direction=msg["direction"],
            time_zone=hass.config.time_zone,
            **({"category_id": msg["category_id"]} if "category_id" in msg else {}),
        )
        await runtime.authorization.require(actor.user_id, Operation.READ)
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting:
            raise StorageUnavailable("runtime changed")
        connection.send_result(msg["id"], result)
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except StatisticsLimit:
        connection.send_error(
            msg["id"], "statistics_limit", "Narrow the selected period"
        )
    except ValueError:
        connection.send_error(msg["id"], "invalid_period", "Invalid statistics period")
    except (StorageUnavailable, sqlite3.Error, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(
    vol.All(
        vol.Schema(
            {
                "type": "telepath/preferences",
                vol.Optional("favorites"): vol.All(
                    [vol.All(str, vol.Length(min=1, max=64))], vol.Length(max=256)
                ),
                vol.Optional("send_category"): vol.All(str, vol.Length(max=64)),
                vol.Optional("favorites_only"): bool,
            }
        )
    )
)
@websocket_api.async_response
async def websocket_preferences(hass, connection, msg):
    from .storage import StorageUnavailable

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.preferences is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        user_id = connection.user.id if connection.user else None
        actor = await runtime.authorization.require(
            user_id, Operation.PREFERENCES, owner_id=user_id
        )
        # Serialize writes with backup, unload and setup. No delayed Store writes.
        async with runtime.lifecycle.lock:
            if (
                hass.data.get(DOMAIN) is not runtime
                or not runtime.accepting
                or runtime.backup_active
            ):
                raise StorageUnavailable("runtime unavailable")
            changes = {k: v for k, v in msg.items() if k not in ("id", "type")}
            if "favorites" in changes:
                known = {s["id"] for s in runtime.communication.catalogue}
                if any(value not in known for value in changes["favorites"]):
                    connection.send_error(
                        msg["id"], "invalid_signal", "Signal unavailable"
                    )
                    return
                changes["favorites"] = list(dict.fromkeys(changes["favorites"]))
            if "send_category" in changes and changes["send_category"] not in (
                "all",
                "",
                *(c["id"] for c in runtime.communication.categories),
            ):
                connection.send_error(
                    msg["id"], "invalid_category", "Category unavailable"
                )
                return
            result = await runtime.preferences.update(actor.user_id, changes)
            await runtime.authorization.require(
                user_id, Operation.PREFERENCES, owner_id=user_id
            )
            connection.send_result(msg["id"], result)
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except (StorageUnavailable, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(
    vol.All(
        vol.Schema({"type": "telepath/history/clear", vol.Required("confirmed"): True})
    )
)
@websocket_api.async_response
async def websocket_clear_history(hass, connection, msg):
    from .communication import AdmissionFull
    from .storage import StorageUnavailable
    import sqlite3

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.communication is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        await runtime.authorization.require(
            connection.user.id if connection.user else None,
            Operation.ERASE_COMMUNICATIONS,
            confirmed=msg["confirmed"],
        )
        if (
            hass.data.get(DOMAIN) is not runtime
            or not runtime.accepting
            or runtime.backup_active
        ):
            raise StorageUnavailable("runtime unavailable")
        await runtime.communication.clear_history()
        connection.send_result(msg["id"], {})
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except AdmissionFull:
        connection.send_error(msg["id"], "busy", "Send in progress")
    except (StorageUnavailable, sqlite3.Error, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")


@websocket_api.websocket_command(vol.All(vol.Schema({
    "type": "telepath/definition/delete",
    vol.Required("kind"): vol.In(("signal", "category")),
    vol.Required("definition_id"): vol.All(str, vol.Length(min=1, max=64)),
    vol.Required("version"): _positive_version,
    vol.Required("confirmed"): True,
})))
@websocket_api.async_response
async def websocket_delete_definition(hass, connection, msg):
    from .repository import CommandConflict, InvalidSignal
    from .storage import StorageUnavailable
    import sqlite3

    runtime = hass.data.get(DOMAIN)
    if runtime is None or not runtime.accepting or runtime.communication is None:
        connection.send_error(msg["id"], "not_loaded", "Telepath is unavailable")
        return
    try:
        await runtime.authorization.require(
            connection.user.id if connection.user else None,
            Operation.DELETE_DEFINITION, confirmed=msg["confirmed"],
        )
        if hass.data.get(DOMAIN) is not runtime or not runtime.accepting or runtime.backup_active:
            raise StorageUnavailable("runtime unavailable")
        result = await runtime.communication.edit_signal(
            _delete=True, kind=msg["kind"], definition_id=msg["definition_id"], version=msg["version"],
        )
        connection.send_result(msg["id"], result)
    except AccessDenied:
        connection.send_error(msg["id"], "unauthorized", "Access denied")
    except CommandConflict:
        connection.send_error(msg["id"], "conflict", "Definition conflict")
    except InvalidSignal:
        connection.send_error(msg["id"], "invalid_signal", "Invalid definition")
    except (StorageUnavailable, sqlite3.Error, OSError):
        connection.send_error(msg["id"], "storage_unavailable", "Storage unavailable")
