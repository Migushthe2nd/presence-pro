"""Target positions."""

from homeassistant.components.sensor import SensorEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    async_add_entities(Position(home, slug, n, axis) for slug in home.world.sensors for n in (1, 2, 3) for axis in "XY")


class Position(SimEntity, SensorEntity):
    _attr_native_unit_of_measurement = "mm"

    def __init__(self, home, slug, n, axis) -> None:
        super().__init__(home, slug, "sensor", f"Target {n} {axis}")
        self.n, self.axis = n, "XY".index(axis)

    @property
    def native_value(self) -> int:
        found = self.home.found[self.slug]
        return found[self.n - 1][self.axis] if self.n <= len(found) else 0
