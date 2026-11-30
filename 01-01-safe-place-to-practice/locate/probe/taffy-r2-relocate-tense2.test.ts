// TAFFY run 2 relocate: make the tense line fire, then check the quote.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";

const PAST = /\b(was|were|had|did|went|came|said|saw|knew|thought|felt|took|made|got|stood|sat|told|kept)\b|\b\w{5,}ed\b/i;
const PRESENT = /\b(is|am|are|has|does|goes|comes|says|sees|knows|thinks|feels|takes|makes|gets|stands|sits|tells|keeps)\b/i;
const lean = (s: string) => {
  const w = s.toLowerCase().match(/[a-z']+/g) ?? [];
  return w.filter((x) => PAST.test(x)).length - w.filter((x) => PRESENT.test(x)).length;
};

// Six sentences of solid past, then six of solid present.
const FIRING =
  "He walked in and shut the door. She looked up from the table. They said nothing for a while. The clock ticked above them. He opened his coat slowly. She turned the page over. " +
  "Now the kettle is loud. She pours the tea. The window is bright. They watch the street. Everyone is quiet. The day begins again.";

test("C-A: a draft built to fire", () => {
  const f = feedbackFor(FIRING, null, null);
  for (const o of f.observations) console.log(`   ${o.feature}: ${o.pattern}`);
  const o = f.observations.find((x) => x.feature === "Tense");
  if (!o) { console.log("C-A still no tense line"); return; }
  const [a, b] = o.quotes;
  console.log(`C-A opening ${JSON.stringify(a.quote)} lean=${lean(a.quote)}`);
  console.log(`C-A end     ${JSON.stringify(b.quote)} lean=${lean(b.quote)}`);
  console.log(`C-A pattern ${JSON.stringify(o.pattern)}`);
  console.log(`C-A opening leans past: ${lean(a.quote) > 0} | end leans present: ${lean(b.quote) < 0}`);
});

test("C-B: the same draft reversed", () => {
  const REV =
    "He walks in and shuts the door. She looks up from the table. They say nothing for a while. The clock ticks above them. He opens his coat slowly. She turns the page over. " +
    "Now the kettle was loud. She poured the tea. The window was bright. They watched the street. Everyone was quiet. The day began again.";
  const f = feedbackFor(REV, null, null);
  const o = f.observations.find((x) => x.feature === "Tense");
  if (!o) { console.log("C-B no tense line"); return; }
  const [a, b] = o.quotes;
  console.log(`C-B pattern ${JSON.stringify(o.pattern)}`);
  console.log(`C-B opening ${JSON.stringify(a.quote)} lean=${lean(a.quote)} (want negative: present)`);
  console.log(`C-B end     ${JSON.stringify(b.quote)} lean=${lean(b.quote)} (want positive: past)`);
});

test("C-C: does a picked quote ever fail to lean the claimed way", () => {
  const variants = [
    FIRING,
    FIRING.replace("He opened his coat slowly.", "He opened it."),
    FIRING.replace("She turned the page over.", "She turned it."),
    FIRING.replace("The clock ticked above them.", "The clock ticked."),
    "The rain stopped. The sun came out. The street dried. The birds returned. The cars started. The shops opened. She is here now. He is awake. The tea is hot. The radio plays. The dog sleeps. The day is long.",
  ];
  let lines = 0;
  let bad = 0;
  for (const text of variants) {
    const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
    if (!o) continue;
    lines++;
    const opensPast = /opening third leans past/.test(o.pattern);
    const [a, b] = o.quotes;
    const okA = opensPast ? lean(a.quote) > 0 : lean(a.quote) < 0;
    const okB = opensPast ? lean(b.quote) < 0 : lean(b.quote) > 0;
    if (!okA || !okB) {
      bad++;
      console.log(`C-C BAD ${JSON.stringify(o.pattern)}`);
      console.log(`     open ${JSON.stringify(a.quote)} lean=${lean(a.quote)}`);
      console.log(`     end  ${JSON.stringify(b.quote)} lean=${lean(b.quote)}`);
    }
  }
  console.log(`C-C tense lines=${lines} with a quote that does not lean its way=${bad}`);
});

test("C-D: is the old bug reachable — a weak first sentence quoted as strong evidence", () => {
  // The run 1 case: "The log says it landed." is the first sentence with a past-ish word.
  const text = "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.";
  const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
  if (o) {
    const [a, b] = o.quotes;
    console.log(`C-D open ${JSON.stringify(a.quote)} lean=${lean(a.quote)}`);
    console.log(`C-D end  ${JSON.stringify(b.quote)} lean=${lean(b.quote)}`);
    console.log(`C-D the old pick "The log says it landed." lean=${lean("The log says it landed.")} (says = present)`);
    console.log(`C-D old pick still used: ${a.quote === "The log says it landed."}`);
  }
});
