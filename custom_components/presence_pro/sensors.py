"""Finds the radar sensors in Home Assistant."""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass
import json
from pathlib import Path
import re
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, STATE_ON, STATE_UNAVAILABLE, STATE_UNKNOWN, UnitOfLength
from homeassistant.core import HomeAssistant, State, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.util.unit_conversion import DistanceConverter

from .geometry import Pt

CONTROLS = ("number", "switch", "select", "light", "button")


def load_profiles() -> list[dict[str, Any]]:
    """Read what every supported model offers. Blocking."""
    return [json.loads(p.read_text("utf-8")) for p in sorted((Path(__file__).parent / "profiles").glob("*.json"))]


def _slug(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")


def _unique_id_tail(unique_id: str) -> str:
    """ESPHome uses "<mac>-<type>-<object_id>", and "<mac>/<device>/<type>/<name>" in newer versions."""
    return _slug(unique_id.rsplit("/", 1)[1] if "/" in unique_id else re.sub(r"^[^-]*-[^-]*-", "", unique_id))


def _is_used(key: str, definition: dict[str, Any]) -> bool:
    match definition["category"]:
        case "tracking":
            return definition.get("property") in ("x", "y")
        case "setting":
            return not (definition.get("group") or "").startswith("Firmware")
        case "zone":
            return False
    return key == "presence"


@dataclass(frozen=True)
class Sensor:
    """A device that reports where people are."""

    id: str
    name: str
    area: str | None
    model: str
    firmware: str | None
    fov: float
    range: float
    targets: int
    entities: dict[str, str]
    disabled: list[str]
    settings: list[dict[str, Any]]

    def as_dict(self) -> dict[str, Any]:
        """Return what the editor needs."""
        return {
            "id": self.id,
            "name": self.name,
            "area": self.area,
            "model": self.model,
            "firmware": self.firmware,
            "fovDeg": self.fov,
            "maxRangeMm": self.range,
            "targets": self.targets,
            "entities": self.entities,
            "disabled": self.disabled,
            "settings": self.settings,
        }


def by_firmware_name(entries: Iterable[er.RegistryEntry]) -> dict[str, er.RegistryEntry]:
    """Return entities by the name they have in the firmware, which stays the same when someone renames them."""
    result: dict[str, er.RegistryEntry] = {}
    for entry in entries:
        result[f"{entry.domain}.{_unique_id_tail(entry.unique_id)}"] = entry
        if entry.original_name:
            result[f"{entry.domain}.{_slug(entry.original_name)}"] = entry
    return result


def _match(profile: dict[str, Any], by_name: dict[str, er.RegistryEntry]) -> tuple[dict[str, str], list[str]]:
    entities: dict[str, str] = {}
    disabled: list[str] = []
    for key, definition in profile["entities"].items():
        if not _is_used(key, definition):
            continue
        if entry := by_name.get(definition["template"].replace("${name}_", "")):
            if entry.disabled_by:
                disabled.append(key)
            else:
                entities[key] = entry.entity_id
    return entities, disabled


@callback
def find_sensors(hass: HomeAssistant, profiles: list[dict[str, Any]]) -> dict[str, Sensor]:
    """Return the sensors by device id.

    They are recognised by what they offer (target positions) and not by brand, so self-built boards work too.
    """
    entity_registry, areas = er.async_get(hass), ar.async_get(hass)
    found: dict[str, Sensor] = {}
    for device in list(dr.async_get(hass).devices):
        if device.disabled_by:
            continue
        entries = er.async_entries_for_device(entity_registry, device.id, include_disabled_entities=True)
        # Cheap test first: most devices are something else.
        if not any(e.domain == "sensor" and "arget" in f"{e.original_name}{e.unique_id}" for e in entries):
            continue
        by_name = by_firmware_name(entries)
        matches = [(profile, *_match(profile, by_name)) for profile in profiles]
        matches = [m for m in matches if "target1X" in m[1] and "target1Y" in m[1]]
        if not matches:
            continue
        profile, entities, disabled = max(matches, key=lambda m: len(m[1]))
        limits = profile["limits"]
        area = areas.async_get_area(device.area_id) if device.area_id else None
        found[device.id] = Sensor(
            id=device.id,
            name=device.name_by_user or device.name or "Sensor",
            area=area.name if area else None,
            model=device.model or profile["label"],
            firmware=device.sw_version,
            fov=limits.get("fieldOfViewDegrees", 120),
            range=limits.get("maxRangeMeters", 6) * 1000,
            targets=limits.get("maxTargets", 3),
            entities=entities,
            disabled=disabled,
            settings=[
                {
                    "key": key,
                    "label": d.get("label", key),
                    "group": d.get("group", "Other"),
                    "control": d["controlType"],
                    "description": d.get("description"),
                }
                for key, d in profile["entities"].items()
                if d["category"] == "setting" and key in entities and d.get("controlType") in CONTROLS
            ],
        )
    return found


def number(state: State | None) -> float | None:
    """Return the state as a number, or None when it is not one."""
    try:
        return float(state.state) if state else None
    except ValueError:
        return None


def millimetres(state: State | None) -> float | None:
    """Return a length in millimetres, whatever unit someone chose for the entity."""
    if state is None or (value := number(state)) is None:
        return None
    unit = state.attributes.get(ATTR_UNIT_OF_MEASUREMENT)
    if unit not in DistanceConverter.VALID_UNITS:
        return value
    return DistanceConverter.convert(value, unit, UnitOfLength.MILLIMETERS)


def action_for(state: State | None, value: Any) -> tuple[str, dict[str, Any]] | None:
    """Return the action that gives a setting this value, or None when it has it already or cannot get it now."""
    if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        return None
    match state.domain:
        case "select" if value != state.state and value in state.attributes.get("options", ()):
            return "select_option", {"option": value}
        case "switch" if isinstance(value, bool) and value != (state.state == STATE_ON):
            return "turn_on" if value else "turn_off", {}
        case "number" if isinstance(value, int | float) and not isinstance(value, bool):
            value = max(state.attributes.get("min", value), min(state.attributes.get("max", value), value))
            now = number(state)
            if now is None or abs(now - value) > state.attributes.get("step", 1) / 2:
                return "set_value", {"value": value}
    return None


@callback
def installation_angle(hass: HomeAssistant, sensor: Sensor) -> float | None:
    """Return how far the firmware turns its coordinates, or None when nobody can tell."""
    if entity_id := sensor.entities.get("installationAngle"):
        return number(hass.states.get(entity_id))
    return None if "installationAngle" in sensor.disabled else 0


@callback
def is_online(hass: HomeAssistant, sensor: Sensor) -> bool:
    """Tell if a sensor reports anything right now."""
    state = hass.states.get(sensor.entities.get("presence") or sensor.entities["target1X"])
    return state is not None and state.state != STATE_UNAVAILABLE and installation_angle(hass, sensor) is not None


@callback
def targets(hass: HomeAssistant, sensor: Sensor) -> list[tuple[int, Pt]]:
    """Return the number and position of every target, in the coordinates of the sensor."""
    result: list[tuple[int, Pt]] = []
    for n in range(1, sensor.targets + 1):
        ids = [sensor.entities.get(f"target{n}{part}") for part in ("X", "Y")]
        x, y = (millimetres(hass.states.get(i)) if i else None for i in ids)
        # The firmware reports 0, 0 for nobody. Its "active" entity is always off at some tracking levels.
        if x is None or y is None or (x == 0 and y == 0):
            continue
        result.append((n, (x, y)))
    return result
