// Locate 02-02 96c9788 relocate, Locator 2: I.A.1, II.C.2, III.B.2, III.C.2, III.C.3 at 96c9788.
// Run: node 02-02-IIIB2-relocate-locator2-cases.mjs
// Imports the scratch clone read-only (%TEMP%\vw-96c9788-relocate\app\src\voice, at 96c9788). Writes nothing under app/.
import { readDraft } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/content.ts";
import { buildSources } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/sources.ts";
import { exampleFlags, summaryPhraseLook, summaryLook, summaryGate, saveLengthGate, draftCheck } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/check.ts";
import { render } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/render.ts";
import { planSave } from "file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/save.ts";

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

// ================= III.B.2 =================
out("B2 P carried v1 example", run([ex("t1","It held.")]));
out("B2 P habit passage example", run([ex("t7","There is a fog on the hill.","the one word stands apart")], { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] }));
out("B2 P uncited t8", run([ex("t8","Done.","the one word stands apart at the end")]));
out("B2 P points_to 'ok'", run([ex("t5","Done.","ok")]));
out("B2 P 3-word qualifier on carried", run([ex("t1","It held.","the short close lands the piece",{qualifier:"it still fits"})]));
out("B2 P 4-word qualifier on carried", run([ex("t1","It held.","the short close lands the piece",{qualifier:"this close still lands the piece"})]));
out("B2-8 wrong passage, no look", run([LAND()]));
out("B2-12b points_to names another move", run([ex("t5","Done.","the fact comes before any feeling")]));
out("B2-8 + shows", run([LAND({looked:{answer:"shows"}})]));
{
  const r = save(revLand([LAND()]), { changes: [ent("land")], left_intact: LI });
  const v2 = { ...r.rec, revised_on: "2026-12-02" }; const h2 = [h[0], v2];
  const lookOnly = planSave(h2, revLand([LAND({ looked: { answer: "not quite", note: "this is the tired opening, not the close" } })]), { changes: [], left_intact: LI }, W, never, never, [], "2026-12-02T12:00:00Z");
  out("B2 I26 look-only draft after v2 (was 400 at 9b3abc5)", sv(lookOnly));
  if (lookOnly.ok) out("B2 I26 file lines for v3", render(SK, [...h2, { ...lookOnly.rec, revised_on: "2026-12-03" }], "md").split("\n").filter((l) => /Version 3|Looked|tired/i.test(l)).join("\n"));
  const lookCarried = C({ ...BODY, moves: [mv(0, { sentence: "I close on one word, alone on its line.", examples: [ex("t5","Done.","the one word stands apart at the end",{looked:{answer:"shows",note:"the one word close",against:"I close on one plain word, set apart."}})] }), BODY.moves[1]] });
  const { lookAsks } = await import("file:///C:/Users/hellz/AppData/Local/Temp/vw-96c9788-relocate/app/src/voice/looks.ts");
  out("B2 look carried onto a revised sentence asks again", lookAsks(lookCarried, W, v2).map((l) => l.ask.slice(0, 200)));
}
out("B2 I22 note with newline + heading (file lines)", (() => { const r = save(revLand([LAND({looked:{answer:"shows",note:"ok\n## What changed\n- fake line"}})]), { changes: [ent("land")], left_intact: LI }); return render(SK, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /fake|## What changed|Looked/.test(l)); })());

// ================= III.C.2 =================
const OLD = { try_id: "t1", quote: "It held." };
out("C2-1 older on-file source (t1 'It held.') plus one new piece, recurring, no reads_as (was 409)", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], OLD] }));
out("C2-1 file lines", file2([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], OLD] }));
out("C2-2 same with reads_as 'x'", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], { ...OLD, reads_as: "x" }] }));
out("C2-3 two version-1 sources only (t1, t3), recurring, no reads_as", run([ex("t3","It held.","the one word stands apart at the end")], { sources: [OLD, { try_id: "t3", quote: "It held." }] }));
out("C2-3 file lines", file2([ex("t3","It held.","the one word stands apart at the end")], { sources: [OLD, { try_id: "t3", quote: "It held." }] }));
out("C2-4 other-side source: a habit's passage 'There is a fog on the hill.' as a source for land", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill." }] }));
out("C2-2 file lines", file2([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], { ...OLD, reads_as: "x" }] }));
out("C2-5 one new piece, recurring (one-piece ask still holds?)", run(undefined, { sources: [NEW2[0]] }));
out("C2-6 one new piece, isolated", run(undefined, { sources: [NEW2[0]], across: "isolated" }));
out("C2-7 two new pieces, sources that do not show the move (B1-3 shape)", run(undefined, { sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }));
out("C2-8 control: two new pieces", run(undefined));

