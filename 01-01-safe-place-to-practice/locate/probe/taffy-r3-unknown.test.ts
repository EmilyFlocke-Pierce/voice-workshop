// TAFFY run 3, probe 6: a clearly two-point line whose second verb is outside the list.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { runPipeline } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
const read = (p: string, feature = "Punctuation") => {
  const r = splitLine(line(p, feature) as never);
  if (r.keptWhole.length) return `WHOLE-FLAGGED [${r.why}]`;
  if (r.lines.length === 1) return "SILENT ONE LINE";
  return r.lines.map((l) => JSON.stringify(l.pattern)).join(" || ");
};

test("K: second point with a verb outside BASE_VERBS", () => {
  const cases = [
    "The rhythm tightens and also the mood darkens at the close.",
    "Dashes appear in the opening and also the syntax fractures at the end.",
    "The pronoun shifts at the close and also the register drops a notch.",
    "Sentences shorten toward the end and also the images crowd together.",
    "Punctuation gathers at the end and also the voice falters.",
    "The tense shifts and also the address changes to you.",
    "Question marks gather in the middle and also the dashes disappear.",
  ];
  for (const p of cases) console.log(`K ${JSON.stringify(p)}\n   -> ${read(p)}`);
});

test("L: the same, with a verb the list does know, for contrast", () => {
  const cases = [
    "The rhythm tightens and also the mood shifts at the close.",
    "Dashes appear in the opening and also the syntax changes at the end.",
    "Question marks gather in the middle and also the dashes thin at the close.",
  ];
  for (const p of cases) console.log(`L ${JSON.stringify(p)}\n   -> ${read(p)}`);
});

test("M: what the agent sees for a silently-bundled line", () => {
  const draft = "The door was open. I went in. Nobody spoke.";
  const p = "The rhythm tightens and also the mood darkens at the close.";
  const f = runPipeline(draft, [line(p)], null, null);
  console.log(`M input: ${JSON.stringify(p)}`);
  console.log(`M observations=${JSON.stringify(f.observations.map((o) => o.pattern))}`);
  console.log(`M unplaced=${JSON.stringify(f.unplaced.map((u) => u.why_it_does_not_fit))}`);
  console.log(`M -> the agent gets one line with two points and no flag: ${f.observations.length === 1 && f.unplaced.length === 0}`);
});
