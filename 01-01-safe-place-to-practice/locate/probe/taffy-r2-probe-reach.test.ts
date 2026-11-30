// TAFFY run 2, probe R10: does the split fragment class reach an agent at all?
import { test } from "node:test";
import { runPipeline } from "../../../app/src/feedback/index.ts";
import { outsideObservations } from "../../../app/src/outside.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

test("R10-A: the only path a bundled line can arrive by", () => {
  const draft = "The door was open. I went in. Nobody spoke.";
  const good = {
    feature: "Punctuation",
    where: "across the piece",
    quotes: [{ quote: "The door was open.", place: "opening" }, { quote: "I went in.", place: "end" }],
    pattern: "Punctuation gathers at the end and also in the middle.",
  };
  const f = runPipeline(draft, [good], null, null);
  console.log(`A via outside-model shape: observations=${f.observations.length} unplaced=${f.unplaced.length}`);
  for (const o of f.observations) console.log(`   ${JSON.stringify(o.pattern)} (quotes=${o.quotes.length})`);
});

test("R10-B: outsideObservations with no URL set", async () => {
  const out = await outsideObservations(
    { OUTSIDE_MODEL_URL: "", DB: null as never, ADMIN_EMAIL: "", ACCESS_TEAM_DOMAIN: "", ACCESS_AUD: "", ACCESS_MODE: "jwt" },
    "text",
  );
  console.log(`B off by default -> ${JSON.stringify(out)}`);
});

test("R10-C: does the reader emit a two-sentence pattern anywhere", () => {
  const drafts = [
    "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.",
    "Morning. Cold floor. Kettle on. No milk. The paper on the step. Same headline. I read it twice. Still the same. I put it down. The phone rang. I let it. It stopped.",
    "Why? Why not! Why now? Who? Who else? Who knows?",
    "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. You see the street. You watch the cars. You wait for someone.",
  ];
  let twoSentence = 0;
  for (const d of drafts) {
    for (const o of observe(d)) {
      if (/\.\s+[A-Z]/.test(o.pattern)) {
        twoSentence++;
        console.log(`C TWO-SENTENCE pattern: ${JSON.stringify(o.pattern)}`);
      }
    }
  }
  console.log(`C patterns with two sentences across 4 drafts: ${twoSentence}`);
});
