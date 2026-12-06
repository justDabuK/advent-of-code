import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { part1, part2 } from "./script";

function readLines(file: string): string[] {
  return readFileSync(join(__dirname, file), "utf8").trimEnd().split("\n");
}

describe("2026/04", () => {
  test("part1 test-input.txt -> 16", () => {
    expect(part1(readLines("test-input.txt"))).toBe(16);
  });

  test("part1 input.txt -> 8144", () => {
    expect(part1(readLines("input.txt"))).toBe(8144);
  });

  test("part2 test-input-part2.txt -> 16", () => {
    expect(part2(readLines("test-input-part2.txt"))).toBe(16);
  });

  test("part2 input.txt -> 1932", () => {
    expect(part2(readLines("input.txt"))).toBe(1932);
  });
});
