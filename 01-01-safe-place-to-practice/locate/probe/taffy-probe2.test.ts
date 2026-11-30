// TAFFY locate probe 2: tricky drafts through the reader, and the caps paths.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { layoutMismatch, redacted } from "../../../app/src/feedback/layout.ts";
import { judgingWord } from "../../../app/src/feedback/words.ts";
import { capReply, CAPS } from "../../../app/src/caps.ts";

test("PROBE tricky drafts: does the reader quote the draft as written", () => {
  const drafts: Record<string, string> = {
    innerQuotes: 'He said "hello" and left. She said "goodbye" and stayed. They said "maybe" and waited.',
    smartQuotes: "He said \u201chello\u201d and left. She said \u201cgoodbye\u201d and stayed.",
    ellipsis: "I waited... and waited... and waited. The road was empty. Nobody came. I left.",
    longSentence: "The door was open and I walked through it into a room where the light fell across a table that had been set for someone who never arrived and the chairs were still pushed in and the clock on the wall had stopped at a quarter past four and nobody had thought to wind it since. I stood there.",
    unicode: "\u00c0 la porte, j'ai attendu. \u00c0 la fen\u00eatre, j'ai regard\u00e9. \u00c0 la fin, je suis parti.",
    hyphens: "A well-known, half-lit room. A badly-kept, long-empty house. A slow-moving, grey-eyed cat.",
    numbers: "I counted 3 cars. I counted 7 cars. I counted 12 cars. I counted 40 cars.",
    oneLongLine: "word ".repeat(1800),
  };
  for (const [name, text] of Object.entries(drafts)) {
    const f = feedbackFor(text, null, null);
    let bad = 0;
    for (const o of f.observations) {
      const m = layoutMismatch(o, text);
      if (m) {
        bad++;
        console.log(`  TRICKY MISFIT [${name}] ${m} :: quote=${JSON.stringify(o.quotes[0]?.quote)}`);
      }
      const j = judgingWord(o);
      if (j) console.log(`  TRICKY JUDGE [${name}] "${j}" :: ${JSON.stringify(o)}`);
    }
    console.log(`TRICKY ${name}: ${f.observations.length} lines, ${bad} misfit, unplaced=${f.unplaced.length}`);
  }
});

test("PROBE tricky drafts: redacted on the code's own lines", () => {
  const drafts = [
    "Perhaps the light was wrong. I waited by the door. Perhaps nobody came. Perhaps it rained.",
    'He said "perhaps" twice. She said "perhaps" again. "Perhaps" was the whole conversation.',
  ];
  for (const text of drafts) {
    const f = feedbackFor(text, null, null);
    for (const o of f.unplaced) {
      const shape = redacted(o.observation);
      const leftovers = ["Perhaps", "perhaps", "light", "door", "hello"].filter((w) => shape.includes(w));
      if (leftovers.length) console.log(`  REDACT LEAK ${JSON.stringify(leftovers)} in ${shape}`);
    }
  }
  console.log("REDACT done");
});

test("PROBE capReply: what the caller gets back at each cap", () => {
  const big = "x".repeat(9000);
  const r = capReply("body_bytes", "never", big.slice(0, CAPS.draft_chars));
  console.log(`CAP body_bytes status=${r.status} draftlen=${(JSON.parse(JSON.stringify(big)).length)} returned-len=${big.slice(0, CAPS.draft_chars).length}`);
  for (const cap of ["draft_chars", "tries_per_key_per_day", "body_bytes"] as const) {
    const res = capReply(cap, "2026-11-22T00:00:00.000Z", "abc");
    console.log(`CAP ${cap} status=${res.status}`);
  }
});

test("PROBE reader on a draft that is only blank lines and punctuation", () => {
  for (const text of ["", "   ", "...", "!!!", "\n\n\n"]) {
    const f = feedbackFor(text, null, null);
    console.log(`EMPTY ${JSON.stringify(text)} -> ${f.observations.length} lines`);
  }
});
