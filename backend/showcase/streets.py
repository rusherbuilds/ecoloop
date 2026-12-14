"""Build both the visible blocks and the routable intersections from one plan."""

from collections import defaultdict, deque
import random


def plan(rules):
    width, height = rules["columns"], rules["rows"]
    river, bridges = rules["river"], rules["bridges"]
    zones = rules["landmarks"]
    reserved = set()
    closed = set()
    for zone in zones:
        x, z, w, h = zone["bounds"]
        for i in range(x, x + w):
            for j in range(z, z + h):
                if (
                    (i, j) in reserved
                    or i in river
                    or not (0 <= i < width and 0 <= j < height)
                ):
                    raise ValueError("Invalid landmark placement")
                reserved.add((i, j))
                if j > z:
                    closed.add((i, j, i + 1, j))
                if i > x:
                    closed.add((i, j, i, j + 1))
    roads = []
    for x in range(width + 1):
        for z in range(height + 1):
            if x < width and (x not in river or z in bridges):
                roads.append((x, z, x + 1, z))
            if z < height and not (min(river) < x <= max(river)):
                roads.append((x, z, x, z + 1))
    roads = [r for r in roads if r not in closed]
    # Poisson-like placement with a fixed seed, never neighbouring blocks.
    lots = [
        (x, z)
        for x in range(width)
        for z in range(height)
        if x not in river and (x, z) not in reserved
    ]
    rng = random.Random(rules["seed"])
    rng.shuffle(lots)
    sites = []
    for x, z in lots:
        if all((x - a) ** 2 + (z - b) ** 2 >= 4 for a, b in sites):
            sites.append((x, z))
    if len(sites) < sum(rules["counts"].values()):
        raise ValueError(f"Only {len(sites)} spaced sites fit this city")
    return sites, roads


class Streets:
    def __init__(self, roads):
        self.neighbors = defaultdict(list)
        for x, z, i, j in roads:
            self.neighbors[x, z].append((i, j))
            self.neighbors[i, j].append((x, z))
        self.searches = 0
        self.requests = 0
        self.paths = {}

    def leg(self, start, end):
        self.requests += 1
        key = (start, end)
        if key in self.paths:
            return self.paths[key]
        self.searches += 1
        queue = deque([start])
        parent = {start: None}
        while queue:
            here = queue.popleft()
            if here == end:
                break
            for neighbor in self.neighbors[here]:
                if neighbor not in parent:
                    parent[neighbor] = here
                    queue.append(neighbor)
        if end not in parent:
            raise ValueError("Disconnected city gate")
        path = []
        cursor = end
        while cursor is not None:
            path.append(cursor)
            cursor = parent[cursor]
        self.paths[key] = tuple(reversed(path))
        return self.paths[key]

    def itinerary(self, route):
        gates = [(e["x"], e["z"] + 1) for e in route]
        points = [gates[0]]
        for a, b in zip(gates, gates[1:]):
            points.extend(self.leg(a, b)[1:])
        return points
