// O(n)
console.log(
  "sum of max voltages:",
  Deno.readTextFileSync("day-03-q1-input.txt").split("\r\n").reduce(
    (sum, s) => {
      let a = -Infinity, b = -Infinity, ai;
      for (let i = 0; i < s.length - 1; ++i) {
        if (+s[i] > a) {
          a = +s[i];
          ai = i;
        }
      }
      for (let i = ai + 1; i < s.length; ++i) if (+s[i] > b) b = +s[i];

      return sum + 10 * a + b;
    },
    0,
  ),
);
