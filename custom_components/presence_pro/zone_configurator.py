"""Reads what was made with the Everything Presence Zone Configurator.

That app keeps its rooms in a file, each with its own coordinates and at most one sensor. The zones are on the sensors.
"""

from __future__ import annotations

from collections.abc import Mapping
from contextlib import suppress
import json
import math
from pathlib import Path
import re
from typing import Any
import uuid

from homeassistant.const import STATE_OFF
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.util import slugify

from .const import LOGGER, vol
from .geometry import Pt, rotate
from .plan import DEFAULT_OFF_DELAY, MAX_OFF_DELAY, VERSION, parse_plan
from .sensors import Sensor, by_firmware_name, installation_angle, is_online, millimetres, number

FOLDER = "everything-presence-zone-configurator"

# Per kind of zone: how many a sensor has, the name of its polygon, and the names of its rectangle.
_SLOTS = (
    ("regular", "Zone", 4, "polygon_zone", ("zone",)),
    ("exclusion", "Exclusion", 2, "polygon_exclusion", ("occupancy_mask", "exclusion_zone")),
)


def _read(folder: Path, sensors: Mapping[str, Sensor]) -> tuple[list[dict[str, Any]], dict[str, dict[str, Any]]]:
    """Return the rooms, and the names of the zones per sensor. Blocking."""
    path = folder / "rooms.json"
    rooms = _dicts(json.loads(path.read_text("utf-8"))) if path.is_file() else []
    labels = {}
    for sensor_id in {_text(room.get("deviceId")) for room in rooms} & sensors.keys():
        # Only for the names, so do without when it is not there or damaged.
        with suppress(OSError, ValueError):
            mapping = json.loads((folder / "devices" / f"{sensor_id}.json").read_text("utf-8"))
            labels[sensor_id] = _dict(_dict(mapping).get("zoneLabels"))
    return rooms, labels


def _dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _dicts(value: Any) -> list[dict[str, Any]]:
    return [item for item in value if isinstance(item, dict)] if isinstance(value, list) else []


def _text(value: Any, default: str = "") -> str:
    return value.strip() or default if isinstance(value, str) else default


def _num(value: Any, default: float = 0) -> float:
    return value if isinstance(value, int | float) and math.isfinite(value) else default


def _id() -> str:
    return uuid.uuid4().hex[:16]


def _one_of(value: Any, *options: str) -> str:
    return value if value in options else options[0]


def _points(corners: list[Pt]) -> list[dict[str, float]]:
    return [{"x": round(x, 1), "y": round(y, 1)} for x, y in corners]


def _room(old: dict[str, Any]) -> dict[str, Any]:
    points = _points([(_num(p.get("x")), _num(p.get("y"))) for p in _dicts(_dict(old.get("roomShell")).get("points"))])
    return {
        "id": _id(),
        "name": _text(old.get("name"), "Room"),
        "points": points,
        "material": _text(old.get("floorMaterial"), "none") if old.get("roomShellFillMode") == "material" else "none",
        "doors": [
            {
                "id": _id(),
                "segment": door["segmentIndex"],
                "position": min(1, max(0, _num(door.get("positionOnSegment"), 0.5))),
                "width": min(20_000, max(100, _num(door.get("widthMm"), 800))),
                "style": _one_of(door.get("style"), "single", "double", "sliding", "opening"),
                "swing": _one_of(door.get("swingDirection"), "in", "out"),
                "hinge": _one_of(door.get("swingSide"), "left", "right"),
            }
            for door in _dicts(old.get("doors"))
            if door.get("segmentIndex") in range(len(points))
        ],
    }


def _furniture(old: dict[str, Any]) -> list[dict[str, Any]]:
    return [
        {
            "id": _id(),
            "typeId": _text(item.get("typeId"), "unknown"),
            "x": _num(item.get("x")),
            "y": _num(item.get("y")),
            "width": min(50_000, max(10, _num(item.get("width"), 500))),
            "depth": min(50_000, max(10, _num(item.get("depth"), 500))),
            "rotation": math.remainder(_num(item.get("rotationDeg")), 360),
        }
        for item in _dicts(old.get("furniture"))
    ]


