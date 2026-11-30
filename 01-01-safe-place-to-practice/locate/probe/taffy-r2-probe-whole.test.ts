// TAFFY run 2, probe R4: the riskiest stay-whole shape — a two-part feature name plus a
// two-sentence single observation. And the adverbial-second-half fragment class.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (feature: string, pattern: string) => ({ feature, where: "across the piece", quotes: two, pattern });
const show = (name: string, o: any) => {
  const { lines, keptWhole } = splitLine(o);
  console.log(`\n${name} | feature=${JSON.stringify(o.feature)}`);
  console.log(`   bundled=${bundled(o)} lines=${lines.length} whole=${keptWhole.length}`);
  for (const l of lines) console.log(`   SPLIT feature=${JSON.stringify(l.feature)} pattern=${JSON.stringify(l.pattern)}`);
};

test("R4-A: joined feature name, one observation written as two sentences", () => {
  show("A1 'Rhythm and pace', two sentences one point", line("Rhythm and pace", "The rhythm holds steady. It does not shift."));
  show("A2 'Sentence length and openings', two sentences", line("Sentence length and openings", "Both stay flat. Neither moves."));
  show("A3 'Punctuation and dashes', two sentences", line("Punctuation and dashes", "Six marks in the piece. Two of them are dashes."));
  show("A4 'Rhythm / pronouns', two sentences", line("Rhythm / pronouns", "The rhythm holds. Nothing shifts."));
});

test("R4-B: the adverbial second half (no verb) — a split that leaves a fragment", () => {
  show("B1 gathers at the end and also in the middle", line("Punctuation", "Punctuation gathers at the end and also in the middle."));
  show("B2 appears twice and also once more", line("Rhythm", '"x; y" appears twice and also once more.'));
  show("B3 sits in the middle; also at the close", line("Dashes", "Two dashes sit in the middle; also at the close."));
  show("B4 starts short and also long", line("Openings", "The opening starts short and also long."));
});

test("R4-C: the clear two-point cases CANDY named, for the record", () => {
  show("C1 six marks and also", line("Punctuation", "Six marks in the piece, and there are also two semicolons."));
  show("C2 semicolon then also", line("Rhythm and pronouns", "Sentences shorten toward the end; also the pronoun moves to you."));
  show("C3 shortens and also lengthens", line("Sentence length", "Sentences shorten toward the end and also lengthen in the middle."));
  show("C4 stays whole: also inside one clause", line("Colons", "Colons also appear twice in the opening."));
});
