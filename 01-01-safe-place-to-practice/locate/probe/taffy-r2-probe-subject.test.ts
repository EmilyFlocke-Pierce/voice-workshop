// TAFFY run 2, probe R3: does every split half keep a subject, on lines a reader would actually write?
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (feature: string, pattern: string) => ({ feature, where: "across the piece", quotes: two, pattern });

// Each of these names two observations and should split into two complete statements.
const TWO_POINT = [
  "Six marks in the piece, and there are also two semicolons.",
  "Sentences shorten toward the end and also lengthen in the middle.",
  "Sentences shorten toward the end; also the pronoun moves to you.",
  "Punctuation gathers at the end and also in the middle.",
  "The rhythm tightens in the last third and also loosens at the close.",
  "Repeated words cluster in the opening; also the tense shifts at the end.",
  "Sentences run short in the opening and also run long in the last third.",
  "The pronoun shifts to you; also the tense moves from past to present.",
  "Question marks gather in the middle; also the dashes thin at the end.",
  "The piece opens on a long sentence and also closes on a short one.",
  "Words repeat in the opening, and the tense also shifts at the end.",
  "The first third uses I; also the last third uses you.",
];

// A crude but honest test: does each half have a finite verb and a subject?
const VERBISH = /\b(is|are|was|were|appear|appears|run|runs|shorten|shortens|lengthen|lengthens|gather|gathers|tighten|tightens|loosen|loosens|cluster|clusters|shift|shifts|move|moves|thin|thins|repeat|repeats|use|uses|open|opens|close|closes|sit|sits|start|starts|end|ends|carry|carries)\b/i;

test("R3: two-point lines, does each half keep its subject", () => {
  for (const pattern of TWO_POINT) {
    const { lines, keptWhole } = splitLine(line("Rhythm", pattern));
    console.log(`\nP "${pattern}"`);
    if (keptWhole.length) { console.log(`   WHOLE (kept, not split)`); continue; }
    for (const l of lines) {
      const hasVerb = VERBISH.test(l.pattern);
      console.log(`   ${hasVerb ? "ok  " : "FRAG"} ${JSON.stringify(l.pattern)}`);
    }
  }
});

test("R3: the exact L3 claim, does a half drop the thing it described", () => {
  const cases = [
    "Punctuation gathers at the end and also in the middle.",
    "The second half shortens; the first stays long.",
    '"x; y" appears twice and also once more.',
    "Six marks in the piece. Also two semicolons.",
  ];
  for (const pattern of cases) {
    const { lines, keptWhole } = splitLine(line("Punctuation", pattern));
    console.log(`\nL "${pattern}" -> ${keptWhole.length ? "kept whole" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ")}`);
  }
});
