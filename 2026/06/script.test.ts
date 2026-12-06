import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { part1, part2, readConnections } from "./script";

describe("2026/06", () => {
  test.each([
    ["test-input.txt", 6],
    ["input.txt", 1492],
  ])("part1: %s -> %s", (file, expected) => {
    expect(part1(readConnections(join(__dirname, file)))).toBe(expected);
  });

  test.each([
    ["test-input.txt", 7, [11, 20], [10, 22], [12, 20], [12, 22]],
    ["input.txt", 2026, [47, 30], [29, 59], [56, 35], [46, 48]],
  ] as const)("part2: %s, light %s", (file, target, p1, p2, p3, expected) => {
    expect(
      part2(
        readConnections(join(__dirname, file)),
        target,
        [...p1],
        [...p2],
        [...p3],
      ),
    ).toEqual([...expected]);
  });
});
