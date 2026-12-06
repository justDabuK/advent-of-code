import { readFileSync } from "node:fs";

export interface Connection {
  from: number;
  to: number[];
}

export function readConnections(path: string): Connection[] {
  return readFileSync(path, "utf8")
    .trimEnd()
    .split("\n")
    .map((line) => {
      const [from, to] = line.trim().split("-");
      return { from: Number(from), to: to.split(",").map(Number) };
    });
}

// the input lists each connection only once, so add both directions
function buildConnectionsById(
  connections: Connection[],
): Map<number, Set<number>> {
  const connectionsById = new Map<number, Set<number>>();
  const connect = (a: number, b: number) => {
    if (!connectionsById.has(a)) connectionsById.set(a, new Set());
    connectionsById.get(a)!.add(b);
  };
  for (const { from, to } of connections) {
    for (const id of to) {
      connect(from, id);
      connect(id, from);
    }
  }
  return connectionsById;
}

export function part1(connections: Connection[]): number {
  const connectionsById = buildConnectionsById(connections);
  const corners = [...connectionsById]
    .filter(([, neighbours]) => neighbours.size === 2)
    .map(([id]) => id);
  if (corners.length !== 4) {
    throw new Error(`expected 4 corners, found ${corners.length}`);
  }

  // one BFS per corner, all advancing one distance step per round
  const visited = corners.map((corner) => new Set([corner]));
  let frontiers = corners.map((corner) => new Set([corner]));

  while (frontiers.every((frontier) => frontier.size > 0)) {
    // same ID in all 4 frontiers in the same round = equally far from all corners
    for (const id of frontiers[0]) {
      if (frontiers.every((frontier) => frontier.has(id))) return id;
    }

    frontiers = frontiers.map((frontier, i) => {
      const next = new Set<number>();
      for (const id of frontier) {
        for (const neighbour of connectionsById.get(id)!) {
          if (!visited[i].has(neighbour)) {
            visited[i].add(neighbour);
            next.add(neighbour);
          }
        }
      }
      return next;
    });
  }

  throw new Error("no light is equally far from all 4 corners");
}

type Point = [number, number];

// distance (number of steps) from `start` to every light
function bfsDistances(
  connectionsById: Map<number, Set<number>>,
  start: number,
): Map<number, number> {
  const distances = new Map([[start, 0]]);
  let ring = [start];
  for (let distance = 1; ring.length > 0; distance++) {
    const next: number[] = [];
    for (const id of ring) {
      for (const neighbour of connectionsById.get(id)!) {
        if (!distances.has(neighbour)) {
          distances.set(neighbour, distance);
          next.push(neighbour);
        }
      }
    }
    ring = next;
  }
  return distances;
}

// grid position [row, col] of every light, with corner A at [0, 0] and corner B at [0, W-1]
function gridPositions(connectionsById: Map<number, Set<number>>) {
  const corners = [...connectionsById]
    .filter(([, neighbours]) => neighbours.size === 2)
    .map(([id]) => id);
  const fromA = bfsDistances(connectionsById, corners[0]);
  // the corner farthest from A is the opposite one; any other corner shares an edge with A
  const opposite = corners.reduce((a, b) =>
    fromA.get(a)! > fromA.get(b)! ? a : b,
  );
  const cornerB = corners.find((c) => c !== corners[0] && c !== opposite)!;
  const fromB = bfsDistances(connectionsById, cornerB);
  const widthMinus1 = fromA.get(cornerB)!;

  return (id: number): Point => {
    const dA = fromA.get(id)!; // = row + col
    const dB = fromB.get(id)!; // = row + (W-1 - col)
    const col = (dA - dB + widthMinus1) / 2;
    return [dA - col, col];
  };
}

const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];

// p1, p2, p3 are the given positions of lights 1, 2 and 3
export function part2(
  connections: Connection[],
  target: number,
  p1: Point,
  p2: Point,
  p3: Point,
): Point {
  const grid = gridPositions(buildConnectionsById(connections));
  const g1 = grid(1);
  const u = minus(grid(2), g1);
  const v = minus(grid(3), g1);
  const w = minus(grid(target), g1);

  // solve w = s*u + t*v for s and t (Cramer's rule), kept as numerator / det to stay exact
  const det = u[0] * v[1] - u[1] * v[0];
  const sNum = w[0] * v[1] - w[1] * v[0];
  const tNum = u[0] * w[1] - u[1] * w[0];

  // the same s and t on the given positions: p = p1 + s*(p2-p1) + t*(p3-p1)
  const pu = minus(p2, p1);
  const pv = minus(p3, p1);
  const result = [0, 1].map(
    (i) => p1[i] + (sNum * pu[i] + tNum * pv[i]) / det,
  ) as Point;
  if (!result.every(Number.isInteger)) {
    throw new Error(`position ${result} is not on whole coordinates`);
  }
  return result;
}
