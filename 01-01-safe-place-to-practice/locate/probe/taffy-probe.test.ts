// TAFFY locate probe: pure functions only. Lives outside app/, imports app/src read-only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { feedbackFor, runPipeline } from "../../../app/src/feedback/index.ts";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";
import { judgingWord, plainWords, JUDGING } from "../../../app/src/feedback/words.ts";
import { layoutMismatch, redacted, asText, LAYOUT_VERSION } from "../../../app/src/feedback/layout.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

const P = (s: string) => {
  console.log(s);
};

test("PROBE split: two features, one pattern point", () => {
  const o = {
    feature: "Rhythm and pronouns",
    where: "end",
    quotes: [{ quote: "a", place: "end" }, { quote: "b", place: "end" }],
    pattern: "Sentences run 6 words. The pronoun moves to you.",
  };
  const { lines, keptWhole } = splitLine(o as never);
  P(`SPLIT1 lines=${lines.length} whole=${keptWhole.length} :: ${JSON.stringify(lines.map((l) => [l.feature, l.pattern]))}`);
});

test("PROBE split: 'also' mid-sentence with no second point", () => {
  const o = {
    feature: "Punctuation",
    where: "across the piece",
    quotes: [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }],
    pattern: "Six marks in the piece, and there are also two semicolons.",
  };
  const { lines, keptWhole } = splitLine(o as never);
  P(`SPLIT2 lines=${lines.length} whole=${keptWhole.length} :: ${JSON.stringify(lines.map((l) => l.pattern))}`);
});

test("PROBE split: a real two-point line, quotes enough", () => {
  const o = {
    feature: "Rhythm and pronouns",
    where: "end",
    quotes: [{ quote: "a", place: "end" }, { quote: "b", place: "end" }],
    pattern: "sentences shorten; also the pronoun moves to you",
  };
  const { lines } = splitLine(o as never);
  P(`SPLIT3 ${JSON.stringify(lines.map((l) => [l.feature, l.quotes.length, l.pattern]))}`);
});

test("PROBE judging word: every word in the list, and near misses", () => {
  for (const w of JUDGING) {
    const hit = judgingWord({ feature: `x ${w} y`, where: "end", quotes: [], pattern: "p" });
    if (!hit) P(`JUDGE MISS: "${w}" not caught`);
  }
  const near = ["goodness", "shoulder", "mustard", "workshop", "improvement", "nice"];
  for (const w of near) {
    const hit = judgingWord({ feature: `x ${w} y`, where: "end", quotes: [], pattern: "p" });
    P(`NEAR "${w}" -> ${hit ?? "passes"}`);
  }
  // A judging word inside a quote must pass.
  const quoted = judgingWord({ feature: "Rhythm", where: "end", quotes: [], pattern: '"it was a good day" appears 3 times' });
  P(`QUOTED judging word inside quotes -> ${quoted ?? "passes"}`);
});

test("PROBE observe: my own fresh pieces", () => {
  const pieces: Record<string, string> = {
    oneWord: "Wait.",
    twoSent: "The door was open. I went in.",
    repeatOpen: "She said nothing. She walked out. She came back. She sat down. The room was cold. She left again.",
    punctuation: "Why? Why not! Why now? Who? Who else? Who knows?",
    tenseShift: "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. I see the street. I watch the cars. I wait for someone.",
    longOne: "a ".repeat(400) + "end.",
    noSentence: "   ",
    emoji: "🙂 🙂 🙂",
  };
  for (const [name, text] of Object.entries(pieces)) {
    const f = feedbackFor(text, "an intent", "a scope");
    const bad = f.observations.filter((o) => {
      const m = layoutMismatch(o, text);
      return m !== null;
    });
    P(`OBS ${name}: ${f.observations.length} lines, ${bad.length} misfit, ${f.unplaced.length} unplaced, held=${f.held_back}`);
    for (const b of bad) P(`   MISFIT: ${layoutMismatch(b, text)} :: ${JSON.stringify(b)}`);
    for (const o of f.observations) {
      if (judgingWord(o)) P(`   JUDGE LEAK: ${judgingWord(o)} in ${JSON.stringify(o)}`);
    }
  }
});