@callback
def _read_sensor(hass: HomeAssistant, sensor: Sensor, floor: dict[str, Any], labels: dict[str, Any]) -> None:
    """Add what is stored on a sensor: the zones and the delays."""
    [pose], [room] = floor["sensors"], floor["rooms"]
    entries = by_firmware_name(er.async_entries_for_device(er.async_get(hass), sensor.id))

    def state(name: str) -> Any:
        return hass.states.get(entries[name].entity_id) if name in entries else None

    def delay(key: str) -> float | None:
        # The models have different names for these.
        entity_id = sensor.entities.get(key)
        seconds = number(hass.states.get(entity_id)) if entity_id else None
        return None if seconds is None else min(MAX_OFF_DELAY, max(0, _num(seconds, DEFAULT_OFF_DELAY)))

    def polygon(name: str) -> list[Pt]:
        found = state(f"text.{name}")
        return [(int(x), int(y)) for x, y in re.findall(r"(-?\d+):(-?\d+)", found.state)] if found else []

    def rectangle(name: str) -> list[Pt]:
        left, right, top, bottom = (
            millimetres(state(f"number.{name}_{side}") or state(f"number.{name}_{side.replace('begin', 'start')}"))
            for side in ("begin_x", "end_x", "begin_y", "end_y")
        )
        if left is None or right is None or top is None or bottom is None:
            return []
        # Zones that are not in use are 0 by 0.
        return [(left, top), (right, top), (right, bottom), (left, bottom)] if left != right and top != bottom else []

    # The sensor can hold both, and uses the polygons unless this switch is off. Old firmware only has rectangles.
    switch = state("switch.polygon_zones")
    polygons = any(name.startswith("text.polygon_") for name in entries) and not (switch and switch.state == STATE_OFF)
    turned = pose["rotation"] + (installation_angle(hass, sensor) or 0)
    room["offDelay"] = delay("occupancyOffDelay")
    for kind, label, count, polygon_name, rectangle_names in _SLOTS:
        for n in range(1, count + 1):
            if polygons:
                corners = polygon(f"{polygon_name}_{n}")
            else:
                corners = next((c for name in rectangle_names if (c := rectangle(f"{name}_{n}"))), [])
            if len(corners) < 3:
                continue
            on_floor = [rotate(corner, turned) for corner in corners]
            zone = {
                "id": _id(),
                "name": _text(labels.get(f"{label} {n}"), f"{label} {n}"),
                "type": kind,
                "points": _points([(pose["x"] + x, pose["y"] + y) for x, y in on_floor]),
            }
            if kind == "exclusion":
                # On the sensor an exclusion only counts for that sensor.
                zone["sensorIds"] = [sensor.id]
            else:
                zone["offDelay"] = delay(f"zone{n}OffDelay")
            floor["zones"].append(zone)


async def async_import_rooms(hass: HomeAssistant, sensors: Mapping[str, Sensor]) -> list[dict[str, Any]]:
    """Return every room as a floor of its own, and what is wrong with its sensor if anything. Raises vol.Invalid."""
    try:
        rooms, labels = await hass.async_add_executor_job(_read, Path(hass.config.path(FOLDER)), sensors)
    except (OSError, ValueError) as err:
        raise vol.Invalid(f"The files of the Zone Configurator could not be read: {err}") from err
    areas = {slugify(area.name): area.id for area in ar.async_get(hass).async_list_areas()}
    result = []
    for old in rooms:
        room = _room(old)
        floor: dict[str, Any] = {"id": _id(), "name": room["name"], "rooms": [room], "furniture": _furniture(old)}
        floor |= {"sensors": [], "zones": []}
        room["areaId"] = areas.get(slugify(room["name"]))
        problem = None
        place = _dict(old.get("devicePlacement"))
        # Sensors without target positions cannot be used, and those on a ceiling see the room from above.
        sensor = sensors.get(_text(old.get("deviceId"))) if place else None
        if sensor and place.get("mountType") == "ceiling":
            problem = "ceiling"
        elif sensor:
            rotation = math.remainder(_num(place.get("rotationDeg")), 360)
            x, y = _num(place.get("x")), _num(place.get("y"))
            floor["sensors"] = [{"id": sensor.id, "x": x, "y": y, "rotation": rotation}]
            device = dr.async_get(hass).async_get(sensor.id)
            room["areaId"] = room["areaId"] or (device.area_id if device else None)
            if not is_online(hass, sensor):
                problem = "offline"
            else:
                _read_sensor(hass, sensor, floor, labels.get(sensor.id, {}))
        for zone in floor["zones"]:
            # An area for part of a room is often called something like "Bedroom: bed".
            full = slugify(f"{room['name']} {zone['name']}")
            zone["areaId"] = areas.get(full) or areas.get(slugify(zone["name"])) if zone["type"] == "regular" else None
        try:
            [checked] = parse_plan({"version": VERSION, "delays": {}, "floors": [floor]})["floors"]
        except vol.Invalid as err:
            LOGGER.warning("Left out the room %s of the Zone Configurator: %s", room["name"], err)
            continue
        result.append({"floor": checked, "problem": problem})
    return result
