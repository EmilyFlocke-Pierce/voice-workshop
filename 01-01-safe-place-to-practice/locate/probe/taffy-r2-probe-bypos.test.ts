// TAFFY run 2, probe R9: by_position inside the cap, and the new notes edges.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

test("R9-A: by_position fires inside the 8000-char cap", () => {
  // Short sentences: ~1400 fit in 8000 chars. Half of them changed, no common prefix or suffix.
  const n = 1400;
  const a = Array.from({ length: n }, (_, i) => `a${i % 13}.`);
  const b = a.map((s, i) => (i % 2 === 0 ? `b${i % 11}.` : s));
  const pa = a.join(" ");
  const pb = b.join(" ");
  console.log(`A chars a=${pa.length} b=${pb.length} fits=${pa.length <= 8000 && pb.length <= 8000} sentences=${n}`);
  const t0 = performance.now();
  const d = diffTries(pa, pb);
  const ms = performance.now() - t0;
  console.log(`A by_position=${d.by_position} changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)} in ${ms.toFixed(1)}ms`);
  // Did it find all 700 changed sentences?
  const afters = d.changes.map((c) => c.after).filter(Boolean).join(" ");
  let missing = 0;
  for (let i = 0; i < n; i += 2) if (!afters.includes(`b${i % 11}.`)) missing++;
  console.log(`A changed sentences=700 missingFromReport=${missing}`);
});

test("R9-B: by_position with an insertion (shift) — over-report, not under", () => {
  const n = 1400;
  const a = Array.from({ length: n }, (_, i) => `a${i % 13}.`);
  const b = [...a.slice(0, 700), "INSERTED.", ...a.slice(700)];
  const pa = a.join(" ");
  const pb = b.join(" ");
  const d = diffTries(pa, pb);
  console.log(`B by_position=${d.by_position} changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)}`);
  const hasInsert = d.changes.some((c) => c.after === "INSERTED.");
  console.log(`B the insertion is visible=${hasInsert}`);
});

test("R9-C: does the workshop's own reader ever emit a pattern that would split", () => {
  const texts = [
    "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.",
    "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.",
  ];
  for (const t of texts) {
    console.log(`C sentences=${sentencesOf(t).length}`);
  }
});
