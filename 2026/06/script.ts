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
