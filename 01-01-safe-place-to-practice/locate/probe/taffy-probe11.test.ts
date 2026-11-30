// TAFFY locate probe 11: fuzz the workshop's own reader over many shapes.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { layoutMismatch } from "../../../app/src/feedback/layout.ts";
import { judgingWord } from "../../../app/src/feedback/words.ts";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

const WORDS = "the a and she he door room light waited counted cars road rain window cold warm walked turned said nothing perhaps maybe never always still again before after".split(" ");
const PUNCT = [".", ".", ".", "?", "!", ";", ":", "\u2014", "...", '"', "(", ")", ","];

test("FUZZ: 400 drafts, does the workshop's own output always fit its own rules", () => {
  const r = rng(12345);
  let misfits = 0;
  let judgeLeaks = 0;
  let bundledOwn = 0;
  let total = 0;
  let empty = 0;
  for (let n = 0; n < 400; n++) {
    const len = 2 + Math.floor(r() * 60);
    const parts: string[] = [];
    for (let i = 0; i < len; i++) {
      const w = 1 + Math.floor(r() * 8);
      const ws: string[] = [];
      for (let j = 0; j < w; j++) ws.push(WORDS[Math.floor(r() * WORDS.length)]);
      const p = PUNCT[Math.floor(r() * PUNCT.length)];
      parts.push(ws.join(" ") + p);
    }
    const text = parts.join(" ");
    const f = feedbackFor(text, "intent", "scope");
    if (f.observations.length === 0) empty++;
    for (const o of f.observations) {
      total++;
      const m = layoutMismatch(o, text);
      if (m) {
        misfits++;
        if (misfits <= 4) console.log(`FUZZ MISFIT: ${m}\n  draft=${JSON.stringify(text.slice(0, 80))}\n  line=${JSON.stringify(o)}`);
      }
      if (judgingWord(o)) {
        judgeLeaks++;
        if (judgeLeaks <= 4) console.log(`FUZZ JUDGE: ${judgingWord(o)} in ${JSON.stringify(o)}`);
      }
      if (bundled(o)) {
        bundledOwn++;
        if (bundledOwn <= 4) console.log(`FUZZ BUNDLED: ${JSON.stringify(o)}`);
      }
    }
  }
  console.log(`FUZZ total lines=${total} misfit=${misfits} judgeLeak=${judgeLeaks} bundled=${bundledOwn} emptyDrafts=${empty}`);
});
