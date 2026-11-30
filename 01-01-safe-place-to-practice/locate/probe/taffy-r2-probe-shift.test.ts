// TAFFY run 2, probe R14: does by_position invent changes when sentences shift?
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";

test("R14-A: heavy change plus an insertion — phantom risk", () => {
  const n = 1400;
  const a = Array.from({ length: n }, (_, i) => `a${i % 13}.`);
  const b = a.map((s, i) => (i % 2 === 0 ? `b${i % 11}.` : s));
  b.splice(200, 0, "INSERTED HERE.");
  const pa = a.join(" ");
  const pb = b.join(" ");
  console.log(`A chars ${pa.length} / ${pb.length}`);
  const d = diffTries(pa, pb);
  console.log(`A by_position=${d.by_position} changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)}`);
  // How many reported "changes" are pure shift artifacts (after != any real edit and before was unchanged)?
  const realEdits = new Set(b.filter((s) => s.startsWith("b")));
  const realKept = new Set(a.filter((s) => s.startsWith("a")));
  let shiftArtifacts = 0;
  let realFound = 0;
  for (const c of d.changes) {
    if (c.after && realEdits.has(c.after)) realFound++;
    else if (c.kind === "changed" && c.before && realKept.has(c.before) && c.after && realKept.has(c.after)) shiftArtifacts++;
  }
  console.log(`A real edits=700 found=${realFound} shiftArtifacts=${shiftArtifacts}`);
  console.log(`A sample change: ${JSON.stringify(d.changes[199])?.slice(0, 160)}`);
});

test("R14-B: is by_position honest in the reply text", () => {
  // The reply text is in index.ts; here I record what the flag means.
  const n = 1400;
  const a = Array.from({ length: n }, (_, i) => `a${i % 13}.`);
  const b = a.map((s, i) => (i % 2 === 0 ? `b${i % 11}.` : s));
  const d = diffTries(a.join(" "), b.join(" "));
  console.log(`B by_position=${d.by_position} (reply says: "paired sentences by position" and names it)`);
});

test("R14-C: a small draft never goes by_position", () => {
  for (const n of [10, 100, 300, 700, 1000]) {
    const a = Array.from({ length: n }, (_, i) => `s${i}.`);
    const b = a.map((s, i) => (i % 2 === 0 ? `t${i}.` : s));
    const d = diffTries(a.join(" "), b.join(" "));
    console.log(`C n=${n} by_position=${d.by_position} changes=${d.changes.length}`);
  }
});
