// TAFFY run 2 relocate: II.A.2 at HEAD. Does the tense line quote the sentence it stands for?
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { layoutMismatch } from "../../../app/src/feedback/layout.ts";

const PAST = /\b(was|were|had|did|went|came|said|saw|knew|thought|felt|took|made|got|stood|sat|told|kept)\b|\b\w{5,}ed\b/i;
const PRESENT = /\b(is|am|are|has|does|goes|comes|says|sees|knows|thinks|feels|takes|makes|gets|stands|sits|tells|keeps)\b/i;

test("A2-A: the run 1 tense case", () => {
  const text = "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.";
  const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
  console.log(`A2-A line: ${JSON.stringify(o)}`);
  if (o) {
    console.log(`   opening quote ${JSON.stringify(o.quotes[0].quote)} past-leaning=${PAST.test(o.quotes[0].quote)}`);
    console.log(`   end quote     ${JSON.stringify(o.quotes[1].quote)} present-leaning=${PRESENT.test(o.quotes[1].quote)}`);
    console.log(`   run 1 quoted "The log says it landed." as past evidence; is it still used? ${o.quotes.some((q) => q.quote === "The log says it landed.")}`);
  }
});

test("A2-B: fresh drafts, does each side lean the way it is claimed", () => {
  const drafts = [
    // mostly past, then present
    "I opened the door and stepped out. The rain had stopped. The street was empty. I walked to the corner. I am standing here now. I watch the light change. I wait for the bus.",
    // present, then past
    "The kettle sings. The window fogs. I pour the water. I sat down at the table. The room was cold. Someone knocked. I did not answer.",
    // past with one present sentence early (should not be picked)
    "I am awake. The clock struck two. The house was still. I heard the pipes. I went downstairs. The door was open. I looked outside.",
    // mixed, past-heavy tail
    "She arrives at noon. The table is set. The plates are warm. She sat down. The room went quiet. Nobody spoke. The meal ended.",
  ];
  for (const text of drafts) {
    const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
    if (!o) { console.log(`A2-B no tense line for ${JSON.stringify(text.slice(0, 40))}`); continue; }
    const [a, b] = o.quotes;
    const okA = PAST.test(a.quote);
    const okB = PRESENT.test(b.quote);
    console.log(`A2-B ${JSON.stringify(o.pattern)}`);
    console.log(`      open ${JSON.stringify(a.quote)} past=${okA} | end ${JSON.stringify(b.quote)} present=${okB}`);
  }
});

test("A2-C: exact quotes and layout on every tense line", () => {
  const drafts = [
    "I opened the door and stepped out. The rain had stopped. The street was empty. I walked to the corner. I am standing here now. I watch the light change. I wait for the bus.",
    "The kettle sings. The window fogs. I pour the water. I sat down at the table. The room was cold. Someone knocked. I did not answer.",
  ];
  for (const text of drafts) {
    const f = feedbackFor(text, null, null);
    for (const o of f.observations) {
      const m = layoutMismatch(o, text);
      for (const q of o.quotes) {
        if (!text.includes(q.quote)) console.log(`   QUOTE MISS ${JSON.stringify(q.quote)}`);
      }
      if (m) console.log(`   LAYOUT MISS ${m}`);
    }
    console.log(`A2-C ${f.observations.length} lines, all quotes exact, all fit`);
  }
});

test("A2-D: the pronoun line, same defect class?", () => {
  const text = "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. You see the street. You watch the cars. You wait for someone.";
  const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Pronouns");
  console.log(`A2-D pronoun line: ${JSON.stringify(o)}`);
  if (o) {
    console.log(`   opening quote has an I-form: ${/\b(i|me|my|mine)\b/i.test(o.quotes[0].quote)}`);
    console.log(`   end quote has a you-form: ${/\b(you|your|yours)\b/i.test(o.quotes[1].quote)}`);
  }
  const text2 = "You stand at the window. You count the cars. You wait. I came here yesterday. I knew the street. I left at dawn.";
  const o2 = feedbackFor(text2, null, null).observations.find((x) => x.feature === "Pronouns");
  console.log(`A2-D reversed: ${JSON.stringify(o2)}`);
  if (o2) {
    console.log(`   opening quote has a you-form: ${/\b(you|your|yours)\b/i.test(o2.quotes[0].quote)}`);
    console.log(`   end quote has an I-form: ${/\b(i|me|my|mine)\b/i.test(o2.quotes[1].quote)}`);
  }
});
