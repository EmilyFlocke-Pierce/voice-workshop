// TAFFY run 3, probe 8: fair measurement. Plausible feedback vocabulary, and the reader's own shapes.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
type Read = "SPLIT" | "WHOLE" | "SILENT";
function read(p: string, feature = "Punctuation"): Read {
  const r = splitLine(line(p, feature) as never);
  if (r.lines.length >= 2) return "SPLIT";
  if (r.keptWhole.length) return "WHOLE";
  return "SILENT";
}

test("Q: two-point lines built only from observable-feature vocabulary", () => {
  // Both halves describe things the reader actually observes: length, repetition, punctuation,
  // pronouns, tense, openings, endings. No mood or evaluative verbs.
  const cases: Array<[string, string]> = [
    ["Sentence length", "Sentences run long in the opening and also run short at the close."],
    ["Sentence length", "Sentences shorten toward the end and also lengthen in the middle."],
    ["Repeated word", "Repeated words gather in the opening and also thin at the close."],
    ["Repeated word", "One word repeats four times and also clusters in the last third."],
    ["Punctuation", "Four question marks sit in the opening and also two dashes sit at the close."],
    ["Punctuation", "Colons appear twice and also semicolons appear three times."],
    ["Punctuation", "Dashes thin at the close and also brackets vanish at the end."],
    ["Pronouns", "The opening third uses I and also the last third uses you."],
    ["Pronouns", "The pronoun shifts to you and also the address turns formal."],
    ["Tense", "The opening third leans past tense and also the last third leans present tense."],
    ["Tense", "The tense shifts at the close and also the verbs change to present."],
    ["Openings", "Sentences start with I in the opening and also sentences start with you at the close."],
    ["Openings", "Repetition climbs in the middle and also the rhythm tightens at the close."],
    ["Rhythm", "The pace quickens through the middle and also the pronouns shift at the close."],
    ["Rhythm", "Sentence length drops in the middle and also the tense shifts at the end."],
    ["Punctuation", "Six marks sit in the opening and also two semicolons sit at the close."],
  ];
  let split = 0, whole = 0, silent = 0;
  const silents: string[] = [];
  for (const [feature, p] of cases) {
    const r = read(p, feature);
    if (r === "SPLIT") split++;
    else if (r === "WHOLE") whole++;
    else { silent++; silents.push(p); }
    console.log(`Q ${r.padEnd(6)} ${JSON.stringify(p)}`);
  }
  console.log(`\nQ observable-feature vocabulary: split=${split} whole=${whole} SILENT=${silent} of ${cases.length}`);
  for (const s of silents) console.log(`   SILENT ${JSON.stringify(s)}`);
});

test("R: every pattern shape the workshop's own reader can emit", () => {
  // Drive the reader over many drafts and collect the distinct pattern templates it produces.
  const drafts = [
    "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.",
    "Morning. Cold floor. Kettle on. No milk. The paper on the step. Same headline. I read it twice. Still the same. I put it down. The phone rang. I let it. It stopped.",
    "I walked to the shop and bought a paper. I sat on the step and read it. I am sitting here now. You see the street. You watch the cars. You wait for someone.",
    "The log says it landed. The room was quiet. We waited and watched. Nobody called. The night passed. I am here now. It is late. The screen is bright. I know the answer.",
    "Why? Why not! Why now? Who? Who else? Who knows? Why would anyone wait?",
    "He walked in and shut the door. She looked up from the table. They said nothing for a while. The clock ticked above them. He opened his coat slowly. She turned the page over Now the kettle is loud. She pours the tea. The window is bright. They watch the street Everyone is quiet. The day begins again.",
  ];
  const shapes = new Set<string>();
  for (const d of drafts) for (const o of observe(d)) shapes.add(o.feature.startsWith("Repeated word") ? "Repeated word" : o.feature);
  console.log(`\nR distinct features the reader emits: ${[...shapes].join(", ")}`);
  // For each shape, take the real line and check it is one observation (never split, never garbled).
  let bad = 0;
  for (const d of drafts) {
    for (const o of observe(d)) {
      const r = splitLine(o as never);
      if (r.keptWhole.length) { bad++; console.log(`   R FLAGGED its own line: ${JSON.stringify(o.pattern)} [${r.why}]`); }
      else if (r.lines.length > 1) { bad++; console.log(`   R SPLIT its own line: ${JSON.stringify(o.pattern)}`); }
    }
  }
  console.log(`R reader's own lines that were split or flagged: ${bad}`);
});

test("S: which BASE_VERBS-adjacent words are missing, for the record", () => {
  const candidates = ["darken", "flatten", "falter", "rush", "brighten", "sag", "hiccup", "crackle", "murmur", "wander", "stutter", "spike", "curdle", "jangle", "thud", "drone", "clang", "peter"];
  const hits: string[] = [];
  for (const v of candidates) {
    const r = read(`The rhythm tightens and also the mood ${v}s at the close.`);
    if (r === "SILENT") hits.push(v);
  }
  console.log(`\nS verbs that go silent: ${hits.join(", ")}`);
  console.log(`S all of them are descriptive/evaluative, none is a feature the reader observes`);
});