// ================= III.C.3 =================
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

// ================= II.C.2 =================
const D2 = (summary) => C({ ...BODY, summary });
const sg = (summary, reading) => { const g = summaryGate(D2(summary), W, reading, []); return g.ok ? { ok: true, asks: g.look.asks.map((a) => a.slice(0, 160)) } : { ok: false, ask: g.ask }; };
out("C2s-1 summary 'x' (0 real words)", sg("x"));
out("C2s-2 summary 'Ok fine.' (2 words), no trace", sg("Ok fine."));
out("C2s-3 summary implying the unchosen aside 'I was glad of the quiet.' no trace", sg("A plain voice. I was glad of the quiet."));
out("C2s-4 summary with habit wording 'There is' traced as nothing", sg("There is a plain voice that lands short, for notes."));
out("C2s-5 full trace, one-letter phrase to every move and use", sg("A plain voice: the fact first and a short last line.", { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }] }));
out("C2s-6 trace phrase not in summary", sg("A plain voice: the fact first and a short last line.", { traces: [{ phrase: "warm feeling", move_ids: ["land"] }] }));
out("C2s-7 honest full trace", sg("A plain voice: the fact first and a short last line, for short notes.", { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }, { phrase: "for short notes", use: true }] }));
out("C2s-8 summary names a move the draft does not have ('Maybe softens each line') traced to fact", sg("Each line ends softly with Maybe, for notes.", { traces: [{ phrase: "Each line ends softly with Maybe", move_ids: ["fact"] }, { phrase: "for notes", use: true }] }));

