// TAFFY run 2, probe R15: natural feedback lines only, and a last I.C.2 under-report hunt.
import { test } from "node:test";
import { splitLine } from "../../../app/src/feedback/split.ts";
import { diffTries } from "../../../app/src/feedback/diff.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string, feature = "Punctuation") => ({ feature, where: "across the piece", quotes: two, pattern });
const out = (p: string) => {
  const { lines, keptWhole } = splitLine(line(p));
  return keptWhole.length ? "KEPT WHOLE" : lines.map((l) => JSON.stringify(l.pattern)).join("  ||  ");
};

test("R15-A: lines I would expect a feedback model to write, in its own vocabulary", () => {
  const natural = [
    // should stay whole: one observation, continuation phrase
    "Punctuation gathers at the end and also in the middle.",
    "Repetition sits in the opening and also at the close.",
    "Dashes appear at the end and also near the last third.",
    // should split cleanly: two predicates
    "Punctuation gathers at the end and also thins in the middle.",
    "Repetition sits in the opening and also returns at the close.",
    "Sentence length drops in the middle and also rises at the end.",
    // should split cleanly: semicolon
    "Punctuation gathers at the end; also two semicolons sit in the opening.",
    // should stay whole: also inside one clause
    "Colons also appear twice in the opening.",
    "The rhythm is also steady in the last third.",
    // the garbling risk: noun-verb homograph in the first half, verb missing from the list
    "Punctuation gathers at the end and also appears twice in the opening.",
    "Question marks cluster at the close and also appear at the start.",
  ];
  for (const p of natural) {
    const r = out(p);
    const flag = /KEPT WHOLE/.test(r) ? "" : /(the appears|the open|^"In |^"At |^"Near |^"Toward |^"Across |^"Long|^"Once more|^"Two semicolons)/.test(r) ? "   <-- FRAGMENT OR GARBLE" : "";
    console.log(`${JSON.stringify(p)}\n   -> ${r}${flag}`);
  }
});

test("R15-B: I.C.2 last hunt for under-reporting inside the cap", () => {
  const shapes: Array<[string, string, string]> = [];
  const n = 900;
  const a = Array.from({ length: n }, (_, i) => `w${i}.`);
  const base = a.join(" ");
  // every 7th sentence rewritten — heavy but not total
  const b1 = a.map((s, i) => (i % 7 === 0 ? `X${i}.` : s));
  shapes.push(["every 7th", base, b1.join(" ")]);
  // a rewrite that also inserts
  const b2 = [...a];
  for (let i = 0; i < n; i += 7) b2[i] = `Y${i}.`;
  b2.splice(450, 0, "NEW.");
  shapes.push(["every 7th + insert", base, b2.join(" ")]);
  // a rewrite that deletes
  const b3 = a.filter((_, i) => i % 7 !== 0);
  shapes.push(["every 7th deleted", base, b3.join(" ")]);
  // last sentence changed, plus 20 scattered
  const b4 = a.map((s, i) => (i % 40 === 0 ? `Z${i}.` : s));
  b4[n - 1] = "LAST.";
  shapes.push(["scattered + last", base, b4.join(" ")]);
  for (const [name, p, r] of shapes) {
    const d = diffTries(p, r);
    const afters = d.changes.map((c) => c.after).filter(Boolean).join(" ");
    const edits = (r.match(/\b[XYZ]\d+\./g) ?? []).concat(r.includes("LAST.") ? ["LAST."] : []);
    const missing = edits.filter((e) => !afters.includes(e));
    console.log(`B ${name}: by_position=${d.by_position} changes=${d.changes.length} edits=${edits.length} missing=${missing.length}`);
    if (missing.length) console.log(`   MISSING ${JSON.stringify(missing.slice(0, 4))}`);
  }
});
