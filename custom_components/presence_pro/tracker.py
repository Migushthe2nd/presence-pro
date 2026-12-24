"""Follows people over a floor that is watched by any number of radar sensors.

Radars report points, not people. Two of them place the same person up to a metre apart, they lose people who
sit still, and they see through walls: someone behind a sensor shows up in front of it, at the right distance but
in the wrong direction. This module turns those points into people, each in one room.
"""

from __future__ import annotations

from collections.abc import Container, Iterable, Mapping, Sequence
from dataclasses import dataclass, field
import itertools
import math
from typing import Any

from .geometry import Pt, distance, distance_to_polygon, in_polygon, nearest_on_segment, rotate, surface
from .plan import outline, room_of_zone

# Shorter detections are noise.
CONFIRM_S = 0.3
# Sensors drop a person for a moment now and then.
COAST_S = 1.5
# How far radars see.
RANGE_MM = 6000
# A radar that really sees someone never reports exactly the same point for long.
FROZEN_S = 5.0
# How far someone gets between two readings of one sensor, including a jump of the radar.
STEP_MM = 1000
# How far apart two sensors place one person.
SAME_PERSON_MM = 1000
MERGE_S = 1.0
# Sensors do not report at the same moment, so one can still be where someone was this long ago.
LATE_S = 1.2
# A ghost is as far from the sensor as the real person, and its direction is not random either. The two antennas
# only measure the sine of the angle. Someone behind the sensor has the same sine as in front of it, and near the
# sides the measurement wraps around by this much. Measured on LD2450 radars, where it is the same everywhere.
GHOST_MM = 500
GHOST_WRAP = 1.7
GHOST_SINE = 0.35
# This close to a sensor someone is too wide for a direction, so there only the distance counts.
GHOST_NEAR_MM = 1000
GHOST_S = 0.3
GHOST_AFTER_MISMATCH_S = 3.0
# Radars lag, so a ghost strays from that distance now and then. Longer than this means it is someone else.
GHOST_STRAY_S = 4.0
GHOST_UNSURE_S = 1.0
# New people can still turn out to be ghosts of one that was taken for a ghost itself.
GHOST_RETHINK_S = 6.0
# Readings a little outside a room belong to it; farther away there is no room.
OUTSIDE_MM = 600
DOOR_REACH_MM = 500
# Without a door nearby, a change of room has to last before it is believed.
THROUGH_WALL_S = 2.0
# Someone seen elsewhere has left. Someone who is lost may still be there, for the delay of the room or zone.
LEAVE_S = 3.0
FOUND_AGAIN_MM = 1500
# Radars lose people who sit or lie still, but not people who walk away. So someone who was in one place when they
# were lost waits there, until a sensor sees them again or a door that no sensor watches was close enough to leave.
SETTLED_S = 5.0
SETTLED_MM = 800
KNOWN_S = 10.0
EXIT_REACH_MM = 1200
BEYOND_MM = 500
ARRIVED_S = 10.0
SMOOTHING_S = 0.25
# How long someone can be on the stairs.
STAIRS_S = 30.0
# Behind stairs is another floor, so no sensor of this one sees anybody there.
UPSTAIRS: Pt = (math.inf, math.inf)


@dataclass(frozen=True, slots=True)
class Reading:
    """One target of one sensor, in floor coordinates."""

    sensor: str
    target: int
    at: Pt


@dataclass(frozen=True, slots=True)
class Pose:
    """Where a sensor hangs and what it can see."""

    x: float
    y: float
    rotation: float
    fov: float = 120

    @property
    def at(self) -> Pt:
        """Return the position."""
        return (self.x, self.y)

    def off_axis(self, p: Pt) -> float:
        """Return the angle between the direction the sensor looks and a point."""
        x, y = rotate((p[0] - self.x, p[1] - self.y), -self.rotation)
        return abs(math.degrees(math.atan2(x, y)))

    def sine(self, p: Pt) -> float:
        """Return the sine of the angle to a point, which is what the radar measures."""
        away = distance(self.at, p)
        return rotate((p[0] - self.x, p[1] - self.y), -self.rotation)[0] / away if away else 0.0

    def spread(self, p: Pt) -> float:
        """Return roughly how wrong a reading at this point can be. Radars are worst at the edge of their view."""
        return 100 + 0.04 * distance(self.at, p) + 12 * max(0, self.off_axis(p) - 30)


@dataclass(frozen=True, slots=True)
class _Zone:
    id: str
    corners: list[Pt]
    room: str | None


