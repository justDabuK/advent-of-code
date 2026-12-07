type Location =
  | { at: number[] }
  | { origin: string; vector: number[] }
  | { between: [string, string] };

// one entry per line: an ID can be described by several statements
function readStatements(lines: string[]): [string, Location][] {
  const statements: [string, Location][] = [];
  for (const line of lines) {
    let m = line.match(/^(\w+) is at (-?\d+),(-?\d+)$/);
    if (m) {
      statements.push([m[1], { at: [Number(m[2]), Number(m[3])] }]);
      continue;
    }
    m = line.match(/^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)$/);
    if (m) {
      statements.push([
        m[1],
        { origin: m[4], vector: [Number(m[2]), Number(m[3])] },
      ]);
      continue;
    }
    m = line.match(/^(\w+) is between (\w+) and (\w+)$/);
    if (m) {
      statements.push([m[1], { between: [m[2], m[3]] }]);
      continue;
    }
    throw new Error(`unknown line: ${line}`);
  }
  return statements;
}

export function part1(lines: string[]): number[] {
  // later statements win; fine for part 1, whose answer got accepted
  const locations = new Map(readStatements(lines));
  const resolved = new Map<string, number[]>();

  const resolve = (id: string): number[] => {
    const cached = resolved.get(id);
    if (cached) return cached;
    const location = locations.get(id);
    if (!location) throw new Error(`unknown location: ${id}`);
    let position: number[];
    if ("at" in location) {
      position = location.at;
    } else if ("origin" in location) {
      const [x, y] = resolve(location.origin);
      position = [x + location.vector[0], y + location.vector[1]];
    } else {
      const [ax, ay] = resolve(location.between[0]);
      const [bx, by] = resolve(location.between[1]);
      position = [(ax + bx) / 2, (ay + by) / 2];
    }
    resolved.set(id, position);
    return position;
  };

  return resolve("SHOVEL");
}

// one linear equation for one axis: sum of coefficient * coordinate(ID) = value
interface Row {
  coeffs: Map<string, number>;
  value: number;
}

const EPSILON = 1e-9;

function readEquations(lines: string[], axis: 0 | 1): Row[] {
  return readStatements(lines).map(([id, location]) => {
    if ("at" in location) {
      return { coeffs: new Map([[id, 1]]), value: location.at[axis] };
    }
    if ("origin" in location) {
      // id = origin + vector  =>  id - origin = vector
      return {
        coeffs: new Map([
          [id, 1],
          [location.origin, -1],
        ]),
        value: location.vector[axis],
      };
    }
    // id = (a + b) / 2  =>  2 id - a - b = 0
    const coeffs = new Map([[id, 2]]);
    for (const anchor of location.between)
      coeffs.set(anchor, (coeffs.get(anchor) ?? 0) - 1);
    return { coeffs, value: 0 };
  });
}

// target += factor * source, dropping coefficients that cancel out to 0
function addScaled(target: Row, source: Row, factor: number) {
  for (const [id, coeff] of source.coeffs) {
    const sum = (target.coeffs.get(id) ?? 0) + factor * coeff;
    if (Math.abs(sum) < EPSILON) target.coeffs.delete(id);
    else target.coeffs.set(id, sum);
  }
  target.value += factor * source.value;
}

// Gauss-Jordan elimination: returns for each pivot ID the one row that still contains it,
// normalized to coefficient 1. Invariant: no row contains the pivot ID of another row.
function gaussianEliminate(rows: Row[]): Map<string, Row> {
  const pivots = new Map<string, Row>();
  for (const row of rows) {
    // substitute every already known pivot into the new row
    for (const id of [...row.coeffs.keys()]) {
      const pivotRow = pivots.get(id);
      const coeff = row.coeffs.get(id);
      if (pivotRow && coeff) addScaled(row, pivotRow, -coeff);
    }
    if (row.coeffs.size === 0) {
      // redundant statement: 0 = value must hold, otherwise the input contradicts itself
      if (Math.abs(row.value) > 1e-6)
        throw new Error(`contradiction: 0 = ${row.value}`);
      continue;
    }
    // pivot on the largest coefficient (keeps float errors small), scale it to 1
    const [pivot, pivotCoeff] = [...row.coeffs].reduce((a, b) =>
      Math.abs(b[1]) > Math.abs(a[1]) ? b : a,
    );
    for (const [id, coeff] of row.coeffs)
      row.coeffs.set(id, coeff / pivotCoeff);
    row.value /= pivotCoeff;
    // remove the new pivot from all older rows
    for (const other of pivots.values()) {
      const coeff = other.coeffs.get(pivot);
      if (coeff) addScaled(other, row, -coeff);
    }
    pivots.set(pivot, row);
  }
  return pivots;
}

export function part2(lines: string[], target = "X"): number[] {
  return ([0, 1] as const).map((axis) => {
    const row = gaussianEliminate(readEquations(lines, axis)).get(target);
    // any other ID left in the row means target is only known relative to it
    if (!row || row.coeffs.size !== 1)
      throw new Error(`${target} is not determined`);
    const rounded = Math.round(row.value);
    if (Math.abs(row.value - rounded) > 1e-6)
      throw new Error(`${target} is not an integer: ${row.value}`);
    return rounded;
  });
}
