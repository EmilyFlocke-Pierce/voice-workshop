// TAFFY run 2, probe R1: rerun run 1's break-finding probes against the new code.
// Run 1 files: taffy-probe9 (split false positive), taffy-probe10 (400-sentence window),
// taffy-probe (split shape table + identical retry), taffy-probe8 (clipped 1411 sentences).
import { test } from "node:test";
import { splitLine, bundled, patternParts } from "../../../app/src/feedback/split.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";
import { feedbackFor } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (feature: string, pattern: string, quotes = two) => ({ feature, where: "across the piece", quotes, pattern });

test("R1-A: run 1's II.B.2 break, the exact line", () => {
  const o = line("Punctuation", "Colons also appear twice in the opening.");
  const { lines, keptWhole } = splitLine(o);
  console.log(`A1 bundled=${bundled(o)} lines=${lines.length} whole=${keptWhole.length}`);
  for (const l of lines) console.log(`   ${JSON.stringify(l.pattern)}`);
  console.log(`A1 patternParts=${JSON.stringify(patternParts(o.pattern, 1))}`);
});

test("R1-B: run 1's other split breaks", () => {
  const cases: Array<[string, any]> = [
    ["'also' mid-clause", line("Rhythm", "The rhythm is also steady in the last third.")],
    ["'also' in a list clause", line("Dashes", "Two dashes sit in the middle; the second follows a question.")],
    ["six marks, and also", line("Punctuation", "Six marks in the piece, and there are also two semicolons.")],
    ["feature joined, one pattern point", line("Rhythm and pronouns", "Sentences run 6 words. The pronoun moves to you.")],
    ["genuine two points", line("Rhythm and pronouns", "Sentences shorten toward the end; also the pronoun moves to you.")],
    ["feature 'and' inside a noun", line("Command and control", "One point only.")],
    ["quoted 'and also'", line("Rhythm", '"a and also b" appears twice.')],
    ["two sentences, feature joined", line("Rhythm and pronouns", "Sentences shorten toward the end. The pronoun moves to you.")],
  ];
  for (const [name, o] of cases) {
    const { lines, keptWhole } = splitLine(o);
    console.log(`\nB ${name}: bundled=${bundled(o)} lines=${lines.length} whole=${keptWhole.length}`);
    for (const l of lines) console.log(`   feature=${JSON.stringify(l.feature)} quotes=${l.quotes.length} pattern=${JSON.stringify(l.pattern)}`);
    for (const l of keptWhole) console.log(`   WHOLE ${JSON.stringify(l.pattern)}`);
  }
});

test("R1-C: run 1's I.C.2 break, the clipped 582-sentence draft", () => {
  const beat = ["Morning.", "Cold floor.", "Kettle on.", "No milk.", "The paper on the step.", "Same headline.", "I read it twice.", "Still the same.", "I put it down.", "The phone rang.", "I let it.", "It stopped.", "I made toast.", "It burned."];
  const parts: string[] = [];
  while (parts.join(" ").length < 7900) parts.push(beat[parts.length % beat.length]);
  const draft = parts.join(" ");
  const n = sentencesOf(draft).length;
  console.log(`\nC clipped chars=${draft.length} sentences=${n} fits=${draft.length <= 8000}`);
  for (const at of [50, 300, 399, 401, 480, n - 1]) {
    if (at >= n) continue;
    const changed = parts.slice();
    changed[at] = "Everything changed here.";
    const d = diffTries(draft, changed.join(" "));
    console.log(`C change at sentence ${at} -> ${d.changes.length} change(s), by_position=${d.by_position}, compared=${JSON.stringify(d.sentences_compared)}`);
    if (at === 401 && d.changes.length) console.log(`   found: ${JSON.stringify(d.changes[0])}`);
  }
});

test("R1-D: run 1's 1411-sentence clipped style", () => {
  const words = ["Yes", "No", "Wait", "Go", "Stay", "Here", "There", "Now", "Then", "Still"];
  const parts: string[] = [];
  let i = 0;
  while (parts.join(" ").length < 7900) { parts.push(`${words[i % words.length]}.`); i++; }
  const draft = parts.join(" ");
  const n = sentencesOf(draft).length;
  console.log(`\nD chars=${draft.length} sentences=${n} fits=${draft.length <= 8000}`);
  const changed = parts.slice();
  changed[n - 5] = "Changed.";
  const d = diffTries(draft, changed.join(" "));
  console.log(`D change at sentence ${n - 5} -> ${d.changes.length} change(s) by_position=${d.by_position} compared=${JSON.stringify(d.sentences_compared)}`);
});

test("R1-E: run 1's identical-retry quirk", () => {
  const a = "One. Two. Three.";
  const d = diffTries(a, a);
  console.log(`\nE identical -> changes=${d.changes.length} by_position=${d.by_position} compared=${JSON.stringify(d.sentences_compared)}`);
  const ws = diffTries("One. Two.", "One.  Two.");
  console.log(`E whitespace-only difference -> changes=${ws.changes.length}`);
  const punct = diffTries("One. Two.", "One. Two");
  console.log(`E dropped final period -> changes=${punct.changes.length} ${JSON.stringify(punct.changes)}`);
});

test("R1-F: run 1's whole-draft diff shapes, for regression", () => {
  const shapes: Array<[string, string, string]> = [
    ["one sentence edited", "One. Two. Three.", "One. Two now. Three."],
    ["punctuation only", "One. Two. Three.", "One. Two! Three."],
    ["reordered", "One. Two. Three.", "Three. One. Two."],
    ["word inside a long sentence", "I waited by the door and counted the cars that did not stop.", "I waited by the gate and counted the cars that did not stop."],
    ["new paragraph", "One. Two.", "One.\n\nTwo."],
    ["empty retry", "One. Two.", ""],
    ["added at the end", "One. Two.", "One. Two. Three."],
    ["removed from the middle", "One. Two. Three.", "One. Three."],
  ];
  for (const [name, a, b] of shapes) {
    const d = diffTries(a, b);
    console.log(`F ${name}: ${d.changes.length} :: ${JSON.stringify(d.changes.map((c) => [c.kind, c.before, c.after]))}`);
  }
});

test("R1-G: the reader still fits its own rules after the split change", () => {
  const pieces = [
    "Perhaps the light was wrong. I waited by the door. Perhaps nobody came. Perhaps it rained.",
    "She said nothing. She walked out. She came back. She sat down. The room was cold. She left again.",
    "I walked to the shop. I bought a paper. I sat on the step. I am sitting here now. I see the street. I watch the cars.",
  ];
  for (const text of pieces) {
    const f = feedbackFor(text, null, null);
    const bundledCount = f.observations.filter((o) => bundled(o)).length;
    console.log(`G lines=${f.observations.length} bundled=${bundledCount} unplaced=${f.unplaced.length} held=${f.held_back}`);
    if (bundledCount) for (const o of f.observations.filter((o) => bundled(o))) console.log(`   BUNDLED ${JSON.stringify(o)}`);
  }
});
