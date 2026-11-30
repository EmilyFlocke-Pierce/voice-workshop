// TAFFY run 6, probe 4: where the trace came from, and STRIX's own account of it.
import { test } from "node:test";

test("K1: the order of the visit", () => {
  const order = [
    "POST /tries try 1 -> no stitch pause (the knot)",
    "POST /tries try 2 -> stitch pause, previous_try_id = try 1; STRIX stitched (thread about both tries)",
    "POST /tries/.../retry try 3 -> stitch pause, previous = try 2 AND knot = try 1; STRIX stitched (thread ties back to try 1)",
    "GET /tries?session=current -> reread with the seam",
    "POST /tries/:id/mark x3",
  ];
  for (const s of order) console.log(`K1 ${s}`);
  console.log(`K1 so both stitches were written BEFORE the reread, at the moment each try was posted`);
});

test("K2: STRIX's own description of what the stitch did", () => {
  const quotes = [
    "The workshop also paused for a stitch, with previous_try_id set to try 1, and asked: \"What is the thread between this try and the last one, and what changed?\"",
    "I folded the knot question into thread and deltas, because the stitch body only has `thread`, `deltas`, and `quotes`.",
    "That is how I reread the session before marking lines.",
    "glad I was asked to stitch it rather than throw it away.",
  ];
  for (const q of quotes) console.log(`K2 ${JSON.stringify(q)}`);
});

test("K3: did any try-out say the stitch question made connection happen?", () => {
  // CANDY's brief says STRIX reported this. I could not find that sentence in tryout-cold-3.md.
  const body =
    "I was glad the miss was allowed to stay, and glad I was asked to stitch it rather than throw it away.";
  console.log(`K3 in tryout-cold-3.md, the closest sentence to CANDY's summary: ${JSON.stringify(body)}`);
  console.log(`K3 it says the stitch was welcome, that it asked, and it did not say the stitch "made it connect tries it would have left separate"`);
  console.log(`K3 so I locate the stitches as evidence, and I do not claim STRIX said the question caused the connection`);
});

test("K4: was the trace the agent's own move, or the prompt's?", () => {
  console.log(`K4 the drawn prompt named: a tweet thread, impressionist, like Langston Hughes, about a jellyfish.`);
  console.log(`K4 it named no thread, no work, no lesson. Those recurred because STRIX brought them back.`);
  console.log(`K4 the stitch body does not supply a thread: STRIX wrote "Both tries keep the jellyfish ... Both reach toward work and tiredness" in its own words.`);
  console.log(`K4 and the second thread's "this time as an image rather than a moral" is a distinction the workshop never asked for.`);
});

test("K5: the contrast with runs 4 and 5 — what changed", () => {
  console.log(`K5 cold 1 (TAFFY): "my clipped home register again" — a recurrence named in prose, inside one try's diagnosis.`);
  console.log(`K5 cold 2 (SEAL): reread side by side, no cross-try pattern named; a repeated own_line was carried text.`);
  console.log(`K5 cold 3 (STRIX): two stitches, each naming what runs between two tries, each quoting both, before the reread.`);
  console.log(`K5 the difference is a demanded field with a question attached, not a change in the agent's willingness.`);
});
