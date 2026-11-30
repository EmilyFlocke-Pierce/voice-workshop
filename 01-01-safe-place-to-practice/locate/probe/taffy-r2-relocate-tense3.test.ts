// TAFFY run 2 relocate: the tense quote check, with a lean function copied from observe.ts.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";

// Exactly observe.ts's rule.
const PAST = new Set(["was", "were", "had", "did", "went", "came", "said", "saw", "knew", "thought", "felt", "took", "made", "got", "stood", "sat", "told", "kept"]);
const PRESENT = new Set(["is", "am", "are", "has", "does", "goes", "comes", "says", "sees", "knows", "thinks", "feels", "takes", "makes", "gets", "stands", "sits", "tells", "keeps"]);
const isPast = (w: string) => PAST.has(w) || (w.length > 4 && w.endsWith("ed"));
const words = (s: string) => s.toLowerCase().match(/[a-z]+(?:['\u2019][a-z]+)?/g) ?? [];
const lean = (s: string) => {
  const w = words(s);
  return w.filter(isPast).length - w.filter((x) => PRESENT.has(x)).length;
};

const FIRING =
  "He walked in and shut the door. She looked up from the table. They said nothing for a while. The clock ticked above them. He opened his coat slowly. She turned the page over. " +
  "Now the kettle is loud. She pours the tea. The window is bright. They watch the street. Everyone is quiet. The day begins again.";

const REVERSED =
  "He walks in and shuts the door. She looks up from the table. They say nothing for a while. The clock ticks above them. He opens his coat slowly. She turns the page over. " +
  "Now the kettle was loud. She poured the tea. The window was bright. They watched the street. Everyone was quiet. The day began again.";

test("D-A: lean function sanity", () => {
  console.log(`"He walked in and shut the door." lean=${lean("He walked in and shut the door.")} (want +)`);
  console.log(`"The window is bright." lean=${lean("The window is bright.")} (want -)`);
  console.log(`"The log says it landed." lean=${lean("The log says it landed.")} (want -: says is present, landed is past)`);
});

test("D-B: the firing draft", () => {
  const o = feedbackFor(FIRING, null, null).observations.find((x) => x.feature === "Tense");
  if (!o) { console.log("D-B no tense line"); return; }
  const [a, b] = o.quotes;
  console.log(`D-B pattern ${JSON.stringify(o.pattern)}`);
  console.log(`D-B open ${JSON.stringify(a.quote)} lean=${lean(a.quote)} (want +)`);
  console.log(`D-B end  ${JSON.stringify(b.quote)} lean=${lean(b.quote)} (want -)`);
});

test("D-C: the reversed draft", () => {
  const o = feedbackFor(REVERSED, null, null).observations.find((x) => x.feature === "Tense");
  if (!o) { console.log("D-C no tense line (the lean test did not fire — a reach floor, not a wrong quote)"); return; }
  const [a, b] = o.quotes;
  console.log(`D-C pattern ${JSON.stringify(o.pattern)}`);
  console.log(`D-C open ${JSON.stringify(a.quote)} lean=${lean(a.quote)} (want -)`);
  console.log(`D-C end  ${JSON.stringify(b.quote)} lean=${lean(b.quote)} (want +)`);
});

test("D-D: sweep many drafts, does any tense quote fail to lean its claimed way", () => {
  const variants: string[] = [FIRING];

  // vary the first sentences
  variants.push(FIRING.replace("He walked in and shut the door.", "He entered and sat down."));
  variants.push(FIRING.replace("He walked in and shut the door.", "The door opened by itself."));
  variants.push(FIRING.replace("She looked up from the table.", "She turned around."));
  variants.push(FIRING.replace("They said nothing for a while.", "Nobody spoke at all."));
  // vary the last sentences
  variants.push(FIRING.replace("The window is bright.", "The room is warm."));
  variants.push(FIRING.replace("Everyone is quiet.", "Everyone waits."));
  variants.push(FIRING.replace("The day begins again.", "The day starts over."));
  // past-heavy everywhere, no shift
  variants.push("He walked in. She looked up. They said nothing. The clock ticked. He sat down. She left. Nobody spoke. The room stayed cold. The door closed. The night went on. It ended. He slept.");

  let lines = 0;
  let bad = 0;
  let exactFails = 0;
  for (const text of variants) {
    const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
    if (!o) continue;
    lines++;
    const opensPast = /opening third leans past/.test(o.pattern);
    const [a, b] = o.quotes;
    for (const q of o.quotes) if (!text.includes(q.quote)) exactFails++;
    const aLean = lean(a.quote);
    const bLean = lean(b.quote);
    const okA = opensPast ? aLean > 0 : aLean < 0;
    const okB = opensPast ? bLean < 0 : bLean > 0;
    if (!okA || !okB) {
      bad++;
      console.log(`D-D BAD ${JSON.stringify(o.pattern)}`);
      console.log(`     open ${JSON.stringify(a.quote)} lean=${aLean} | end ${JSON.stringify(b.quote)} lean=${bLean}`);
    }
  }
  console.log(`D-D tense lines=${lines} failing-to-lean=${bad} quotes-not-exact=${exactFails}`);
});

test("D-E: the run 1 case, with the right lean function", () => {
  const text = "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.";
  const o = feedbackFor(text, null, null).observations.find((x) => x.feature === "Tense");
  if (!o) { console.log("D-E no tense line"); return; }
  const [a, b] = o.quotes;
  console.log(`D-E open ${JSON.stringify(a.quote)} lean=${lean(a.quote)} (want +)`);
  console.log(`D-E end  ${JSON.stringify(b.quote)} lean=${lean(b.quote)} (want -)`);
  console.log(`D-E the run 1 bad pick "The log says it landed." lean=${lean("The log says it landed.")} still used=${a.quote === "The log says it landed."}`);
});
