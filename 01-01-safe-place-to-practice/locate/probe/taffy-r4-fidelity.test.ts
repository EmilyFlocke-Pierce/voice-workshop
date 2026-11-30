// TAFFY run 4, probe 1: do the cold try-out's four texts produce the feedback it reported?
// This is a fidelity check on the evidence itself, not a test of the agent.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

const T1 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it. Nobody told me where the coffee lives. The org chart is a whale I have only seen the spout of. Write soon. Your son, at sea in an office.`;

const T2 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it; and nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.`;

const T3 = `To whoever sits at this desk after me -- I found the drawer you left: one paperclip, bent into a small hook, as if you had been fishing in the long gray afternoons for something the building did not stock. I kept it. The windows here are tall and ribbed like the inside of a shell, and at four o'clock the light comes down them slowly, slowly, the way water finds the low places in a deck, and lies there, and does not hurry to be anywhere else. I did not hurry either. I learned three names and forgot one, and I am sorry, and I will ask again tomorrow, which is a thing I am learning a person is allowed to do.`;

const T4 = T3.replace("I did not hurry either.", "Neither did I.");

test("F1: try 1 lines, against what the try-out reported", () => {
  const f = feedbackFor(T1, null, null);
  console.log(`F1 sentences=${sentencesOf(T1).length} words=${T1.split(/\s+/).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.where} / ${o.pattern}`);
  console.log(`F1 reported: 2 lines, "128 words in 6 sentences", "about 50 words ... about 5 words"`);
  const len = f.observations.find((o) => o.feature === "Length");
  const sl = f.observations.find((o) => o.feature === "Sentence length");
  console.log(`F1 Length matches: ${len?.pattern === "128 words in 6 sentences, on 1 line."}`);
  console.log(`F1 Sentence length matches: ${sl?.pattern === "Sentences run about 50 words in the opening third, about 5 words in the last third."}`);
});

test("F2: try 2 (retry of try 1)", () => {
  const f = feedbackFor(T2, null, null);
  console.log(`F2 sentences=${sentencesOf(T2).length} words=${T2.split(/\s+/).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.pattern}`);
  const d = diffTries(T1, T2);
  console.log(`F2 diff: changes=${d.changes.length} compared=${JSON.stringify(d.sentences_compared)} by_position=${d.by_position}`);
  for (const c of d.changes) console.log(`   ${c.kind} ${JSON.stringify(c.before)?.slice(0, 90)} -> ${JSON.stringify(c.after)?.slice(0, 90)}`);
  console.log(`F2 reported: "136 words in 2 sentences", one changed block covering the whole second sentence, 6 vs 2`);
});

test("F3: try 3", () => {
  const f = feedbackFor(T3, null, null);
  console.log(`F3 sentences=${sentencesOf(T3).length} words=${T3.split(/\s+/).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.pattern}`);
  console.log(`F3 reported: 2 lines, "122 words in 5 sentences", "3 of 5 sentences start with I"`);
});

test("F4: try 4 (one-word-swap retry of try 3)", () => {
  const f = feedbackFor(T4, null, null);
  console.log(`F4 sentences=${sentencesOf(T4).length} words=${T4.split(/\s+/).length} lines=${f.observations.length}`);
  for (const o of f.observations) console.log(`   ${o.feature} / ${o.pattern}`);
  const d = diffTries(T3, T4);
  console.log(`F4 diff: changes=${d.changes.length} :: ${JSON.stringify(d.changes.map((c) => [c.kind, c.before, c.after]))}`);
  console.log(`F4 reported: "120 words in 5 sentences", exactly one change "I did not hurry either." -> "Neither did I."`);
  console.log(`F4 start-same-way line gone: ${!f.observations.some((o) => o.feature === "Sentences start the same way")}`);
});
