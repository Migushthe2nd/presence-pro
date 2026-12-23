"""Floors, rooms and zones as entities."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import slugify

from .const import DOMAIN
from .hub import SIGNAL_AREAS, Area, Hub, PresenceProConfigEntry

SIGNAL_PLAN = f"{DOMAIN}_plan"


def _device(hub: Hub, area: Area) -> dict[str, Any]:
    """Return the device of a floor or room."""
    return {
        "identifiers": {(DOMAIN, area.device_id)},
        "name": area.device_name,
        "manufacturer": "Presence Pro",
        "model": hub.areas[area.device_id].kind.capitalize(),
        "entry_type": DeviceEntryType.SERVICE,
    }


class AreaEntity(Entity):
    """Something about one floor, room or zone."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    domain: str
    kind: str

    def __init__(self, hub: Hub, area: Area) -> None:
        """Belong to the device of the floor or room."""
        self.hub = hub
        self.area = area
        self._attr_unique_id = f"{area.id}-{self.kind}"
        self._attr_translation_key = self.kind
        self._name_zone()
        self._attr_device_info = DeviceInfo(**_device(hub, area))
        # Home Assistant would put the area in front: "binary_sensor.kitchen_kitchen_occupancy".
        parts = [area.device_name, area.name] if area.kind == "zone" else [area.device_name]
        if not (area.kind == "zone" and self.kind == "occupancy"):
            parts.append(self.kind)
        self.entity_id = f"{self.domain}.{slugify(' '.join(parts))}"

    def _name_zone(self) -> None:
        # Floors and rooms are named by their device.
        if self.area.kind == "zone":
            self._attr_name = self.area.name if self.kind == "occupancy" else f"{self.area.name} {self.kind}"

    @property
    def count(self) -> int | None:
        """Return the number of people, or None when no sensor can tell."""
        return self.hub.counts.get(self.area.id)

    @property
    def available(self) -> bool:
        """Return if there is a sensor that can tell."""
        return self.count is not None

    async def async_added_to_hass(self) -> None:
        """Follow the tracker and the plan."""
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_AREAS, self.async_write_ha_state))
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_PLAN, self._plan_changed))
        self._assign_area()

    @callback
    def _assign_area(self) -> None:
        if self.area.kind == "zone" and self.area.id in self.hub.to_assign:
            er.async_get(self.hass).async_update_entity(self.entity_id, area_id=self.area.area_id)

    @callback
    def _plan_changed(self) -> None:
        if (area := self.hub.areas.get(self.area.id)) is None or area == self.area:
            return
        self.area = area
        self._name_zone()
        device = dr.async_get(self.hass).async_get_device_by_identifier(
            (DOMAIN, area.device_id), self.hub.entry.entry_id
        )
        er.async_get(self.hass).async_update_entity(
            self.entity_id, original_name=self.name, device_id=device.id if device else None
        )
        self._assign_area()
        self.async_write_ha_state()


@callback
def async_setup_areas(
    hass: HomeAssistant,
    entry: PresenceProConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
    create: Callable[[Hub, Area], AreaEntity],
) -> None:
    """Add an entity for every floor, room and zone, now and whenever the plan changes."""
    hub = entry.runtime_data
    known: set[str] = set()

    @callback
    def update() -> None:
        known.intersection_update(hub.areas)
        new = [area for i, area in hub.areas.items() if i not in known]
        known.update(a.id for a in new)
        async_add_entities([create(hub, area) for area in new])

    update()
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_PLAN, update))


@callback
def async_use_plan(hass: HomeAssistant, entry: PresenceProConfigEntry) -> None:
    """Bring devices and entities in line with the applied plan."""
    hub = entry.runtime_data
    entities, devices = er.async_get(hass), dr.async_get(hass)
    for area in hub.areas.values():
        device = devices.async_get_or_create(config_entry_id=entry.entry_id, **_device(hub, area))
        # Only when the choice in the editor changed, so an area picked in Home Assistant itself stays.
        if area.kind == "room" and area.id in hub.to_assign:
            devices.async_update_device(device.id, area_id=area.area_id)
    for item in er.async_entries_for_config_entry(entities, entry.entry_id):
        if item.unique_id.rpartition("-")[0] not in hub.areas:
            entities.async_remove(item.entity_id)
    async_dispatcher_send(hass, SIGNAL_PLAN)
    keep = {(DOMAIN, a.device_id) for a in hub.areas.values()}
    for device in dr.async_entries_for_config_entry(devices, entry.entry_id):
        if not device.identifiers & keep:
            devices.async_remove_device(device.id)
