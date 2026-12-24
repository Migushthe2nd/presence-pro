"""Following people through a simulated home."""

from collections.abc import Callable
import itertools
import random

from presence_sim.world import Pt, World, along, plan
import pytest

from custom_components.presence_pro.geometry import distance, rotate
from custom_components.presence_pro.plan import parse_plan, with_delays
from custom_components.presence_pro.tracker import FloorMap, Reading, Tracker, use_stairs

STEP = 0.2


class Run:
    """A tracker that watches the simulated home."""

    def __init__(self, change: Callable[[dict], None] = lambda floor: None, seed: int = 1) -> None:
        self.world = World(seed=seed)
        floor = with_delays(parse_plan(plan())["floors"][0], {"offDelay": 15, "hold": 120})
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
def test_lost_in_one_room_and_found_in_another_is_one_person_on_the_floor(seed: int) -> None:
    run = Run(seed=seed)
    run.wait(3, (2500, 1300))
    # Nobody sees the way to the kitchen.
    run.wait(3)
    counts = run.wait(2, (7000, 2000))
    assert occupied(counts) == {"living": 1, "kitchen": 1}
    assert run.tracker.total == 1
    run.wait(2, (7000, 2000), (2500, 1300))
    assert run.tracker.total == 2
    # Two people lost, one found again.
    run.wait(3)
    run.wait(2, (2500, 4800))
    assert run.tracker.total == 2
    run.wait(20)
    assert run.tracker.total == 0


@pytest.mark.parametrize("seed", range(5))
@pytest.mark.parametrize("gap", [0.6, 1.0, 1.4])
def test_out_of_sight_between_two_rooms_is_one_person_on_the_floor(seed: int, gap: float) -> None:
    run = Run(seed=seed)
    run.wait(4, (4400, 1600))
    run.wait(gap)
    run.wait(2, (4400 + 1300 * gap, 1600))
    assert run.tracker.total == 1


@pytest.mark.parametrize("seed", range(5))
def test_two_people_who_are_both_lost_for_a_moment_stay_two(seed: int) -> None:
    living, kitchen = (2500, 1300), (7000, 2000)
    run = Run(seed=seed)
    run.wait(4, living, kitchen)
    run.wait(3, kitchen)
    run.wait(2.2)
    run.wait(1, kitchen)
    assert occupied(run.tracker.counts) == {"living": 1, "kitchen": 1}
    assert run.tracker.total == 2


@pytest.mark.parametrize("seed", range(5))
def test_a_late_sensor_does_not_double_someone_who_walks(seed: int) -> None:
    """Sensors have their own update speed and delay, so one can be where someone was a while ago."""
    run = Run(seed=seed)
    path = [(900, 1000), (3600, 900), (4200, 2000), (3300, 3200), (1200, 3000), (2400, 1800)]
    for step in range(200):
        run.now += STEP
        readings = []
        for slug, late in (("living_room_sensor", 0.1), ("sofa_sensor", 0.9)):
            run.world.people = [along(1200, path, max(0.0, step * STEP - late))]
            readings += [r for r in run.readings() if r.sensor == slug]
        run.tracker.update(run.now, readings)
        run.log.append(run.tracker.counts)
    assert run.seconds("living", 2) == 0


@pytest.mark.parametrize(
    ("seed", "before", "after", "room"),
    [
        # Where someone was is only held by a ghost, which is just as well the ghost of who is really there.
        (1, (7000, 3300), (2400, 4700), "hall"),
        (0, (2100, 2200), (7100, 1900), "kitchen"),
        (4, (6300, 3500), (3400, 3000), "living"),
        # The real reading was taken for a ghost.
        (4, (5800, 1200), (2600, 4400), "hall"),
    ],
)
def test_turning_up_elsewhere_leaves_nobody_behind(seed: int, before: Pt, after: Pt, room: str) -> None:
    run = Run(seed=seed)
    run.wait(3, before)
    counts = run.wait(24, after)
    assert {area for area in ("living", "kitchen", "hall") if counts[area]} == {room}
    assert run.tracker.total == 1


SOFA, KITCHEN, FRONT_DOOR = (2500, 1300), (7000, 2000), (8600, 4750)


