// TAFFY run 3, probe 4: does a two-point line that cannot be carried reach unplaced with its reason?
import { test } from "node:test";
import { runPipeline } from "../../../app/src/feedback/index.ts";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { CODE_VERSION } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
const draft = "The door was open. I went in. Nobody spoke.";

function routed(pattern: string, feature = "Punctuation") {
  const f = runPipeline(draft, [line(pattern, feature)], null, null);
  return {
    lines: f.observations.map((o) => o.pattern),
    unplaced: f.unplaced.map((u) => u.why_it_does_not_fit),
    version: f.code_version,
  };
}

test("E: unplaced routing and reason text", () => {
  console.log(`CODE_VERSION=${CODE_VERSION}`);
  const cases = [
    "Dashes sit at the close and also appears twice in the opening.",
    "Punctuation gathers at the end and also they lengthen after.",
    "Question marks gather in the middle and also dashes thin at the end.",
    "Punctuation gathers at the end and also in the middle.",
  ];
  for (const p of cases) {
    const r = routed(p);
    console.log(`\nE ${JSON.stringify(p)}`);
    console.log(`   lines=${JSON.stringify(r.lines)}`);
    console.log(`   unplaced=${JSON.stringify(r.unplaced)}`);
  }
});

test("F: a pronoun-subject second point — is keeping it whole the right call?", () => {
  const cases = [
    "Punctuation gathers at the end and also they lengthen after.",
    "The rhythm slows at the close and also it tightens in the middle.",
    "Sentences shorten toward the end and also this repeats in the middle.",
    "The pronoun shifts at the end and also that changes the address.",
  ];
  for (const p of cases) {
    const r = splitLine(line(p) as never);
    console.log(`F ${JSON.stringify(p)}`);
    console.log(`   -> ${r.keptWhole.length ? `WHOLE [${r.why}]` : r.lines.map((l) => JSON.stringify(l.pattern)).join(" || ")}`);
  }
});

test("G: three-part lines", () => {
  const three = [{ quote: "a", place: "opening" }, { quote: "b", place: "middle" }, { quote: "c", place: "end" }];
  const cases: Array<[string, any]> = [
    ["Punctuation gathers at the end; the pronoun moves to you; the tense shifts.", "Punctuation", three],
    ["Sentences shorten. Also the pronoun moves. Also the tense shifts.", "Punctuation", three],
    ["Dashes thin at the close; also commas cluster in the middle; also brackets vanish.", "Punctuation", three],
  ];
  for (const [p, feature, quotes] of cases) {
    const r = splitLine({ feature, where: "across the piece", quotes, pattern: p } as never);
    console.log(`G ${JSON.stringify(p)}`);
    console.log(`   -> ${r.keptWhole.length ? `WHOLE [${r.why}]` : r.lines.map((l) => JSON.stringify(l.pattern)).join(" || ")} (quotes=${r.lines.map((l) => l.quotes.length).join(",")})`);
  }
});
