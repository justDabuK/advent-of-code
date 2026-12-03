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

export function part2(map: string[][]): number {
  return 0;
}
