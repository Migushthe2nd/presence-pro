"""Connects the sensors, the floor plan and the tracker."""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterable
from dataclasses import dataclass
import json
from pathlib import Path
import time
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.debounce import Debouncer
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import DOMAIN, LOGGER, vol
from .geometry import in_polygon, rotate, sample
from .plan import Plan, empty_plan, from_app, outline, parse_plan, room_of_zone
from .sensors import Sensor, find_sensors, installation_angle, is_online, load_profiles, targets
from .tracker import FloorMap, Reading, Tracker

type PresenceProConfigEntry = ConfigEntry[Hub]

SIGNAL_AREAS = f"{DOMAIN}_areas"
# X, Y and "active" of a target change right after each other; wait until all of them are in.
SETTLE_S = 0.05
# While someone is around, time matters too: people get lost, and delays run out.
TICK_S = 0.25
# Someone in front of a sensor that just came back is only counted after a moment.
READY_S = 0.6
BACKUP_EVERY_S = 600
BACKUPS_KEPT = 20
# Where the Presence Pro app keeps its plan.
APP_PLAN = "presence-pro/plan.json"


class RevisionConflict(Exception):
    """The plan was changed in another window."""


@dataclass(frozen=True)
class Area:
    """A room or zone that has entities in Home Assistant."""

    id: str
    name: str
    is_zone: bool
    area_id: str | None
    # The device it belongs to: a room, or the floor for zones that are not in any room.
    device_id: str
    device_name: str
    # The sensors that have to work to know if someone is there.
    sensors: frozenset[str]


def areas_of(plan: Plan, sensors: dict[str, Sensor]) -> dict[str, Area]:
    """Return all rooms and zones of a plan."""
    result: dict[str, Area] = {}
    for floor in plan["floors"]:
        poses = FloorMap(floor, {i: s.fov for i, s in sensors.items()}).sensors

        def watching(item: dict[str, Any], poses: dict[str, Any] = poses) -> frozenset[str]:
            corners = outline(item)
            inside = set()
            for i, pose in poses.items():
                # Sensors hang on a wall, so look at a point just in front of them.
                dx, dy = rotate((0, 300), pose.rotation)
                if in_polygon((pose.x + dx, pose.y + dy), corners):
                    inside.add(i)
            if inside:
                return frozenset(inside)
            points = sample(corners)
            reach = {i: sensors[i].range if i in sensors else 6000 for i in poses}
            return frozenset(
                i
                for i, pose in poses.items()
                if sum(pose.off_axis(p) <= pose.fov / 2 and _within(pose.at, p, reach[i]) for p in points)
                >= 0.1 * max(1, len(points))
            )

        for room in floor["rooms"]:
            result[room["id"]] = Area(
                room["id"], room["name"], False, room["areaId"], room["id"], room["name"], watching(room)
            )
        for zone in floor["zones"]:
            if zone["type"] != "regular":
                continue
            room = room_of_zone(floor, zone)
            owner = room or floor
            result[zone["id"]] = Area(
                zone["id"],
                zone["name"],
                True,
                zone["areaId"],
                owner["id"],
                owner["name"],
                result[room["id"]].sensors if room else watching(zone),
            )
    return result


def _within(a: tuple[float, float], b: tuple[float, float], reach: float) -> bool:
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 <= reach * reach


