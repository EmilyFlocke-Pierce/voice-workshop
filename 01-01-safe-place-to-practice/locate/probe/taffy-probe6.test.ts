// TAFFY locate probe 6: the diff window inside the real 8000-char cap, and the retry with no change.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";

test("PROBE: a change past sentence 400 in a draft that fits the cap", () => {
  // Short sentences, inside 8000 characters.
  const sentences = Array.from({ length: 900 }, (_, i) => `Line ${i} is short.`);
  const draft = sentences.join(" ");
  console.log(`WINDOW draft chars=${draft.length} sentences=${sentences.length} fits-cap=${draft.length <= 8000}`);
  const changed = sentences.slice();
  changed[800] = "Line 800 is short and changed.";
  const d = diffTries(draft, changed.join(" "));
  console.log(`WINDOW change at sentence 800 -> changes found=${d.length}`);
  const near = sentences.slice();
  near[100] = "Line 100 is short and changed.";
  console.log(`WINDOW change at sentence 100 -> changes found=${diffTries(draft, near.join(" ")).length}`);
});

test("PROBE: a retry whose change note names something not in the diff", () => {
  const parent = "The door was open. I went in. Nobody spoke.";
  const retry = "The door was open. I went in. Nobody said a word.";
  const d = diffTries(parent, retry);
  console.log(`NOMATCH change_note says "made it shorter" but the diff shows: ${JSON.stringify(d)}`);
});