class FloorMap:
    """The parts of a floor plan that matter for tracking."""

    def __init__(self, floor: Mapping[str, Any], fov: Mapping[str, float] | None = None) -> None:
        """Prepare a floor of a checked plan."""
        fov = fov or {}
        self.rooms: dict[str, list[Pt]] = {
            r["id"]: outline(r) for r in sorted(floor["rooms"], key=lambda r: surface(outline(r)))
        }
        self.zones: list[_Zone] = []
        self.exclusions: list[tuple[list[Pt], list[str] | None]] = []
        for zone in floor["zones"]:
            if zone["type"] == "exclusion":
                self.exclusions.append((outline(zone), zone["sensorIds"]))
            else:
                room = room_of_zone(dict(floor), zone)
                self.zones.append(_Zone(zone["id"], outline(zone), room["id"] if room else None))
        self.delays: dict[str, float] = {
            a["id"]: a["offDelay"] for a in (*floor["rooms"], *floor["zones"]) if a.get("type", "regular") == "regular"
        }
        self.sensors: dict[str, Pose] = {
            s["id"]: Pose(s["x"], s["y"], s["rotation"], fov.get(s["id"], 120)) for s in floor["sensors"]
        }
        self.holds: dict[str, float] = {r["id"]: r.get("hold", 0) * 60 for r in floor["rooms"]}
        # Per room: every way out, and the place right behind it.
        self.exits: dict[str, list[tuple[Pt, Pt]]] = {i: [] for i in self.rooms}
        # Every opening: middle, half the width, and the rooms it leads to.
        self.doors: list[tuple[Pt, float, set[str]]] = []
        # Per door with stairs: where it is, and the door on another floor where they come out.
        self.stairs: dict[str, tuple[Pt, str]] = {}
        for room in floor["rooms"]:
            corners = outline(room)
            for door in room["doors"]:
                a, b = corners[door["segment"]], corners[(door["segment"] + 1) % len(corners)]
                at = (a[0] + (b[0] - a[0]) * door["position"], a[1] + (b[1] - a[1]) * door["position"])
                if door.get("stairs"):
                    # What is behind this wall on this floor does not matter.
                    self.stairs[door["id"]] = (at, door["stairs"])
                    self.doors.append((at, door["width"] / 2, {room["id"]}))
                    self.exits[room["id"]].append((at, UPSTAIRS))
                    continue
                length = distance(a, b) or 1
                aside = ((a[1] - b[1]) / length * BEYOND_MM, (b[0] - a[0]) / length * BEYOND_MM)
                sides = [(at[0] + aside[0], at[1] + aside[1]), (at[0] - aside[0], at[1] - aside[1])]
                # Right next to the door, or straight through it: outer walls are often more than 300 mm thick.
                leads_to = {
                    i
                    for i, c in self.rooms.items()
                    if self._wall_distance(at, c) < 250 or any(in_polygon(side, c) for side in sides)
                }
                self.doors.append((at, door["width"] / 2, leads_to | {room["id"]}))
                for i in leads_to | {room["id"]}:
                    self.exits[i] += [(at, side) for side in sides if not in_polygon(side, self.rooms[i])]

    @staticmethod
    def _wall_distance(p: Pt, corners: Sequence[Pt]) -> float:
        return min(distance(p, nearest_on_segment(p, corners[i - 1], corners[i])) for i in range(len(corners)))

    def room_at(self, p: Pt) -> str | None:
        """Return the room a reading belongs to."""
        for room, corners in self.rooms.items():
            if in_polygon(p, corners):
                return room
        for zone in self.zones:
            if zone.room and in_polygon(p, zone.corners):
                return zone.room
        away, room = min(((distance_to_polygon(p, c), i) for i, c in self.rooms.items()), default=(math.inf, None))
        return room if away <= OUTSIDE_MM else None

    def near_door(self, p: Pt, a: str | None, b: str | None) -> bool:
        """Tell if someone at p can be on the way between two rooms. None is outside."""
        rooms = {r for r in (a, b) if r}
        return any(rooms <= leads_to and distance(p, at) <= half + DOOR_REACH_MM for at, half, leads_to in self.doors)

    def excluded(self, reading: Reading) -> bool:
        """Tell if a reading has to be ignored."""
        return any(
            (sensors is None or reading.sensor in sensors) and in_polygon(reading.at, corners)
            for corners, sensors in self.exclusions
        )

    def hidden(self, sensor: str, p: Pt) -> bool:
        """Tell if a sensor cannot really see a point: it is outside its view, or there is a wall in between."""
        pose = self.sensors[sensor]
        if pose.off_axis(p) > pose.fov / 2 + 5:
            return True
        # Sensors hang on a wall, so start just in front of it.
        ahead = rotate((0, 50), pose.rotation)
        start = (pose.x + ahead[0], pose.y + ahead[1])
        return any(self._wall_between(start, p, corners) for corners in self.rooms.values())

    def _wall_between(self, a: Pt, b: Pt, corners: Sequence[Pt]) -> bool:
        for i, d in enumerate(corners):
            c = corners[i - 1]
            r, s = (b[0] - a[0], b[1] - a[1]), (d[0] - c[0], d[1] - c[1])
            cross = r[0] * s[1] - r[1] * s[0]
            if abs(cross) < 1e-9:
                continue
            t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / cross
            u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / cross
            if 0 < t < 1 and 0 <= u <= 1:
                hit = (a[0] + r[0] * t, a[1] + r[1] * t)
                if not any(distance(hit, at) <= half + 100 for at, half, _ in self.doors):
                    return True
        return False


