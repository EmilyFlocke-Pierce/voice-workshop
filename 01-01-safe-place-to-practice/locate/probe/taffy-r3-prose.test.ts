// TAFFY run 3, probe 5: the pronoun-pointer path, and realistic prose lines.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { feedbackFor } from "../../../app/src/feedback/index.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
const read = (p: string, feature = "Punctuation") => {
  const r = splitLine(line(p, feature) as never);
  if (r.keptWhole.length) return `WHOLE [${r.why}]`;
  if (r.lines.length === 1) return "ONE LINE";
  return r.lines.map((l) => JSON.stringify(l.pattern)).join(" || ");
};

test("H: 'this' / 'that' as a second subject", () => {
  const cases = [
    "Sentences shorten toward the end and also this repeats in the middle.",
    "The pronoun shifts at the end and also that changes the address.",
    "Dashes thin at the close and also these gather in the opening.",
    "The rhythm slows and also it tightens at the close.",
    "Question marks gather and also they cluster at the end.",
  ];
  for (const p of cases) console.log(`H ${JSON.stringify(p)}\n   -> ${read(p)}`);
});

test("I: realistic feedback lines, written the way a reader would write them", () => {
  const cases: Array<[string, string]> = [
    // two points, should split
    ["Sentence length", "Sentences run about 22 words in the opening third and also about 8 words in the last third."],
    ["Punctuation", "Four question marks sit in the opening and also two dashes sit at the close."],
    ["Rhythm", "The pace quickens through the middle; the pronouns shift to you at the close."],
    ["Tense", "The opening third leans past tense and also the last third leans present tense."],
    // one point, continue
    ["Punctuation", "Four question marks sit in the opening and also one in the middle."],
    ["Rhythm", "The pace is also steady in the last third."],
    ["Tense", "The past tense also holds at the close."],
    ["Sentence length", "Sentences stay short in the middle and also short at the end."],
  ];
  for (const [feature, p] of cases) {
    console.log(`I [${feature}] ${JSON.stringify(p)}\n   -> ${read(p, feature)}`);
  }
});

test("J: the whole pipeline on a real draft — does anything garble or fragment", () => {
  const drafts = [
    "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.",
    "Morning. Cold floor. Kettle on. No milk. The paper on the step. Same headline. I read it twice. Still the same. I put it down. The phone rang. I let it. It stopped.",
    "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. You see the street. You watch the cars. You wait for someone.",
    "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.",
  ];
  let lines = 0;
  let unplaced = 0;
  for (const d of drafts) {
    const f = feedbackFor(d, null, null);
    lines += f.observations.length;
    unplaced += f.unplaced.length;
    for (const o of f.observations) {
      const words = o.pattern.split(/\s+/).filter(Boolean);
      const frag = words.length <= 3;
      console.log(`J ${frag ? "SHORT" : "ok   "} ${JSON.stringify(o.pattern)}`);
    }
  }
  console.log(`\nJ total lines=${lines} unplaced=${unplaced}`);
});