@pytest.mark.parametrize("seed", range(5))
def test_someone_who_sits_still_stays_until_they_are_seen_leaving(seed: int) -> None:
    run = Run(seed=seed)
    run.wait(15, SOFA)
    # No sensor sees them any more.
    assert occupied(run.wait(3000)) == {"living": 1}
    assert run.tracker.total == 1
    run.wait(3, (2700, 1500))
    assert occupied(run.wait(600)) == {"living": 1}
    run.walk((2700, 1500), (4500, 1600), (6500, 1600), KITCHEN)
    counts = run.wait(5, KITCHEN)
    assert occupied(counts) == {"kitchen": 1}
    assert run.tracker.total == 1


def test_not_when_they_can_have_left() -> None:
    run = Run()
    # The door to the street, which no sensor watches.
    run.wait(15, FRONT_DOOR)
    assert occupied(run.wait(20)) == {}
    # Walking, and not in one place.
    run = Run()
    run.wait(12, SOFA)
    run.walk(SOFA, (4000, 3000), speed=700)
    assert occupied(run.wait(25)) == {}
    # Switched off.
    run = Run(lambda floor: floor["rooms"][0].update(hold=0))
    run.wait(15, SOFA)
    assert occupied(run.wait(20)) == {}


@pytest.mark.parametrize("seed", range(5))
def test_who_comes_in_while_someone_sits_still(seed: int) -> None:
    run = Run(seed=seed)
    run.wait(15, SOFA)
    run.wait(60)
    # A second person comes in through the front door.
    run.walk(FRONT_DOOR, (7000, 4700), (7000, 2500))
    counts = run.wait(5, KITCHEN)
    assert occupied(counts) == {"living": 1, "kitchen": 1}
    assert run.tracker.total == 2


@pytest.mark.parametrize("seed", range(5))
def test_sat_still_and_turns_up_in_another_room(seed: int) -> None:
    run = Run(seed=seed)
    run.wait(15, SOFA)
    run.wait(60)
    counts = run.wait(5, KITCHEN)
    assert occupied(counts) == {"kitchen": 1}
    assert run.tracker.total == 1


def test_a_changed_plan_forgets_who_sat_still_in_a_room_that_is_gone() -> None:
    run = Run()
    run.wait(15, SOFA)
    run.wait(60)
    before = run.tracker
    floor = with_delays(parse_plan(plan())["floors"][0], {"offDelay": 15, "hold": 120})
    floor["rooms"] = [room for room in floor["rooms"] if room["id"] != "living"]
    run.tracker = Tracker(FloorMap(floor))
    run.tracker.take_over(before)
    assert occupied(run.wait(20)) == {}


def test_sitting_still_survives_a_restart() -> None:
    run = Run()
    run.wait(15, (1500, 2600))
    run.wait(60)
    left = run.tracker.still_there(run.now)
    assert [round(seconds / 60) for _, seconds in left] == [119]
    run.tracker = Tracker(run.tracker.floor)
    run.tracker.restore(run.now, left)
    assert occupied(run.wait(60)) == {"living": 1, "sofa-zone": 1}
    assert occupied(run.wait(119 * 60)) == {}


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


@pytest.mark.parametrize(("wall", "joined"), [(0, True), (100, True), (330, True), (480, True), (600, False)])
def test_door_through_a_thick_wall(wall: int, joined: bool) -> None:
    def room(id: str, x: int, y: int, doors: list[dict]) -> dict:
        points = [{"x": x + dx, "y": y + dy} for dx, dy in ((0, 0), (3000, 0), (3000, 3000), (0, 3000))]
        return {"id": id, "points": points, "doors": doors, "offDelay": 15}

    door = {"segment": 1, "position": 0.8, "width": 900}
    # The third room is next to the second one, and not behind the door.
    rooms = [room("a", 0, 0, [door]), room("b", 3000 + wall, 0, []), room("beside", 3000 + wall, 3100, [])]
    floor = FloorMap({"rooms": rooms, "zones": [], "sensors": []})
    assert floor.near_door((3000, 2400), "a", "b") is joined
    assert not floor.near_door((3000, 2400), "a", "beside")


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


