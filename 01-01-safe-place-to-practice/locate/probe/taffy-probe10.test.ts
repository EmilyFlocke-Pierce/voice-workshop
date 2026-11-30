// TAFFY locate probe 10: a realistic clipped style inside the cap, and the diff's blind spot.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

test("PROBE: clipped prose an agent might actually send", () => {
  // A clipped/list style: short sentences, inside the 8000-char cap.
  const beat = [
    "Morning.", "Cold floor.", "Kettle on.", "No milk.", "The paper on the step.",
    "Same headline.", "I read it twice.", "Still the same.", "I put it down.",
    "The phone rang.", "I let it.", "It stopped.", "I made toast.", "It burned.",
  ];
  const parts: string[] = [];
  while (parts.join(" ").length < 7900) parts.push(beat[parts.length % beat.length]);
  const draft = parts.join(" ");
  const n = sentencesOf(draft).length;
  console.log(`CLIPPED chars=${draft.length} fits=${draft.length <= 8000} sentences=${n}`);

  for (const at of [50, 300, 399, 401, 480, n - 1]) {
    if (at >= n) continue;
    const changed = parts.slice();
    changed[at] = "Everything changed here.";
    const retry = changed.join(" ");
    const d = diffTries(draft, retry);
    console.log(`CLIPPED change at sentence ${at} -> ${d.length} change(s) reported`);
  }
});
