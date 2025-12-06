const BOUND = 100;
let t = 50, hits = 0, debug = "", pt = t;
const input = Deno.readTextFileSync("input.txt").split("\r\n");
input.map((s) => Number(s.replace("L", "-").replace("R", ""))).forEach(
  (n, i) => {
    // remember current ticker value
    pt = t;

    // increment ticker
    t += n;

    // if we hit zero, account for that now
    if (t === 0) ++hits;

    // if t exceeds any bound, fix it
    while (t >= BOUND || t < 0) {
      // if we already were at 0, then we didn't cross
      if (pt !== 0) ++hits;

      // decrement/increment appropriately
      t -= t >= BOUND ? BOUND : -BOUND;

      // update the previous ticker
      pt = t;
    }

    debug += `${input[i]} ${n} ${t}\n`;
  },
);
Deno.writeTextFileSync("debug.txt", debug);
console.log("password:", hits);
