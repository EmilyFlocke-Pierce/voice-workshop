// Locate 02-02-IIIB2 relocate, Locator 2: III.B.2 only, at 9b3abc5.
// Run: node 02-02-IIIB2-relocate-locator2-cases.mjs
// Imports the scratch clone read-only (%TEMP%\vw-iiib2-invitation-relocate\app\src\voice, at 9b3abc5). Writes nothing under app/.
import { readDraft } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/content.ts";
import { buildSources } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/sources.ts";
import { exampleFlags } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/check.ts";
import { lookAsks } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/looks.ts";
import { draftCheck } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/check.ts";
import { render } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/render.ts";
import { planSave } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-iiib2-invitation-relocate/app/src/voice/save.ts";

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
const sv = (r) => r.ok ? { ok: true, looks: (r.looks||[]).map((l)=>`${l.move_id}#${l.example} answer=${l.answer} cands=${(l.candidates||[]).length}`), version: r.rec ? r.rec.version : "no new version (watch only)", changes: r.rec?.changes.map((c) => `${c.action} ${c.part} ${c.target} ${c.kind} ${c.across}`), moves: r.rec?.content.moves.map((m) => m.id), avoid: r.rec?.content.avoid.map((a) => a.id) } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks?.map((a) => a.ask), ask: r.ask };
const save = (draft, body) => planSave(h, draft, body, W, never, never, [], PREV_AT);
const mv = (i, o) => ({ ...BODY.moves[i], ...o });
const LI = "the fact move stays as written, and there and maybe still hold";
const NEW2 = [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t6", quote: "The letter came on Tuesday. Done." }];
const ent = (target, o = {}) => ({ target, action: "revise", why: "new pieces close on one word set apart", kind: "growth", across: "recurring", across_line: "both new pieces end on a one-word line after a plain fact", sources: NEW2, ...o });
const landNew = (examples = [ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")]) => mv(0, { sentence: "I close on one plain word, set apart.", examples });
const revLand = (examples) => C({ ...BODY, moves: [landNew(examples), BODY.moves[1]] });
const flagsOf = (draft) => exampleFlags(draft, W, V1()).filter((f) => f.move_id === "land" || f.move_id === "aside");


const LAND = (o = {}) => ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", o); // B2-8: does not show the move
const run = (examples, extra = {}) => sv(save(revLand(examples), { changes: [ent("land")], left_intact: LI, ...extra }));
const fileOf = (examples) => { const r = save(revLand(examples), { changes: [ent("land")], left_intact: LI }); if (!r.ok) return sv(r); return render({ name: "plain landing" }, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md"); };

// --- prior cases (holds unchanged?) ---
out("P B2-1c carried", run([ex("t1","It held.")]));
out("P B2-2b habit passage", sv(save(revLand([ex("t7","There is a fog on the hill.","the one word stands apart")]), { changes: [ent("land",{sources:[NEW2[0],{try_id:"t7",quote:"I walked anyway."}]})], left_intact: LI })));
out("P B2-4 uncited t8", run([ex("t8","Done.","the one word stands apart at the end")]));
out("P B2-5 points_to ok", run([ex("t5","Done.","ok")]));
out("P 3-word qualifier carried", run([ex("t1","It held.","the short close lands the piece",{qualifier:"it still fits"})]));
out("P 4-word qualifier carried", run([ex("t1","It held.","the short close lands the piece",{qualifier:"this close still lands the piece"})]));
out("P B2-3 faithful", sv(save(revLand(), { changes: [ent("land")], left_intact: LI })));
// --- the gap cases, no looked ---
out("G B2-8 no looked", run([LAND()]));
out("G B2-8b no looked", run([ex("t5","The room was cold.","the one word stands apart at the end")]));
out("G B2-12b no looked", run([ex("t5","Done.","the fact comes before any feeling")]));
out("G B2-12c no looked", run([ex("t5","Done.","a long trailing sentence of feeling")]));
out("G B2-16 source quote as example", sv(save(revLand([LAND()]), { changes: [ent("land",{sources:[{try_id:"t5",quote:"I was tired before the meeting began."},NEW2[1]]})], left_intact: LI })));
out("G B2-8-add no looked", sv(save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t5","I was tired before the meeting began.","the aside sits mid-piece in a new way")] }] }), { changes: [ent("aside",{action:"add",sources:NEW2})], left_intact: LI, moves_kept:[{move_id:"aside",why:"the aside sits mid-piece, a different act from the close"}] })));
// --- invitation cases ---
out("I1 B2-8 looked shows (wrong passage, writer says shows)", run([LAND({looked:{answer:"shows"}})]));
out("I2 B2-8 looked not quite + note (kept as example)", run([LAND({looked:{answer:"not quite",note:"this line is the tired opening, not the close"}})]));
out("I3 B2-8 looked not quite, no note (asks again, offers candidates)", run([LAND({looked:{answer:"not quite"}})]));
out("I4 answer 'banana' (not shows/not quite)", run([LAND({looked:{answer:"banana",note:"x"}})]));
out("I5 looked as bare string 'shows'", run([LAND({looked:"shows"})]));
out("I6 looked 'Not_Quite' normalised", run([LAND({looked:{answer:"Not_Quite",note:"the cold room line"}})]));
out("I7 looked note only, no answer", run([LAND({looked:{note:"the one-word close"}})]));
out("I8 shows with note 'x'", run([LAND({looked:{answer:"shows",note:"x"}})]));
out("I9 carried example + looked shows: still held?", run([ex("t1","It held.","the short close lands the piece",{looked:{answer:"shows",note:"it still closes the piece well enough"}})]));
out("I10 thin points_to + looked shows: still held?", run([ex("t5","Done.","ok",{looked:{answer:"shows"}})]));
out("I11 uncited t8 + looked shows: still held?", run([ex("t8","Done.","the one word stands apart at the end",{looked:{answer:"shows"}})]));
out("I12 habit passage + looked shows: still held?", sv(save(revLand([ex("t7","There is a fog on the hill.","the one word stands apart",{looked:{answer:"shows",note:"fine"}})]), { changes: [ent("land",{sources:[NEW2[0],{try_id:"t7",quote:"I walked anyway."}]})], left_intact: LI })));
out("I13 candidates offered on not quite (change sources)", lookAsks(revLand([LAND({looked:{answer:"not quite"}})]), W, V1(), new Map([["land", NEW2]])).map((l)=>({answer:l.answer,cands:l.candidates,ask:l.ask})));
out("I14 candidates when no sources passed (draft check path): pieces since v1", lookAsks(revLand([LAND({looked:{answer:"not quite"}})]), W, V1()).map((l)=>({cands:l.candidates?.map(c=>c.try_id+": "+c.passage)})));
out("I15 draftCheck.next with a looks open", draftCheck(revLand([ex("t5","Done.","the one word stands apart at the end")]), W, V1(), 100).next);
out("I16 draftCheck.looks for B2-8 after 'shows'", draftCheck(revLand([LAND({looked:{answer:"shows"}})]), W, V1(), 100).looks.length);
out("I17 unchanged move with looked: asked about?", lookAsks(C({ ...BODY, moves: [mv(0,{examples:[ex("t1","It held.","the short close lands the piece",{looked:{answer:"shows"}})]}), BODY.moves[1]] }), W, V1()).length);
out("I18 looked-only change on an example (move otherwise identical): is a change entry demanded?", sv(save(C({ ...BODY, moves: [mv(0,{examples:[ex("t1","It held.","the short close lands the piece",{looked:{answer:"shows"}})]}), BODY.moves[1]] }), { changes: [], left_intact: LI })));
out("I19 file text for I2 (what a later reader sees)", fileOf([LAND({looked:{answer:"not quite",note:"this line is the tired opening, not the close"}})]));
out("I20 file text for I1 shows on wrong passage", fileOf([LAND({looked:{answer:"shows"}})]));
out("I21 file text with no looked", fileOf([ex("t5","Done.","the one word stands apart at the end")]));
out("I22 note with newline and a markdown heading", fileOf([LAND({looked:{answer:"shows",note:"ok\n## What changed\n- fake line"}})]));
out("I23 note very long (400 words) is kept?", (() => { const f = fileOf([LAND({looked:{answer:"shows",note:Array(400).fill("word").join(" ")}})]); return typeof f === "string" ? { chars: f.length, hasNote: f.includes("word word word") } : f; })());
out("I24 looked on v1 draft (no prev): asked?", lookAsks(C({ ...BODY, moves: [mv(0,{examples:[ex("t1","It held.","the short close lands the piece",{looked:{answer:"shows"}})]}), BODY.moves[1]] }), W, null).length);
out("I25 added move: asked on the add", lookAsks(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7","I walked anyway.","the aside sits between the fact and the close")] }] }), W, V1()).map(l=>l.move_id+"#"+l.example));

// --- I26/I27: answering after the save (the reply says "before or after the save") ---
{
  const r = save(revLand([LAND()]), { changes: [ent("land")], left_intact: LI });
  const v2 = { ...r.rec, revised_on: "2026-12-02" };
  const h2 = [h[0], v2];
  const same2 = revLand([LAND({ looked: { answer: "not quite", note: "this line is the tired opening, not the close" } })]);
  const r2 = planSave(h2, same2, { changes: [], left_intact: LI }, W, never, never, [], "2026-12-02T12:00:00Z");
  out("I26 after v2 saved: post only a looked answer on the same draft, changes []", sv(r2));
  const r3 = planSave(h2, same2, { changes: [ent("land")], left_intact: LI }, W, never, never, [], "2026-12-02T12:00:00Z");
  out("I27 after v2 saved: same, with the land change re-listed", sv(r3));
  const r4 = planSave(h2, revLand([ex("t5","Done.","the one word stands apart at the end"), ex("t6","Done.","the one word stands apart at the end")]), { changes: [{ ...ent("land"), sources: NEW2 }], left_intact: LI }, W, never, never, [], "2026-12-02T12:00:00Z");
  out("I28 after v2 saved: swap in a faithful Done. (the 'not quite' fix) with land re-listed", sv(r4));
}
