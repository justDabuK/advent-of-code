import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { part1, readConnections } from "./script";

describe("2026/06", () => {
  test.each([
    ["test-input.txt", 6],
    ["input.txt", 1492],
  ])("part1: %s -> %s", (file, expected) => {
    expect(part1(readConnections(join(__dirname, file)))).toBe(expected);
  });
});
