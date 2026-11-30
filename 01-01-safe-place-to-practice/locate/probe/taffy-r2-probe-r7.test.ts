// TAFFY run 2, probe R7: are the 4 "misses" real, or two edits landing on the same sentence?
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}
const WORDS = "the a and she he door room light waited counted cars road rain window cold warm walked turned said nothing perhaps maybe never still again before after morning kettle toast phone".split(" ");
function draft(r: () => number, n: number): string[] {
  return Array.from({ length: n }, () => {
    const w = 2 + Math.floor(r() * 7);
    const ws: string[] = [];
    for (let j = 0; j < w; j++) ws.push(WORDS[Math.floor(r() * WORDS.length)]);
    return `${ws.join(" ").replace(/^./, (c) => c.toUpperCase())}.`;
  });
}

test("R7: distinguish overwritten edits from real misses", () => {
  const r = rng(999);
  let realMiss = 0;
  let collide = 0;
  let cases = 0;
  for (let c = 0; c < 200; c++) {
    const n = 3 + Math.floor(r() * 700);
    const a = draft(r, n);
    const parent = a.join(" ");
    if (parent.length > 8000) continue;
    const b = a.slice();
    const k = 1 + Math.floor(r() * 4);
    const idx: number[] = [];
    for (let e = 0; e < k; e++) {
      const at = Math.floor(r() * b.length);
      idx.push(at);
      b[at] = `Edited ${c}-${e} here.`;
    }
    const retry = b.join(" ");
    if (retry.length > 8000) continue;
    cases++;
    const d = diffTries(parent, retry);
    const afters = d.changes.map((x) => x.after).filter(Boolean).join(" ");
    const uniqueIdx = new Set(idx);
    // A marker survives in the retry only if no later edit overwrote its index.
    const surviving: string[] = [];
    for (let e = 0; e < k; e++) {
      const marker = `Edited ${c}-${e} here.`;
      if (retry.includes(marker)) surviving.push(marker);
    }
    const overwritten = k - surviving.length;
    collide += overwritten;
    for (const m of surviving) if (!afters.includes(m)) {
      realMiss++;
      if (realMiss <= 5) console.log(`REAL MISS case ${c}: n=${n} k=${k} found=${d.changes.length} marker=${JSON.stringify(m)} by_position=${d.by_position}`);
    }
    if (overwritten && realMiss === 0 && collide <= 3) console.log(`collision case ${c}: n=${n} k=${k} overwritten=${overwritten} (probe artifact, not a diff miss)`);
  }
  console.log(`\nR7 cases=${cases} overwrittenByProbe=${collide} realMisses=${realMiss}`);
});

test("R7-B: adjacent edits, no collision", () => {
  const a = Array.from({ length: 300 }, (_, i) => `S${i}.`);
  const parent = a.join(" ");
  const b = a.slice();
  for (let i = 100; i < 110; i++) b[i] = `Edited${i}.`;
  const d = diffTries(parent, b.join(" "));
  const afters = d.changes.map((x) => x.after).filter(Boolean).join(" ");
  let missing = 0;
  for (let i = 100; i < 110; i++) if (!afters.includes(`Edited${i}.`)) missing++;
  console.log(`B ten adjacent edits: changes=${d.changes.length} missing=${missing}`);
});

test("R7-C: every sentence changed", () => {
  const n = 300;
  const a = Array.from({ length: n }, (_, i) => `S${i}.`);
  const b = Array.from({ length: n }, (_, i) => `T${i}.`);
  const d = diffTries(a.join(" "), b.join(" "));
  console.log(`C all changed: changes=${d.changes.length} by_position=${d.by_position} first=${JSON.stringify(d.changes[0])?.slice(0, 120)}`);
});
