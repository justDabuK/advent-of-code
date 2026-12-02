const PATTERN = "roygbv";

function getCurrentCharacter(stepCounter: number): string {
  return PATTERN[stepCounter % PATTERN.length];
}

export function part1(input: string): number {
  const waypointCharacterList = input.split("");
  let stepCounter = 0;

  while (waypointCharacterList.length > 0) {
    stepCounter++;
    if (getCurrentCharacter(stepCounter) === waypointCharacterList[0]) {
      waypointCharacterList.shift();
    }
  }

  return stepCounter;
}

// pattern read backwards from "r": repeats cost 6, each switch one step back costs 5 (the max)
const PART2_WEIGHT: Record<string, number> = { r: 6, v: 5, b: 4, g: 3, y: 2, o: 1 };

export function part2(input: string): number {
  const rearrangedInput = input
    .split("")
    .sort((a, b) => PART2_WEIGHT[b] - PART2_WEIGHT[a])
    .join("");
  return part1(rearrangedInput);
}
