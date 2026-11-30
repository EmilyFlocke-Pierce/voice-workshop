// TAFFY locate probe 9: the split false positive, stated plainly.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

const cases: Array<[string, any]> = [
  ["one point, mid-sentence 'also'", { feature: "Punctuation", where: "opening", quotes: [{ quote: "a", place: "o" }, { quote: "b", place: "m" }], pattern: "Colons also appear twice in the opening." }],
  ["one point, 'also' in a clause", { feature: "Rhythm", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: "The rhythm is also steady in the last third." }],
  ["one point, semicolon inside a quotation-free list", { feature: "Dashes", where: "middle", quotes: [{ quote: "a", place: "m" }, { quote: "b", place: "e" }], pattern: "Two dashes sit in the middle; the second follows a question." }],
  ["genuine two points", { feature: "Rhythm and pronouns", where: "end", quotes: [{ quote: "a", place: "e" }, { quote: "b", place: "e" }], pattern: "Sentences shorten toward the end; also the pronoun moves to you." }],
];

test("SPLITFP", () => {
  for (const [name, o] of cases) {
    const { lines, keptWhole } = splitLine(o);
    console.log(`\nFP ${name}: bundled=${bundled(o)} lines=${lines.length} whole=${keptWhole.length}`);
    for (const l of lines) console.log(`   feature=${JSON.stringify(l.feature)} pattern=${JSON.stringify(l.pattern)} quotes=${l.quotes.length}`);
  }
});

test("SPLITFP: does any of the code's own pattern text trigger the split", () => {
  const draft = "She said nothing. She walked out. She came back. She sat down. She left. She waited.";
  for (const o of observe(draft)) {
    const { lines, keptWhole } = splitLine(o);
    console.log(`OWN ${o.feature}: lines=${lines.length} whole=${keptWhole.length} pattern=${JSON.stringify(o.pattern)}`);
  }
});
