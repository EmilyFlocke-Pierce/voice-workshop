// TAFFY run 3, probe 2: fresh ordinary lines on both sides, not in the shipped tests.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const three = [...two, { quote: "c", place: "end" }];
const line = (pattern: string, feature = "Punctuation", quotes: any = two) => ({ feature, where: "across the piece", quotes, pattern });

function show(pattern: string, feature = "Punctuation", quotes: any = two) {
  const r = splitLine(line(pattern, feature, quotes) as never);
  if (r.keptWhole.length) return `WHOLE   [${r.why ?? "-"}]`;
  return r.lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ");
}

// --- Should SPLIT: two complete observations, each with its own verb.
const SHOULD_SPLIT = [
  "Question marks gather in the middle and also dashes thin at the end.",
  "The opening runs long and the close runs short.",
  "Sentences shorten toward the end; the pronoun moves to you.",
  "Commas cluster in the opening and also the dashes thin at the close.",
  "The tense shifts at the end and also the pronoun moves to you.",
  "Repeated words pile up in the middle and also the rhythm tightens at the close.",
  "Long sentences open the piece; short ones close it.",
  "The first third uses past tense and also the last third uses present tense.",
  "Brackets appear twice in the opening and also colons appear three times at the end.",
  "The pace quickens in the middle and also the pronouns shift at the close.",
  "Six marks sit in the opening and also two semicolons sit at the close.",
  "The speaker changes at the end; the address turns to you.",
];

// --- Should stay WHOLE: one observation, continued.
const SHOULD_STAY_WHOLE = [
  "Punctuation gathers at the end and also in the middle.",
  "Colons also appear twice in the opening.",
  "Dashes appear at the end and also near the close.",
  "Repetition sits in the opening and also at the close.",
  "The rhythm is also steady in the last third.",
  "Commas cluster in the middle and also toward the end.",
  "Question marks appear at the close and also less often.",
  "The pace quickens and also tightens at the close.",
  "Sentence length drops in the middle and also at the end.",
  "The pronoun shifts at the end and also back again.",
  "Dashes thin at the close; also less often.",
  "Brackets appear twice in the opening and also more often.",
];

test("SPLIT side: fresh two-point lines", () => {
  let ok = 0, bad = 0;
  for (const p of SHOULD_SPLIT) {
    const out = show(p);
    const good = out !== "WHOLE" && !out.startsWith("WHOLE");
    if (good) ok++; else bad++;
    console.log(`${good ? "ok  " : "MISS"} ${JSON.stringify(p)}\n        -> ${out}`);
  }
  console.log(`\nSPLIT side: ${ok} split, ${bad} kept whole (of ${SHOULD_SPLIT.length})`);
});

test("WHOLE side: fresh one-point lines", () => {
  let ok = 0, bad = 0;
  for (const p of SHOULD_STAY_WHOLE) {
    const out = show(p);
    const good = out.startsWith("WHOLE");
    if (good) ok++; else bad++;
    console.log(`${good ? "ok  " : "MISS"} ${JSON.stringify(p)}\n        -> ${out}`);
  }
  console.log(`\nWHOLE side: ${ok} whole, ${bad} split (of ${SHOULD_STAY_WHOLE.length})`);
});
