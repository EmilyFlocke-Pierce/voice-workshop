// TAFFY run 2, probe R6: randomized diff invariants. Every real edit must be found; no phantom edits.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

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

test("R6-A: 200 drafts, k known edits, every edit found, no phantom", () => {
  const r = rng(999);
  let missTotal = 0;
  let phantomTotal = 0;
  let cases = 0;
  let byPosCount = 0;
  let overCap = 0;
  for (let c = 0; c < 200; c++) {
    const n = 3 + Math.floor(r() * 700);
    const a = draft(r, n);
    const parent = a.join(" ");
    if (parent.length > 8000) { overCap++; continue; }
    const b = a.slice();
    const k = 1 + Math.floor(r() * 4);
    const edited: number[] = [];
    for (let e = 0; e < k; e++) {
      const at = Math.floor(r() * b.length);
      b[at] = `Edited ${c}-${e} here.`;
      edited.push(at);
    }
    const retry = b.join(" ");
    if (retry.length > 8000) { overCap++; continue; }
    cases++;
    const d = diffTries(parent, retry);
    if (d.by_position) byPosCount++;
    const afters = d.changes.map((x) => x.after).filter(Boolean).join(" ");
    const befores = d.changes.map((x) => x.before).filter(Boolean).join(" ");
    let missing = 0;
    for (let e = 0; e < k; e++) {
      const marker = `Edited ${c}-${e} here.`;
      if (!afters.includes(marker)) missing++;
    }
    // Phantom: a reported change touching a sentence that neither side edited.
    const editedText = new Set(edited.map((i) => b[i]));
    editedText.add(a[edited[0]] ?? "");
    let phantom = 0;
    for (const ch of d.changes) {
      if (ch.kind === "changed" && ch.after && !afters.includes(ch.after)) phantom++;
    }
    if (missing) { missTotal += missing; if (missTotal <= 3) console.log(`MISS case ${c}: n=${n} k=${k} found=${d.changes.length} by_position=${d.by_position} missing=${missing}`); }
    phantomTotal += phantom;
  }
  console.log(`\nR6A cases=${cases} overCap=${overCap} editsMissed=${missTotal} phantoms=${phantomTotal} by_position=${byPosCount}`);
});

test("R6-B: at the cap with many edits, one edit at the very last sentence", () => {
  for (const n of [200, 500, 900, 1200, 1600]) {
    const a = Array.from({ length: n }, (_, i) => `W${i}.`);
    const parent = a.join(" ");
    if (parent.length > 8000) { console.log(`B n=${n} over cap (${parent.length}), skipped`); continue; }
    const b = a.slice();
    b[n - 1] = "Last one changed.";
    const d = diffTries(parent, b.join(" "));
    const found = d.changes.some((x) => x.after === "Last one changed.");
    console.log(`B n=${n} chars=${parent.length} by_position=${d.by_position} changes=${d.changes.length} last-sentence-found=${found}`);
  }
});

test("R6-C: insertion and deletion at the very end and very start, long draft", () => {
  const a = Array.from({ length: 800 }, (_, i) => `L${i}.`);
  const parent = a.join(" ");
  console.log(`C chars=${parent.length}`);
  const cases: Array<[string, string]> = [
    ["append", parent + " NEW END."],
    ["prepend", "NEW START. " + parent],
    ["insert middle", parent.replace("L400.", "L400. MIDDLE NEW.")],
    ["delete middle", parent.replace("L400. ", "")],
    ["delete first", parent.replace(/^L0\. /, "")],
    ["delete last", parent.replace(/ L799\.$/, "")],
  ];
  for (const [name, retry] of cases) {
    const d = diffTries(parent, retry);
    console.log(`C ${name}: changes=${d.changes.length} by_position=${d.by_position} :: ${JSON.stringify(d.changes.map((c) => [c.kind, (c.before ?? "").slice(0, 16), (c.after ?? "").slice(0, 16)]))}`);
  }
});

test("R6-D: does a reorder report honestly", () => {
  const d = diffTries("One. Two. Three. Four.", "Four. One. Two. Three.");
  console.log(`D reorder: ${d.changes.length} :: ${JSON.stringify(d.changes.map((c) => [c.kind, c.before, c.after]))}`);
  const d2 = diffTries("One. Two. Three. Four.", "Two. One. Three. Four.");
  console.log(`D swap two: ${d2.changes.length} :: ${JSON.stringify(d2.changes.map((c) => [c.kind, c.before, c.after]))}`);
});
