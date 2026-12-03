import { readFileSync } from "node:fs";

export function readMap(path: string): string[][] {
  return readFileSync(path, "utf8")
    .trimEnd()
    .split("\n")
    .map((line) => line.split(""));
}

const TREE = "#";

export function part1(map: string[][]): number {
  let squareCount = 0;
  const maxEdgeLength = Math.min(map.length, map[0].length);

  // (x, y) is always the top-left corner, so every square is counted exactly once
  for (let edgeLength = 1; edgeLength < maxEdgeLength; edgeLength++) {
    for (let x = 0; x + edgeLength < map.length; x++) {
      for (let y = 0; y + edgeLength < map[x].length; y++) {
        if (
          map[x][y] === TREE &&
          map[x + edgeLength][y] === TREE &&
          map[x][y + edgeLength] === TREE &&
          map[x + edgeLength][y + edgeLength] === TREE
        ) {
          squareCount++;
        }
      }
    }
  }

  return squareCount;
}

function isTree(map: string[][], x: number, y: number): boolean {
  return map[x]?.[y] === TREE; // out of bounds -> undefined -> no tree
}

export function part2(map: string[][]): number {
  let squareCount = 0;
  const maxDelta = Math.max(map.length, map[0].length);

  for (let x = 0; x < map.length; x++) {
    for (let y = 0; y < map[x].length; y++) {
      if (!isTree(map, x, y)) continue;

      // edge (dx, dy) from (x, y); the next edge is the same vector turned 90° -> (-dy, dx).
      // dx >= 1, dy >= 0 covers [0°, 90°): each square has exactly one edge in that range
      for (let dx = 1; dx < maxDelta; dx++) {
        for (let dy = 0; dy < maxDelta; dy++) {
          if (
            isTree(map, x + dx, y + dy) &&
            isTree(map, x + dx - dy, y + dy + dx) &&
            isTree(map, x - dy, y + dx)
          ) {
            squareCount++;
          }
        }
      }
    }
  }

  return squareCount;
}
