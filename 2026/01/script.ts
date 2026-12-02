import { readFileSync } from "fs";


function getData(fileName: string): Record<string, number> {
  const file = readFileSync(fileName, "utf-8");

  const idCounts: Record<string, number> = {};

  file.split(/\r?\n/).forEach((line: string) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) {
      console.log("reached the end");
    } else {
      idCounts[trimmedLine] = (idCounts[trimmedLine] ?? 0) + 1;
    }
  });

  return idCounts;
}

function part1() {
  console.group("Part 1");
  const idCounts = getData("./input.txt");

  console.log(idCounts);

  const mostOftenOccuringNumbers = Object.entries(idCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => id);
  console.log(mostOftenOccuringNumbers);

  const result = mostOftenOccuringNumbers
    .map(Number)
    .reduce((product, n) => product * n, 1);
  console.log(result);
  console.groupEnd();
}

function part2() {
  console.group("Part 2");
  const idCounts = getData("./input.txt");

  console.log(idCounts);

  const mostOftenOccuringNumbers = Object.entries(idCounts)
    .sort(([, a], [, b]) => a - b)
    .slice(0, 3)
    .map(([id]) => id);
  console.log(mostOftenOccuringNumbers);

  const result = mostOftenOccuringNumbers
    .map(Number)
    .reduce((product, n) => product * n, 1);
  console.log(result);
  console.groupEnd();
}

part2();
