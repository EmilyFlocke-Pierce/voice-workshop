// Locate 02-02-IIIB2 relocate, Locator 2: III.B.2 only, at 0d7e84b.
// Run: node 02-02-IIIB2-relocate-locator2-cases.mjs
// Imports the scratch clone read-only (%TEMP%\vw-iiib2-relocate\app\src\voice, at 0d7e84b). Writes nothing under app/.
import { readDraft } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-relocate/app/src/voice/content.ts";
import { buildSources } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-relocate/app/src/voice/sources.ts";
import { exampleFlags } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-relocate/app/src/voice/check.ts";
import { planSave } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-relocate/app/src/voice/save.ts";

// Same pieces as Locator 1 at 2222cc4. t1-t4 built version 1 (Nov 28). t5-t8 are new practice (Dec 1).
const T = (id, text, iso, session) => ({ id, text, created_at: iso, session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", "2026-11-28T09:01:00Z", "s1"),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", "2026-11-28T09:02:00Z", "s1"),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", "2026-11-28T09:03:00Z", "s1"),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", "2026-11-28T09:04:00Z", "s1"),
  T("t5", "I was tired before the meeting began. The room was cold. Done.", "2026-12-01T10:05:00Z", "s2"),
  T("t6", "I missed her more than I expected. The letter came on Tuesday. Done.", "2026-12-01T10:06:00Z", "s2"),
  T("t7", "There is a fog on the hill. I walked anyway. It held.", "2026-12-01T10:07:00Z", "s2"),
  T("t8", "I felt the cold before I saw the frost. Maybe it was the window. Done.", "2026-12-01T10:08:00Z", "s2"),
];
const claimRow = (id, pattern_id, kind, n, interpretation) => ({ id, pattern_id, kind, function: null, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: `2026-11-28T10:0${n}:00Z` });
const rows = {
  patterns: [
    { id: "pl", lookback_id: "L1", name: "short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }, { piece: "P3", quote: "It held." }]) },
    { id: "pf", lookback_id: "L1", name: "plain fact first", inclusion_rule: "fact opens", instances: JSON.stringify([{ piece: "P1", quote: "The kettle boiled at six." }, { piece: "P3", quote: "The bus was late again." }]) },
    { id: "pt", lookback_id: "L1", name: "There is opening", inclusion_rule: "opens with There is", instances: JSON.stringify([{ piece: "P2", quote: "There is" }, { piece: "P4", quote: "There is" }]) },
    { id: "pm", lookback_id: "L1", name: "maybe softening", inclusion_rule: "Maybe", instances: JSON.stringify([{ piece: "P2", quote: "Maybe it was always there." }, { piece: "P4", quote: "Maybe he waits for someone." }]) },
    { id: "pu", lookback_id: "L1", name: "a quiet aside", inclusion_rule: "an aside on the self", instances: JSON.stringify([{ piece: "P3", quote: "I was glad of the quiet." }]) },
  ],
  pieces: ["t1", "t2", "t3", "t4"].map((t, i) => ({ lookback_id: "L1", label: `P${i + 1}`, try_id: t })),
  claims: [
    claimRow("cl", "pl", "taste", 1, "a short last line lets the piece land"),
    claimRow("cf", "pf", "taste", 2, "the fact comes before the feeling"),
    claimRow("ct", "pt", "default", 3, "it puts the reader in a waiting room before anything happens"),
    claimRow("cm", "pm", "default", 4, "Maybe takes back what the fact just said"),
    claimRow("cu", "pu", "unclear", 5, "I cannot tell yet whether the aside is mine"),
  ],
  marks: [], strategies: [],
};
const tries = new Map(P.map((t) => [t.id, t]));
const W = { tries, sources: buildSources(rows, tries) };
const ex = (try_id, quote, points_to = "the short close lands the piece", o = {}) => ({ try_id, quote, points_to, ...o });
const BODY = {
  summary: "A plain voice: the fact first and a short last line.",
  use_when: [{ work: "short personal notes", cue: "a small moment" }],
  steer_clear_when: [{ work: "toasts", why: "they want the feeling first" }],
  moves: [
    { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held.")] },
    { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling")] },
  ],
  avoid: [
    { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." },
    { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut the Maybe sentence." },
  ],
  pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut both." }],
};
const C = (b) => { const r = readDraft(W, b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const PREV_AT = "2026-11-28T12:00:00Z";
const V1 = () => ({ version: 1, revised_on: "2026-11-28", content: C(BODY), changes: [], left_out: [], left_intact: null });
const h = [V1()];
const never = () => false;
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);
const sv = (r) => r.ok ? { ok: true, version: r.rec ? r.rec.version : "no new version (watch only)", changes: r.rec?.changes.map((c) => `${c.action} ${c.part} ${c.target} ${c.kind} ${c.across}`), moves: r.rec?.content.moves.map((m) => m.id), avoid: r.rec?.content.avoid.map((a) => a.id) } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks?.map((a) => a.ask), ask: r.ask };
const save = (draft, body) => planSave(h, draft, body, W, never, never, [], PREV_AT);
const mv = (i, o) => ({ ...BODY.moves[i], ...o });
const LI = "the fact move stays as written, and there and maybe still hold";
const NEW2 = [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t6", quote: "The letter came on Tuesday. Done." }];
const ent = (target, o = {}) => ({ target, action: "revise", why: "new pieces close on one word set apart", kind: "growth", across: "recurring", across_line: "both new pieces end on a one-word line after a plain fact", sources: NEW2, ...o });
const landNew = (examples = [ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")]) => mv(0, { sentence: "I close on one plain word, set apart.", examples });
const revLand = (examples) => C({ ...BODY, moves: [landNew(examples), BODY.moves[1]] });
const flagsOf = (draft) => exampleFlags(draft, W, V1()).filter((f) => f.move_id === "land" || f.move_id === "aside");

out("L2-1 / B2-1c carried v1 example on a revised sentence", sv(save(revLand([ex("t1", "It held.")]), { changes: [ent("land")], left_intact: LI })));
out("L2-2 / B2-2b habit passage as the revised move example, t7 cited", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart")]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("L2-3 / B2-4 outside-the-change example from t8, not cited", sv(save(revLand([ex("t8", "Done.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("L2-4 / B2-5 thin points_to 'ok' (one real word) on a new-piece example", sv(save(revLand([ex("t5", "Done.", "ok")]), { changes: [ent("land")], left_intact: LI })));
out("L2-5 thin points_to 'x' on a new-piece example (our 2222cc4 case)", sv(save(revLand([ex("t5", "Done.", "x")]), { changes: [ent("land")], left_intact: LI })));
out("L2-6 three-word qualifier on a carried example", sv(save(revLand([ex("t1", "It held.", "the short close lands the piece", { qualifier: "it still fits" })]), { changes: [ent("land")], left_intact: LI })));
out("L2-7 four-or-more-word qualifier on a carried example (saves as v2)", sv(save(revLand([ex("t1", "It held.", "the short close lands the piece", { qualifier: "this close still lands the piece" })]), { changes: [ent("land")], left_intact: LI })));

out("L1 B2-3/B2-6 faithful Done. from cited t5/t6, no qualifier", sv(save(revLand(), { changes: [ent("land")], left_intact: LI })));
out("L1 B2-7 habit passage qualified with filler 'this one is fine here'", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "this one is fine here" })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("L1 B2-8 cited-piece passage that does not show the move", sv(save(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("L1 B2-9 points_to 'the end' (two real words)", sv(save(revLand([ex("t5", "Done.", "the end")]), { changes: [ent("land")], left_intact: LI })));
out("L1 B2-10 added move with a cited new-piece example", sv(save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7", "I walked anyway.", "the aside sits between the fact and the close")] }] }), { changes: [ent("aside", { action: "add", sources: [{ try_id: "t7", quote: "I walked anyway." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the land and fact moves stay as written, and there and maybe hold", moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] })));

out("EDGE B2-8b cited t5, source-adjacent sentence 'The room was cold.' not the one-word close", sv(save(revLand([ex("t5", "The room was cold.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("EDGE B2-8-add added move, cited piece, passage that does not show the aside", sv(save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t5", "I was tired before the meeting began.", "the aside sits mid-piece in a new way")] }] }), { changes: [ent("aside", { action: "add", sources: [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t6", quote: "The letter came on Tuesday. Done." }] })], left_intact: "the land and fact moves stay as written, and there and maybe hold", moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] })));
out("EDGE B2-8 flags on the tired-line example (piece-level check, no wording flag)", flagsOf(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")])));
