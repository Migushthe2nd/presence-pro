"""An invented home with radar sensors that make the mistakes real ones make."""

from __future__ import annotations

from dataclasses import dataclass, field
import math
import random

type Pt = tuple[float, float]


def _rect(x: float, y: float, w: float, h: float) -> list[dict[str, float]]:
    return [{"x": a, "y": b} for a, b in ((x, y), (x + w, y), (x + w, y + h), (x, y + h))]


def _door(door_id: str, segment: int, position: float, width: float = 900, style: str = "single") -> dict:
    return {
        "id": door_id, "segment": segment, "position": position, "width": width,
        "style": style, "swing": "in", "hinge": "left",
    }  # fmt: skip


@dataclass
class Sensor:
    """A radar on the wall."""

    slug: str
    name: str
    x: float
    y: float
    rotation: float
    installation_angle: float = 0
    range: float = 6000
    online: bool = True


@dataclass
class World:
    """People, and what every sensor makes of them."""

    people: list[Pt] = field(default_factory=list)
    noise: float = 40
    seed: int = 1

    def __post_init__(self) -> None:
        """Hang up the sensors."""
        self.random = random.Random(self.seed)
        self.sensors = {
            s.slug: s
            for s in (
                Sensor("living_room_sensor", "Living Room Sensor", 100, 100, -45, installation_angle=45),
                Sensor("sofa_sensor", "Sofa Sensor", 4900, 3900, 135),
                Sensor("kitchen_sensor", "Kitchen Sensor", 8900, 100, 45),
                # On the wall it shares with the living room, so it also sees people there, mirrored into the hall.
                Sensor("hallway_sensor", "Hallway Sensor", 4600, 4000, 0),
            )
        }

    def targets(self, slug: str) -> list[tuple[int, int]]:
        """Return what a sensor reports: up to three targets in its own coordinates, in whole millimetres."""
        sensor = self.sensors[slug]
        found: list[tuple[int, int]] = []
        for person in self.people:
            dx, dy = person[0] - sensor.x, person[1] - sensor.y
            away = math.hypot(dx, dy)
            # 0 is straight ahead, clockwise on the map is positive.
            angle = math.degrees(math.atan2(-dx, dy)) - sensor.rotation
            angle = (angle + 180) % 360 - 180
            if away > sensor.range:
                continue
            if abs(angle) <= 60:
                # Too wide at the edge of its view.
                angle += math.copysign(max(0, abs(angle) - 30) * 0.3, angle)
            elif away < 3500:
                # Seen through its back or side. The antennas only measure the sine, which wraps around near the sides.
                sine = math.sin(math.radians(angle))
                if abs(sine) > 0.7:
                    sine -= math.copysign(1.7, sine)
                angle = math.degrees(math.asin(max(-0.9, min(0.9, sine + self.random.gauss(0, 0.05)))))
            else:
                continue
            away += self.random.gauss(0, self.noise)
            turned = math.radians(angle - sensor.installation_angle)
            found.append((round(-math.sin(turned) * away), round(math.cos(turned) * away)))
        return found[:3]


def plan(ids: dict[str, str] | None = None) -> dict:
    """Return the floor plan of this home. `ids` gives the device id per sensor."""
    ids = ids or {}
    return {
        "version": 2,
        "floors": [
            {
                "id": "ground",
                "name": "Ground floor",
                "rooms": [
                    {"id": "living", "name": "Living room", "points": _rect(0, 0, 5000, 4000), "material": "wood-oak",
                     "doors": [_door("d1", 2, 0.84), _door("d2", 1, 0.4, 1200, "opening")]},
                    {"id": "kitchen", "name": "Kitchen", "points": _rect(5000, 0, 4000, 4000), "material": "tile",
                     "doors": [_door("d3", 2, 0.5)]},
                    {"id": "hall", "name": "Hallway", "points": _rect(0, 4000, 9000, 1500), "doors": [_door("d4", 1, 0.5)]},
                ],
                "furniture": [
                    {"id": "sofa", "typeId": "sofa-3seat", "x": 1450, "y": 2600, "width": 2200, "depth": 900, "rotation": 0},
                ],
                "sensors": [
                    {"id": ids.get(s.slug, s.slug), "x": s.x, "y": s.y, "rotation": s.rotation}
                    for s in World().sensors.values()
                ],
                "zones": [
                    {"id": "sofa-zone", "name": "Sofa", "type": "regular", "points": _rect(300, 1900, 2400, 1500)},
                    {"id": "stove", "name": "Stove", "type": "regular", "points": _rect(7600, 300, 1300, 1400)},
                    {"id": "fan", "name": "Fan", "type": "exclusion", "points": _rect(3900, 100, 900, 700)},
                ],
            }
        ],
    }  # fmt: skip


# Loops people walk, at their own speed in millimetres per second.
WALKS: list[tuple[float, list[Pt]]] = [
    (900, [(1500, 2400), (3300, 1500), (4500, 1700), (6200, 1700), (8000, 1000), (7000, 3300), (7000, 4700), (2500, 4900),
           (900, 4800), (800, 3300), (1500, 2400), (1500, 2500)]),
    (150, [(1400, 2500), (1700, 2600), (1500, 2700)]),
]  # fmt: skip


def along(speed: float, path: list[Pt], seconds: float) -> Pt:
    """Return where someone on a loop is after some time."""
    legs = [(path[i], path[(i + 1) % len(path)]) for i in range(len(path))]
    lengths = [math.dist(a, b) for a, b in legs]
    left = speed * seconds % sum(lengths)
    for (a, b), length in zip(legs, lengths, strict=True):
        if left < length:
            return (a[0] + (b[0] - a[0]) * left / length, a[1] + (b[1] - a[1]) * left / length)
        left -= length
    return path[0]
