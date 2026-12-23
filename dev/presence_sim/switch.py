"""Settings that are on or off."""

from homeassistant.components.switch import SwitchEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    async_add_entities(Toggle(home, slug, "switch", "Upside Down Mounting") for slug in home.world.sensors)


class Toggle(SimEntity, SwitchEntity):
    _attr_is_on = False

    async def async_turn_on(self, **kwargs) -> None:
        self._attr_is_on = True
        self.async_write_ha_state()

    async def async_turn_off(self, **kwargs) -> None:
        self._attr_is_on = False
        self.async_write_ha_state()
