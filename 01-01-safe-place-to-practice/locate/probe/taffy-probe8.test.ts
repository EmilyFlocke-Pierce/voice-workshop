// TAFFY locate probe 8: can a draft inside the cap exceed 400 sentences in a real style?
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";
import { feedbackFor } from "../../../app/src/feedback/index.ts";

test("PROBE: a clipped style inside the cap", () => {
  const words = ["Yes", "No", "Wait", "Go", "Stay", "Here", "There", "Now", "Then", "Still"];
  const parts: string[] = [];
  let i = 0;
  while (parts.join(" ").length < 7900) {
    parts.push(`${words[i % words.length]}.`);
    i++;
  }
  const draft = parts.join(" ");
  const n = sentencesOf(draft).length;
  console.log(`CLIP chars=${draft.length} sentences=${n} fits=${draft.length <= 8000} window=400 past=${Math.max(0, n - 400)}`);
  const changed = parts.slice();
  changed[n - 5] = "Changed.";
  const d = diffTries(draft, changed.join(" "));
  console.log(`CLIP change at sentence ${n - 5} -> changes found=${d.length} (0 means the change is invisible)`);
  const early = parts.slice();
  early[3] = "Changed.";
  console.log(`CLIP change at sentence 3 -> changes found=${diffTries(draft, early.join(" ")).length}`);
  const fb = feedbackFor(draft, null, null);
  console.log(`CLIP feedback lines=${fb.observations.length} features=${fb.observations.map((o) => o.feature).join(" | ")}`);
});
