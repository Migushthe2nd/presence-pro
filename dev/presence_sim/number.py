"""Settings with a value."""

from homeassistant.components.number import NumberEntity

from . import SimEntity


async def async_setup_entry(hass, entry, async_add_entities) -> None:
    home = entry.runtime_data
    async_add_entities(Setting(home, slug, name, unit, *limits) for slug, sensor in home.world.sensors.items() for name, unit, *limits in (
        ("Installation Angle", "°", -45, 45, sensor.installation_angle), ("Max Distance", "cm", 0, 600, 600), ("Occupancy Off Delay", "s", 0, 600, 15), ("Stale Target Reset Timeout", "s", 1, 600, 5),
        # A rectangle in front of the sensor, like the Zone Configurator makes on older firmware.
        ("Zone 1 Begin X", "mm", -6000, 6000, -500), ("Zone 1 End X", "mm", -6000, 6000, 700),
        ("Zone 1 Begin Y", "mm", 0, 6000, 1500), ("Zone 1 End Y", "mm", 0, 6000, 2300),
    ))  # fmt: skip


class Setting(SimEntity, NumberEntity):
    def __init__(self, home, slug, name, unit, low, high, value) -> None:
        super().__init__(home, slug, "number", name)
        self._attr_native_unit_of_measurement = unit
        self._attr_native_min_value, self._attr_native_max_value, self._attr_native_value = low, high, value

    async def async_set_native_value(self, value: float) -> None:
        self._attr_native_value = value
        self.async_write_ha_state()
