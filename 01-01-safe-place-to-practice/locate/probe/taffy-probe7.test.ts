// TAFFY locate probe 7: does the 400-sentence window bite inside the 8000-char cap?
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

test("PROBE: short sentences, inside the cap, past 400", () => {
  const sentences = Array.from({ length: 2000 }, (_, i) => `a${i}`);
  const draft = sentences.map((s) => `${s}.`).join(" ");
  console.log(`CAPFIT chars=${draft.length} fits=${draft.length <= 8000} parsed=${sentencesOf(draft).length}`);
  const changed = sentences.slice();
  changed[900] = "zzz";
  const retry = changed.map((s) => `${s}.`).join(" ");
  const d = diffTries(draft, retry);
  console.log(`CAPFIT change at sentence 900 of ${sentencesOf(draft).length} -> changes found=${d.length}`);
  const early = sentences.slice();
  early[10] = "zzz";
  console.log(`CAPFIT change at sentence 10 -> changes found=${diffTries(draft, early.map((s) => `${s}.`).join(" ")).length}`);
});

test("PROBE: realistic prose, change past 400 sentences", () => {
  const s = "The room was cold and the window was open all night.";
  const n = Math.floor(8000 / (s.length + 1));
  const draft = Array.from({ length: n }, () => s).join(" ");
  console.log(`PROSE chars=${draft.length} sentences=${n} fits=${draft.length <= 8000} diffWindow=400`);
  console.log(`PROSE sentences past the window: ${Math.max(0, n - 400)}`);
});
