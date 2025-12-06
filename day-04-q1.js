// boolean-to-number
const btn = (x) => x === true ? 1 : 0;

// is ampersand
const isamp = (row, i) => row && row[i] === "@";

// in index bounds
const inbound = (row, i) => row && (i >= 0 && i < row.length);

// 1 if is a roll, 0 if not
const isroll = (row, i) => btn(inbound(row, i) && isamp(row, i));

console.time("execution time");
console.log(
  "accessible rolls:",
  Deno.readTextFileSync("day-04-q1-input.txt").split("\r\n").reduce(
    (grabbableRolls, row, rowIndex, rows) => {
      Array.from(row).forEach((_, colIndex) => {
        const prevRow = rows[rowIndex - 1];
        const nextRow = rows[rowIndex + 1];

        if (
          (isamp(row, colIndex) && (
                isroll(row, colIndex - 1) +
                isroll(row, colIndex + 1) +
                isroll(prevRow, colIndex - 1) +
                isroll(prevRow, colIndex + 1) +
                isroll(prevRow, colIndex + 0) +
                isroll(nextRow, colIndex - 1) +
                isroll(nextRow, colIndex + 1) +
                isroll(nextRow, colIndex + 0)
              ) < 4)
        ) ++grabbableRolls;
      });

      return grabbableRolls;
    },
    0,
  ),
);
console.timeEnd("execution time");