class Hub:
    """Everything that is running for Presence Pro."""

    def __init__(self, hass: HomeAssistant, entry: PresenceProConfigEntry) -> None:
        """Prepare; nothing happens before async_start."""
        self.hass = hass
        self.entry = entry
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.plan")
        self._backups: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.backups")
        self._last_backup = 0.0
        self._profiles: list[dict[str, Any]] = []
        # The plan in the editor, and the one Home Assistant uses since the last Apply.
        self.draft: Plan = empty_plan()
        self.applied: Plan = empty_plan()
        self.revision = 0
        self.sensors: dict[str, Sensor] = {}
        self.areas: dict[str, Area] = {}
        self._trackers: dict[str, Tracker] = {}
        self._online: dict[str, float] = {}
        self.counts: dict[str, int | None] = {}
        self._live: dict[str, Any] = {}
        self._clients: set[Callable[[dict[str, Any]], None]] = set()
        self._changed: set[str] = set()
        self._entities: dict[str, str] = {}
        # The Home Assistant area last assigned per room and zone, and the ones to assign now.
        self._assigned: dict[str, str | None] = {}
        self.to_assign: set[str] = set()
        self._timer: asyncio.TimerHandle | None = None
        self._unsub_states: CALLBACK_TYPE | None = None
        self._refresher = Debouncer(hass, LOGGER, cooldown=1, immediate=False, function=self._refresh)

    # Start and stop

    async def async_load(self) -> None:
        """Read the stored plan, or take over the one of the app."""
        self._profiles = await self.hass.async_add_executor_job(load_profiles)
        if data := await self._store.async_load():
            self.draft, self.applied, self.revision = data["draft"], data["applied"], data["revision"]
            self._assigned = data["assigned"]
        elif plan := await self._load_from_app():
            self.draft = self.applied = plan
        self._find_sensors()
        self._use_plan()
        await self._save()

    async def _load_from_app(self) -> Plan | None:
        path = Path(self.hass.config.path(APP_PLAN))

        def read() -> Any:
            return json.loads(path.read_text("utf-8"))["plan"] if path.is_file() else None

        try:
            if (old := await self.hass.async_add_executor_job(read)) is None:
                return None
            plan = from_app(old)
        except (OSError, ValueError, KeyError, TypeError, vol.Invalid) as err:
            LOGGER.warning("The plan of the Presence Pro app could not be used: %s", err)
            return None
        areas = {slugify(a.name): a.id for a in ar.async_get(self.hass).async_list_areas()}
        for floor in plan["floors"]:
            for room in floor["rooms"]:
                room["areaId"] = areas.get(slugify(room["name"]))
            for zone in floor["zones"]:
                # An area for part of a room is often called something like "Bedroom: bed".
                room = room_of_zone(floor, zone)
                full = f"{room['name']} {zone['name']}" if room else ""
                zone["areaId"] = areas.get(slugify(full)) or areas.get(slugify(zone["name"]))
        LOGGER.info("Took over the floor plan of the Presence Pro app")
        return plan

    @callback
    def async_start(self) -> None:
        """Follow the sensors until the entry is unloaded."""
        for event in (
            dr.EVENT_DEVICE_REGISTRY_UPDATED,
            er.EVENT_ENTITY_REGISTRY_UPDATED,
            ar.EVENT_AREA_REGISTRY_UPDATED,
        ):
            self.entry.async_on_unload(self.hass.bus.async_listen(event, self._registry_changed))
        self.entry.async_on_unload(self._stop)
        self._watch()
        self._schedule(0)

    @callback
    def _stop(self) -> None:
        # Open editors have to look for the new hub after a reload.
        self._send({"type": "stopped"})
        self._clients.clear()
        self._refresher.async_shutdown()
        if self._unsub_states:
            self._unsub_states()
            self._unsub_states = None
        if self._timer:
            self._timer.cancel()
            self._timer = None

    # Sensors

    @callback
    def _registry_changed(self, event: Event[Any]) -> None:
        self._refresher.async_schedule_call()

    async def _refresh(self) -> None:
        found = self._find_sensors()
        if found:
            self._watch()
            self._use_plan()
            self._schedule(0)
        if found or self._entity_ids() != self._entities:
            self._send(self.initial_message())

    def _find_sensors(self) -> bool:
        sensors = find_sensors(self.hass, self._profiles)
        if sensors == self.sensors:
            return False
        self.sensors = sensors
        return True

    @callback
    def _watch(self) -> None:
        if self._unsub_states:
            self._unsub_states()
        ids = {i for s in self.sensors.values() for i in s.entities.values()}
        self._unsub_states = async_track_state_change_event(self.hass, ids, self._state_changed)

    @callback
    def _state_changed(self, event: Event[EventStateChangedData]) -> None:
        self._changed.add(event.data["entity_id"])
        self._schedule(SETTLE_S)

    def _state(self, entity_id: str) -> dict[str, Any] | None:
        if (state := self.hass.states.get(entity_id)) is None:
            return None
        result: dict[str, Any] = {"state": state.state}
        for key, attribute in (
            ("unit", "unit_of_measurement"),
            ("min", "min"),
            ("max", "max"),
            ("step", "step"),
            ("options", "options"),
        ):
            if (value := state.attributes.get(attribute)) is not None:
                result[key] = value
        return result

    # Tracking

    @callback
    def _use_plan(self) -> None:
        """Track with the applied plan."""
        fov = {i: s.fov for i, s in self.sensors.items()}
        before, self._trackers = self._trackers, {f["id"]: Tracker(FloorMap(f, fov)) for f in self.applied["floors"]}
        for floor_id, tracker in self._trackers.items():
            if floor_id in before:
                tracker.take_over(before[floor_id])
        self.areas = areas_of(self.applied, self.sensors)
        assigned = {i: a.area_id for i, a in self.areas.items()}
        self.to_assign = {i for i, area_id in assigned.items() if area_id and area_id != self._assigned.get(i)}
        self._assigned |= assigned

    @callback
    def _schedule(self, delay: float) -> None:
        if self._timer:
            if self._timer.when() <= self.hass.loop.time() + delay:
                return
            self._timer.cancel()
        self._timer = self.hass.loop.call_later(delay, self._update)

    @callback
    def _update(self) -> None:
        self._timer = None
        changed, self._changed = self._changed, set()
        if changed and self._clients:
            self._send({"type": "states", "states": {i: self._state(i) for i in changed}})
        now = time.monotonic()
        self._online = {i: self._online.get(i, now) for i, s in self.sensors.items() if is_online(self.hass, s)}
        ready = {i for i, since in self._online.items() if now - since >= READY_S}
        people: list[dict[str, Any]] = []
        ghosts: list[dict[str, Any]] = []
        counts: dict[str, int | None] = {}
        for floor_id, tracker in self._trackers.items():
            tracker.update(now, self._readings(tracker.floor))
            counts |= tracker.counts
            people += [
                {
                    "id": f"{floor_id}/{p.id}",
                    "floor": floor_id,
                    "x": round(p.at[0]),
                    "y": round(p.at[1]),
                    "room": p.room,
                    "zones": p.zones,
                    "sensors": list(p.links),
                }
                for p in tracker.people.values()
                if p.confirmed
            ]
            ghosts += [
                {"floor": floor_id, "sensor": s, "x": round(at[0]), "y": round(at[1])} for s, at in tracker.ghosts
            ]
        for area in self.areas.values():
            if not (area.sensors & ready or (counts.get(area.id) and area.sensors & self._online.keys())):
                counts[area.id] = None
        if counts != self.counts:
            self.counts = counts
            async_dispatcher_send(self.hass, SIGNAL_AREAS)
        live = {"type": "live", "people": people, "ghosts": ghosts, "areas": counts}
        if live != self._live:
            self._live = live
            self._send(live)
        if any(t.busy for t in self._trackers.values()) or len(ready) < len(self._online):
            self._schedule(TICK_S)

    def _readings(self, floor: FloorMap) -> Iterable[Reading]:
        for sensor_id, pose in floor.sensors.items():
            if sensor_id not in self._online:
                continue
            sensor = self.sensors[sensor_id]
            turned = pose.rotation + (installation_angle(self.hass, sensor) or 0)
            for n, at in targets(self.hass, sensor):
                dx, dy = rotate(at, turned)
                yield Reading(sensor_id, n, (pose.x + dx, pose.y + dy))

    # Plan

    async def async_save_draft(self, plan: Any, revision: int, replace: bool = False) -> int:
        """Store the plan of the editor. Two open windows cannot overwrite each other unseen."""
        checked = parse_plan(plan)
        if revision != self.revision:
            raise RevisionConflict
        before, self.draft = self.draft, checked
        self.revision += 1
        await self._back_up(before, always=replace)
        await self._save()
        return self.revision

    async def async_apply(self, revision: int) -> None:
        """Use the plan of the editor in Home Assistant from now on."""
        if revision != self.revision:
            raise RevisionConflict
        self.applied = self.draft
        self._use_plan()
        self._schedule(0)
        self._send({"type": "applied", "plan": self.applied})
        await self._save()

    async def _save(self) -> None:
        await self._store.async_save(
            {"draft": self.draft, "applied": self.applied, "revision": self.revision, "assigned": self._assigned}
        )

    async def async_delete(self) -> None:
        """Remove everything that is stored."""
        await self._store.async_remove()
        await self._backups.async_remove()

    async def _back_up(self, plan: Plan, always: bool) -> None:
        now = time.time()
        if not always and now - self._last_backup < BACKUP_EVERY_S:
            return
        self._last_backup = now
        kept = (await self._backups.async_load() or {"plans": []})["plans"]
        await self._backups.async_save({"plans": [*kept, {"time": round(now), "plan": plan}][-BACKUPS_KEPT:]})

    # Editor

    def _entity_ids(self) -> dict[str, str]:
        entries = er.async_entries_for_config_entry(er.async_get(self.hass), self.entry.entry_id)
        return {e.unique_id: e.entity_id for e in entries}

    def initial_message(self) -> dict[str, Any]:
        """Return everything an editor needs to start."""
        ids = {i for s in self.sensors.values() for i in s.entities.values()}
        self._entities = self._entity_ids()
        return {
            "type": "init",
            "sensors": [s.as_dict() for s in self.sensors.values()],
            "states": {i: state for i in ids if (state := self._state(i))},
            "live": self._live or {"type": "live", "people": [], "ghosts": [], "areas": {}},
            # Entity ids by unique id: "<room or zone id>-occupancy" and "-people".
            "entities": self._entities,
        }

    @callback
    def async_add_client(self, send: Callable[[dict[str, Any]], None]) -> CALLBACK_TYPE:
        """Keep an open editor up to date."""
        self._clients.add(send)
        send(self.initial_message())
        return lambda: self._clients.discard(send)

    @callback
    def _send(self, message: dict[str, Any]) -> None:
        for client in list(self._clients):
            client(message)
