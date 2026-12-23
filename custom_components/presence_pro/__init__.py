"""Presence Pro: one floor map for all presence sensors, with a device for every room."""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from . import websocket
from .const import DOMAIN, PANEL_PATH
from .entity import async_use_plan
from .hub import Hub, PresenceProConfigEntry

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform.BINARY_SENSOR, Platform.SENSOR]
EDITOR = Path(__file__).parent / "frontend" / "presence-pro.js"
EDITOR_URL = f"/{DOMAIN}/presence-pro.js"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Make the editor and its commands available."""
    websocket.async_register(hass)
    await hass.http.async_register_static_paths([StaticPathConfig(EDITOR_URL, str(EDITOR), cache_headers=True)])
    return True


async def async_setup_entry(hass: HomeAssistant, entry: PresenceProConfigEntry) -> bool:
    """Start tracking and show the editor in the sidebar."""
    hub = entry.runtime_data = Hub(hass, entry)
    await hub.async_load()
    async_use_plan(hass, entry)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    hub.async_start()

    # Browsers keep the file, so a new version needs a new address.
    version = hashlib.sha256(await hass.async_add_executor_job(EDITOR.read_bytes)).hexdigest()[:12]
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="presence-pro-panel",
        sidebar_title="Presence Pro",
        sidebar_icon="mdi:floor-plan",
        module_url=f"{EDITOR_URL}?v={version}",
        # The editor has its own styles, and in a frame they stay apart from those of Home Assistant.
        embed_iframe=True,
        require_admin=True,
    )
    entry.async_on_unload(lambda: frontend.async_remove_panel(hass, PANEL_PATH))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: PresenceProConfigEntry) -> bool:
    """Stop."""
    await entry.runtime_data.async_save_people()
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: PresenceProConfigEntry) -> None:
    """Delete the plan together with the integration."""
    await Hub(hass, entry).async_delete()
