// TAFFY run 3, probe 1: rerun run 2's R13 48-combination sweep, and judge the flags by hand.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

// The exact lists from run 2's taffy-r2-probe-rate.test.ts.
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

const VERBISH = /\b(is|are|was|were|appear|appears|run|runs|shorten|shortens|lengthen|lengthens|gather|gathers|tighten|tightens|loosen|loosens|cluster|clusters|shift|shifts|move|moves|thin|thins|repeat|repeats|use|uses|open|opens|close|closes|sit|sits|start|starts|end|ends|carry|carries|collect|collects|settle|settles|hold|holds|lengthen|lengthens)\b/i;

test("A: the 48 combinations, classified", () => {
  let clean = 0, fragment = 0, garbled = 0, whole = 0;
  const flagged: string[] = [];
  const details: string[] = [];
  for (const f of FIRST_HALVES) {
    for (const s of SECOND_HALVES) {
      const pattern = `${f} and ${s}.`;
      const { lines, keptWhole } = splitLine(line(pattern));
      if (keptWhole.length) {
        whole++;
        details.push(`WHOLE  ${JSON.stringify(pattern)}`);
        continue;
      }
      const second = lines[1]?.pattern ?? "";
      const words = second.split(/\s+/).filter(Boolean);
      const isGarbled = /\b(at|in|to|toward|towards)\s+the\s+(appear|opens|they|open)\b/i.test(second) || /\bthe\s+(appears?|opens?)\b/.test(second);
      const isFragment = words.length <= 4;
      if (isGarbled) { garbled++; flagged.push(`GARBLED ${JSON.stringify(pattern)} -> ${JSON.stringify(second)}`); }
      else if (isFragment) { fragment++; flagged.push(`FRAG?   ${JSON.stringify(pattern)} -> ${JSON.stringify(second)}`); }
      else { clean++; details.push(`CLEAN  ${JSON.stringify(pattern)}\n         -> ${JSON.stringify(lines[0].pattern)}  ||  ${JSON.stringify(second)}`); }
    }
  }
  console.log(`\nA totals: clean=${clean} fragment=${fragment} garbled=${garbled} whole=${whole} of ${FIRST_HALVES.length * SECOND_HALVES.length}`);
  for (const f of flagged) console.log(`A ${f}`);
  console.log("\nA every line, so the 5 flags can be judged by eye:");
  for (const d of details) console.log(`A ${d}`);
});

test("B: what 'whole' means here — is a clearly two-point line ever kept whole?", () => {
  // The 29 wholes: which second halves caused them, and is the whole defensible?
  const wholeCases: string[] = [];
  for (const f of FIRST_HALVES) {
    for (const s of SECOND_HALVES) {
      const pattern = `${f} and ${s}.`;
      const r = splitLine(line(pattern));
      if (r.keptWhole.length) wholeCases.push(`${JSON.stringify(pattern)}  [why: ${r.why ?? "(no reason)"}]`);
    }
  }
  console.log(`\nB kept-whole cases: ${wholeCases.length}`);
  for (const c of wholeCases.slice(0, 12)) console.log(`B ${c}`);
});
