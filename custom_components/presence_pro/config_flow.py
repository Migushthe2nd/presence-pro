"""Adding Presence Pro. There is nothing to configure: that happens in the editor."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class PresenceProConfigFlow(ConfigFlow, domain=DOMAIN):
    """One entry for the whole home."""

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for confirmation."""
        if user_input is not None:
            return self.async_create_entry(title="Presence Pro", data={})
        return self.async_show_form(step_id="user")
