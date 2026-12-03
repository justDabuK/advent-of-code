import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { part1, part2, readMap } from "./script";

// every "<part>/<n>-square(s)" directory holds maps with exactly n squares
function cases(part: string) {
  const partDir = join(__dirname, part);
  return readdirSync(partDir).flatMap((dir) =>
    readdirSync(join(partDir, dir)).map(
      (file) => [`${part}/${dir}/${file}`, parseInt(dir)] as const,
    ),
  );
}

describe("2026/03", () => {
  test.each(cases("part1"))("%s -> %s", (file, expected) => {
    expect(part1(readMap(join(__dirname, file)))).toBe(expected);
  });

  test.each(cases("part2"))("%s -> %s", (file, expected) => {
    expect(part2(readMap(join(__dirname, file)))).toBe(expected);
  });
});