@dataclass(slots=True)
class _Link:
    """The last reading of one sensor for a person."""

    at: Pt
    target: int
    time: float
    ghost: bool = False
    # Since when a ghost is not at the distance of the real person.
    stray: float | None = None


@dataclass(slots=True)
class Person:
    """Someone on the floor."""

    id: int
    at: Pt
    born: float
    seen: float
    room: str | None = None
    zones: list[str] = field(default_factory=list)
    confirmed: bool = False
    links: dict[str, _Link] = field(default_factory=dict)
    # Since when this person seems to be in another room.
    moving: tuple[str | None, float] | None = None
    # Per other person: since when they are close together, or since when this could be their ghost.
    close: dict[int, float] = field(default_factory=dict)
    ghostly: dict[int, float] = field(default_factory=dict)
    mismatched: bool = False
    # Where a sensor really saw them in the last moments.
    path: list[tuple[float, Pt]] = field(default_factory=list)
    # The room and place where they were first seen, until it is clear where they came from.
    origin: tuple[str, Pt] | None = None
    # Where they were first seen, until they turn out to have used the stairs.
    first: Pt | None = None
    # When a sensor last saw them move.
    moved: float = 0.0
    # Until when they are believed to sit still where no sensor sees them any more.
    waits: float | None = None
    # Since when a reading that was taken for their ghost explains more than they do.
    doubted: float | None = None
    # Since when they are only a ghost, which can also be the ghost of someone else.
    unsure: float | None = None

    def away(self, p: Pt) -> float:
        """Return how far a reading is from this person, now or a moment ago."""
        last = self.path[-1][0] if self.path else 0
        return min(distance(at, p) for at in (self.at, *(at for t, at in self.path if last - t <= LATE_S)))

    def direct(self, now: float) -> dict[str, _Link]:
        """Return the sensors that really see this person right now."""
        return {s: link for s, link in self.links.items() if link.time == now and not link.ghost}


@dataclass(slots=True)
class _Member:
    at: Pt
    last: float
    # When a sensor really saw them, and not only their ghost.
    seen: float
    lost: bool = False


class _Presence:
    """Who is in a room or zone, including people who were lost there a moment ago."""

    def __init__(self, off_delay: float) -> None:
        self.off_delay = off_delay
        self.members: dict[int, _Member] = {}

    def replace(self, old: int, new: int) -> None:
        """Two detections turned out to be one person."""
        if (member := self.members.pop(old, None)) and new not in self.members:
            self.members[new] = member

    def update(self, now: float, inside: Mapping[int, Person], alive: Mapping[int, Person]) -> dict[int, int]:
        """Return who turned out to be someone who was lost here."""
        same: dict[int, int] = {}
        for person in inside.values():
            if person.id not in self.members and now - person.born < COAST_S:
                # Most likely the one who was lost here.
                lost = [(distance(m.at, person.at), i) for i, m in self.members.items() if m.lost]
                if lost and min(lost)[0] <= FOUND_AGAIN_MM:
                    same[person.id] = min(lost)[1]
                    del self.members[same[person.id]]
            self.members[person.id] = _Member(person.at, now, person.path[-1][0])
        for i, member in list(self.members.items()):
            if i in inside:
                continue
            member.lost = i not in alive
            if now - member.last > (self.off_delay if member.lost else min(LEAVE_S, self.off_delay)):
                del self.members[i]
        return same


