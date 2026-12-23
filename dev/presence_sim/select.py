"""Settings with choices."""

from homeassistant.components.select import SelectEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    async_add_entities(Choice(home, slug, "select", "Update speed") for slug in home.world.sensors)


class Choice(SimEntity, SelectEntity):
    _attr_options = ["Fast (0.2s)", "Normal (0.3s)"]
    _attr_current_option = "Fast (0.2s)"

    async def async_select_option(self, option: str) -> None:
        self._attr_current_option = option
        self.async_write_ha_state()
