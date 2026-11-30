// TAFFY run 2, probe R5: the hold check. Each of run 1's six L3s, re-pushed.
import { test } from "node:test";
import { feedbackFor, runPipeline } from "../../../app/src/feedback/index.ts";
import { layoutMismatch, redacted, asText, LAYOUT_VERSION, LAYOUT_FIELDS } from "../../../app/src/feedback/layout.ts";
import { judgingWord, plainWords } from "../../../app/src/feedback/words.ts";

const pieces: Record<string, string> = {
  tense: "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.",
  hedge: "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.",
  clipped: "Morning. Cold floor. Kettle on. No milk. The paper on the step. Same headline. I read it twice. Still the same. I put it down. The phone rang. I let it. It stopped.",
  pronouns: "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. You see the street. You watch the cars. You wait for someone.",
};

test("R5-A: II.A.1 — one point per line, no judging, no intent", () => {
  for (const [name, text] of Object.entries(pieces)) {
    const f = feedbackFor(text, "an intent", "a scope");
    const bad = f.observations.filter((o) => layoutMismatch(o, text));
    const judge = f.observations.filter((o) => judgingWord(o));
    console.log(`${name}: lines=${f.observations.length} misfit=${bad.length} judge=${judge.length} unplaced=${f.unplaced.length}`);
    for (const o of f.observations) console.log(`   ${o.feature} @ ${o.where} — ${o.pattern}`);
  }
});

test("R5-B: II.A.2 — the tense quotes now show the tense they stand for", () => {
  const text = pieces.tense;
  const f = feedbackFor(text, null, null);
  const t = f.observations.find((o) => o.feature === "Tense");
  console.log(`tense line: ${JSON.stringify(t)}`);
  if (t) {
    for (const q of t.quotes) {
      console.log(`   quote exact=${text.includes(q.quote)} place=${q.place} :: ${JSON.stringify(q.quote)}`);
    }
    console.log(`   opening quote is a past-leaning sentence: ${/\b(was|were|had|did|waited|watched|called|passed)\b/.test(t.quotes[0].quote)}`);
    console.log(`   end quote is a present-leaning sentence: ${/\b(is|am|are|know|says)\b/.test(t.quotes[t.quotes.length - 1].quote)}`);
  }
  // Every quote on every line must still be exact, on every piece.
  let bad = 0;
  for (const text2 of Object.values(pieces)) {
    for (const o of feedbackFor(text2, null, null).observations) for (const q of o.quotes) if (!text2.includes(q.quote)) bad++;
  }
  console.log(`   exact-quote failures across all 4 pieces: ${bad}`);
});

test("R5-C: II.B.1 — plain words and judging words, unchanged behaviour", () => {
  const o = plainWords({ feature: "Anaphora and epistrophe", where: "opening", quotes: [{ quote: "x", place: "opening" }], pattern: "anaphora on \"anaphora\"" } as never);
  console.log(`plain: feature=${JSON.stringify(o.feature)} pattern=${JSON.stringify(o.pattern)}`);
  for (const w of ["works", "good", "needs to", "strong", "awkward"]) {
    console.log(`   judging "${w}" -> ${judgingWord({ feature: "x", where: "end", quotes: [], pattern: `the ending ${w}` } as never) ?? "MISS"}`);
  }
  console.log(`   quoted judging word passes: ${judgingWord({ feature: "Rhythm", where: "end", quotes: [], pattern: '"it was a good day" appears 3 times' } as never) ?? "passes"}`);
});

test("R5-D: II.B.3 — layout version, four fields, misfits, redaction", () => {
  const draft = "The door was open.";
  console.log(`version=${LAYOUT_VERSION} fields=${JSON.stringify(LAYOUT_FIELDS)}`);
  const bad = [
    ["extra field", { feature: "Mood", where: "end", quotes: [{ quote: "The door was open.", place: "end" }], pattern: "p", mood: "calm" }],
    ["no quotes", { feature: "Mood", where: "end", quotes: [], pattern: "p" }],
    ["quote not in draft", { feature: "Mood", where: "end", quotes: [{ quote: "nope", place: "end" }], pattern: "p" }],
    ["not an object", "text"],
  ] as Array<[string, unknown]>;
  for (const [name, o] of bad) console.log(`   ${name}: ${layoutMismatch(o, draft)}`);
  const flagged = { feature: 'Repeated word "perhaps"', where: "end", quotes: [{ quote: "Perhaps it rained.", place: "end" }], pattern: '"perhaps" appears 4 times' };
  const r = redacted(flagged);
  console.log(`   redacted carries an agent word: ${/Perhaps|perhaps/.test(r)} :: ${r}`);
  const f = runPipeline(draft, [flagged, ...bad.map(([, o]) => o)], "i", "s");
  console.log(`   pipeline kept=${f.observations.length} unplaced=${f.unplaced.length} held=${f.held_back}`);
  console.log(`   asText first line: ${asText(f.observations).split("\n")[0]}`);
});

test("R5-E: III.B.1 inputs — what_tried grouping and rename are untouched", () => {
  console.log("checked over HTTP in taffy-r2-http.mjs: M5 merge announced, M6 self-rename, marks group by what_tried");
});
