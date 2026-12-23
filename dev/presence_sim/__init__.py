"""Everything Presence sensors in an invented home, to develop without hardware. Never install this for real.

`presence_sim.people` puts people somewhere ({"people": [[x, y], ...]}), or lets them walk around again when empty.
`presence_sim.online` ({"sensor": "sofa_sensor", "online": false}) pulls the plug of a sensor.
"""

from collections.abc import Callable
from datetime import timedelta
import time

from homeassistant.config_entries import SOURCE_IMPORT, ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.typing import ConfigType

from .world import WALKS, World, along

DOMAIN = "presence_sim"
PLATFORMS = ["binary_sensor", "number", "select", "sensor", "switch"]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    hass.async_create_task(hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_IMPORT}, data={}))
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    entry.runtime_data = home = Home()

    async def people(call: ServiceCall) -> None:
        home.fixed = [tuple(p) for p in call.data.get("people", [])] if "people" in call.data else None

    async def online(call: ServiceCall) -> None:
        home.world.sensors[call.data["sensor"]].online = call.data["online"]

    hass.services.async_register(DOMAIN, "people", people)
    hass.services.async_register(DOMAIN, "online", online)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(async_track_time_interval(hass, home.tick, timedelta(seconds=0.2)))
    return True


class Home:
    """The world, and what every sensor reports right now."""

    def __init__(self) -> None:
        self.world = World()
        self.fixed: list[tuple[float, float]] | None = None
        self.found: dict[str, list[tuple[int, int]]] = {slug: [] for slug in self.world.sensors}
        self.listeners: list[Callable[[], None]] = []

    async def tick(self, now: object) -> None:
        seconds = time.monotonic()
        self.world.people = (
            self.fixed if self.fixed is not None else [along(speed, path, seconds) for speed, path in WALKS]
        )
        self.found = {slug: self.world.targets(slug) for slug in self.world.sensors}
        for listener in self.listeners:
            listener()


class SimEntity(Entity):
    """Named like the firmware of the real sensors does."""

    _attr_should_poll = False

    def __init__(self, home: Home, slug: str, domain: str, name: str) -> None:
        self.home, self.slug = home, slug
        self._attr_name = name
        self._attr_has_entity_name = True
        self._attr_unique_id = f"AA:BB:{slug}/0/{domain}/{name}"
        self.entity_id = f"{domain}.{slug}_{name.lower().replace(' ', '_')}"
        self._attr_device_info = {
            "identifiers": {(DOMAIN, slug)},
            "name": home.world.sensors[slug].name,
            "model": "Everything Presence Lite",
            "sw_version": "1.6.0 (simulated)",
        }

    @property
    def available(self) -> bool:
        return self.home.world.sensors[self.slug].online

    async def async_added_to_hass(self) -> None:
        self.home.listeners.append(self.async_write_ha_state)
