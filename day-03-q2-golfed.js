// deno-lint-ignore-file
console.time("execution time");
console.log(
  "solution:",
  Deno.readTextFileSync("day-03-q1-input.txt").split("\r\n").reduce((a, s) => {
    for (var d = new Array(12).fill(-1), m = { "-1": -1 }, i = 0; i < 12; ++i) for (let j = m[i - 1] + 1; j < s.length - 11 + i; ++j) if (+s[j] > d[i]) d[i] = +s[m[i] = j];
    return a + d.reduce((sum, n, i, a) => sum + 10 ** (a.length - 1 - i) * n, 0);
  }, 0));
console.timeEnd("execution time");
