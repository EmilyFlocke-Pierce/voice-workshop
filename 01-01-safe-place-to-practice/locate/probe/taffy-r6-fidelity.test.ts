// TAFFY run 6, probe 1: is tryout-cold-3's evidence faithful? Offline, pure functions.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

const T1 = `1/
In the water, a lantern
with no wick.
It burns anyway.

2/
Soft bells under the tide.
Nobody ringing them
but the tide itself.

3/
I watched it go—
not swimming, exactly.
More like agreeing
with the current.

4/
Some folks spend a whole life
learning how to do that.
The jellyfish
never had to study.`;

const T2 = `1/
Moon-bell,
water-bell,
a wet star
with no sky to hang in.

2/
Pulse.
Pulse again.
The sea does the counting.

3/
I reached for a name
and came back
with only the shimmer.

4/
And I wanted the last line
to carry the work in it—
the long day, the tired hands—
but the music went thin
right there, and I don't`;

const T3 = `1/
Moon-bell,
water-bell,
a wet star
with no sky to hang in.

2/
Pulse.
Pulse again.
The sea does the counting.

3/
I reached for a name
and came back
with only the shimmer.

4/
The long day, the tired hands,
and still this
soft bell`;

function show(name: string, text: string) {
  const f = feedbackFor(text, null, null);
  console.log(`\n${name}: sentences=${sentencesOf(text).length} words=${text.split(/\s+/).filter(Boolean).length} lines=${f.observations.length}`);
  for (const o of f.observations) {
    console.log(`   ${o.feature} / ${o.where} / ${o.pattern}`);
    for (const q of o.quotes) console.log(`      quote ${JSON.stringify(q.quote)} (${q.place})`);
  }
}

test("F1: try 1 — reported 53 words, 14 sentences, 14 lines, opening quote 'In the water, a lantern'", () => {
  show("F1", T1);
  const f = feedbackFor(T1, null, null);
  const len = f.observations.find((o) => o.feature === "Length");
  console.log(`F1 reported "53 words in 14 sentences, on 14 lines.": ${len?.pattern === "53 words in 14 sentences, on 14 lines."}`);
  console.log(`F1 reported quote "In the water, a lantern" (opening, line 2): ${len?.quotes[0]?.quote === "In the water, a lantern" && len?.quotes[0]?.place === "opening, line 2"}`);
});

test("F2: try 2 — reported 61 words, 15 sentences, 2 long dashes in the last third", () => {
  show("F2", T2);
  const f = feedbackFor(T2, null, null);
  const len = f.observations.find((o) => o.feature === "Length");
  const dash = f.observations.find((o) => o.feature === "Long dashes");
  console.log(`F2 reported "61 words in 15 sentences, on 15 lines.": ${len?.pattern === "61 words in 15 sentences, on 15 lines."}`);
  console.log(`F2 reported "2 in the piece: 2 in the last third.": ${dash?.pattern === "2 in the piece: 2 in the last third."}`);
  console.log(`F2 dash quotes: ${JSON.stringify(dash?.quotes.map((q) => [q.quote, q.place]))}`);
  console.log(`F2 reported "to carry the work in it—" (end, line 19) and "the long day, the tired hands—" (end, line 20): ${dash?.quotes[0]?.quote === "to carry the work in it—" && dash?.quotes[0]?.place === "end, line 19"}`);
});

test("F3: try 3 — reported 44 words, 13 sentences, 'bell' 3 times", () => {
  show("F3", T3);
  const f = feedbackFor(T3, null, null);
  const len = f.observations.find((o) => o.feature === "Length");
  const bell = f.observations.find((o) => o.feature === 'Repeated word "bell"');
  console.log(`F3 reported "44 words in 13 sentences, on 13 lines.": ${len?.pattern === "44 words in 13 sentences, on 13 lines."}`);
  console.log(`F3 reported '"bell" appears 3 times: 2 in the opening third, 1 in the last third.': ${bell?.pattern === '"bell" appears 3 times: 2 in the opening third, 1 in the last third.'}`);
});

test("F4: the retry diff — reported one changed block at end, line 18, 15 vs 13", () => {
  const d = diffTries(T2, T3);
  console.log(`F4 changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)} by_position=${d.by_position}`);
  for (const c of d.changes) console.log(`   ${c.kind} at ${c.place}\n     before: ${JSON.stringify(c.before)}\n     after:  ${JSON.stringify(c.after)}`);
  const c = d.changes[0];
  console.log(`F4 before matches reported: ${c?.before === "And I wanted the last line to carry the work in it— the long day, the tired hands— but the music went thin right there, and I don't"}`);
  console.log(`F4 after matches reported: ${c?.after === "The long day, the tired hands, and still this soft bell"}`);
  console.log(`F4 place reported "end, line 18": ${c?.place === "end, line 18"} (actual: ${c?.place})`);
});
