const double = s => {
  if (s.length % 2 !== 0) return false;
  for (let m = 0, n = Math.ceil(s.length / 2); n < s.length;)
    if (s[m++] !== s[n++]) return false;
  return true;
}

console.log(
  "sum of invalid IDs:",
  Deno.readTextFileSync("day-02-q2-input.txt").split(",").reduce(
    (acc, curr) => {
      const [l, r] = curr.split("-").map(Number);
      for (let i = l; i <= r; ++i) if (double(String(i))) acc += i;
      return acc;
    },
    0,
  ),
);
