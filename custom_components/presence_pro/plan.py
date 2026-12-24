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
DEFAULT_HOLD = 120
MAX_HOLD = 720

# Settings on the sensors that can be the same everywhere. All others belong to one place or one device.
SHARED_SETTINGS = (
    "updateSpeed",
    "targetUpdateRate",
    "trackingBehaviour",
    "staleTargetReset",
    "staleTargetResetTimeout",
)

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


def _option(value: Any) -> str:
    # Not stripped: some options in the firmware end with a space.
    if not isinstance(value, str) or not 0 < len(value) <= 100:
        raise vol.Invalid("expected an option")
    return value


_COORDINATE = _number(-1_000_000, 1_000_000)
_SIZE = _number(1, 100_000)
_ANGLE = _number(-360, 360)
_POINT = {vol.Required("x"): _COORDINATE, vol.Required("y"): _COORDINATE}
_OUTLINE = vol.All([_POINT], vol.Length(min=3, max=100))
_OFF_DELAY = _number(0, MAX_OFF_DELAY)
# Minutes to keep someone who was lost without being seen leaving.
_HOLD = _number(0, MAX_HOLD)
_AREA = {
    vol.Optional("areaId", default=None): vol.Any(None, _text),
    # None is the one of the plan, which all rooms and zones share.
    vol.Optional("offDelay", default=None): vol.Any(None, _OFF_DELAY),
}
_SETTINGS = {vol.Optional(key): vol.Any(bool, _number(0, 1_000_000), _option) for key in SHARED_SETTINGS}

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
                    # The door on another floor where the stairs behind this one come out.
                    vol.Optional("stairs", default=None): vol.Any(None, _id),
                }
            ],
            vol.Optional("hold", default=None): vol.Any(None, _HOLD),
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
    vol.Required("sensors"): [
        {
            vol.Required("id"): _id,
            **_POINT,
            vol.Required("rotation"): _ANGLE,
            # Its own values, instead of those all sensors share.
            vol.Optional("settings", default=dict): _SETTINGS,
        }
    ],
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
        vol.Optional("delays", default=dict): {
            vol.Optional("offDelay", default=DEFAULT_OFF_DELAY): _OFF_DELAY,
            vol.Optional("hold", default=DEFAULT_HOLD): _HOLD,
        },
        # What Presence Pro keeps the same on all sensors. It leaves settings that are not here alone.
        vol.Optional("settings", default=dict): _SETTINGS,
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
    if "delays" not in value:
        # From before they were shared, when every room and zone had these unless someone changed them.
        for item in (a for f in floors for a in (*f["rooms"], *f["zones"])):
            for key, default in (("offDelay", DEFAULT_OFF_DELAY), ("hold", DEFAULT_HOLD)):
                if item.get(key) == default:
                    item[key] = None
    # They become entities, so an id has to be unique over all floors.
    _unique((a["id"] for f in floors for a in (f, *f["rooms"], *f["zones"])), "Floor, room or zone")
    _unique((s["id"] for f in floors for s in f["sensors"]), "Sensor")
    for floor in floors:
        for room in floor["rooms"]:
            if any(d["segment"] >= len(room["points"]) for d in room["doors"]):
                raise vol.Invalid(f"A door of {room['name']} is on a wall that does not exist")
    # Stairs join two doors on different floors. When one of them is gone, so are the stairs.
    doors = {d["id"]: (f["id"], d) for f in floors for r in f["rooms"] for d in r["doors"]}
    for floor_id, door in doors.values():
        other_floor, other = doors.get(door["stairs"], (floor_id, door))
        if other_floor == floor_id or other["stairs"] != door["id"]:
            door["stairs"] = None
    return plan


def empty_plan() -> Plan:
    """Return the plan of a new installation."""
    floor = {"id": "floor-1", "name": "Ground floor", "rooms": [], "furniture": [], "sensors": [], "zones": []}
    return parse_plan({"version": VERSION, "floors": [floor]})


def with_delays(floor: dict[str, Any], delays: dict[str, float]) -> dict[str, Any]:
    """Return a floor with the shared delays filled in where a room or zone has none of its own."""

    def fill(item: dict[str, Any]) -> dict[str, Any]:
        return item | {k: v for k, v in delays.items() if k in item and item[k] is None}

    return floor | {"rooms": [fill(r) for r in floor["rooms"]], "zones": [fill(z) for z in floor["zones"]]}


def wanted_settings(plan: Plan) -> dict[str, dict[str, Any]]:
    """Return the settings every placed sensor should have."""
    return {s["id"]: plan["settings"] | s["settings"] for f in plan["floors"] for s in f["sensors"]}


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
