// Locate 02-02-B relocate, Locator 1.
// Re-runs run1 next case 3b and I.B.2 quirk 2e, plus fresh edges.
// Imports the clone's app/src/voice read-only. Writes nothing under app/.
// Fixture: app/test/voice.test.ts lines 20-68.
import { readDraft } from "./vw-b-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-b-relocate/app/src/voice/sources.ts";
import { draftCheck, sentenceShape } from "./vw-b-relocate/app/src/voice/check.ts";
import { planSave } from "./vw-b-relocate/app/src/voice/save.ts";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
const T = (id, text, n, session = "s1") => ({ id, text, created_at: at(n), session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", 1),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", 2),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", 3),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", 4),
  T("t5", "I was tired before the meeting began. The room was cold. It held.", 20, "s2"),
  T("t6", "I missed her more than I expected. The letter came on Tuesday. Done.", 21, "s2"),
];
const claimRow = (id, pattern_id, kind, n, interpretation) => ({ id, pattern_id, kind, function: null, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: at(n) });
const rows = {
  patterns: [
    { id: "pl", lookback_id: "L1", name: "short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }, { piece: "P3", quote: "It held." }]) },
    { id: "pf", lookback_id: "L1", name: "plain fact first", inclusion_rule: "fact opens", instances: JSON.stringify([{ piece: "P1", quote: "The kettle boiled at six." }, { piece: "P3", quote: "The bus was late again." }]) },
    { id: "pt", lookback_id: "L1", name: "There is opening", inclusion_rule: "opens with There is", instances: JSON.stringify([{ piece: "P2", quote: "There is" }, { piece: "P4", quote: "There is" }]) },
    { id: "pm", lookback_id: "L1", name: "maybe softening", inclusion_rule: "Maybe", instances: JSON.stringify([{ piece: "P2", quote: "Maybe it was always there." }, { piece: "P4", quote: "Maybe he waits for someone." }]) },
    { id: "po", lookback_id: "L1", name: "one-word ending", inclusion_rule: "one word", instances: JSON.stringify([{ piece: "P2", quote: "Enough." }]) },
    { id: "po2", lookback_id: "L2", name: "One-word ending", inclusion_rule: "one word", instances: JSON.stringify([{ piece: "P4", quote: "Fine." }]) },
  ],
  pieces: ["t1", "t2", "t3", "t4"].flatMap((t, i) => [{ lookback_id: "L1", label: `P${i + 1}`, try_id: t }, { lookback_id: "L2", label: `P${i + 1}`, try_id: t }]),
  claims: [
    claimRow("cl", "pl", "taste", 1, "a short last line lets the piece land"),
    claimRow("cf", "pf", "taste", 2, "the fact comes before the feeling"),
    claimRow("ct", "pt", "default", 3, "it puts the reader in a waiting room before anything happens"),
    claimRow("cm", "pm", "default", 4, "Maybe takes back what the fact just said"),
    claimRow("co", "po", "taste", 5, "a one-word close"),
    claimRow("co2", "po2", "unclear", 6, "I cannot tell yet"),
  ],
  marks: [], strategies: [],
};
const tries = new Map(P.map((t) => [t.id, t]));
const W = { tries, sources: buildSources(rows, tries) };
const ex = (try_id, quote, points_to = "it shows the move", qualifier) => ({ try_id, quote, points_to, ...(qualifier ? { qualifier } : {}) });
const aThere = { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." };
const aMaybe = { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut the Maybe sentence." };
const BODY = {
  summary: "A plain voice: the fact first and a short last line.",
  use_when: [{ work: "short personal notes", cue: "a small moment" }],
  steer_clear_when: [{ work: "toasts", why: "they want the feeling first" }],
  moves: [
    { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held.", "the short close lands the piece")] },
    { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling")] },
  ],
  avoid: [aThere, aMaybe],
  pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut both." }],
};
const read = (b) => readDraft(W, b);
const content = (b = BODY) => { const r = read(b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const chk = (b, kept = []) => draftCheck(content(b), W, null, 100, kept);
const save1 = (b, body = {}, keptBefore = []) => {
  const p = planSave([], content(b), body, W, () => false, () => false, keptBefore);
  return p.ok ? { saved: `version ${p.rec.version}`, kept_now: p.kept_now } : { status: p.status, ask: p.ask, missed: p.missed, message: p.message };
};
const v1 = () => ({ version: 1, revised_on: "2026-11-30", content: content(), changes: [], left_out: [], left_intact: null });
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);

const landEx = (e) => ({ ...BODY, moves: [{ ...BODY.moves[0], examples: [e] }, BODY.moves[1]] });
const landSent = (s) => ({ ...BODY, moves: [{ ...BODY.moves[0], sentence: s }, BODY.moves[1]] });

// ---------- I.B.3 run1 next case 3b ----------
const c3b = chk(landEx(ex("t1", "The kettle boiled at six.", "the piece lands")));
out("3b land example 'The kettle boiled at six.' from t1 (run1 next case)", {
  flags: c3b.examples.find((e) => e.move_id === "land")?.flags,
  next: c3b.next,
  save: save1(landEx(ex("t1", "The kettle boiled at six.", "the piece lands"))),
  save_qualified: save1(landEx(ex("t1", "The kettle boiled at six.", "the piece lands", "this passage opens the piece; the close is the move"))),
});
out("3a clean 'It held.' from t1 and t3, and a passage that holds it", {
  t1: chk(landEx(ex("t1", "It held."))).examples[0].flags,
  t3: chk(landEx(ex("t3", "It held."))).examples[0].flags,
  holds: chk(landEx(ex("t1", "The kettle boiled at six. I felt the morning start without me. It held."))).examples[0].flags,
});
out("3c outside piece t5 'It held.'", chk(landEx(ex("t5", "It held."))).examples[0].flags);
out("3g qualified kettle keeps flag, next moves on", {
  flags: chk(landEx(ex("t1", "The kettle boiled at six.", "the piece lands", "this passage opens the piece; the close is the move"))).examples[0].flags,
  next: chk(landEx(ex("t1", "The kettle boiled at six.", "the piece lands", "this passage opens the piece; the close is the move"))).next,
});
const revKettle = planSave([v1()], content(landEx(ex("t1", "The kettle boiled at six."))), {
  changes: [{ target: "land", action: "revise", why: "the opening fact carried the piece", kind: "growth", across: "recurring", across_line: "two pieces", sources: [{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }] }],
  left_intact: "the rest holds",
}, W, () => false, () => false);
out("3-rev v2 save of unqualified kettle example (flag holds next only)", { ok: revKettle.ok, status: revKettle.status, ask: revKettle.ask, message: revKettle.message });
const cRev = draftCheck(content(landEx(ex("t1", "The kettle boiled at six."))), W, v1(), 100);
out("3-rev check next on that revision draft", { flags: cRev.examples[0].flags, next: cRev.next });

// ---------- I.B.2 run1 quirk 2e: label held next and save ----------
const labelBody = landSent("Landing: short last line.");
const c2e = chk(labelBody);
out("2e colon label holds next and the save (run1 quirk)", { shape: c2e.moves[0].shape, next: c2e.next, save: save1(labelBody) });
out("2a shapes", {
  short: sentenceShape("Short landing."),
  colon: sentenceShape("Landing: short last line."),
  fragment: sentenceShape("Ends short"),
  clean: sentenceShape("I end a piece on a short sentence that lets it land."),
  fiveWordNoVerb: sentenceShape("Short sentences at the very end."),
  labelList: sentenceShape("Short endings, plain facts, quiet tone."),
  andList: sentenceShape("Plain facts and quiet tone everywhere."),
  slashList: sentenceShape("Quiet tone / plain facts / short close."),
  actingComma: sentenceShape("Sentences stop short, facts come first."),
  thinStuff: sentenceShape("I do stuff and things."),
  allPlaceholders: sentenceShape("Stuff things stuff things stuff."),
});
const pair = { ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], id: "close", claim_ids: ["cl"], examples: BODY.moves[0].examples, sentence: "I finish each piece on a brief closing line that rests." }, BODY.moves[1]] };
const cPair = chk(pair);
out("2b overlap pair holds next and save; one kept entry answers it", {
  next: cPair.next,
  save: save1(pair),
  save_kept: save1(pair, { moves_kept: [{ move_id: "close", why: "the close move is about the last line, and land is about the whole piece" }] }),
});
const labelListBody = landSent("Short endings, plain facts, quiet tone.");
const keptWhy = "it names the three things my closes hold, and the example shows them";
const kept = planSave([], content(labelListBody), { moves_kept: [{ move_id: "land", why: keptWhy }] }, W, () => false, () => false);
out("2-kept label list then sentence change re-asks", {
  saved: kept.ok,
  after_kept_next: kept.ok ? chk(labelListBody, kept.kept_now).next : null,
  after_kept_flag: kept.ok ? chk(labelListBody, kept.kept_now).moves[0].kept : null,
  rewritten_same_class: kept.ok ? chk(landSent("Quiet tone, plain facts, short endings."), kept.kept_now).next : null,
  thin_why: save1(labelListBody, { moves_kept: [{ move_id: "land", why: "ok" }] }),
});
out("2c paraphrase of land under the fact claim (run1 gray)", {
  next: chk({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "Every piece closes on a brief line of a few words." }] }).next,
  overlaps: chk({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "Every piece closes on a brief line of a few words." }] }).moves.map((m) => ({ id: m.id, overlaps: m.overlaps })),
});
out("2d one sentence carrying two chosen repeats", {
  ok: read({ ...BODY, moves: [{ ...BODY.moves[0], claim_ids: ["cl", "cf"] }, BODY.moves[1]] }).ok,
  audit: chk({ ...BODY, moves: [{ ...BODY.moves[0], claim_ids: ["cl", "cf"] }, BODY.moves[1]] }).audit,
  next: chk({ ...BODY, moves: [{ ...BODY.moves[0], claim_ids: ["cl", "cf"] }, BODY.moves[1]] }).next,
});
const revLabel = planSave([v1()], content(labelListBody), {}, W, () => false, () => false);
out("2-rev a revision with a label list is held before changes are read", { ok: revLabel.ok, status: revLabel.status, ask: revLabel.ask });

