"""Settings with choices."""

from homeassistant.components.select import SelectEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    async_add_entities(Choice(home, slug, name, options) for slug in home.world.sensors for name, options in (
        ("Update speed", ["Fast (0.2s)", "Faster (0.1s)", "Normal (0.3s)"]), ("Extra entities update", ["Every update", "Every 20 updates"]),
        ("Tracking Behaviour", ["Targets Position", "None"]),
    ))  # fmt: skip


class Choice(SimEntity, SelectEntity):
    def __init__(self, home, slug, name, options) -> None:
        super().__init__(home, slug, "select", name)
        self._attr_options, self._attr_current_option = options, options[0]

    async def async_select_option(self, option: str) -> None:
        self._attr_current_option = option
        self.async_write_ha_state()
