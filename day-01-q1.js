const BOUND = 100
let t = 50, hits = 0;
Deno.readTextFileSync("input.txt").split("\r\n").map(s => s.replace("L", "-").replace("R", "")).forEach(n => {
  if ((t +=+ n) < 0 ? t = -(-t % BOUND) : t %= BOUND); else ++hits;
});
console.log("password:", hits);