test("PROBE observe: does any reader line assume intent", () => {
  const text = "The door was open. I went in. The room was cold. Nobody spoke. I waited. Then I left.";
  const f = feedbackFor(text, null, null);
  for (const o of f.observations) P(`LINE ${JSON.stringify(o)}`);
});

test("PROBE diff: several retry shapes", () => {
  const shapes: Array<[string, string, string]> = [
    ["one sentence edited", "One. Two. Three.", "One. Two now. Three."],
    ["punctuation only", "One. Two. Three.", "One. Two! Three."],
    ["reordered", "One. Two. Three.", "Three. One. Two."],
    ["identical", "One. Two. Three.", "One. Two. Three."],
    ["word inside a long sentence", "I waited by the door and counted the cars that did not stop.", "I waited by the gate and counted the cars that did not stop."],
    ["new paragraph", "One. Two.", "One.\n\nTwo."],
    ["empty retry", "One. Two.", ""],
  ];
  for (const [name, a, b] of shapes) {
    const d = diffTries(a, b);
    P(`DIFF ${name}: ${d.changes.length} changes :: ${JSON.stringify(d.changes.map((c) => [c.kind, c.before, c.after]))}`);
  }
});

test("PROBE layout mismatch: the shapes an outside model might send", () => {
  const draft = "The door was open.";
  const cases: Array<[string, unknown]> = [
    ["extra field", { feature: "Mood", where: "end", quotes: [{ quote: "The door was open.", place: "end" }], pattern: "p", mood: "calm" }],
    ["no quotes", { feature: "Mood", where: "end", quotes: [], pattern: "p" }],
    ["four quotes", { feature: "Mood", where: "end", quotes: Array(4).fill({ quote: "The door was open.", place: "end" }), pattern: "p" }],
    ["quote not in draft", { feature: "Mood", where: "end", quotes: [{ quote: "not here", place: "end" }], pattern: "p" }],
    ["empty where", { feature: "Mood", where: "  ", quotes: [{ quote: "The door was open.", place: "end" }], pattern: "p" }],
    ["wrong where content", { feature: "Mood", where: "purple", quotes: [{ quote: "The door was open.", place: "end" }], pattern: "p" }],
    ["not an object", "Mood: calm"],
    ["nested quotes array", { feature: "Mood", where: "end", quotes: [[1, 2]], pattern: "p" }],
  ];
  for (const [name, o] of cases) P(`LAYOUT ${name}: ${layoutMismatch(o, draft) ?? "fits"}`);
});

test("PROBE redacted: does a flag ever carry an agent word", () => {
  const withQuote = { feature: 'Repeated word "perhaps"', where: "end", quotes: [{ quote: "Perhaps it rained.", place: "end" }], pattern: '"perhaps" appears 4 times' };
  P(`REDACT quoted: ${redacted(withQuote)}`);
  const unquoted = { feature: "Mood", where: "end", quotes: [], pattern: "The word perhaps recurs and the heron appears." };
  P(`REDACT unquoted: ${redacted(unquoted)}`);
  const smart = { feature: "Mood", where: "end", quotes: [], pattern: "\u201cperhaps\u201d recurs" };
  P(`REDACT smart quotes: ${redacted(smart)}`);
});

test("PROBE asText: the same four fields every time", () => {
  const f = feedbackFor("The door was open. I went in. The room was cold. Nobody spoke. I waited. Then I left.", null, null);
  P("ASTEXT\n" + asText(f.observations));
  P(`LAYOUT_VERSION ${LAYOUT_VERSION}`);
});

test("PROBE pipeline: held-back count and unplaced together", () => {
  const draft = "I said it twice.";
  const incoming = [
    { feature: "Ending", where: "end", quotes: [{ quote: "I said it twice.", place: "end" }], pattern: "a strong close" },
    { feature: "Mood", where: "end", quotes: [{ quote: "I said it twice.", place: "end" }], pattern: "x", mood: "calm" },
    { feature: "Rhythm and pronouns", where: "end", quotes: [{ quote: "I said it twice.", place: "end" }], pattern: "x; also y" },
  ];
  const f = runPipeline(draft, incoming, "i", "s");
  P(`PIPE kept=${f.observations.length} unplaced=${f.unplaced.length} held=${f.held_back} :: ${JSON.stringify(f.unplaced.map((u) => u.why_it_does_not_fit))}`);
});