class Tracker:
    """Follows the people on one floor."""

    def __init__(self, floor: FloorMap) -> None:
        """Start without anyone."""
        self.floor = floor
        self.people: dict[int, Person] = {}
        self._presence = {area: _Presence(delay) for area, delay in floor.delays.items()}
        self._ids = itertools.count(1)
        # Per target of a sensor: its reading, and since when that has not changed.
        self._still: dict[tuple[str, int], tuple[Pt, float]] = {}
        self._last = 0.0
        # The number of people in all rooms and zones together.
        self.total = 0
        # People who are someone who was lost a moment ago, maybe in another room. Nobody is counted twice.
        self._same: dict[int, int] = {}
        # The sensors that work, or None for all.
        self.online: Container[str] | None = None

    def take_over(self, old: Tracker) -> None:
        """Go on with the people of a tracker for an earlier version of this floor."""
        self.people, self._ids, self._last, self._still = old.people, old._ids, old._last, old._still
        self.total, self._same = old.total, old._same
        for person in self.people.values():
            person.links = {s: link for s, link in person.links.items() if s in self.floor.sensors}
            if person.room not in self.floor.rooms:
                person.room = self.floor.room_at(person.at)
            if person.origin and person.origin[0] not in self.floor.rooms:
                person.origin = None
            if person.waits and not self.floor.holds.get(person.room or ""):
                # They no longer wait here, and are gone after the usual delay.
                person.waits = self._last
        for area, presence in self._presence.items():
            if area in old._presence:
                presence.members = old._presence[area].members

    @property
    def busy(self) -> bool:
        """Tell if time alone can still change something."""
        return any(not p.waits for p in self.people.values()) or any(
            i not in self.people for p in self._presence.values() for i in p.members
        )

    def still_there(self, now: float) -> list[tuple[Pt, float]]:
        """Return where people sit still, and for how many seconds that is believed. For after a restart."""
        return [
            (p.at, p.waits - now if p.waits else self.floor.holds.get(p.room or "", 0))
            for p in self.people.values()
            if p.waits or self._starts_to_wait(p)
        ]

    def restore(self, now: float, still_there: Iterable[tuple[Pt, float]]) -> None:
        """Go on with the people of before a restart, until a sensor sees where they are."""
        for at, seconds in still_there:
            if seconds <= 0 or (room := self.floor.room_at(at)) is None:
                continue
            person = Person(next(self._ids), at, now - KNOWN_S, now, room, confirmed=True)
            person.path, person.moved, person.waits = [(now, at)], now, now + min(seconds, self.floor.holds[room])
            person.zones = self._zones_at(at, room)
            self.people[person.id] = person

    @property
    def counts(self) -> dict[str, int]:
        """Return the number of people per room and zone."""
        return {area: len(p.members) for area, p in self._presence.items()}

    @property
    def ghosts(self) -> list[tuple[str, Pt]]:
        """Return the readings that are explained by someone elsewhere."""
        return [
            (sensor, link.at)
            for person in self.people.values()
            for sensor, link in person.links.items()
            if link.ghost and link.time == self._last
        ]

    def update(self, now: float, readings: Iterable[Reading]) -> None:
        """Take in what every sensor reports at this moment."""
        now = max(now, self._last + 1e-6)
        elapsed, self._last = now - self._last, now
        per_sensor: dict[str, list[Reading]] = {}
        still, self._still = self._still, {}
        for reading in readings:
            key = (reading.sensor, reading.target)
            before = still.get(key)
            self._still[key] = before if before and before[0] == reading.at else (reading.at, now)
            if now - self._still[key][1] > FROZEN_S:
                continue
            if reading.sensor in self.floor.sensors and not self.floor.excluded(reading):
                per_sensor.setdefault(reading.sensor, []).append(reading)
        for sensor, seen in per_sensor.items():
            self._assign(now, sensor, seen)
        for person in list(self.people.values()):
            self._sort_out(now, person)
        self._drop_ghosts(now)
        self._let_go(now)
        self._rethink(now)
        self._merge(now)
        self._place_new(now)
        for person in list(self.people.values()):
            self._move(now, elapsed, person)
        for area, presence in self._presence.items():
            self._same |= presence.update(now, self._inside(area), self.people)
        self._count()

    def arrived(self, door: Pt) -> list[Person]:
        """Return who just came in through a door, and is not someone who was lost on this floor."""
        return [
            p
            for p in self.people.values()
            if p.confirmed
            and p.first
            and self._last - p.born <= ARRIVED_S
            and p.id not in self._same
            and (away := distance(p.first, door)) <= EXIT_REACH_MM
            and all(away <= distance(p.first, at) for at, _ in self.floor.exits.get(p.room or "", ()))
        ]

    def leave(self, door: Pt, before: float) -> bool:
        """Let go of who was last seen at a door before this moment, because they turned up on another floor.

        Someone who still moves here is someone else.
        """
        seen: dict[int, float] = {}
        for presence in self._presence.values():
            for i, member in presence.members.items():
                last = self.people[i].moved if i in self.people else member.seen
                since = before - STAIRS_S
                if distance(member.at, door) <= EXIT_REACH_MM and since <= last < self._last - COAST_S:
                    seen[i] = last
        if not seen:
            return False
        gone = max(seen, key=lambda i: seen[i])
        if person := self.people.get(gone):
            for sensor, link in person.links.items():
                # Radars repeat the last place of someone who is lost. That is not a new person.
                self._still[sensor, link.target] = (link.at, -math.inf)
            self._remove(person)
        for presence in self._presence.values():
            presence.members.pop(gone, None)
        self._count()
        return True

    def _count(self) -> None:
        """Count everyone once. Someone who is lost in one room and turns up in another is one person on the floor."""
        everyone = [entry for p in self._presence.values() for entry in p.members.items()]
        # The latest one counts for someone who is a member of more than one.
        members = dict(sorted(everyone, key=lambda entry: entry[1].last))
        self._same = {new: old for new, old in self._same.items() if new in members}
        for i, member in members.items():
            if not member.lost or i in self._same.values():
                continue
            found = [
                (distance(member.at, p.at), p.id)
                for p in self.people.values()
                if p.id in members and p.id not in self._same and p.born > member.seen
            ]
            if found:
                self._same[min(found)[1]] = i
        self.total = len(members.keys() - self._same.values()) or int(bool(members))

    def _inside(self, area: str) -> dict[int, Person]:
        return {i: p for i, p in self.people.items() if p.confirmed and (p.room == area or area in p.zones)}

    def _is_ghost(self, sensor: str, at: Pt, real: Pt) -> bool:
        """Tell if a reading can be someone the sensor picks up through its back or a wall."""
        pose = self.floor.sensors[sensor]
        if abs(distance(pose.at, at) - distance(pose.at, real)) > GHOST_MM:
            return False
        if distance(pose.at, real) < GHOST_NEAR_MM:
            return self.floor.hidden(sensor, real)
        sine = pose.sine(real)
        shift = abs(pose.sine(at) - sine)
        wrapped = abs(sine) >= GHOST_WRAP - 1 and abs(shift - GHOST_WRAP) <= GHOST_SINE
        return wrapped or (shift <= GHOST_SINE and pose.off_axis(real) > 90)

    def _joined(self, a: Pt, room_a: str | None, b: Pt, room_b: str | None) -> bool:
        """Tell if two places can be the same person, and not two people with a wall between them."""
        return room_a == room_b or self.floor.near_door(a, room_a, room_b) or self.floor.near_door(b, room_a, room_b)

    def _assign(self, now: float, sensor: str, seen: list[Reading]) -> None:
        """Divide the readings of one sensor over the people. A sensor never sees one person twice."""
        options: list[tuple[float, int, int, bool]] = []
        for person in self.people.values():
            link = person.links.get(sensor)
            recent = link is not None and now - link.time <= COAST_S
            elsewhere = any(s != sensor for s in person.direct(now)) or now - person.seen <= COAST_S
            for n, reading in enumerate(seen):
                if recent and (step := distance(link.at, reading.at)) <= STEP_MM:
                    options.append((step - (300 if link.target == reading.target else 0), person.id, n, link.ghost))
                    continue
                away = person.away(reading.at)
                if away <= SAME_PERSON_MM and self._joined(
                    person.at, person.room, reading.at, self.floor.room_at(reading.at)
                ):
                    options.append((away + 300, person.id, n, False))
                elif person.confirmed and elsewhere and self._is_ghost(sensor, reading.at, person.at):
                    options.append((2000 + away, person.id, n, True))
        used: set[int] = set()
        taken: set[int] = set()
        for _, i, n, ghost in sorted(options):
            if i in taken or n in used:
                continue
            taken.add(i)
            used.add(n)
            links = self.people[i].links
            stray = links[sensor].stray if ghost and sensor in links else None
            links[sensor] = _Link(seen[n].at, seen[n].target, now, ghost, stray)
        for n, reading in enumerate(seen):
            if n not in used:
                self._add(now, sensor, _Link(reading.at, reading.target, now))

    def _add(self, now: float, sensor: str, link: _Link) -> None:
        room = self.floor.room_at(link.at)
        person = Person(next(self._ids), link.at, now, now, room, links={sensor: link})
        person.origin = (room, link.at) if room else None
        person.first = link.at
        self.people[person.id] = person

    def _sort_out(self, now: float, person: Person) -> None:
        """Check that the sensors still talk about one person, and tell the real reading from a ghost."""
        active = {s: link for s, link in person.links.items() if link.time == now}
        real = {s: link for s, link in active.items() if not link.ghost}
        # When each could be the ghost of the other, the reading that stands alone goes first and becomes the ghost.
        support = {s: sum(distance(o.at, a.at) <= SAME_PERSON_MM for o in real.values()) for s, a in active.items()}
        for sensor, link in sorted(active.items(), key=lambda i: (support[i[0]], -distance(i[1].at, person.at))):
            others = [o for s, o in real.items() if s != sensor and not o.ghost]
            if not others:
                # Nobody else sees them, so there is nothing to compare with except where they were.
                if link.ghost:
                    self._check_ghost(now, person, sensor, person.at)
                continue
            near = min(others, key=lambda o: distance(o.at, link.at))
            close = distance(near.at, link.at) <= SAME_PERSON_MM * (1 if link.ghost else 1.4)
            if not close and not link.ghost and max(person.away(link.at), person.away(near.at)) <= SAME_PERSON_MM:
                continue
            if close and self.floor.room_at(near.at) == self.floor.room_at(link.at):
                link.ghost = False
            elif link.ghost:
                self._check_ghost(now, person, sensor, near.at)
            elif self._is_ghost(sensor, link.at, near.at):
                link.ghost = True
            elif close:
                continue
            elif any(self._is_ghost(s, o.at, link.at) for s, o in real.items() if s != sensor and not o.ghost):
                # The other one is the ghost, which shows when it is its turn.
                continue
            elif distance(link.at, person.at) >= distance(near.at, person.at):
                self._split_off(now, person, sensor)
                real.pop(sensor, None)

    def _check_ghost(self, now: float, person: Person, sensor: str, real: Pt) -> None:
        link = person.links[sensor]
        if self._is_ghost(sensor, link.at, real):
            link.stray = None
        elif link.stray is None:
            link.stray = now
        elif now - link.stray > GHOST_STRAY_S:
            self._split_off(now, person, sensor)

    def _split_off(self, now: float, person: Person, sensor: str) -> None:
        link = person.links.pop(sensor)
        link.ghost = False
        self._add(now, sensor, link)

    def _drop_ghosts(self, now: float) -> None:
        """Recognise a person as the ghost of someone other sensors see. Ghosts of two sensors can also coincide."""
        for ghost in list(self.people.values()):
            seen_by = ghost.direct(now)
            for person in list(self.people.values()):
                others = person.direct(now)
                # A sensor never sees one person twice, not even as a ghost.
                busy = {s for s, link in person.links.items() if link.time == now}
                if person is ghost or not seen_by or not others or seen_by.keys() & busy:
                    ghost.ghostly.pop(person.id, None)
                    continue
                if not all(self._is_ghost(s, link.at, person.at) for s, link in seen_by.items()):
                    if ghost.confirmed and any(self.floor.hidden(s, person.at) for s in seen_by):
                        ghost.mismatched = True
                    ghost.ghostly.pop(person.id, None)
                    continue
                since = ghost.ghostly.setdefault(person.id, now)
                wait = GHOST_AFTER_MISMATCH_S if ghost.mismatched else GHOST_S
                tied = ghost.id in person.ghostly and not ghost.confirmed and self._likelier(now, person, ghost)
                if (person.confirmed or tied) and now - since >= wait:
                    for sensor, link in seen_by.items():
                        link.ghost = True
                        person.links[sensor] = link
                    self._replace(ghost, person)
                    break

    def _let_go(self, now: float) -> None:
        """Forget someone who is only a ghost by now, when that can just as well be the ghost of someone else."""
        for person in list(self.people.values()):
            active = {s: link for s, link in person.links.items() if link.time == now}
            if not active or person.direct(now):
                person.unsure = None
                continue
            for other in self.people.values():
                if (
                    other is not person
                    and other.confirmed
                    and other.direct(now)
                    and not any(link.time == now for s, link in other.links.items() if s in active)
                    and all(self._is_ghost(s, link.at, other.at) for s, link in active.items())
                ):
                    break
            else:
                continue
            if person.unsure is None:
                person.unsure = now
            elif now - person.unsure >= GHOST_UNSURE_S:
                other.links |= active
                if person.waits:
                    person.links, person.unsure = {}, None
                else:
                    self._remove(person)

    def _rethink(self, now: float) -> None:
        """Turn it around when a ghost explains more readings as the real person than the other way round."""
        for person in list(self.people.values()):
            if person.id not in self.people:
                continue
            active = {s: link for s, link in person.links.items() if link.time == now}
            for link in active.values():
                if not link.ghost:
                    continue
                same = {s for s, o in active.items() if distance(o.at, link.at) <= SAME_PERSON_MM}
                if not all(s in same or self._is_ghost(s, o.at, link.at) for s, o in active.items()):
                    continue
                if self.floor.room_at(link.at) is None or self._unseen_by(link.at, same):
                    continue
                others = [
                    p
                    for p in self.people.values()
                    if p is not person
                    and (seen := p.direct(now))
                    and now - p.born <= GHOST_RETHINK_S
                    and not seen.keys() & active.keys()
                    and all(self._is_ghost(s, o.at, link.at) for s, o in seen.items())
                ]
                if others or (len(same) > 1 and not person.direct(now)):
                    break
            else:
                person.doubted = None
                continue
            if person.doubted is None:
                person.doubted = now
            if now - person.doubted < GHOST_S:
                continue
            person.doubted, person.at, person.path = None, link.at, [(now, link.at)]
            person.room, person.moving = self.floor.room_at(link.at), None
            for s, o in active.items():
                o.ghost, o.stray = s not in same, None
            for other in others:
                for s, o in other.direct(now).items():
                    o.ghost = True
                    person.links[s] = o
                self._replace(other, person)

    def _place_new(self, now: float) -> None:
        """People come in through a door that no sensor watches. Anyone else who is new is someone who was waiting."""
        for person in list(self.people.values()):
            if not person.confirmed or person.origin is None:
                continue
            room, at = person.origin
            exits = sorted((distance(at, door), beyond) for door, beyond in self.floor.exits[room])
            came_in = bool(exits) and exits[0][0] <= EXIT_REACH_MM and not self._watched(exits[0][1])
            # The sensor that loses someone repeats their last place for a while, so they can be new here before that.
            if came_in or now - person.born > ARRIVED_S:
                person.origin = None
                continue
            waiting = [p for p in self.people.values() if p.waits and p.moved < person.born + COAST_S]
            seen = person.direct(now)
            waiting = [p for p in waiting if not all(self._is_ghost(s, o.at, p.at) for s, o in seen.items())]
            if not seen or not waiting:
                continue
            old = min(waiting, key=lambda p: distance(p.at, at))
            person.origin = None
            # Unless it is someone else, who was lost on the move.
            lost = [m for p in self._presence.values() for i, m in p.members.items() if i not in self.people]
            if all(distance(m.at, at) >= distance(old.at, at) for m in lost):
                person.born = old.born
                self._replace(old, person)

    def _can_leave(self, room: str, at: Pt) -> bool:
        """Tell if someone at this place can go out without any sensor seeing it."""
        return any(
            distance(at, door) <= EXIT_REACH_MM and not self._watched(beyond) for door, beyond in self.floor.exits[room]
        )

    def _watched(self, at: Pt) -> bool:
        """Tell if a sensor would see someone here, and they would still be in one of the rooms."""
        return any(in_polygon(at, corners) for corners in self.floor.rooms.values()) and any(
            (self.online is None or s in self.online)
            and distance(pose.at, at) <= RANGE_MM
            and not self.floor.hidden(s, at)
            for s, pose in self.floor.sensors.items()
        )

    def _starts_to_wait(self, person: Person) -> bool:
        """Tell if someone who was just lost has to be there still."""
        return (
            person.confirmed
            and person.room is not None
            and self.floor.holds.get(person.room, 0) > 0
            and person.path[-1][0] - person.born >= KNOWN_S
            and all(distance(at, person.at) <= SETTLED_MM for _, at in person.path)
            and not self._can_leave(person.room, person.at)
        )

    def _likelier(self, now: float, a: Person, b: Person) -> bool:
        """Choose between two people who could each be the ghost of the other. Without a choice, neither counts."""

        def key(p: Person) -> tuple[bool, int, int]:
            members = self._presence[p.room].members.values() if p.room else ()
            found_again = any(m.lost and distance(m.at, p.at) <= FOUND_AGAIN_MM for m in members)
            return found_again, -self._unseen_by(p.at, p.direct(now)), -p.id

        return key(a) > key(b)

    def _unseen_by(self, at: Pt, seen_by: Container[str]) -> int:
        """Return how many sensors should see someone at this place, but do not."""
        return sum(
            s not in seen_by and distance(o.at, at) <= RANGE_MM and not self.floor.hidden(s, at)
            for s, o in self.floor.sensors.items()
        )

    def _merge(self, now: float) -> None:
        """Join two people who stay close together and are never seen by the same sensor."""
        for a, b in itertools.combinations(list(self.people.values()), 2):
            if a.id not in self.people or b.id not in self.people:
                continue
            by_a, by_b = a.direct(now), b.direct(now)
            if not by_a or not by_b:
                continue
            both = any(
                now - a.links[s].time <= COAST_S and now - b.links[s].time <= COAST_S for s in a.links.keys() & b.links
            )
            if both or min(a.away(b.at), b.away(a.at)) > SAME_PERSON_MM or not self._joined(a.at, a.room, b.at, b.room):
                a.close.pop(b.id, None)
                continue
            if now - a.close.setdefault(b.id, now) >= MERGE_S:
                a.links = {**b.links, **a.links}
                a.confirmed |= b.confirmed
                self._replace(b, a)

    def _replace(self, old: Person, new: Person) -> None:
        self._remove(old)
        if old.id in self._same:
            self._same.setdefault(new.id, self._same.pop(old.id))
        for presence in self._presence.values():
            presence.replace(old.id, new.id)

    def _remove(self, person: Person) -> None:
        del self.people[person.id]
        for other in self.people.values():
            other.ghostly.pop(person.id, None)
            other.close.pop(person.id, None)

    def _move(self, now: float, elapsed: float, person: Person) -> None:
        """Update where someone is, or drop them when no sensor has seen them for a while."""
        direct = person.direct(now)
        if direct:
            person.seen = now
            weights = {s: self.floor.sensors[s].spread(link.at) ** -2 for s, link in direct.items()}
            total = sum(weights.values())
            target = [sum(direct[s].at[axis] * w for s, w in weights.items()) / total for axis in (0, 1)]
            part = 1 - math.exp(-elapsed / SMOOTHING_S)
            person.at = (
                person.at[0] + (target[0] - person.at[0]) * part,
                person.at[1] + (target[1] - person.at[1]) * part,
            )
            person.path = [step for step in person.path if now - step[0] <= SETTLED_S] + [(now, person.at)]
            person.waits = None
            if any(self._still[s, link.target][1] == now for s, link in direct.items()):
                person.moved = now
            # Someone who may turn out to be a ghost has to wait for that.
            person.confirmed |= now - person.born >= CONFIRM_S and not person.ghostly
            self._place(now, person)
        elif person.waits:
            if now > person.waits:
                self._remove(person)
        elif any(link.time == now for link in person.links.values()):
            # Only the ghost is left, but there is no ghost without a person.
            person.seen = now
        elif now - person.seen > (COAST_S if person.confirmed else CONFIRM_S):
            if self._starts_to_wait(person):
                person.waits = person.path[-1][0] + self.floor.holds[person.room or ""]
            else:
                self._remove(person)

    def _place(self, now: float, person: Person) -> None:
        room = self.floor.room_at(person.at)
        if room == person.room:
            person.moving = None
        elif person.room is None or not person.confirmed or self.floor.near_door(person.at, person.room, room):
            person.room, person.moving = room, None
        else:
            if person.moving is None or person.moving[0] != room:
                person.moving = (room, now)
            if now - person.moving[1] >= THROUGH_WALL_S:
                person.room, person.moving = room, None
        person.zones = self._zones_at(person.at, person.room)

    def _zones_at(self, at: Pt, room: str | None) -> list[str]:
        return [z.id for z in self.floor.zones if (z.room is None or z.room == room) and in_polygon(at, z.corners)]


def use_stairs(trackers: Iterable[Tracker]) -> None:
    """Let everyone who comes off the stairs leave the floor they came from. Nobody is on two floors."""
    trackers = list(trackers)
    ends = {door: (tracker, at) for tracker in trackers for door, (at, _) in tracker.floor.stairs.items()}
    for tracker in trackers:
        for at, other in tracker.floor.stairs.values():
            if other not in ends:
                continue
            origin, door = ends[other]
            for person in tracker.arrived(at):
                if origin.leave(door, person.born):
                    person.first = None
