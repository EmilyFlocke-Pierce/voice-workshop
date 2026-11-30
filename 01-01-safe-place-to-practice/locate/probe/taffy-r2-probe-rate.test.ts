// TAFFY run 2, probe R13: how often does the borrowed-subject path garble an ordinary two-point line?
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

const FIRST_HALVES = [
  "Punctuation gathers at the end",
  "Punctuation gathers at the start",
  "Punctuation gathers in the middle",
  "Dashes sit at the close",
  "Dashes collect at the end",
  "Question marks cluster at the close",
  "Repetition sits at the end",
  "The rhythm holds to the end",
  "Sentences shorten toward the close",
  "Sentences shorten toward the end",
  "The pronoun settles in the opening",
  "The tense holds in the opening",
];
const SECOND_HALVES = [
  "also appears twice in the opening",
  "also appears at the start",
  "also open short",
  "also they lengthen after",
];

test("R13: rate of garbling across ordinary first and second halves", () => {
  let total = 0;
  let garbled = 0;
  let fragment = 0;
  let clean = 0;
  let whole = 0;
  const examples: string[] = [];
  for (const f of FIRST_HALVES) {
    for (const s of SECOND_HALVES) {
      const pattern = `${f} and ${s}.`;
      total++;
      const { lines, keptWhole } = splitLine(line(pattern));
      if (keptWhole.length) { whole++; continue; }
      // A clean split has two grammatical statements. A garbled one repeats the first half's tail.
      const second = lines[1]?.pattern ?? "";
      const firstSubject = lines[0]?.pattern.replace(/\s+\S+\.$/, "") ?? "";
      const words = second.split(/\s+/);
      const isFragment = words.length <= 4;
      const isGarbled = /\b(at|in|to|toward|towards)\s+the\s+(appear|opens|they|open)\b/i.test(second) || /\bthe\s+(appears?|opens?)\b/.test(second);
      if (isGarbled) { garbled++; if (examples.length < 6) examples.push(`GARBLED: ${JSON.stringify(pattern)}\n         -> ${JSON.stringify(second)}`); }
      else if (isFragment) { fragment++; }
      else clean++;
    }
  }
  console.log(`\nR13 total=${total} clean=${clean} fragment=${fragment} garbled=${garbled} keptWhole=${whole}`);
  for (const e of examples) console.log(e);
});

test("R13-B: the garbling in words, the exact case", () => {
  const pattern = "Punctuation gathers at the end and also appears twice in the opening.";
  const { lines } = splitLine(line(pattern));
  console.log(`\nIN  "${pattern}"`);
  for (const l of lines) console.log(`OUT ${JSON.stringify(l.pattern)}`);
  console.log(`The true second observation is: "Punctuation appears twice in the opening."`);
});

test("R13-C: why — which word the subject search picked", () => {
  const VERBS = new Set("is are was were appear appears run runs get gets shorten shortens lengthen lengthens use uses lean leans repeat repeats start starts end ends sit sits show shows move moves come comes occur occurs shift shifts change changes grow grows drop drops stay stays return returns open opens close closes carry carries rise rises fall falls hold holds".split(" "));
  const clause = "Punctuation gathers at the end";
  const words = clause.split(/\s+/);
  const at = words.findIndex((w) => VERBS.has(w.toLowerCase().replace(/[^a-z]/g, "")));
  console.log(`\nC clause=${JSON.stringify(clause)} words=${JSON.stringify(words)}`);
  console.log(`C first VERBS match at index ${at} = ${JSON.stringify(words[at])} (the noun, not "gathers")`);
  console.log(`C subject taken = ${JSON.stringify(words.slice(0, at).join(" "))}`);
  console.log(`C "gathers" in VERBS: ${VERBS.has("gathers")}; "collects": ${VERBS.has("collects")}; "cluster": ${VERBS.has("cluster")}`);
});
