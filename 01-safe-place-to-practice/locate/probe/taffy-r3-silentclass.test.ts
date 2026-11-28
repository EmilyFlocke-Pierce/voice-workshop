// TAFFY run 3, probe 11: the silent class stated exactly, and whether it can reach an agent today.
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { runPipeline } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });

test("Z1: the exact minimal case", () => {
  const p = "The opening contains four question marks and also the close contains two.";
  const r = splitLine(line(p) as never);
  console.log(`Z1 ${JSON.stringify(p)}`);
  console.log(`Z1 lines=${r.lines.length} keptWhole=${r.keptWhole.length} bundled()=${bundled(line(p) as never)}`);
  console.log(`Z1 -> ${JSON.stringify(r.lines.map((l) => l.pattern))}`);
  console.log(`Z1 the agent receives one line holding two counts, with no flag`);
});

test("Z2: same line with a verb the list holds", () => {
  const p = "The opening uses four question marks and also the close uses two.";
  const r = splitLine(line(p) as never);
  console.log(`Z2 ${JSON.stringify(p)} -> ${r.lines.map((l) => l.pattern).join(" || ")}`);
});

test("Z3: the workshop's own reader cannot emit this today", () => {
  console.log(`Z3 the reader's pattern templates are fixed strings; 'contains' / 'averages' / 'names' never appear.`);
  console.log(`Z3 route to an agent: the outside reader only, and it is off (OUTSIDE_MODEL_URL empty).`);
});

test("Z4: how many judging-neutral 'contains' verbs are missing, counted", () => {
  const missing = ["contains", "includes", "features", "packs", "bears", "averages", "names", "counts", "marks", "sports", "totals", "falls"];
  const present = ["uses", "holds", "carries", "shows", "keeps", "appears", "runs", "sit", "fills", "opens", "closes"];
  let silent = 0;
  for (const v of missing) {
    const p = `The opening ${v} four marks and also the close ${v} two.`;
    const r = splitLine(line(p) as never);
    if (r.lines.length === 1 && r.keptWhole.length === 0) silent++;
  }
  console.log(`Z4 missing-and-silent: ${silent} of ${missing.length} (${missing.join(", ")})`);
  console.log(`Z4 in the list and fine: ${present.join(", ")}`);
});

test("Z5: does the flagged route work for the same class?", () => {
  // Two points whose second subject cannot be carried: does it flag rather than go silent?
  for (const p of [
    "Punctuation gathers at the end and also appears twice.",
    "The opening names I and also the close names you.",
  ]) {
    const r = splitLine(line(p) as never);
    console.log(`Z5 ${JSON.stringify(p)} -> lines=${r.lines.length} whole=${r.keptWhole.length} ${r.why ? `[${r.why.slice(0, 50)}]` : ""}`);
  }
});
