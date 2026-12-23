"""Following people through a simulated home."""

from collections.abc import Callable
import itertools
import random

from presence_sim.world import Pt, World, plan
import pytest

from custom_components.presence_pro.geometry import distance, rotate
from custom_components.presence_pro.plan import parse_plan
from custom_components.presence_pro.tracker import FloorMap, Reading, Tracker

STEP = 0.2


class Run:
    """A tracker that watches the simulated home."""

    def __init__(self, change: Callable[[dict], None] = lambda floor: None, seed: int = 1) -> None:
        self.world = World(seed=seed)
        floor = parse_plan(plan())["floors"][0]
        change(floor)
        self.tracker = Tracker(FloorMap(floor))
        self.now = 1000.0
        self.log: list[dict[str, int]] = []

    def readings(self) -> list[Reading]:
        result = []
        for slug, sensor in self.world.sensors.items():
            if sensor.online:
                for n, (x, y) in enumerate(self.world.targets(slug)):
                    dx, dy = rotate((x, y), sensor.rotation + sensor.installation_angle)
                    result.append(Reading(slug, n + 1, (sensor.x + dx, sensor.y + dy)))
        return result

    def wait(self, seconds: float, *people: Pt) -> dict[str, int]:
        """Let people stand still for a while."""
        self.world.people = list(people)
        for _ in range(round(seconds / STEP)):
            self.now += STEP
            self.tracker.update(self.now, self.readings())
            self.log.append(self.tracker.counts)
        return self.tracker.counts

    def walk(self, *path: Pt, speed: float = 1000, others: tuple[Pt, ...] = ()) -> dict[str, int]:
        """Walk along a path."""
        for a, b in itertools.pairwise(path):
            steps = max(1, round(distance(a, b) / speed / STEP))
            for i in range(1, steps + 1):
                at = (a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps)
                self.wait(STEP, at, *others)
        return self.tracker.counts

    def seconds(self, area: str, count: int = 1) -> float:
        """How long an area had at least this many people."""
        return sum(STEP for counts in self.log if counts[area] >= count)


def occupied(counts: dict[str, int]) -> dict[str, int]:
    return {area: n for area, n in counts.items() if n}


@pytest.mark.parametrize("seed", range(5))
def test_two_sensors_see_one_person(seed: int) -> None:
    run = Run(seed=seed)
    assert occupied(run.wait(5, (2500, 1300))) == {"living": 1}
    assert len(run.tracker.people) == 1
    [person] = run.tracker.people.values()
    assert len(person.direct(run.now)) == 2
    assert distance(person.at, (2500, 1300)) < 400
    assert run.seconds("living", 2) == 0


@pytest.mark.parametrize("seed", range(5))
def test_walk_through_the_home_is_one_person(seed: int) -> None:
    run = Run(seed=seed)
    run.walk(
        (1500, 2500), (4200, 2300), (4500, 1600), (6500, 1600), (7000, 3000), (7000, 4700), (2000, 4800), speed=900
    )
    assert occupied(run.wait(16, (2000, 4800))) == {"hall": 1}
    # Both rooms count for a moment after someone walked from one to the other, but never two people in one room.
    assert all(run.seconds(room, 2) < 1 for room in ("living", "kitchen", "hall"))


def test_two_people_stay_two() -> None:
    run = Run()
    assert occupied(run.wait(5, (1500, 2600), (3600, 1400))) == {"living": 2, "sofa-zone": 1}
    assert occupied(run.wait(20, (1500, 2600))) == {"living": 1, "sofa-zone": 1}


@pytest.mark.parametrize("seed", range(5))
def test_person_behind_a_sensor_is_not_in_front_of_it(seed: int) -> None:
    run = Run(seed=seed)
    # Close to the wall with the hallway sensor, which sees them through it.
    run.wait(10, (3400, 2700))
    assert run.world.targets("hallway_sensor")
    run.walk((3400, 2700), (3000, 2000), (3900, 2900), (2800, 3000), speed=600)
    assert run.seconds("hall") == 0
    assert run.tracker.ghosts
    assert run.seconds("living", 2) == 0


@pytest.mark.parametrize("seed", range(5))
def test_ghosts_of_two_sensors_do_not_confirm_each_other(seed: int) -> None:
    run = Run(seed=seed)
    # Behind both the hallway sensor and the sofa sensor, which put them in the hallway.
    run.wait(20, (7000, 3000))
    assert run.world.targets("hallway_sensor")
    assert run.world.targets("sofa_sensor")
    assert occupied(run.tracker.counts) == {"kitchen": 1}
    assert run.seconds("hall") == 0


def test_ghosts_are_recognised_by_their_direction() -> None:
    """Someone just as far away, but not where the ghost would be, is a real person."""
    run = Run()
    asleep = (3000, 2700)
    run.wait(20, asleep)
    away = distance(asleep, (4600, 4000))
    guest = (4600 + (away**2 - 900**2) ** 0.5 * -0.2, 4900)
    run.walk((8800, 4800), (5500, 4900), guest, others=(asleep,))
    for _ in range(4):
        assert occupied(run.wait(30, asleep, guest)) == {"living": 1, "hall": 1}


@pytest.mark.parametrize("seed", range(5))
def test_found_again_between_two_sensors(seed: int) -> None:
    """Both sensors on the wall see this spot, one of them mirrored. That must not cancel out."""
    run = Run(seed=seed)
    run.walk((8800, 4800), (4600, 5300), speed=900)
    run.wait(2.2)
    assert occupied(run.wait(60, (4600, 5300))) == {"hall": 1}
    assert occupied(Run(seed=seed).wait(3, (4600, 5300))) == {"hall": 1}


