// TAFFY run 2, probe R11: is the fragment a narrow shape or a class? And does a borrowed subject ever go wrong?
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const Q = {
  opening: [{ quote: "Open one.", place: "opening" }],
  end: [{ quote: "End one.", place: "end" }],
  middle: [{ quote: "Mid one.", place: "middle" }],
};
const two = [Q.opening[0], Q.end[0]];
const three = [Q.opening[0], Q.middle[0], Q.end[0]];
const line = (feature: string, pattern: string, quotes: any = two) => ({ feature, where: "across the piece", quotes, pattern });
const out = (o: any) => {
  const { lines, keptWhole } = splitLine(o);
  return keptWhole.length ? "KEPT WHOLE" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ");
};

test("R11-A: one observation continued by a phrase (should stay whole)", () => {
  const cases = [
    "Punctuation gathers at the end and also in the middle.",
    "Dashes appear at the end and also at the close.",
    "The rhythm holds in the opening and also in the last third.",
    "Repetition sits in the opening and also at the close.",
    "Sentence length drops in the middle and also at the end.",
    "Question marks cluster at the start and also near the close.",
  ];
  for (const p of cases) console.log(`A ${JSON.stringify(p)} -> ${out(line("Punctuation", p))}`);
});

test("R11-B: two observations, each with its own verb (should split cleanly)", () => {
  const cases = [
    "Punctuation gathers at the end and also thins in the middle.",
    "The rhythm tightens in the last third and also loosens at the close.",
    "Sentences shorten toward the end and also lengthen in the middle.",
    "The pronoun moves to you and also the tense shifts to present.",
  ];
  for (const p of cases) console.log(`B ${JSON.stringify(p)} -> ${out(line("Rhythm", p))}`);
});

test("R11-C: borrowed subject — is it the right subject", () => {
  const cases = [
    "Sentences shorten toward the end and also lengthen in the middle.",
    "Punctuation gathers at the end and also appears twice in the opening.",
    "The opening runs long and also the close runs short.",
    "Dashes thin at the close; also semicolons gather in the middle.",
  ];
  for (const p of cases) console.log(`C ${JSON.stringify(p)} -> ${out(line("Rhythm", p))}`);
});

test("R11-D: does a split ever mis-assign the feature name", () => {
  const o = line("Rhythm and pronouns", "Sentences shorten toward the end. The pronoun moves to you.", three);
  const { lines } = splitLine(o);
  console.log(`D three quotes, two features, two sentences -> ${lines.map((l) => `${l.feature}:${l.quotes.length}`).join(" | ")}`);
  const o2 = line("Rhythm and pronouns and tense", "Sentences shorten. The pronoun moves. The tense shifts.", three);
  const r2 = splitLine(o2);
  console.log(`D three features, three sentences, three quotes -> ${r2.lines.map((l) => `${l.feature}:${l.quotes.length}`).join(" | ")}`);
  const o3 = line("Rhythm and pronouns", "Sentences shorten. The pronoun moves.", two);
  const r3 = splitLine(o3);
  console.log(`D two features, two sentences, two quotes -> ${r3.lines.map((l) => `${l.feature}:${l.quotes.length}`).join(" | ")}`);
});

test("R11-E: a line whose second half is a fragment still reaches observations, not unplaced", () => {
  const o = line("Punctuation", "Punctuation gathers at the end and also in the middle.");
  const { lines, keptWhole } = splitLine(o);
  console.log(`E lines=${lines.length} keptWhole=${keptWhole.length}`);
  console.log(`E the fragment lands in the reply's observations, with a quote: ${JSON.stringify(lines[1])}`);
});