class House:
    """Two floors with stairs between their halls."""

    def __init__(self, seed: int, linked: bool = True) -> None:
        def stairs(door: str, other: str) -> Callable[[dict], None]:
            def add(floor: dict) -> None:
                hall = next(r for r in floor["rooms"] if r["id"] == "hall")
                opening = {"id": door, "segment": 2, "position": 0.49, "width": 900, "stairs": other if linked else None}
                hall["doors"].append(opening)

            return add

        self.floors = [Run(stairs("up", "down"), seed), Run(stairs("down", "up"), seed + 100)]

    def wait(self, seconds: float, down: tuple[Pt, ...] = (), up: tuple[Pt, ...] = ()) -> list[int]:
        for _ in range(round(seconds / STEP)):
            for floor, people in zip(self.floors, (down, up), strict=True):
                floor.wait(STEP, *people)
            use_stairs(floor.tracker for floor in self.floors)
        return [floor.tracker.total for floor in self.floors]

    def climb(self, seconds: float, others: tuple[Pt, ...] = ()) -> list[int]:
        """Walk to the stairs, be out of sight for a while and arrive upstairs."""
        for x, y in ((6200, 4700), (5800, 4700), (5400, 4700), (5000, 4800), (4700, 4900), (4600, 5100), (4600, 5300)):
            self.wait(0.4, (*others, (x, y)))
        self.wait(seconds, others)
        for x, y in ((4600, 5300), (4600, 5100), (4600, 4900)):
            self.wait(0.4, others, ((x, y),))
        return self.wait(0.4, others, ((4500, 4800),))


@pytest.mark.parametrize("seed", range(5))
@pytest.mark.parametrize("seconds", [1, 6, 12])
def test_who_takes_the_stairs_is_on_one_floor(seed: int, seconds: float) -> None:
    assert House(seed).climb(seconds) == [0, 1]
    assert House(seed, linked=False).climb(seconds) == [1, 1]


@pytest.mark.parametrize("seed", range(5))
def test_who_stays_downstairs_is_not_the_one_on_the_stairs(seed: int) -> None:
    assert House(seed).climb(6, others=((2500, 1300),)) == [1, 1]
    # Someone upstairs who was there all along has nothing to do with who is in the hall downstairs.
    house = House(seed)
    house.wait(12, up=((4600, 4900),))
    assert house.wait(8, ((4600, 5000),), ((4600, 4900),)) == [1, 1]


def test_radar_that_repeats_who_went_upstairs() -> None:
    def floor(door: str, other: str) -> Tracker:
        points = [{"x": x, "y": y} for x, y in ((0, 0), (4000, 0), (4000, 4000), (0, 4000))]
        doors = [{"id": door, "segment": 2, "position": 0.5, "width": 900, "stairs": other}]
        rooms = [{"id": "hall", "points": points, "doors": doors, "offDelay": 15, "hold": 120}]
        return Tracker(FloorMap({"rooms": rooms, "zones": [], "sensors": [{"id": "s", "x": 2000, "y": 0, "rotation": 0}]}))

    down, up = floor("up", "down"), floor("down", "up")
    for i in range(300):
        at = (2000.0, min(1000.0 + i * 200, 3700.0))
        down.update(i * STEP, [Reading("s", 1, at)])
        up.update(i * STEP, [Reading("s", 1, (2000.0 + i, 3600.0))] if i > 25 else [])
        use_stairs([down, up])
        if 2 < i < 26:
            assert (down.total, up.total) == (1, 0)
        elif i > 27:
            # The radar downstairs keeps repeating their last place.
            assert (down.total, up.total) == (0, 1)


def test_stairs_only_lead_to_the_other_floor() -> None:
    """What is behind the stairs on the same floor is another room, but not through this opening."""
    house = plan()
    house["floors"][0]["rooms"][2]["doors"].append(
        {"id": "up", "segment": 0, "position": 0.3, "width": 900, "style": "opening", "swing": "in", "hinge": "left"}
    )
    door = house["floors"][0]["rooms"][2]["doors"][-1]
    at = (2700, 4000)
    floor = with_delays(parse_plan(house)["floors"][0], {"offDelay": 15, "hold": 120})
    assert FloorMap(floor).near_door(at, "hall", "living")
    house["floors"].append({"id": "first", "name": "First", "furniture": [], "sensors": [], "zones": [], "rooms": [
        {"id": "landing", "name": "Landing", "points": house["floors"][0]["rooms"][2]["points"],
         "doors": [{**door, "id": "down", "stairs": "up"}]},
    ]})  # fmt: skip
    # Both ends have to agree.
    assert all(d["stairs"] is None for f in parse_plan(house)["floors"] for r in f["rooms"] for d in r["doors"])
    door["stairs"] = "down"
    parsed = parse_plan(house)
    assert parsed["floors"][1]["rooms"][0]["doors"][0]["stairs"] == "up"
    floor = with_delays(parsed["floors"][0], {"offDelay": 15, "hold": 120})
    assert not FloorMap(floor).near_door(at, "hall", "living")
