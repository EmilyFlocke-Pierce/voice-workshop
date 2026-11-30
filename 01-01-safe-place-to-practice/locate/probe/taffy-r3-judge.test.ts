// TAFFY run 3, probe 9: judge the 5 flags by hand, and test the silent-bundling with neutral vocabulary.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { judgingWord } from "../../../app/src/feedback/words.ts";
import { runPipeline } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

const SUBJECTS = "i you he she it we they the a this that my our sentences dashes colons commas brackets words punctuation rhythm pronouns tense opening close".split(" ");

// A crude grammatical read: subject present, then a finite verb, then a complement.
function looksComplete(s: string): boolean {
  const w = s.replace(/[.]$/, "").split(/\s+/).filter(Boolean).map((x) => x.toLowerCase().replace(/[^a-z']/g, ""));
  const hasSubject = w.length > 0 && (SUBJECTS.includes(w[0]) || w[0].endsWith("s") || /^[a-z]+$/.test(w[0]));
  const hasVerb = w.some((x) => /^(is|are|was|were|appears?|opens?|closes?|sits?|gathers?|thins?|shortens?|lengthens?|holds?|runs?|moves?|shifts?|starts?|ends?|collects?|clusters?|settles?|tightens?|loosens?|vanishes?|disappears?|changes?|turns?|leans?|uses?|climbs?|drops?)$/.test(x));
  return hasSubject && hasVerb && w.length >= 2;
}

test("T: the 5 R13 flags, each read out", () => {
  const flagged = [
    ["Dashes sit at the close and also open short.", "Dashes open short."],
    ["Dashes collect at the end and also open short.", "Dashes open short."],
    ["Question marks cluster at the close and also open short.", "Question marks open short."],
    ["Sentences shorten toward the close and also open short.", "Sentences open short."],
    ["Sentences shorten toward the end and also open short.", "Sentences open short."],
  ];
  for (const [inp, out] of flagged) {
    const words = out.split(/\s+/).filter(Boolean);
    console.log(`T ${JSON.stringify(out)}`);
    console.log(`   words=${words.length} subject=${JSON.stringify(words[0])} verb=${JSON.stringify(words[1])} complement=${JSON.stringify(words.slice(2).join(" "))}`);
    console.log(`   reads as a complete clause: ${looksComplete(out)}`);
  }
  console.log(`\nT verdict: all 5 are subject + verb + complement. "Dashes open short." is a sentence,`);
  console.log(`T not a fragment. The probe's 4-words-or-fewer rule flagged length, not grammar.`);
});

test("U: silent bundling with neutral, observable vocabulary only", () => {
  // Deliberately neutral: no evaluation, only what a reader can point at.
  const neutral: Array<[string, string]> = [
    ["Punctuation", "The opening uses four question marks and also the close uses two."],
    ["Sentence length", "Sentences run long in the opening and also run short at the close."],
    ["Repeated word", "One word repeats in the opening and also returns at the close."],
    ["Pronouns", "The opening uses I and also the close uses you."],
    ["Tense", "The opening leans past and also the close leans present."],
    ["Openings", "Sentences start with The in the opening and also start with I at the close."],
    ["Rhythm", "The pace is even in the opening and also even at the close."],
    ["Punctuation", "Dashes appear twice in the middle and also twice at the close."],
    ["Sentence length", "The longest sentence opens the piece and also the shortest closes it."],
    ["Repeated word", "The same word opens three sentences and also closes one."],
  ];
  let split = 0, whole = 0, silent = 0;
  for (const [f, p] of neutral) {
    const r = splitLine(line(p, f) as never);
    const k = r.lines.length >= 2 ? "SPLIT" : r.keptWhole.length ? "WHOLE" : "SILENT";
    if (k === "SPLIT") split++; else if (k === "WHOLE") whole++; else silent++;
    console.log(`U ${k.padEnd(6)} ${JSON.stringify(p)}`);
  }
  console.log(`\nU neutral vocabulary: split=${split} whole=${whole} SILENT=${silent} of ${neutral.length}`);
});

test("V: would a judging or interpretive line even reach the splitter", () => {
  const draft = "The door was open. I went in. Nobody spoke.";
  const interpretive = [
    "The rhythm tightens at the close and also the mood darkens.",
    "The sentences shorten toward the end and also the tone flattens.",
    "The images crowd the middle and also the voice falters at the close.",
  ];
  for (const p of interpretive) {
    const j = judgingWord(line(p) as never);
    const f = runPipeline(draft, [line(p)], null, null);
    console.log(`V ${JSON.stringify(p)}`);
    console.log(`   judgingWord=${JSON.stringify(j)} observations=${f.observations.length} unplaced=${f.unplaced.length} heldBack=${f.held_back}`);
  }
  console.log(`\nV none of these words is on the JUDGING list, so they reach the splitter and pass silently.`);
  console.log(`V They are also not observations of an observable feature, which is II.A.1's job, not II.B.2's.`);
});
