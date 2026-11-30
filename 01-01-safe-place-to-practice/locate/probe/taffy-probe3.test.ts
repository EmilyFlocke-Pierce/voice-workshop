// TAFFY locate probe 3: the boundaries I want to name precisely.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { layoutMismatch } from "../../../app/src/feedback/layout.ts";

test("SPLIT shapes: what happens to each", () => {
  const cases: Array<[string, any]> = [
    ["two sentences in the pattern, feature joined by 'and'", { feature: "Rhythm and pronouns", where: "end", quotes: [{ quote: "a", place: "e1" }, { quote: "b", place: "e2" }], pattern: "Sentences run 6 words. The pronoun moves to you." }],
    ["'also' mid-sentence, one point", { feature: "Punctuation", where: "across the piece", quotes: [{ quote: "a", place: "o" }, { quote: "b", place: "e" }], pattern: "Six marks in the piece, and there are also two semicolons." }],
    ["semicolon join, one quote", { feature: "Rhythm", where: "end", quotes: [{ quote: "a", place: "e" }], pattern: "x; y" }],
    ["three features, two quotes", { feature: "Rhythm and pronouns and tense", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: "p1; p2; p3" }],
    ["feature with slash", { feature: "Rhythm / pronouns", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: "p1; p2" }],
    ["quotes enough, features not joined", { feature: "Rhythm", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: "p1; also p2" }],
    ["'and' inside a feature word", { feature: "Command and control", where: "end", quotes: [{ quote: "a", place: "e" }], pattern: "p" }],
    ["quote text with 'and also'", { feature: "Rhythm", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: '"a and also b" appears twice.' }],
  ];
  for (const [name, o] of cases) {
    const b = bundled(o);
    const { lines, keptWhole } = splitLine(o);
    console.log(`\nSHAPE ${name}\n  bundled=${b} lines=${lines.length} whole=${keptWhole.length}`);
    for (const l of lines) console.log(`  -> feature=${JSON.stringify(l.feature)} quotes=${l.quotes.length} pattern=${JSON.stringify(l.pattern)}`);
    for (const l of keptWhole) console.log(`  -> WHOLE pattern=${JSON.stringify(l.pattern)}`);
  }
});

test("DIFF: the 400-sentence window", () => {
  const short = Array.from({ length: 600 }, (_, i) => `w${i}.`).join(" ");
  const changed = short.replace("w550.", "w550 changed.");
  console.log(`DIFFLEN input sentences=600 len=${short.length} (cap 8000)`);
  const d = diffTries(short, changed);
  console.log(`DIFFLEN changes found=${d.changes.length} :: ${JSON.stringify(d.changes.slice(0, 3))}`);
  // Under the cap and past the window?
  const legal = Array.from({ length: 500 }, (_, i) => `g${i}.`).join(" ");
  console.log(`DIFFLEN legal length=${legal.length} over8000=${legal.length > 8000}`);
  const d2 = diffTries(legal, legal.replace("g450.", "g450 changed."));
  console.log(`DIFFLEN in-window-500 changes=${d2.changes.length}`);
});

test("OBSERVE: minimum size for each feature to be reachable", () => {
  const five = "She said nothing. She walked out. She came back. She sat down. She left.";
  const six = five + " She waited.";
  console.log(`MIN five -> ${feedbackFor(five, null, null).observations.map((o) => o.feature).join(" | ")}`);
  console.log(`MIN six  -> ${feedbackFor(six, null, null).observations.map((o) => o.feature).join(" | ")}`);
  // A repeated word that is capitalised at a sentence start, quoted?
  const cap = "Perhaps the light was wrong. Perhaps nobody came. Perhaps it rained. Perhaps that was all.";
  for (const o of feedbackFor(cap, null, null).observations) console.log(`MIN cap ${JSON.stringify(o)}`);
});

test("OBSERVE: quotes always inside the draft", () => {
  const drafts = [
    'He said "hello" and left. She said "goodbye" and stayed. They said "maybe" and waited.',
    "I waited... and waited... and waited. The road was empty. Nobody came. I left.",
    "A well-known, half-lit room. A badly-kept, long-empty house. A slow-moving, grey-eyed cat.",
  ];
  for (const text of drafts) {
    for (const o of feedbackFor(text, null, null).observations) {
      for (const q of o.quotes) {
        if (!text.includes(q.quote)) console.log(`QUOTE MISS in ${JSON.stringify(text.slice(0, 30))}: ${JSON.stringify(q.quote)}`);
      }
    }
  }
  console.log("QUOTE check done");
});
