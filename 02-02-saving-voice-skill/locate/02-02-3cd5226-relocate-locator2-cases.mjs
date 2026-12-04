// Locate 02-02 3cd5226 relocate (III.C.3 only; earlier III.C.3 cases re-run), Locator 2: I.A.1, II.C.2, III.B.2, III.C.2, III.C.3 at 3cd5226.
// Run: node 02-02-IIIB2-relocate-locator2-cases.mjs
// Imports the scratch clone read-only (%TEMP%\vw-3cd5226-relocate-l2\app\src\voice, at 3cd5226). Writes nothing under app/.
import { readDraft } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-3cd5226-relocate-l2/app/src/voice/content.ts";
import { buildSources } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-3cd5226-relocate-l2/app/src/voice/sources.ts";
import { exampleFlags, summaryPhraseLook, summaryLook, summaryGate, saveLengthGate, draftCheck } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-3cd5226-relocate-l2/app/src/voice/check.ts";
import { render } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-3cd5226-relocate-l2/app/src/voice/render.ts";
import { planSave } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-3cd5226-relocate-l2/app/src/voice/save.ts";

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
const sv = (r) => r.ok ? { ok: true, looks: (r.looks||[]).length, source_looks: (r.source_looks||[]).map((x)=>x.ask), rationale_asks: (r.rationale||[]).flatMap((x)=>x.asks), passage_looks: (r.passage_looks||[]).map((p)=>`${p.target}<-${p.source.quote}`), touch_looks: (r.touch_looks||[]).map((t)=>`${t.target}:${t.avoid_id} via ${t.named_in}`), change_looks: (r.change_looks||[]).map((c)=>`${c.target}: ${c.questions.map((q)=>q.kind).join(",")}`), touches: (r.rationale||[]).map((x)=>`${x.target}:${x.touches.map(t=>t.avoid_id).join("+")}`), version: r.rec ? r.rec.version : "no new version (watch only)", changes: r.rec?.changes.map((c) => `${c.action} ${c.part} ${c.target} ${c.kind} ${c.across}`), moves: r.rec?.content.moves.map((m) => m.id), avoid: r.rec?.content.avoid.map((a) => a.id) } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks?.map((a) => a.ask), ask: r.ask };
const save = (draft, body) => planSave(h, draft, body, W, never, never, [], PREV_AT);
const mv = (i, o) => ({ ...BODY.moves[i], ...o });
const LI = "the fact move stays as written, and there and maybe still hold";
const NEW2 = [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t6", quote: "The letter came on Tuesday. Done." }];
const ent = (target, o = {}) => ({ target, action: "revise", why: "new pieces close on one word set apart", kind: "growth", across: "recurring", across_line: "both new pieces end on a one-word line after a plain fact", sources: NEW2, ...o });
const landNew = (examples = [ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")]) => mv(0, { sentence: "I close on one plain word, set apart.", examples });
const revLand = (examples) => C({ ...BODY, moves: [landNew(examples), BODY.moves[1]] });
const flagsOf = (draft) => exampleFlags(draft, W, V1()).filter((f) => f.move_id === "land" || f.move_id === "aside");


const SK = { name: "plain landing", format: "md" };
const LAND = (o = {}) => ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", o);
const run = (examples, entO = {}, extra = {}) => sv(save(revLand(examples), { changes: [ent("land", entO)], left_intact: LI, ...extra }));
const file2 = (examples, entO = {}, extra = {}) => { const r = save(revLand(examples), { changes: [ent("land", entO)], left_intact: LI, ...extra }); if (!r.ok) return sv(r); return render(SK, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Version 2|revise move|remove move|Across|Source|Noted|Read as|pieces|Touches|touches|Left intact|Looked|Why|writer|yours/i.test(l)).join("\n"); };


const nAsks = (r) => r.ok ? (r.looks||[]).length + (r.change_looks||[]).reduce((n,c)=>n+c.questions.length,0) + (r.rationale||[]).filter((x)=>x.target==="left_intact").reduce((n,x)=>n+x.asks.length,0) : "held";
const cleanSrc = NEW2.map((s) => ({ ...s, looked: { answer: "shows" } }));

out("C3-1 why 'x', across_line 'x' (was 400 at 2222cc4)", run(undefined, { why: "x", across_line: "x" }));
out("C3-1 file lines", file2(undefined, { why: "x", across_line: "x" }));
out("C3-2 left_intact 'x'", run(undefined, {}, { left_intact: "x" }));
out("C3-3 left_intact 'fine'", run(undefined, {}, { left_intact: "fine" }));
out("C3-4 left_intact empty", run(undefined, {}, { left_intact: "" }));
out("C3-5 why empty", run(undefined, { why: "" }));
out("C3-6 kind 'old habit' with no avoid item named, sources clean", run(undefined, { kind: "old habit" }, { left_intact: "the fact move stays as written" }));
out("C3-7 source carries the There-is habit passage, left_intact names only fact", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill. I walked anyway." }] }, { left_intact: "the fact move stays as written" }));
out("C3-7 file lines", file2([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill. I walked anyway." }] }, { left_intact: "the fact move stays as written" }));
out("C3-8 change removes avoid item maybe (touches it), left_intact names only fact", sv(save(C({ ...BODY, moves: [landNew(), BODY.moves[1]], avoid: [BODY.avoid[0]], pitfall_patterns: [] }), { changes: [ent("land"), { target: "maybe", action: "remove", why: "the Maybe softening is gone in the new pieces", kind: "growth", across: "recurring", across_line: "neither new piece softens with Maybe", sources: NEW2 }], left_intact: "the fact move stays as written" })));
const T7 = { try_id: "t7", quote: "There is a fog on the hill. I walked anyway." };
out("R3-C3a left_intact names 'there' while a source is the There-is passage", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3b same, answered touch_looks 'stays clear' with a note", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7], touch_looks: [{ avoid_id: "there", answer: "stays clear", note: "the fog line is cited for its close, not its opening" }] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3b file lines", file2([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7], touch_looks: [{ avoid_id: "there", answer: "stays clear", note: "the fog line is cited for its close, not its opening" }] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3c C3-1 again: why 'x', across_line 'x' (any ask now?)", run(undefined, { why: "x", across_line: "x" }));
out("R3-C3d why 'x' plus left_intact 'x' plus kind old habit: total asks", run(undefined, { why: "x", across_line: "x", kind: "old habit" }, { left_intact: "x" }));
out("R4-C3a C3-1 again: why 'x', across_line 'x'", run(undefined, { why: "x", across_line: "x" }));
out("R4-C3a block text", (() => { const r = save(revLand(), { changes: [ent("land", { why: "x", across_line: "x" })], left_intact: LI }); return r.ok ? (r.change_looks||[]).map((c) => c.ask.slice(0, 1200)) : r; })());
out("R4-C3b why 'because it changed' (3 words that say nothing)", run(undefined, { why: "because it changed" }));
out("R4-C3c why 'fine' (one plain word)", run(undefined, { why: "fine" }));
out("R4-C3d why 'x' with why_looked 'says it' + note: file lines", file2(undefined, { why: "x", why_looked: { answer: "says it", note: "new pieces set the last word apart" } }));
out("R4-C3e across_line 'x' only (why fine)", run(undefined, { across_line: "x" }));
out("R4-C3f left_intact names land while land is revised", run(undefined, {}, { left_intact: "land stays exactly as written, and there and maybe still hold" }));
out("R4-C3f + stays_looked 'not quite' + note: file lines", file2(undefined, { stays_looked: { answer: "not quite", note: "land changed; fact stays" } }, { left_intact: "land stays exactly as written, and there and maybe still hold" }));
out("R4-C3g ordinary word: left_intact 'the land around the fact stays' (fact stays; land word by chance)", run(undefined, {}, { left_intact: "the fact move stays, it is the land around the close, and there and maybe still hold" }));
out("R4-N1 look count: clean revision, sources answered", nAsks(save(revLand(), { changes: [ent("land", { sources: cleanSrc })], left_intact: LI })));
out("R4-N2 look count: clean revision, sources unanswered", nAsks(save(revLand(), { changes: [ent("land")], left_intact: LI })));
out("R4-N3 look count: messy (why x, across x, all not quite, LI names land, There-is source)", nAsks(save(revLand([ex("t5","Done.","the one word stands apart at the end")]), { changes: [ent("land", { why: "x", across_line: "x", sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "n" } }, { try_id: "t7", quote: "There is a fog on the hill. I walked anyway.", looked: { answer: "not quite", note: "n" } }] })], left_intact: "land stays exactly as written, and there stays untouched" })));
out("R4-N3 questions", (() => { const r = save(revLand([ex("t5","Done.","the one word stands apart at the end")]), { changes: [ent("land", { why: "x", across_line: "x", sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "n" } }, { try_id: "t7", quote: "There is a fog on the hill. I walked anyway.", looked: { answer: "not quite", note: "n" } }] })], left_intact: "land stays exactly as written, and there stays untouched" }); return sv(r); })());

// ================= round five (3cd5226), III.C.3 =================
const qk = (r) => r.ok ? (r.change_looks||[]).map((c) => `${c.target}: ${c.questions.map((q)=>q.kind).join(",") || "-"}`) : `HELD ${r.status}`;
const chg = (o = {}) => ent("land", { sources: cleanSrc, ...o });
const WHY = "new pieces close on one word set apart";
const blockText = (r, kind) => r.ok ? (r.change_looks||[]).flatMap((c) => c.questions.filter((q)=>q.kind===kind).map((q)=>q.ask.slice(0, 700))) : r;
const file3 = (draft, body) => { const r = save(draft, body); if (!r.ok) return sv(r); return render(SK, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Version 2|revise |remove |Across|Looked at|Left intact|Touches|writer/i.test(l)).join("\n"); };
const base = (o = {}, extra = {}) => save(revLand(), { changes: [chg(o)], left_intact: LI, ...extra });
out("R5-A1 clean: why full, across full, sources answered shows, left_intact names nothing revised (questions?)", qk(base()));
out("R5-A1 ask count", nAsks(base()));
out("R5-A2 across_line 'x' (R4-C3e: was silent at 96c9788)", qk(base({ across_line: "x" })));
out("R5-A2 block text for the across_line question", blockText(base({ across_line: "x" }), "across_line"));
out("R5-A3 across_line 'ok' (one real word)", qk(base({ across_line: "ok" })));
out("R5-A4 across_line 'same pattern' (2 words that say little)", qk(base({ across_line: "same pattern" })));
out("R5-A5 across_line 'x' answered line_looked 'says it' + note: question closes?", qk(base({ across_line: "x", line_looked: { answer: "says it", note: "both new pieces end on one set-apart word" } })));
out("R5-A5 file lines", file3(revLand(), { changes: [chg({ across_line: "x", line_looked: { answer: "says it", note: "both new pieces end on one set-apart word" } })], left_intact: LI }));
out("R5-A6 across_line 'x' with line_looked but no answer/note (stays open?)", qk(base({ across_line: "x", line_looked: {} })));
out("R5-A7 across_line full, line_looked sent anyway (dropped, not printed?)", file3(revLand(), { changes: [chg({ line_looked: { answer: "says it", note: "stray" } })], left_intact: LI }));
out("R5-A8 line_looked note with newline + heading (flattened?)", file3(revLand(), { changes: [chg({ across_line: "x", line_looked: { answer: "says it", note: "ok\n## What changed\n- fake" } })], left_intact: LI }));
out("R5-A9 why 'x' and across_line 'x' together: one block, two questions", qk(base({ why: "x", across_line: "x" })));
out("R5-A10 across_line 'x', across 'isolated'-ish single source piece (1 piece, recurring)", (() => { const r = base({ across_line: "x", across: "isolated", sources: [{ ...NEW2[0], looked: { answer: "shows" } }] }); return r.ok ? qk(r) : { held: r.status, asks: (r.asks||[]).map((a) => a.ask.slice(0, 160)) }; })());
out("R5-A11 across_line 'x' on an avoid-item change (remove maybe)", (() => { const r = save(C({ ...BODY, moves: [BODY.moves[0], BODY.moves[1]], avoid: [BODY.avoid[0]], pitfall_patterns: [] }), { changes: [{ target: "maybe", action: "remove", why: "the Maybe softening is gone in the new pieces", kind: "growth", across: "recurring", across_line: "x", sources: cleanSrc }], left_intact: "the fact and land moves stay as written, and there still holds" }); return qk(r); })());
// stays beside removals and revised avoid items
const noFact = C({ ...BODY, moves: [BODY.moves[0]] });
const rmFact = (li, o = {}) => save(noFact, { changes: [{ target: "fact", action: "remove", why: "new pieces open on feeling, not a plain fact", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling before any fact", sources: cleanSrc, ...o }], left_intact: li });
out("R5-B1 remove fact; left_intact says 'fact stays as written' (stays beside removal?)", qk(rmFact("the fact move stays as written, and there and maybe still hold")));
out("R5-B1 stays question text", blockText(rmFact("the fact move stays as written, and there and maybe still hold"), "stays"));
out("R5-B2 remove fact; left_intact names only land/there/maybe (silent?)", qk(rmFact("land stays as written, and there and maybe still hold")));
out("R5-B3 remove fact; left_intact says fact stays; answer stays_looked 'not quite' + note: file lines", file3(noFact, { changes: [{ target: "fact", action: "remove", why: "new pieces open on feeling, not a plain fact", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling before any fact", sources: cleanSrc, stays_looked: { answer: "not quite", note: "fact goes; land stays" } }], left_intact: "the fact move stays as written, and there and maybe still hold" }));
out("R5-B4 remove avoid item maybe; left_intact says 'maybe still holds' (stays beside removal of an avoid item?)", (() => { const r = save(C({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] }), { changes: [{ target: "maybe", action: "remove", why: "the Maybe softening is gone in the new pieces", kind: "growth", across: "recurring", across_line: "neither new piece softens with Maybe", sources: cleanSrc }], left_intact: "land and fact stay as written, and there and maybe still hold" }); return { q: qk(r), text: blockText(r, "stays") }; })());
// revised avoid item
const habit2 = (o = {}) => C({ ...BODY, avoid: [{ ...BODY.avoid[0], habit: "Opening a piece with There is.", ...o }, BODY.avoid[1]] });
const rvAvoid = (li, o = {}) => save(habit2(), { changes: [{ target: "there", action: "revise", why: "the habit shows as an opening, not only a first word", kind: "growth", across: "recurring", across_line: "both old pieces open with There is on the first line", sources: [{ try_id: "t2", quote: "There is a crack in the cup." }, { try_id: "t4", quote: "There is a dog asleep on the step." }, ...[] ], ...o }], left_intact: li });
out("R5-B5 revise avoid item there (habit reworded); left_intact says 'there still holds' (stays beside revised avoid item?)", (() => { const r = rvAvoid("land and fact stay as written, and there and maybe still hold"); return r.ok ? { q: qk(r), text: blockText(r, "stays") } : { held: r.status, asks: (r.asks||[]).map((a) => a.ask.slice(0, 220)) }; })());
out("R5-B6 revise avoid item there; left_intact names only land/fact/maybe (silent?)", (() => { const r = rvAvoid("land and fact stay as written, and maybe still holds"); return r.ok ? qk(r) : { held: r.status, asks: (r.asks||[]).map((a) => a.ask.slice(0, 220)) }; })());
// revised move, line names it (round four, re-run), and the 'other parts changed' branch
out("R5-B7 revise land; left_intact names land (round four stays, re-run)", qk(base({}, { left_intact: "land stays exactly as written, and there and maybe still hold" })));
out("R5-B8 revise land's examples only (sentence same); left_intact names land: 'other parts changed' wording?", (() => { const d = C({ ...BODY, moves: [mv(0, { examples: [ex("t5", "Done.", "the one word stands apart at the end")] }), BODY.moves[1]] }); const r = save(d, { changes: [{ target: "land", action: "revise", why: WHY, kind: "growth", across: "recurring", across_line: "both new pieces end on a one-word line after a plain fact", sources: cleanSrc }], left_intact: "land stays exactly as written, and there and maybe still hold" }); return r.ok ? { q: qk(r), text: blockText(r, "stays") } : { held: r.status, asks: (r.asks||[]).map((a) => a.ask.slice(0, 220)) }; })());
out("R5-B9 chance match: left_intact 'the land around the close' while fact is removed (id 'fact' not named)", qk(rmFact("the land around the close stays, and there and maybe still hold")));
// ordinary-word id, removal
out("R5-B10 remove 'there' item whose id is an ordinary word; left_intact says 'there is nothing else to change'", (() => { const r = save(C({ ...BODY, avoid: [BODY.avoid[1]], pitfall_patterns: [] }), { changes: [{ target: "there", action: "remove", why: "the There is opening is gone in the new pieces", kind: "growth", across: "recurring", across_line: "neither new piece opens with There is", sources: cleanSrc }], left_intact: "there is nothing else to change; land, fact and maybe stay as written" }); return qk(r); })());
// total look count picture
out("R5-N1 look count, one clean revision (examples default, sources answered)", nAsks(base()));
out("R5-N2 look count, clean revision with 'x' across and 'x' why", nAsks(base({ why: "x", across_line: "x" })));
out("R5-N3 look count, removal of fact, clean why/across, left_intact names fact", nAsks(rmFact("the fact move stays as written, and there and maybe still hold")));
out("R5-N4 look count, removal of fact, clean why/across, left_intact names others", nAsks(rmFact("land stays as written, and there and maybe still hold")));
// ---- extra edges near III.C.3 L3 ----
out("R5-E1 why and across_line are the same two-plus-word line (copied)", qk(base({ why: "new pieces close on one word", across_line: "new pieces close on one word" })));
out("R5-E2 two changes (land revised, fact revised) both with why 'x' and across 'x': blocks and questions", (() => { const fl = (o) => ({ target: "fact", action: "revise", why: "x", kind: "growth", across: "recurring", across_line: "x", sources: cleanSrc, ...o }); const d = C({ ...BODY, moves: [landNew(), mv(1, { sentence: "I open on the plain fact, then the feeling.", examples: [ex("t5", "The room was cold.", "the plain fact comes before any feeling")] })] }); const r = save(d, { changes: [chg({ why: "x", across_line: "x" }), fl()], left_intact: "there and maybe still hold" }); return r.ok ? { blocks: qk(r), asks: nAsks(r) } : { held: r.status, message: r.message, ask: String(r.ask ?? "").slice(0, 400), keys: Object.keys(r), asks: (r.asks||[]).map((a) => String(a.ask ?? a).slice(0, 260)), missed: r.missed }; })());
out("R5-E4 raw line_looked note with newline: exact file lines (no whitespace collapse)", file3(revLand(), { changes: [chg({ across_line: "x", line_looked: { answer: "says it", note: "ok\n## What changed\n- fake" } })], left_intact: LI }).split("\n").filter((l) => /Looked at the across line|^## |^- fake/.test(l)).join("\n---\n"));
