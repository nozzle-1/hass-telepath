"""Telepath integration constants."""

DOMAIN = "telepath"
CONF_FIRST_USER = "first_user_id"
CONF_SECOND_USER = "second_user_id"
CONF_FIRST_TARGETS = "first_targets"
CONF_SECOND_TARGETS = "second_targets"
DATABASE_PATH = (DOMAIN, "telepath.db")

# These actions need explicit entity targets or do not send notifications.
NON_TARGET_NOTIFY_SERVICES = frozenset({"send_message", "notify", "reload"})
