import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { part1, part2 } from "./script";

function readLines(file: string): string[] {
  return readFileSync(join(__dirname, file), "utf8").trimEnd().split("\n");
}

describe("2026/07", () => {
  test("part1 test-input.txt -> 10185,13797", () => {
    expect(part1(readLines("test-input.txt"))).toEqual([10185, 13797]);
  });

  test("part1 input.txt -> 14615,12431", () => {
    expect(part1(readLines("input.txt"))).toEqual([14615, 12431]);
  });

  test("part2 test-input.txt SHOVEL -> 10185,13797", () => {
    expect(part2(readLines("test-input.txt"), "SHOVEL")).toEqual([
      10185, 13797,
    ]);
  });

  // needs both X statements together, no single statement has only one unknown
  test("part2 test-input-part2.txt -> 8,0", () => {
    expect(part2(readLines("test-input-part2.txt"))).toEqual([8, 0]);
  });

  test("part2 input.txt -> 13231,15187", () => {
    expect(part2(readLines("input.txt"))).toEqual([13231, 15187]);
  });
});
