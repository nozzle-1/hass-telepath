"""Administrative configuration of one pair and existing notification targets."""

from typing import Any

import probatio as vol

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult
from homeassistant.helpers.selector import SelectSelector, SelectSelectorConfig

from .auth import ParticipantPair
from .const import (
    CONF_FIRST_TARGETS, CONF_FIRST_USER, CONF_SECOND_TARGETS, CONF_SECOND_USER, DOMAIN,
    NON_TARGET_NOTIFY_SERVICES,
)
from .runtime import get_lifecycle


class TelepathConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def _form(self, step: str, user_input: dict[str, Any] | None = None):
        """Rebuild choices and validate against current HA accounts/services."""
        users = {
            user.id: user for user in await self.hass.auth.async_get_users()
            if user.is_active and not user.system_generated
        }
        targets = sorted(
            f"notify.{service}" for service in self.hass.services.async_services().get("notify", {})
            if service not in NON_TARGET_NOTIFY_SERVICES
        )
        errors = {}
        entry = self._get_reconfigure_entry() if step == "reconfigure" else None
        if get_lifecycle(self.hass).backup_active:
            return self.async_abort(reason="backup_in_progress")

        if user_input is not None:
            try:
                pair = ParticipantPair(user_input[CONF_FIRST_USER], user_input[CONF_SECOND_USER])
            except (KeyError, ValueError):
                errors["base"] = "invalid_pair"
            else:
                if pair.first not in users or pair.second not in users:
                    errors["base"] = "invalid_pair"
            for key in (CONF_FIRST_TARGETS, CONF_SECOND_TARGETS):
                values = user_input.get(key)
                if (not isinstance(values, list) or not values
                        or any(value not in targets for value in values)):
                    errors[key] = "invalid_targets"
            if not errors:
                data = {
                    CONF_FIRST_USER: pair.first,
                    CONF_SECOND_USER: pair.second,
                    CONF_FIRST_TARGETS: list(dict.fromkeys(user_input[CONF_FIRST_TARGETS])),
                    CONF_SECOND_TARGETS: list(dict.fromkeys(user_input[CONF_SECOND_TARGETS])),
                }
                if entry is not None:
                    # Changing identity requires a dedicated historical reassociation
                    # procedure. This flow currently permits routing edits only.
                    if any(data[key] != entry.data[key]
                           for key in (CONF_FIRST_USER, CONF_SECOND_USER)):
                        return self.async_abort(reason="identity_change_not_supported")
                    return self.async_update_reload_and_abort(entry, data=data)
                await self.async_set_unique_id(DOMAIN)
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title="Telepath", data=data)

        defaults = user_input or (dict(entry.data) if entry else {})
        user_selector = SelectSelector(SelectSelectorConfig(options=[
            {"value": user.id, "label": user.name or user.id} for user in users.values()
        ]))
        target_selector = SelectSelector(SelectSelectorConfig(options=targets, multiple=True))
        schema = {}
        for key in (CONF_FIRST_USER, CONF_SECOND_USER):
            marker = vol.Required(key, **({"default": defaults[key]} if key in defaults else {}))
            schema[marker] = user_selector
        for key in (CONF_FIRST_TARGETS, CONF_SECOND_TARGETS):
            schema[vol.Required(key, default=defaults.get(key, []))] = target_selector
        return self.async_show_form(step_id=step, data_schema=vol.Schema(schema), errors=errors)

    async def async_step_user(self, user_input=None) -> ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        return await self._form("user", user_input)

    async def async_step_reconfigure(self, user_input=None) -> ConfigFlowResult:
        return await self._form("reconfigure", user_input)
