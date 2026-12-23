"""The floor plan: what is stored, and the checks it has to pass."""

from __future__ import annotations

from collections.abc import Callable, Iterable
import math
import re
from typing import Any

from .const import vol
from .geometry import Pt, in_polygon, sample, surface

VERSION = 2
DEFAULT_OFF_DELAY = 15
MAX_OFF_DELAY = 3600

type Plan = dict[str, Any]


def _number(low: float, high: float) -> Callable[[Any], float]:
    def check(value: Any) -> float:
        if isinstance(value, bool) or not isinstance(value, int | float) or not math.isfinite(value):
            raise vol.Invalid("expected a number")
        if not low <= value <= high:
            raise vol.Invalid(f"must be between {low:g} and {high:g}")
        return value

    return check


def _text(value: Any) -> str:
    if not isinstance(value, str) or not (value := value.strip()):
        raise vol.Invalid("expected a text")
    return value[:100]


def _id(value: Any) -> str:
    if not isinstance(value, str) or not re.fullmatch(r"[\w.:-]{1,64}", value):
        raise vol.Invalid("expected an id")
    return value


_COORDINATE = _number(-1_000_000, 1_000_000)
_SIZE = _number(1, 100_000)
_ANGLE = _number(-360, 360)
_POINT = {vol.Required("x"): _COORDINATE, vol.Required("y"): _COORDINATE}
_OUTLINE = vol.All([_POINT], vol.Length(min=3, max=100))
_AREA = {
    vol.Optional("areaId", default=None): vol.Any(None, _text),
    vol.Optional("offDelay", default=DEFAULT_OFF_DELAY): _number(0, MAX_OFF_DELAY),
}

_FLOOR = {
    vol.Required("id"): _id,
    vol.Required("name"): _text,
    vol.Required("rooms"): [
        {
            vol.Required("id"): _id,
            vol.Required("name"): _text,
            vol.Required("points"): _OUTLINE,
            vol.Optional("material", default="none"): _text,
            vol.Required("doors"): [
                {
                    vol.Required("id"): _id,
                    vol.Required("segment"): vol.All(int, vol.Range(min=0)),
                    vol.Required("position"): _number(0, 1),
                    vol.Required("width"): _SIZE,
                    vol.Required("style"): vol.In(["single", "double", "sliding", "opening"]),
                    vol.Required("swing"): vol.In(["in", "out"]),
                    vol.Required("hinge"): vol.In(["left", "right"]),
                }
            ],
            **_AREA,
        }
    ],
    vol.Required("furniture"): [
        {
            vol.Required("id"): _id,
            vol.Required("typeId"): _text,
            **_POINT,
            vol.Required("width"): _SIZE,
            vol.Required("depth"): _SIZE,
            vol.Required("rotation"): _ANGLE,
            vol.Optional("mirrored", default=False): bool,
        }
    ],
    vol.Required("sensors"): [{vol.Required("id"): _id, **_POINT, vol.Required("rotation"): _ANGLE}],
    vol.Required("zones"): [
        {
            vol.Required("id"): _id,
            vol.Required("name"): _text,
            vol.Required("type"): vol.In(["regular", "exclusion"]),
            vol.Required("points"): _OUTLINE,
            # Exclusions only: the sensors that ignore this area, or null for all of them.
            vol.Optional("sensorIds", default=None): vol.Any(None, [_id]),
            **_AREA,
        }
    ],
}

_SCHEMA = vol.Schema(
    {
        vol.Required("version"): VERSION,
        vol.Required("floors"): vol.All([_FLOOR], vol.Length(min=1, max=30)),
    },
    extra=vol.REMOVE_EXTRA,
)


def _unique(ids: Iterable[str], what: str) -> None:
    seen: set[str] = set()
    for item in ids:
        if item in seen:
            raise vol.Invalid(f"{what} {item} is in the plan twice")
        seen.add(item)


def parse_plan(value: Any) -> Plan:
    """Check a plan from the editor or from a file. Raises vol.Invalid."""
    plan: Plan = _SCHEMA(value)
    floors = plan["floors"]
    _unique((f["id"] for f in floors), "Floor")
    # Rooms and zones become entities, so an id has to be unique over all floors.
    _unique((a["id"] for f in floors for a in (*f["rooms"], *f["zones"])), "Room or zone")
    _unique((s["id"] for f in floors for s in f["sensors"]), "Sensor")
    for floor in floors:
        for room in floor["rooms"]:
            if any(d["segment"] >= len(room["points"]) for d in room["doors"]):
                raise vol.Invalid(f"A door of {room['name']} is on a wall that does not exist")
    return plan


def empty_plan() -> Plan:
    """Return the plan of a new installation."""
    floor = {"id": "floor-1", "name": "Ground floor", "rooms": [], "furniture": [], "sensors": [], "zones": []}
    return {"version": VERSION, "floors": [floor]}


def outline(item: dict[str, Any]) -> list[Pt]:
    """Return the corners of a room or zone."""
    return [(p["x"], p["y"]) for p in item["points"]]


def room_of_zone(floor: dict[str, Any], zone: dict[str, Any]) -> dict[str, Any] | None:
    """Return the room that holds most of a zone. Zones are often drawn a little over the walls."""
    points = sample(outline(zone))
    best, most = None, 0
    for room in sorted(floor["rooms"], key=lambda r: surface(outline(r))):
        corners = outline(room)
        inside = sum(in_polygon(p, corners) for p in points)
        if inside > most:
            best, most = room, inside
    return best


def from_app(value: Any) -> Plan:
    """Convert a plan of the Presence Pro app (version 1), where every zone belonged to a slot on a sensor."""
    if not isinstance(value, dict) or value.get("version") != 1 or not isinstance(value.get("floors"), list):
        raise vol.Invalid("This is not a plan of the Presence Pro app")
    floors = []
    for old in value["floors"]:
        floor = {**old, "zones": []}
        for zone in old["zones"]:
            # Entry zones are not needed any more. An exclusion without a sensor was a draft that did nothing.
            if zone["type"] == "entry" or (zone["type"] == "exclusion" and not zone["sensorId"]):
                continue
            new = {key: zone[key] for key in ("id", "name", "type", "points")}
            if zone["type"] == "exclusion":
                # On the sensor an exclusion only counted for that sensor.
                new["sensorIds"] = [zone["sensorId"]]
            elif (room := room_of_zone(old, zone)) and room["name"].casefold() == zone["name"].strip().casefold():
                # Every room has its own occupancy now, so a zone with the same name would be a duplicate.
                continue
            floor["zones"].append(new)
        floors.append(floor)
    return parse_plan({"version": VERSION, "floors": floors})
