// TAFFY run 2 relocate: drive the tense line hard, with drafts built to lean.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

const PAST = /\b(was|were|had|did|went|came|said|saw|knew|thought|felt|took|made|got|stood|sat|told|kept)\b|\b\w{5,}ed\b/i;
const PRESENT = /\b(is|am|are|has|does|goes|comes|says|sees|knows|thinks|feels|takes|makes|gets|stands|sits|tells|keeps)\b/i;

// Past-leaning first half, present-leaning second half. Six or more sentences each way.
const pastThenPresent =
  "He walked in. She looked up. They said nothing. The clock ticked. The room stayed cold. He opened the door. " +
  "Now the light is bright. The kettle sings. She pours the tea. They watch the street. Everyone is quiet. The day begins.";

// Present-leaning first half, past-leaning second half.
const presentThenPast =
  "The kettle sings. The window fogs. I pour the water. The clock ticks. The room is warm. She reads the paper. " +
  "I sat down at the table. The room was cold. Someone knocked. I did not answer. The house went quiet. The night ended.";

test("B-A: past then present", () => {
  const f = feedbackFor(pastThenPresent, null, null);
  const o = f.observations.find((x) => x.feature === "Tense");
  console.log(`B-A lines=${f.observations.length} tense=${!!o}`);
  for (const x of f.observations) console.log(`   ${x.feature}: ${x.pattern}`);
  if (o) {
    for (const q of o.quotes) console.log(`   quote ${JSON.stringify(q.quote)} past=${PAST.test(q.quote)} present=${PRESENT.test(q.quote)}`);
  }
});

test("B-B: present then past", () => {
  const f = feedbackFor(presentThenPast, null, null);
  const o = f.observations.find((x) => x.feature === "Tense");
  console.log(`B-B lines=${f.observations.length} tense=${!!o}`);
  if (o) {
    for (const q of o.quotes) console.log(`   quote ${JSON.stringify(q.quote)} past=${PAST.test(q.quote)} present=${PRESENT.test(q.quote)}`);
  }
});

test("B-C: how the lean is computed, so I can see what qualifies", () => {
  // Six sentences per third. Build thirds with a clear lean.
  for (const [name, text, wantPastFirst] of [
    ["past first", pastThenPresent, true],
    ["present first", presentThenPast, false],
  ] as Array<[string, string, boolean]>) {
    const o = observe(text).find((x) => x.feature === "Tense");
    if (!o) { console.log(`B-C ${name}: no tense line`); continue; }
    const [a, b] = o.quotes;
    const okA = wantPastFirst ? PAST.test(a.quote) : PRESENT.test(a.quote);
    const okB = wantPastFirst ? PRESENT.test(b.quote) : PAST.test(b.quote);
    console.log(`B-C ${name}: pattern=${JSON.stringify(o.pattern)} open-matches=${okA} end-matches=${okB}`);
  }
});

test("B-D: does the fix pick a different sentence from the old code's simple find?", () => {
  // The old code took the FIRST sentence in the third that had any past word. Here the first
  // past-ish sentence is weak and a later one is strongly past.
  const text = pastThenPresent;
  const o = observe(text).find((x) => x.feature === "Tense");
  if (o) {
    const firstPastish = text.split(/(?<=[.!?])\s+/).find((s) => PAST.test(s));
    console.log(`B-D old rule would quote the first past-ish sentence: ${JSON.stringify(firstPastish)}`);
    console.log(`B-D new rule quotes:                                ${JSON.stringify(o.quotes[0].quote)}`);
    console.log(`B-D they differ: ${firstPastish !== o.quotes[0].quote}`);
  }
});

test("B-E: every tense quote across many drafts is exact and leans its way", () => {
  const drafts = [pastThenPresent, presentThenPast];
  let checked = 0;
  let wrong = 0;
  for (const text of drafts) {
    const f = feedbackFor(text, null, null);
    const o = f.observations.find((x) => x.feature === "Tense");
    if (!o) continue;
    for (const q of o.quotes) {
      checked++;
      if (!text.includes(q.quote)) { wrong++; console.log(`   NOT EXACT ${JSON.stringify(q.quote)}`); }
    }
    const saysPast = /leans past tense/.test(o.pattern);
    if (saysPast && !PAST.test(o.quotes[0].quote)) { wrong++; console.log(`   opening claimed past, quote is not: ${JSON.stringify(o.quotes[0].quote)}`); }
    if (!saysPast && !PRESENT.test(o.quotes[0].quote)) { wrong++; console.log(`   opening claimed present, quote is not: ${JSON.stringify(o.quotes[0].quote)}`); }
  }
  console.log(`B-E quotes checked=${checked} wrong=${wrong}`);
});
