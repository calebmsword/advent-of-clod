const divisor = (x, n) => x / n === Math.floor(x / n);

const checkpattern = (s, m, n, l) => {
  for (let L = 0; L < l; ++L) if (s[m + L] !== s[n + L]) return false;
  return true;
}

const badid = (s) => {
  for (let i = 1; i < Math.floor(s.length / 2); ++i) {
    if (!divisor(s.length, i)) continue;

    let success = true;
    for (let j = 0; j < s.length / i; ++j) {
      if (!checkpattern(s, j * i, (j + 1) * i, i)) {
        success = false;
        break;
      }
    }

    if (success) return true;
  }

  return false;
};

console.log(
  "sum of invalid IDs:",
  Deno.readTextFileSync("day-02-q2-input-example.txt").split(",").reduce(
    (acc, curr) => {
      const [l, r] = curr.split("-").map(Number);
      for (let i = l; i <= r; ++i) if (badid(String(i))) acc += i;
      return acc;
    },
    0,
  ),
);
