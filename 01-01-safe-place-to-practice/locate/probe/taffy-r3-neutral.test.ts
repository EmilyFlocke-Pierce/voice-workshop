// TAFFY run 3, probe 10: neutral, observable verbs outside the list — is the gap real for II.B.2?
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
function kind(p: string, f = "Punctuation") {
  const r = splitLine(line(p, f) as never);
  return r.lines.length >= 2 ? "SPLIT" : r.keptWhole.length ? "WHOLE" : "SILENT";
}

test("W: observable verbs that mean 'contains / shows' — in or out of the list?", () => {
  const verbs = ["uses", "holds", "carries", "shows", "packs", "bears", "features", "contains", "includes", "keeps", "counts", "marks", "sports", "totals"];
  let silent = 0;
  for (const v of verbs) {
    const p = `The opening third ${v} four question marks and also the last third ${v} two.`;
    const k = kind(p);
    if (k === "SILENT") silent++;
    console.log(`W ${k.padEnd(6)} "${v}"`);
  }
  console.log(`\nW observable 'contains' verbs that go silent: ${silent} of ${verbs.length}`);
});

test("X: neutral comparison verbs", () => {
  const cases = [
    ["The opening third runs longer than the close.", "Sentence length"],
    ["The opening third averages 22 words and also the last third averages 8.", "Sentence length"],
    ["Dashes sit in the opening and also commas sit at the close.", "Punctuation"],
    ["The first third names I and also the last third names you.", "Pronouns"],
    ["Past tense fills the opening and also present tense fills the close.", "Tense"],
    ["Four marks fall in the opening and also two fall at the close.", "Punctuation"],
  ] as Array<[string, string]>;
  for (const [p, f] of cases) console.log(`X ${kind(p, f).padEnd(6)} ${JSON.stringify(p)}`);
});

test("Y: the honest summary — where silent bundling actually survives", () => {
  const neutral = [
    "The opening uses four question marks and also the close uses two.",
    "Sentences run long in the opening and also run short at the close.",
    "One word repeats in the opening and also returns at the close.",
    "The opening uses I and also the close uses you.",
    "The opening leans past and also the close leans present.",
    "Sentences start with The in the opening and also start with I at the close.",
    "Dashes appear twice in the middle and also twice at the close.",
    "The longest sentence opens the piece and also the shortest closes it.",
    "The same word opens three sentences and also closes one.",
    "Four marks fall in the opening and also two fall at the close.",
  ];
  let silent = 0;
  const s: string[] = [];
  for (const p of neutral) if (kind(p) === "SILENT") { silent++; s.push(p); }
  console.log(`Y neutral observable lines: ${neutral.length - silent} handled, ${silent} silent`);
  for (const x of s) console.log(`   SILENT ${JSON.stringify(x)}`);
  console.log(`\nY each silent one: the second half has no verb ("twice at the close"), so it is a`);
  console.log(`Y continuation — one observation in two places, correctly kept whole.`);
});
