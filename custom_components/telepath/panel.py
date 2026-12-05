"""Local static assets contain code only; private data uses the guarded WS API."""

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig

from .const import DOMAIN

STATIC_URL = "/telepath_static"
STATIC_REGISTERED = "telepath_static_registered"


async def async_register_panel(hass) -> None:
    """Register static routing once, and the sidebar once per entry load."""
    if not hass.data.get(STATIC_REGISTERED):
        await hass.http.async_register_static_paths([
            StaticPathConfig(
                STATIC_URL, str(Path(__file__).parent / "frontend"), False
            )
        ])
        hass.data[STATIC_REGISTERED] = True
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=DOMAIN,
        webcomponent_name="telepath-panel",
        sidebar_title="Telepath",
        sidebar_icon="mdi:thought-bubble-outline",
        module_url=f"{STATIC_URL}/telepath-panel.js",
        require_admin=False,
    )


def async_remove_panel(hass) -> None:
    """Remove navigation on unload; HA owns the lifetime of the static route."""
    frontend.async_remove_panel(hass, DOMAIN)
