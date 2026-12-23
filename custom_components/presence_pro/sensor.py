"""How many people are on a floor or in a room or zone."""

from __future__ import annotations

from homeassistant.components.sensor import DOMAIN as SENSOR_DOMAIN, SensorEntity, SensorStateClass
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .entity import AreaEntity, async_setup_areas
from .hub import PresenceProConfigEntry


async def async_setup_entry(
    hass: HomeAssistant, entry: PresenceProConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    """Add the floors, rooms and zones of the plan."""
    async_setup_areas(hass, entry, async_add_entities, People)


class People(AreaEntity, SensorEntity):
    """The number of people. An estimate: radars miss and mix up people."""

    domain = SENSOR_DOMAIN
    kind = "people"
    _attr_state_class = SensorStateClass.MEASUREMENT

    @property
    def native_value(self) -> int | None:
        """Return the number of people."""
        return self.count
