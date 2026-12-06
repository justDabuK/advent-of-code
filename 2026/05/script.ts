export function applyInstruction(
  value: number,
  instruction: string,
  maxDigits = Infinity,
): number {
  const result = applyButton(value, instruction);
  return String(result).length > maxDigits ? value : result;
}

function applyButton(value: number, instruction: string): number {
  let match: RegExpMatchArray | null;

  if ((match = instruction.match(/^\[(\d+)\]$/))) {
    return value === 0 ? Number(match[1]) : Number(`${value}${match[1]}`);
  }
  if ((match = instruction.match(/^\[\*(\d+)\]$/))) {
    return value * Number(match[1]);
  }
  if ((match = instruction.match(/^\[\/(\d+)\]$/))) {
    return Math.floor(value / Number(match[1]));
  }
  if ((match = instruction.match(/^\[(\d+)->(\d+)\]$/))) {
    // Number() drops leading zeros, e.g. 109 with [1->0] -> "009" -> 9
    return Number(String(value).replaceAll(match[1], match[2]));
  }
  if (instruction === "[oct]") return Number(value.toString(8));
  if (instruction === "[bksp]") return Math.floor(value / 10);

  throw new Error(`unknown instruction ${instruction}`);
}

const MAX_PRESSES = 3;

export function part1(instructions: string[]): number {
  const reached = new Set<number>([0]);
  // values reachable with exactly `press` presses; each layer is every button applied to the previous one
  let layer = [0];
  for (let press = 1; press <= MAX_PRESSES; press++) {
    layer = layer.flatMap((value) =>
      instructions.map((instruction) => applyInstruction(value, instruction)),
    );
    layer.forEach((value) => reached.add(value));
  }
  return [...reached].reduce((sum, value) => sum + value, 0);
}

const MAX_DIGITS = 4;

export function part2(instructions: string[]): number {
  const reached = new Set<number>([0]);
  // only values found in the last round can lead anywhere new
  let newValues = [0];
  while (newValues.length > 0) {
    const next: number[] = [];
    for (const value of newValues) {
      for (const instruction of instructions) {
        const result = applyInstruction(value, instruction, MAX_DIGITS);
        if (!reached.has(result)) {
          reached.add(result);
          next.push(result);
        }
      }
    }
    newValues = next;
  }
  return [...reached].reduce((sum, value) => sum + value, 0);
}
