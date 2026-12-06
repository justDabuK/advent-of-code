// every p-th character (one "group") must be the same letter, ignoring '?'
function isPeriod(line: string, p: number): boolean {
  for (let group = 0; group < p; group++) {
    let characterOfInterest = "?";
    for (let i = group; i < line.length; i += p) {
      const candidate = line[i];
      if (candidate === "?") continue;
      if (characterOfInterest === "?") characterOfInterest = candidate;
      else if (characterOfInterest !== candidate) return false;
    }
  }
  return true;
}

// terminates at the latest at p = line.length (every group has one index)
export function getSmallestPeriod(line: string): number {
  let p = 1;
  while (!isPeriod(line, p)) p++;
  return p;
}

export function part1(lines: string[]): number {
  return lines.reduce((sum, line) => sum + getSmallestPeriod(line), 0);
}

export function part2(lines: string[]): number {
  return getSmallestPeriod(lines.map((line) => line.trim()).join(""));
}
