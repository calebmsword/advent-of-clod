const NUM_DIGITS = 12;

// takes an array of digits 0-9 which represents a base-10 number when read
// left-to-right and converts the array to that number
const numberify = (d) =>
  d.reduce((sum, n, i, a) => sum + 10 ** (a.length - 1 - i) * n, 0);

// perform one instance of the greedy step for the ith digit in the resulting
// voltage.
// That is, find the largest available digit that is right of the previously
// chosen digit that leaves enough room for making a 12-digit number.
const greed = (digits, indices, s, i) => {
  for (
    // start at one index past the previously chosen index, or the beginning if
    // this is the first index chosen
    let j = i === 0 ? 0 : indices[i - 1] + 1;
    // don't go too far, we must have enough digits remaining after the chosen
    // index to create a 12-digit number
    j < (s.length - NUM_DIGITS + 1) + i;
    ++j
  ) {
    if (+s[j] > digits[i]) {
      digits[i] = +s[j];
      indices[i] = j;
    }
  }
};

console.time("execution time");
console.log(
  "sum of max voltages:",
  Deno.readTextFileSync("day-03-q1-input.txt").split("\r\n").reduce(
    (sum, s) => {
      const digits = new Array(NUM_DIGITS).fill(-Infinity);
      const indices = new Array(NUM_DIGITS);

      for (let i = 0; i < NUM_DIGITS; ++i) greed(digits, indices, s, i);

      return sum + numberify(digits);
    },
    0,
  ),
);
console.timeEnd("execution time");