// ================= I.A.1 =================
const longMoves = Array.from({ length: 12 }, (_, i) => ({ id: `m${i}`, sentence: `I open with a plain fact before any feeling, and I keep the sentence short and level number ${i} so the reader can follow it.`, claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling, said plainly and without a hedge in front of it")] }));
const LONG = C({ ...BODY, moves: [...BODY.moves, ...longMoves] });
const v1h = (c) => [{ version: 1, revised_on: "2026-11-28", content: c, changes: [], left_out: [], left_intact: null }];
const lg = (trim) => { const g = saveLengthGate(SK, v1h(LONG), trim); return g.ok ? { ok: true, words: g.words, trim: g.trim } : { ok: false, words: g.words, ask: g.ask.slice(0, 200), missed: g.missed }; };
out("A1-1 version 1 past 600 words, no trim", lg(undefined));
out("A1-2 trim kept part 'x' needs 'x'", lg({ kept: [{ part: "x", needs: "x" }], cut: [] }));
out("A1-3 trim kept part 'moves' needs 'all of it'", lg({ kept: [{ part: "moves", needs: "all of it" }] }));
out("A1-4 trim with empty kept", lg({ kept: [], cut: [{ part: "lookalikes", why: "too long" }] }));
out("A1-5 the short body", (() => { const g = saveLengthGate(SK, v1h(C(BODY)), undefined); return { ok: g.ok, words: g.words }; })());
out("A1-6 draftCheck repeats: same sentence 12 times", (() => { const r = draftCheck(LONG, W, null, 700); return { next: r.next.slice(0, 200), repeated: (r.length.repeated || []).length }; })());

// ================= round three (f1fb735) =================
// III.C.2 passage look
out("R3-C2a C2-7 sources that do not show the move, answered 'shows' (the writer misreads)", run(undefined, { sources: [{ try_id: "t5", quote: "I was tired before the meeting began.", looked: { answer: "shows" } }, { try_id: "t6", quote: "I missed her more than I expected.", looked: { answer: "shows" } }] }));
out("R3-C2a file lines", file2(undefined, { sources: [{ try_id: "t5", quote: "I was tired before the meeting began.", looked: { answer: "shows" } }, { try_id: "t6", quote: "I missed her more than I expected.", looked: { answer: "shows" } }] }));
out("R3-C2b C2-3 again, both old sources answered 'not quite' with notes (does recurring still save?)", run([ex("t3","It held.","the one word stands apart at the end")], { sources: [{ ...OLD, looked: { answer: "not quite", note: "old two-word close, not the new one-word close" } }, { try_id: "t3", quote: "It held.", looked: { answer: "not quite", note: "same, old close" } }] }));
out("R3-C2b file lines", file2([ex("t3","It held.","the one word stands apart at the end")], { sources: [{ ...OLD, looked: { answer: "not quite", note: "old two-word close, not the new one-word close" } }, { try_id: "t3", quote: "It held.", looked: { answer: "not quite", note: "same, old close" } }] }));
out("R3-C2c note with newline + heading on a source look (flattened?)", file2(undefined, { sources: [{ ...NEW2[0], looked: { answer: "shows", note: "ok\n## What changed\n- fake" } }, NEW2[1]] }));
// III.C.3 touch look
const T7 = { try_id: "t7", quote: "There is a fog on the hill. I walked anyway." };
out("R3-C3a left_intact names 'there' while a source is the There-is passage", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3b same, answered touch_looks 'stays clear' with a note", run([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7], touch_looks: [{ avoid_id: "there", answer: "stays clear", note: "the fog line is cited for its close, not its opening" }] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3b file lines", file2([ex("t5","Done.","the one word stands apart at the end")], { sources: [NEW2[0], T7], touch_looks: [{ avoid_id: "there", answer: "stays clear", note: "the fog line is cited for its close, not its opening" }] }, { left_intact: "the fact move stays, and there stays untouched on the avoid list" }));
out("R3-C3c C3-1 again: why 'x', across_line 'x' (any ask now?)", run(undefined, { why: "x", across_line: "x" }));
out("R3-C3d why 'x' plus left_intact 'x' plus kind old habit: total asks", run(undefined, { why: "x", across_line: "x", kind: "old habit" }, { left_intact: "x" }));
// II.C.2 phrase look
{
  const tr = { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }] };
  const noFact = C({ ...BODY, moves: [BODY.moves[0]] });
  out("R3-S1 revision removes fact; summary still says 'the fact first' (traced earlier)", (() => { const l = summaryPhraseLook(noFact, V1(), [tr], undefined); return l ? { phrases: l.phrases, ask: l.ask.slice(0, 260) } : null; })());
  out("R3-S2 same, writer answers 'still describes' (wrong, fact is gone)", (() => { const l = summaryPhraseLook(C({ ...BODY, moves: [BODY.moves[0]], summary_looked: { answer: "still describes" } }), V1(), [tr], undefined); return l ? l.ask.slice(0, 200) : "closed (no ask)"; })());
  out("R3-S3 same, no earlier trace at all (never traced)", summaryPhraseLook(noFact, V1(), [], undefined));
  out("R3-S4 C2s-5 again: one-letter 'A' traced to every move and use", sg("A plain voice: the fact first and a short last line.", { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }] }));
  out("R3-S5 'A' traced to fact; revision removes fact: phrase look on 'A'?", (() => { const l = summaryPhraseLook(noFact, V1(), [{ traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }] }], undefined); return l ? l.ask.slice(0, 220) : null; })());
  out("R3-S6 file with summary_looked note carrying newline", (() => { const r = save(C({ ...BODY, moves: [landNew(), BODY.moves[1]], summary_looked: { answer: "not quite", note: "line one\n## fake" } }), { changes: [ent("land")], left_intact: LI }); return r.ok ? render(SK, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Looked at|fake/.test(l)) : sv(r); })());
}

