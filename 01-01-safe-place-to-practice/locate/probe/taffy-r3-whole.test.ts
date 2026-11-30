// TAFFY run 3, probe 3: correct classifier, and the compound-predicate case.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

function show(pattern: string, feature = "Punctuation") {
  const r = splitLine(line(pattern, feature) as never);
  if (r.keptWhole.length) return { kind: "WHOLE" as const, why: r.why ?? "(no reason)", out: pattern };
  if (r.lines.length === 1) return { kind: "ONE" as const, why: "", out: pattern };
  return { kind: "SPLIT" as const, why: "", out: r.lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ") };
}

const SHOULD_STAY_WHOLE = [
  "Punctuation gathers at the end and also in the middle.",
  "Colons also appear twice in the opening.",
  "Dashes appear at the end and also near the close.",
  "Repetition sits in the opening and also at the close.",
  "The rhythm is also steady in the last third.",
  "Commas cluster in the middle and also toward the end.",
  "Question marks appear at the close and also less often.",
  "Sentence length drops in the middle and also at the end.",
  "The pronoun shifts at the end and also back again.",
  "Dashes thin at the close; also less often.",
  "Brackets appear twice in the opening and also more often.",
  "The pace quickens and also tightens at the close.",
];

test("C: corrected whole-side read", () => {
  let whole = 0, one = 0, split = 0;
  for (const p of SHOULD_STAY_WHOLE) {
    const r = show(p);
    if (r.kind === "SPLIT") split++;
    else if (r.kind === "WHOLE") whole++;
    else one++;
    console.log(`${r.kind === "SPLIT" ? "SPLIT" : "ok   "} ${JSON.stringify(p)}\n        -> ${r.kind}${r.why ? ` [${r.why}]` : ""}  ${r.kind === "SPLIT" ? r.out : ""}`);
  }
  console.log(`\nC whole-side: one-line=${one} whole-with-reason=${whole} split=${split}`);
});

test("D: the compound predicate — one observation or two?", () => {
  const cases = [
    "The pace quickens and also tightens at the close.",
    "The rhythm slows and also softens at the close.",
    "Sentences shorten and also harden toward the end.",
    "The pronoun shifts and also narrows at the close.",
    "Punctuation gathers and also thins at the end.",
  ];
  for (const p of cases) {
    const r = show(p);
    console.log(`D ${JSON.stringify(p)}\n     -> ${r.kind} ${r.out}`);
  }
});
