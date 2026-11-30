// TAFFY run 5, probe 1: is tryout-cold-2's evidence faithful to what the code produces?
// Offline: the same pure functions the Worker calls.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

const T1 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It does not hope. It just keeps a leaf. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;

const T2 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;

const T3 = `This week, water the plant even when the light misses the sill. It has already made it through worse than your Tuesday, and it will not need you to make a speech about it.`;

test("F1: try 1 — reported 82 words, 6 sentences, 14 vs 23 words", () => {
  const f = feedbackFor(T1, null, null);
  console.log(`F1 sentences=${sentencesOf(T1).length} words=${T1.split(/\s+/).filter(Boolean).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.where} / ${o.pattern}`);
  const len = f.observations.find((o) => o.feature === "Length");
  const sl = f.observations.find((o) => o.feature === "Sentence length");
  console.log(`F1 Length is "82 words in 6 sentences, on 1 line.": ${len?.pattern === "82 words in 6 sentences, on 1 line."}`);
  console.log(`F1 Sentence length is "about 14 ... about 23": ${sl?.pattern === "Sentences run about 14 words in the opening third, about 23 words in the last third."}`);
  console.log(`F1 quote 2 is the reported truncated opening of the last sentence: ${JSON.stringify(sl?.quotes[1]?.quote)}`);
});

test("F2: retry — reported 98 words, 5 sentences, one changed block", () => {
  const f = feedbackFor(T2, null, null);
  console.log(`F2 sentences=${sentencesOf(T2).length} words=${T2.split(/\s+/).filter(Boolean).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.pattern}`);
  const d = diffTries(T1, T2);
  console.log(`F2 diff changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)} by_position=${d.by_position}`);
  for (const c of d.changes) console.log(`   ${c.kind} at ${c.place}\n     before: ${JSON.stringify(c.before)}\n     after:  ${JSON.stringify(c.after)}`);
  console.log(`F2 the reported before/after match: ${d.changes[0]?.before === "It does not hope. It just keeps a leaf." && d.changes[0]?.after === "It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter."}`);
});

test("F3: small try — reported 34 words, 2 sentences", () => {
  const f = feedbackFor(T3, null, null);
  console.log(`F3 sentences=${sentencesOf(T3).length} words=${T3.split(/\s+/).filter(Boolean).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.pattern}`);
  const len = f.observations.find((o) => o.feature === "Length");
  console.log(`F3 Length is "34 words in 2 sentences, on 1 line.": ${len?.pattern === "34 words in 2 sentences, on 1 line."}`);
});

test("F4: the three own_lines spans the try-out marked are verbatim", () => {
  const spans: Array<[string, string]> = [
    ["try 1", "This week the light will miss the sill and you will water anyway."],
    ["try 1", "It just keeps a leaf."],
    ["try 2", "You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you."],
    ["try 3", "It has already made it through worse than your Tuesday, and it will not need you to make a speech about it."],
  ];
  for (const [which, s] of spans) {
    const text = which === "try 1" ? T1 : which === "try 2" ? T2 : T3;
    console.log(`F4 ${which} exact: ${text.includes(s)} :: ${JSON.stringify(s.slice(0, 50))}`);
  }
});

test("F5: the rough edge span is verbatim in both parent and retry", () => {
  const span = "Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.";
  console.log(`F5 in try 1: ${T1.includes(span)}`);
  console.log(`F5 in retry: ${T2.includes(span)}`);
  console.log(`F5 so the agent's 'I kept the same rough edge' is true of the text`);
});
