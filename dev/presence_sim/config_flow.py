"""Lets the test home be set up from configuration.yaml."""

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult


class SimConfigFlow(ConfigFlow, domain="presence_sim"):
    async def async_step_import(self, data: dict[str, Any]) -> ConfigFlowResult:
        await self.async_set_unique_id("sim")
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Simulated sensors", data={})
