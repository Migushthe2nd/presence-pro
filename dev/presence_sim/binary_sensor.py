"""Occupancy and whether a target is in use."""

from homeassistant.components.binary_sensor import BinarySensorEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    names = {"Occupancy": 1, "Target 1 Active": 1, "Target 2 Active": 2, "Target 3 Active": 3}
    async_add_entities(Active(home, slug, name, n) for slug in home.world.sensors for name, n in names.items())


class Active(SimEntity, BinarySensorEntity):
    def __init__(self, home, slug, name, n) -> None:
        super().__init__(home, slug, "binary_sensor", name)
        self.n = n

    @property
    def is_on(self) -> bool:
        return len(self.home.found[self.slug]) >= self.n
