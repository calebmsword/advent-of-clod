const cache = {};

// boolean-to-number
const btn = (x) => x === true ? 1 : 0;

// is ampersand
const isamp = (row, i) => row && row[i] === "@";

// in index bounds
const inbound = (row, i) => row && (i >= 0 && i < row.length);

// 1 if is a roll, 0 if not
const isroll = (row, i) => {
  const key = `${row}-${i}`;
  if (cache[key] !== undefined) return cache[key];
  return btn(inbound(row, i) && isamp(row, i));
};

const grabRolls = (grabbableRolls, thisRow, rowIndex, rows) => {
  Array.from(thisRow).forEach((_, colIndex) => {
    const prevRow = rows[rowIndex - 1];
    const nextRow = rows[rowIndex + 1];
    const key = `${thisRow}-${colIndex}`;

    if (
      (cache[key] === undefined && isamp(thisRow, colIndex) && (
            isroll(thisRow, colIndex - 1) +
            isroll(thisRow, colIndex + 1) +
            isroll(prevRow, colIndex - 1) +
            isroll(prevRow, colIndex + 1) +
            isroll(prevRow, colIndex + 0) +
            isroll(nextRow, colIndex - 1) +
            isroll(nextRow, colIndex + 1) +
            isroll(nextRow, colIndex + 0)
          ) < 4)
    ) {
      ++grabbableRolls;
      cache[key] = 0;
    }
  });

  return grabbableRolls;
};

const input = Deno.readTextFileSync("day-04-q1-input.txt").split("\r\n");
let prev = -1;
let curr = 0;

console.time("execution time");
while (prev !== curr) [prev, curr] = [curr, input.reduce(grabRolls, curr)];
console.log("accessible rolls:", curr);
console.timeEnd("execution time");
