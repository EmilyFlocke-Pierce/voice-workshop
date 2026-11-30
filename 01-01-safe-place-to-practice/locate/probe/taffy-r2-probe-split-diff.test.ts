// TAFFY run 2, probe R2: push II.B.2 and I.C.2 past the fixed cases.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const three = [...two, { quote: "c", place: "end" }];
const line = (feature: string, pattern: string, quotes: any = two) => ({ feature, where: "across the piece", quotes, pattern });
const show = (name: string, o: any) => {
  const { lines, keptWhole } = splitLine(o);
  console.log(`\n${name}: bundled=${bundled(o)} lines=${lines.length} whole=${keptWhole.length}`);
  for (const l of lines) console.log(`   feature=${JSON.stringify(l.feature)} q=${l.quotes.length} pattern=${JSON.stringify(l.pattern)}`);
  for (const l of keptWhole) console.log(`   WHOLE ${JSON.stringify(l.pattern)}`);
};

test("R2-A: lines that should stay whole (one observation)", () => {
  show("A1 also in one clause", line("Colons", "Colons also appear twice in the opening."));
  show("A2 also in one clause, mid", line("Rhythm", "The rhythm is also steady in the last third."));
  show("A3 'and' inside a feature noun", line("Command and control", "One point only."));
  show("A4 quoted 'and also'", line("Rhythm", '"a and also b" appears twice.'));
  show("A5 semicolon inside one clause", line("Dashes", "Two dashes sit in the middle; the second follows a question."));
  show("A6 'and' joining two adjectives", line("Punctuation", "Periods and commas appear equally."));
  show("A7 'and' joining two nouns of one feature", line("Sentence length and openings", "One point only."));
  show("A8 two sentences, one feature, no also", line("Rhythm", "Sentences run short. Sentences run long."));
  show("A9 'also' at the start of the only sentence", line("Rhythm", "Also the rhythm holds."));
  show("A10 quotes hold the only join", line("Rhythm", '"x; y" appears twice and also once more.'));
});

test("R2-B: lines that should split (two observations)", () => {
  show("B1 six marks and also", line("Punctuation", "Six marks in the piece, and there are also two semicolons."));
  show("B2 shorten and also lengthen", line("Sentence length", "Sentences shorten toward the end and also lengthen in the middle."));
  show("B3 semicolon then also", line("Rhythm and pronouns", "Sentences shorten toward the end; also the pronoun moves to you."));
  show("B4 new sentence starting Also", line("Punctuation", "Six marks in the piece. Also two semicolons."));
  show("B5 two features, two sentences", line("Rhythm and pronouns", "Sentences shorten toward the end. The pronoun moves to you."));
  show("B6 three features, three sentences", line("Rhythm and pronouns and tense", "Sentences shorten. The pronoun moves. The tense shifts.", three));
  show("B7 and also between predicates", line("Rhythm", "Sentences shorten toward the end and also they lengthen after."));
});

test("R2-C: subject keeping, and what happens without enough quotes", () => {
  show("C1 verb-first part borrows subject", line("Punctuation", "Six marks in the piece, and there are also two semicolons."));
  show("C2 one quote, two points", line("Punctuation", "Six marks in the piece, and there are also two semicolons.", [two[0]]));
  show("C3 no quotes at all", line("Punctuation", "Six marks in the piece, and there are also two semicolons.", []));
  show("C4 three quotes, two points", line("Punctuation", "Six marks in the piece, and there are also two semicolons.", three));
});

test("R2-D: I.C.2 by_position path and scattered changes", () => {
  // MANY scattered changes at the cap: prefix/suffix trimming cannot help.
  const a = Array.from({ length: 1900 }, (_, i) => `s${i % 7} t${i % 11}.`);
  const b = a.map((s, i) => (i % 2 === 0 ? `x${i % 5} y${i % 9}.` : s));
  const pa = a.join(" ");
  const pb = b.join(" ");
  console.log(`\nD1 chars a=${pa.length} b=${pb.length} fitsA=${pa.length <= 8000} fitsB=${pb.length <= 8000} sentences=${a.length}`);
  const t0 = performance.now();
  const d = diffTries(pa, pb);
  const ms = performance.now() - t0;
  console.log(`D1 by_position=${d.by_position} changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)} in ${ms.toFixed(1)}ms`);
  console.log(`D1 first change ${JSON.stringify(d.changes[0])}`);

  // A full rewrite, same length.
  const r = Array.from({ length: 600 }, (_, i) => `r${i % 3}.`).join(" ");
  const q = Array.from({ length: 600 }, (_, i) => `q${i % 3}.`).join(" ");
  const t1 = performance.now();
  const d2 = diffTries(r, q);
  console.log(`D2 full rewrite by_position=${d2.by_position} changes=${d2.changes.length} in ${(performance.now() - t1).toFixed(1)}ms`);

  // An insertion in the middle of a long draft: does a shift survive?
  const long = Array.from({ length: 900 }, (_, i) => `L${i}.`).join(" ");
  const inserted = long.replace("L500.", "L500. NEW SENTENCE HERE.");
  const d3 = diffTries(long, inserted);
  console.log(`D3 insertion: changes=${d3.changes.length} ${JSON.stringify(d3.changes.map((c) => [c.kind, c.before, c.after]))}`);

  // A deletion in the middle of a long draft.
  const deleted = long.replace("L500. ", "");
  const d4 = diffTries(long, deleted);
  console.log(`D4 deletion: changes=${d4.changes.length} ${JSON.stringify(d4.changes.map((c) => [c.kind, c.before, c.after]))}`);
});

test("R2-E: identical retry and near-identical retries", () => {
  for (const [name, a, b] of [
    ["identical", "One. Two. Three.", "One. Two. Three."],
    ["trailing space", "One. Two.", "One. Two. "],
    ["whitespace between", "One. Two.", "One.  Two."],
    ["final period dropped", "One. Two.", "One. Two"],
    ["curly apostrophe", "I can't. You can't.", "I can't. You can't."],
  ] as Array<[string, string, string]>) {
    const d = diffTries(a, b);
    console.log(`E ${name}: changes=${d.changes.length} ${JSON.stringify(d.changes.map((c) => [c.kind, c.before, c.after]))}`);
  }
});