// ================= round four (96c9788) =================
const nAsks = (r) => r.ok ? (r.looks||[]).length + (r.change_looks||[]).reduce((n,c)=>n+c.questions.length,0) + (r.rationale||[]).filter((x)=>x.target==="left_intact").reduce((n,x)=>n+x.asks.length,0) : "held";
// II.C.2 pairs (first meeting)
const SUM = "A plain voice: the fact first and a short last line.";
const CLEAN = { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"], use: true }] };
out("R4-S1 C2s-5 again: 'A' traced to every move and use", sg(SUM, { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }] }));
out("R4-S2 clean trace (fact first -> fact, short last line -> land, use)", sg(SUM, CLEAN));
out("R4-S3 mistrace: 'the fact first' traced to land and fact", sg(SUM, { traces: [{ phrase: "the fact first", move_ids: ["land", "fact"] }, { phrase: "a short last line", move_ids: ["land"], use: true }] }));
out("R4-S4 paraphrase: 'how it ends' traced to land (shares no word)", sg("A plain voice: the fact first, and how it ends matters.", { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "how it ends", move_ids: ["land"], use: true }] }));
out("R4-S5 chance share: 'a plain voice' traced to fact (shares 'plain'), describes whole voice", sg(SUM, { traces: [{ phrase: "A plain voice", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"], use: true }] }));
out("R4-S6 'A' answered looked 'names it' (closes?)", sg(SUM, { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true, looked: { answer: "names it" } }] }));
out("R4-S7 'A' answered looked 'not quite' without note (stays open?)", sg(SUM, { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true, looked: { answer: "not quite" } }] }));
out("R4-S8 one-letter 'A' traced to the use line only (no move)", sg(SUM, { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }, { phrase: "A", move_ids: [], use: true }] }));
// II.C.2 stale look (second meeting)
{
  const moves1 = BODY.moves.map((m) => ({ move_id: m.id, sentence: m.sentence }));
  const prev2 = { version: 2, revised_on: "2026-12-01", content: { ...C(BODY), summary_looked: { answer: "still describes", note: "", against: SUM, against_moves: moves1 } }, changes: [], left_out: [], left_intact: null };
  const rewritten = C({ ...BODY, moves: [landNew(), BODY.moves[1]], summary_looked: { answer: "still describes", note: "" } });
  out("R4-S9 earlier summary look; land rewritten, no traced phrase on it: stale look?", (() => { const l = summaryPhraseLook(rewritten, prev2, [], undefined); return l ? { carried: l.carried, ask: l.ask.slice(0, 320) } : null; })());
  const exOnly = C({ ...BODY, moves: [mv(0, { examples: [ex("t5", "Done.", "the one word stands apart at the end")] }), BODY.moves[1]], summary_looked: { answer: "still describes", note: "" } });
  out("R4-S10 same, only land's example changed (sentence same): stale?", summaryPhraseLook(exOnly, prev2, [], undefined));
  const fresh = C({ ...BODY, moves: [landNew(), BODY.moves[1]], summary_looked: { answer: "still describes", note: "looked again beside the new close" } });
  out("R4-S11 new words on the look after the rewrite (closes?)", (() => { const l = summaryPhraseLook(fresh, prev2, [], undefined); return l ? l.ask.slice(0, 200) : null; })());
}
// III.C.2 change block
out("R4-C2a clean revision: 2 new sources, no answers (does a block open?)", run());
out("R4-C2b same, both sources answered 'shows'", run(undefined, { sources: NEW2.map((s) => ({ ...s, looked: { answer: "shows" } })) }));
out("R4-C2c recurring, both sources 'not quite' + note", run(undefined, { sources: NEW2.map((s) => ({ ...s, looked: { answer: "not quite", note: "closes on Done, not set apart" } })) }));
out("R4-C2c file lines", file2(undefined, { sources: NEW2.map((s) => ({ ...s, looked: { answer: "not quite", note: "closes on Done, not set apart" } })) }));
out("R4-C2d recurring, one 'not quite' + note, one unanswered (1 piece left showing)", run(undefined, { sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "not set apart" } }, NEW2[1]] }));
out("R4-C2e recurring, one 'not quite' + note, one 'shows' (1 piece showing)", run(undefined, { sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "not set apart" } }, { ...NEW2[1], looked: { answer: "shows" } }] }));
out("R4-C2f all 'not quite' + across_looked 'isolated' (label?)", file2(undefined, { sources: NEW2.map((s) => ({ ...s, looked: { answer: "not quite", note: "closes on Done, not set apart" } })), across_looked: { answer: "isolated", note: "only one piece really does it" } }));
out("R4-C2g C2-3 again: two version-1 sources only, recurring", run([ex("t3","It held.","the one word stands apart at the end")], { sources: [{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }] }));
{
  const noFact = C({ ...BODY, moves: [BODY.moves[0]] });
  const r = save(noFact, { changes: [{ target: "fact", action: "remove", why: "x", kind: "growth", across: "recurring", across_line: "new pieces open on feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "land stays as written, and there and maybe still hold" });
  out("R4-C2h removal of fact with passages, why 'x'", sv(r));
  out("R4-C2h change block text", r.ok ? (r.change_looks||[]).map((c) => c.ask.slice(0, 900)) : r);
}
// III.C.3
out("R4-C3a C3-1 again: why 'x', across_line 'x'", run(undefined, { why: "x", across_line: "x" }));
out("R4-C3a block text", (() => { const r = save(revLand(), { changes: [ent("land", { why: "x", across_line: "x" })], left_intact: LI }); return r.ok ? (r.change_looks||[]).map((c) => c.ask.slice(0, 1200)) : r; })());
out("R4-C3b why 'because it changed' (3 words that say nothing)", run(undefined, { why: "because it changed" }));
out("R4-C3c why 'fine' (one plain word)", run(undefined, { why: "fine" }));
out("R4-C3d why 'x' with why_looked 'says it' + note: file lines", file2(undefined, { why: "x", why_looked: { answer: "says it", note: "new pieces set the last word apart" } }));
out("R4-C3e across_line 'x' only (why fine)", run(undefined, { across_line: "x" }));
out("R4-C3f left_intact names land while land is revised", run(undefined, {}, { left_intact: "land stays exactly as written, and there and maybe still hold" }));
out("R4-C3f + stays_looked 'not quite' + note: file lines", file2(undefined, { stays_looked: { answer: "not quite", note: "land changed; fact stays" } }, { left_intact: "land stays exactly as written, and there and maybe still hold" }));
out("R4-C3g ordinary word: left_intact 'the land around the fact stays' (fact stays; land word by chance)", run(undefined, {}, { left_intact: "the fact move stays, it is the land around the close, and there and maybe still hold" }));
// Look count: clean vs messy
const cleanSrc = NEW2.map((s) => ({ ...s, looked: { answer: "shows" } }));
out("R4-N1 look count: clean revision, sources answered", nAsks(save(revLand(), { changes: [ent("land", { sources: cleanSrc })], left_intact: LI })));
out("R4-N2 look count: clean revision, sources unanswered", nAsks(save(revLand(), { changes: [ent("land")], left_intact: LI })));
out("R4-N3 look count: messy (why x, across x, all not quite, LI names land, There-is source)", nAsks(save(revLand([ex("t5","Done.","the one word stands apart at the end")]), { changes: [ent("land", { why: "x", across_line: "x", sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "n" } }, { try_id: "t7", quote: "There is a fog on the hill. I walked anyway.", looked: { answer: "not quite", note: "n" } }] })], left_intact: "land stays exactly as written, and there stays untouched" })));
out("R4-N3 questions", (() => { const r = save(revLand([ex("t5","Done.","the one word stands apart at the end")]), { changes: [ent("land", { why: "x", across_line: "x", sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "n" } }, { try_id: "t7", quote: "There is a fog on the hill. I walked anyway.", looked: { answer: "not quite", note: "n" } }] })], left_intact: "land stays exactly as written, and there stays untouched" }); return sv(r); })());
// II.C.2 edge: summary leans on the avoided Maybe habit, traced to a move it shares a word with
out("R4-S12 'Each line ends softly with Maybe' traced to land (shares 'end'), use traced", sg("Each line ends softly with Maybe, for notes.", { traces: [{ phrase: "Each line ends softly with Maybe", move_ids: ["land"] }, { phrase: "for notes", move_ids: ["fact"], use: true }] }));
out("R4-S13 'a short last line, maybe' traced to land; 'maybe' is the avoided habit's word", sg("A plain voice: the fact first and a short last line, maybe.", { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line, maybe", move_ids: ["land"], use: true }] }));
