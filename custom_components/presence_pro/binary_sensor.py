"""Whether someone is on a floor or in a room or zone."""

from __future__ import annotations

from homeassistant.components.binary_sensor import (
    DOMAIN as BINARY_SENSOR_DOMAIN,
    BinarySensorDeviceClass,
    BinarySensorEntity,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .entity import AreaEntity, async_setup_areas
from .hub import PresenceProConfigEntry


async def async_setup_entry(
    hass: HomeAssistant, entry: PresenceProConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    """Add the floors, rooms and zones of the plan."""
    async_setup_areas(hass, entry, async_add_entities, Occupancy)


class Occupancy(AreaEntity, BinarySensorEntity):
    """Whether someone is there."""

    domain = BINARY_SENSOR_DOMAIN
    kind = "occupancy"
    _attr_device_class = BinarySensorDeviceClass.OCCUPANCY

    @property
    def is_on(self) -> bool:
        """Return if someone is there."""
        return bool(self.count)