def test_random_situations() -> None:
    """One or two people anywhere, from a cold start and after the sensors lost them."""
    wrong = []
    for seed in range(40):
        rnd = random.Random(seed)
        run = Run(seed=seed)
        spots = [(rnd.uniform(200, 8800), y) for y in rnd.sample([rnd.uniform(1200, 3700), rnd.uniform(4300, 5300)], 2)]
        spots = [p for p in spots if abs(p[0] - 5000) > 300]
        rooms = {run.tracker.floor.room_at(p) for p in spots}
        for quiet in (0, 2.2):
            run.wait(quiet)
            counts = run.wait(25, *spots)
            if {r for r in run.tracker.floor.rooms if counts[r]} != rooms:
                wrong.append((seed, quiet, spots))
    # A coincidence can fool it for a while: the ghost of each person landing right next to the other one.
    assert len(wrong) <= 1, wrong


def test_small_room_inside_a_large_one() -> None:
    def add_pantry(floor: dict) -> None:
        points = [{"x": x, "y": y} for x, y in ((7000, 1500), (9000, 1500), (9000, 4000), (7000, 4000))]
        floor["rooms"].append({"id": "pantry", "name": "Pantry", "points": points, "doors": [], "offDelay": 15})

    assert occupied(Run(add_pantry).wait(5, (8000, 2500))) == {"pantry": 1}


def test_real_person_next_to_a_ghost_counts() -> None:
    run = Run()
    run.wait(5, (3400, 2700))
    counts = run.walk((8800, 4800), (5500, 4800), speed=900, others=((3400, 2700),))
    assert occupied(counts) == {"living": 1, "hall": 1}
    # Walks on past the point where they are just as far from the sensor as the one in the living room.
    counts = run.walk((5500, 4800), (2500, 4800), speed=900, others=((3400, 2700),))
    assert occupied(counts) == {"living": 1, "hall": 1}


def test_ghost_without_the_real_person_first() -> None:
    """The sensor that sees them properly comes back later than the one that sees the ghost."""
    run = Run()
    run.world.sensors["living_room_sensor"].online = run.world.sensors["sofa_sensor"].online = False
    assert occupied(run.wait(3, (3400, 2700))) == {"hall": 1}
    run.world.sensors["living_room_sensor"].online = run.world.sensors["sofa_sensor"].online = True
    run.wait(1.6, (3400, 2700))
    assert occupied(run.wait(3, (3400, 2700))) == {"living": 1}


def test_nobody_walks_through_walls() -> None:
    run = Run(lambda floor: floor["sensors"].pop())
    run.wait(3, (2600, 3800))
    # Radar noise puts them on the other side of the wall for a moment.
    run.wait(1, (2600, 4150))
    assert occupied(run.wait(1, (2600, 3800))) == {"living": 1}
    assert run.seconds("hall") == 0


def test_zone_over_a_wall_only_counts_for_its_room() -> None:
    def over_the_wall(floor: dict) -> None:
        zone = floor["zones"][0]
        zone["points"] = [{"x": x, "y": y} for x, y in ((300, 1900), (2700, 1900), (2700, 4900), (300, 4900))]
        zone["points"][2]["y"] = zone["points"][3]["y"] = 5000

    run = Run(over_the_wall)
    assert occupied(run.wait(5, (6000, 4800))) == {"hall": 1}
    assert occupied(run.walk((6000, 4800), (2600, 4700))) == {"hall": 1}


def test_off_delay_and_leaving() -> None:
    run = Run()
    run.wait(3, (1500, 2600))
    # Lost: may still be there.
    assert occupied(run.wait(14)) == {"living": 1, "sofa-zone": 1}
    assert occupied(run.wait(3)) == {}
    # Found again within the delay: still one person.
    run.wait(3, (1500, 2600))
    run.wait(5)
    run.wait(3, (1600, 2500))
    assert occupied(run.tracker.counts) == {"living": 1, "sofa-zone": 1}
    assert run.seconds("living", 2) == 0
    # Seen walking away: the zone does not wait for the delay.
    run.walk((1600, 2500), (3500, 1500))
    assert occupied(run.wait(3, (3500, 1500))) == {"living": 1}


def test_short_blips_and_exclusions_are_ignored() -> None:
    run = Run()
    run.wait(STEP, (1500, 2600))
    run.wait(5)
    run.wait(10, (4300, 400))
    assert occupied(run.tracker.counts) == {}
    assert run.seconds("living") == 0


def test_exclusion_for_one_sensor_leaves_the_others() -> None:
    def only_sofa(floor: dict) -> None:
        floor["zones"][2]["sensorIds"] = ["sofa_sensor"]

    run = Run(only_sofa)
    assert occupied(run.wait(5, (4300, 400))) == {"living": 1}
    [person] = run.tracker.people.values()
    assert "living_room_sensor" in person.direct(run.now)
    assert "sofa_sensor" not in person.links


def test_frozen_target_is_let_go() -> None:
    run = Run()
    for _ in range(40):
        run.now += STEP
        run.tracker.update(run.now, [Reading("kitchen_sensor", 1, (7000, 2000))])
    assert run.tracker.counts["kitchen"] == 1
    for _ in range(80):
        run.now += STEP
        run.tracker.update(run.now, [Reading("kitchen_sensor", 1, (7000, 2000))])
    assert run.tracker.counts["kitchen"] == 0


def test_far_outside_is_nowhere() -> None:
    run = Run()
    run.now += STEP
    for i in range(20):
        run.now += STEP
        run.tracker.update(run.now, [Reading("hallway_sensor", 1, (4000 + i, 7000))])
    assert occupied(run.tracker.counts) == {}


def test_becomes_idle() -> None:
    run = Run()
    run.wait(3, (1500, 2600))
    assert run.tracker.busy
    run.wait(20)
    assert not run.tracker.busy
