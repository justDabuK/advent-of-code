import { describe, expect, test } from "vitest";
import { applyInstruction, part1, part2 } from "./script";

describe("2026/05", () => {
  // examples from the puzzle text
  test.each([
    [0, "[3]", 3],
    [3, "[3]", 33],
    [0, "[*11]", 0],
    [123, "[*11]", 1353],
    [118, "[/7]", 16],
    [16, "[/7]", 2],
    [101, "[1->8]", 808],
    [0, "[0->8]", 8],
    [123, "[oct]", 173],
    [173, "[oct]", 255],
    [26, "[bksp]", 2],
    [2, "[bksp]", 0],
    [0, "[bksp]", 0],
  ])("applyInstruction(%s, %s) -> %s", (value, instruction, expected) => {
    expect(applyInstruction(value, instruction)).toBe(expected);
  });

  test.each([
    ["[9] [*9] [/2] [1->9] [oct] [bksp]", 4268],
    ["[oct] [bksp] [6] [*9] [1->9] [/3] [*7] [0->9] [3]", 23055],
  ])("part1: %s -> %s", (input, expected) => {
    expect(part1(input.split(/\s+/))).toBe(expected);
  });

  test("applyInstruction keeps the value when the result exceeds maxDigits", () => {
    expect(applyInstruction(9999, "[*9]", 4)).toBe(9999);
    expect(applyInstruction(999, "[9]", 4)).toBe(9999);
  });

  test.each([
    ["[9] [*9] [/2] [1->9] [oct] [bksp]", 35332647],
    ["[oct] [bksp] [6] [*9] [1->9] [/3] [*7] [0->9] [3]", 38595490],
  ])("part2: %s -> %s", (input, expected) => {
    expect(part2(input.split(/\s+/))).toBe(expected);
  });
});
