// TAFFY run 2, probe R8: characterize the split fragment class precisely.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

const PREPS = ["in the middle", "at the close", "in the opening", "toward the end", "across the piece", "near the close"];
const ADJ = ["less often", "more often", "twice as often"];

test("R8-A: 'and also' + prepositional phrase", () => {
  for (const p of PREPS) {
    const pat = `Punctuation gathers at the end and also ${p}.`;
    const { lines, keptWhole } = splitLine(line(pat));
    console.log(`P "${pat}" -> ${keptWhole.length ? "KEPT WHOLE" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ")}`);
  }
});

test("R8-B: 'and also' + bare adverb phrase", () => {
  for (const a of ADJ) {
    const pat = `Dashes appear at the end and also ${a}.`;
    const { lines, keptWhole } = splitLine(line(pat));
    console.log(`A "${pat}" -> ${keptWhole.length ? "KEPT WHOLE" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ")}`);
  }
});

test("R8-C: 'and also' with a real clause (should work)", () => {
  for (const pat of [
    "Punctuation gathers at the end and also thins in the middle.",
    "Dashes appear at the end and also the colons gather there.",
    "Sentences shorten toward the end and also lengthen in the middle.",
  ]) {
    const { lines } = splitLine(line(pat));
    console.log(`C "${pat}" -> ${lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ")}`);
  }
});

test("R8-D: semicolon + 'also' + preposition (same class?)", () => {
  for (const pat of ["Two dashes sit in the middle; also at the close.", "Six marks sit at the end; also in the middle."]) {
    const { lines } = splitLine(line(pat));
    console.log(`D "${pat}" -> ${lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ")}`);
  }
});

test("R8-E: is a fragment line accepted by the layout", () => {
  // The fragment lands in observations, not unplaced, so nothing downstream catches it.
  const { lines } = splitLine(line("Punctuation gathers at the end and also in the middle."));
  for (const l of lines) console.log(`E ${JSON.stringify(l.pattern)} quotes=${l.quotes.length} keys=${Object.keys(l).join(",")}`);
});
