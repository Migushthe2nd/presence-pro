"""Plane geometry in millimetres: x to the right, y down, angles in degrees clockwise."""

from __future__ import annotations

from collections.abc import Sequence
import math

type Pt = tuple[float, float]


def distance(a: Pt, b: Pt) -> float:
    """Return the distance between two points."""
    return math.hypot(a[0] - b[0], a[1] - b[1])


def rotate(p: Pt, degrees: float) -> Pt:
    """Turn a point around the origin."""
    rad = math.radians(degrees)
    cos, sin = math.cos(rad), math.sin(rad)
    return (p[0] * cos - p[1] * sin, p[0] * sin + p[1] * cos)


def in_polygon(p: Pt, polygon: Sequence[Pt]) -> bool:
    """Tell if a point lies inside a polygon."""
    inside = False
    j = len(polygon) - 1
    for i, a in enumerate(polygon):
        b = polygon[j]
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]:
            inside = not inside
        j = i
    return inside


def surface(polygon: Sequence[Pt]) -> float:
    """Return the surface of a polygon."""
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(polygon, [*polygon[1:], polygon[0]], strict=True))) / 2


def nearest_on_segment(p: Pt, a: Pt, b: Pt) -> Pt:
    """Return the point of a line segment that is closest to p."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    length2 = dx * dx + dy * dy
    t = 0.0 if length2 == 0 else min(1.0, max(0.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / length2))
    return (a[0] + dx * t, a[1] + dy * t)


def distance_to_polygon(p: Pt, polygon: Sequence[Pt]) -> float:
    """Return how far a point is outside a polygon, 0 when inside."""
    if in_polygon(p, polygon):
        return 0.0
    return min(distance(p, nearest_on_segment(p, polygon[i - 1], polygon[i])) for i in range(len(polygon)))


def sample(polygon: Sequence[Pt], steps: int = 20) -> list[Pt]:
    """Return points spread evenly over a polygon."""
    xs, ys = [p[0] for p in polygon], [p[1] for p in polygon]
    left, top = min(xs), min(ys)
    width, height = max(xs) - left, max(ys) - top
    grid = (
        (left + (i + 0.5) / steps * width, top + (j + 0.5) / steps * height) for i in range(steps) for j in range(steps)
    )
    return [p for p in grid if in_polygon(p, polygon)]
