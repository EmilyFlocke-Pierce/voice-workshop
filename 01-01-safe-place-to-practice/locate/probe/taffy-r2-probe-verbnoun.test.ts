// TAFFY run 2, probe R12: the borrowed-subject path picks the wrong word as the verb.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
const out = (p: string) => {
  const { lines, keptWhole } = splitLine(line(p));
  return keptWhole.length ? "KEPT WHOLE" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ");
};

test("R12-A: nouns that are also in VERBS, in the first half", () => {
  const cases = [
    "Punctuation gathers at the end and also appears twice in the opening.",
    "Punctuation gathers at the start and also appears twice in the middle.",
    "Dashes sit at the close and also appear in the opening.",
    "Repetition sits at the end and also appears at the start.",
    "The rhythm holds to the end and also opens short.",
    "Question marks cluster at the close and also appear at the start.",
  ];
  for (const c of cases) console.log(`A ${JSON.stringify(c)}\n   -> ${out(c)}`);
});

test("R12-B: the same lines without a noun-verb homograph in the first half", () => {
  const cases = [
    "Punctuation gathers quickly and also appears twice in the opening.",
    "Punctuation gathers there and also appears twice in the opening.",
    "Sentences shorten toward the close and also appear twice.",
    "Sentences shorten and also appear twice.",
  ];
  for (const c of cases) console.log(`B ${JSON.stringify(c)}\n   -> ${out(c)}`);
});

test("R12-C: which words in VERBS are ordinary nouns", () => {
  const VERBS = "is are was were appear appears run runs get gets shorten shortens lengthen lengthens use uses lean leans repeat repeats start starts end ends sit sits show shows move moves come comes occur occurs shift shifts change changes grow grows drop drops stay stays return returns open opens close closes carry carries rise rises fall falls hold holds".split(" ");
  const nouns = ["start", "end", "close", "open", "run", "show", "move", "shift", "change", "drop", "return", "rise", "fall", "hold", "sit", "use", "lean", "repeat", "carry", "stay", "get"];
  const overlap = VERBS.filter((v) => nouns.includes(v));
  console.log(`C verb words that are also common nouns: ${overlap.join(", ")}`);
});

test("R12-D: how many of the four-field layout's own 'where' words are homographs", () => {
  // The layout's place values are 'opening', 'middle', 'end', 'whole piece' — the first and last are homographs.
  console.log(`D place words: opening (opens), end (ends) — both in VERBS`);
});
