// Locate 02-02 3cd5226 relocate, Locator 1: III.C.3 only, at 3cd5226.
// Run from %TEMP%: node 02-02-3cd5226-relocate-locator1-cases.mjs
// Imports the scratch clone app/src/voice read-only (./vw-3cd5226-relocate/app/src/voice, at 3cd5226). Writes nothing under app/.
// Calls planSave, summaryGate, saveLengthGate, draftCheck, exampleFlags and render in process, in the order routes.ts 223-299 runs them ("route" below; no DB).
// Fixture: the test fixture pieces with dates. t1-t4 built version 1 (Nov 28, saved 12:00 UTC); t5-t8 are new practice (Dec 1).
import { readDraft } from "./vw-3cd5226-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-3cd5226-relocate/app/src/voice/sources.ts";
import { render, wordCount } from "./vw-3cd5226-relocate/app/src/voice/render.ts";
import { draftCheck, exampleFlags, summaryGate, saveLengthGate, lengthSplit, fileCount, summaryLook, summaryReadingIn, summaryPhraseLook } from "./vw-3cd5226-relocate/app/src/voice/check.ts";
import { planSave } from "./vw-3cd5226-relocate/app/src/voice/save.ts";
import { checkVoiceReading, recurringOn } from "./vw-3cd5226-relocate/app/src/voice/readings.ts";

// Pieces t1-t4 built version 1 (Nov 28). Version 1 was saved Nov 28 at noon UTC. Pieces t5-t8 are new practice (Dec 1).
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
const yes = () => true;
const skill = { name: "plain landing", format: "md" };
// III.C.3 only: the earlier cases still run (their helpers are shared), but only the rationale cases print.
const KEEP = /^(R\d|F-R|N-R|N-C2m|T-)/;
const out = (label, v) => { if (KEEP.test(label)) console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`); };
const sv = (r) => r.ok ? { ok: true, version: r.rec ? r.rec.version : "no new version (watch only)", changes: r.rec?.changes.map((c) => `${c.action} ${c.part} ${c.target} ${c.kind} ${c.across}`), moves: r.rec?.content.moves.map((m) => m.id), avoid: r.rec?.content.avoid.map((a) => a.id), watch: r.watch.map((w) => `${w.change.target} on ${w.drift_id}`) } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks?.map((a) => a.ask), ask: r.ask };
const save = (draft, body, rec = never, drift = never) => planSave(h, draft, body, W, rec, drift, [], PREV_AT);
const mv = (i, o) => ({ ...BODY.moves[i], ...o });
const LI = "the fact move stays as written, and there and maybe still hold";
const NEW2 = [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t6", quote: "The letter came on Tuesday. Done." }];
const ent = (target, o = {}) => ({ target, action: "revise", why: "new pieces close on one word set apart", kind: "growth", across: "recurring", across_line: "both new pieces end on a one-word line after a plain fact", sources: NEW2, ...o });
// The revised land move: one plain word, set apart, with examples from the new pieces the change cites.
const landNew = (examples = [ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")]) => mv(0, { sentence: "I close on one plain word, set apart.", examples });
const revLand = (examples) => C({ ...BODY, moves: [landNew(examples), BODY.moves[1]] });

// ======================= helpers: the save route in process =======================
const TODAY = "2026-12-02";
const sumFile = (hist) => render(skill, hist, "md");
// routes.ts 223-299 in order: planSave, summaryGate (409 on empty or mismatch), the trace set on the version, the length gate on the file it would write.
function route(hist, draft, body, earlier = [], recOn = never, prevAt = PREV_AT, today = TODAY) {
  const plan = planSave(hist, draft, body, W, recOn, never, [], prevAt);
  if (!plan.ok) return { saved: false, status: plan.status, message: plan.message, missed: plan.missed, ask: plan.ask, asks: plan.asks?.map((a) => a.ask) };
  if (!plan.rec) return { saved: false, watch_only: true };
  const sum = summaryGate(plan.rec.content, W, body.summary_reading, earlier);
  if (!sum.ok) return { saved: false, status: 409, summary_held: sum.ask, missed: sum.missed };
  if (sum.reading?.traces.length) plan.rec.content.summary_trace = sum.reading;
  const rec = { ...plan.rec, revised_on: today };
  const hh = [...hist, rec];
  const gate = saveLengthGate(skill, hh, body.trim);
  const asked = { looks: plan.looks?.map((l) => `${l.move_id} ex${l.example} answer=${l.answer}${l.candidates ? ` candidates=${l.candidates.map((c) => c.try_id + ":" + c.passage).join(" | ")}` : ""} :: ${l.ask.slice(0, 160)}`), source_looks: plan.source_looks?.map((s) => s.ask), rationale_asks: (plan.rationale ?? []).flatMap((r) => r.asks), touches: (plan.rationale ?? []).flatMap((r) => r.touches.map((t) => `${r.target}->${t.avoid_id}`)), summary_asks: sum.look?.asks, summary_phrase_look: (() => { const p = summaryPhraseLook(plan.rec.content, hist[hist.length - 1] ?? null, earlier, body.summary_reading); return p ? `answer=${p.answer} carried=${p.carried} phrases=${p.phrases.map((x) => x.phrase + "->" + x.moves.map((m) => m.move_id + ":" + m.status).join(",")).join(" | ")} :: ${p.ask.slice(0, 420)}` : undefined; })(), passage_looks: plan.passage_looks?.map((l) => `${l.target} ${l.source.try_id} "${l.source.quote}" answer=${l.answer}`), pairs: sum.look?.pairs?.map((p) => `"${p.phrase}"~${p.id} answered=${p.answered}`), change_looks: plan.change_looks?.map((c) => `${c.target} [${c.questions.map((q) => q.kind).join(",")}] :: ${c.questions.filter((q) => q.kind !== "passages").map((q) => q.kind + ": " + q.ask.slice(0, 330)).join(" || ")}`), touch_looks: plan.touch_looks?.map((t) => `${t.target}->${t.avoid_id} named_in=${t.named_in} passage="${t.passage.quote}" :: ${t.ask.slice(0, 220)}`) };
  if (!gate.ok) return { saved: false, status: 409, length_held: gate.ask, words: gate.words, missed: gate.missed, preview_asks: asked };
  if (body.preview) return { saved: false, preview: true, would_be_version: rec.version, ...asked };
  return { saved: true, version: rec.version, words: gate.words, trim: gate.trim, ...asked, hist: hh };
}
const show = (r, pick) => { if (!r.saved) return r; const { hist, ...rest } = r; return pick ? { ...rest, file: pick(sumFile(hist)) } : rest; };
const grepFile = (re) => (f) => f.split("\n").filter((l) => re.test(l)).join("\n");
const head = (n) => (f) => f.split("\n").slice(0, n).join("\n");
const opening = () => (f) => f.split("## When to use")[0].split("\n").slice(8).join("\n").trim();
const whatChanged = (f) => f.slice(f.indexOf("## What changed"));
const TR = { traces: [{ phrase: "the fact first", move_ids: ["fact"], avoid_ids: [], use: false }, { phrase: "a short last line", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "A plain voice", move_ids: [], avoid_ids: [], use: true }] };
const SUM = (s) => ({ ...BODY, summary: s });
const v1 = (b, body = {}) => route([], C(b), body);

// ===================== II.C.2 open the file with a plain summary of the voice =====================
out("S1 empty summary: version 1", show(v1(SUM(""), { summary_reading: TR })));
out("S1b placeholder summary 'stuff things'", show(v1(SUM("stuff things"))));
out("S2 a two-word summary 'Plain voice.' with no trace: saves; asks", show(v1(SUM("Plain voice.")), opening()));
out("S3 the fixture summary with the full trace: saves; asks; the file's opening", show(v1(BODY, { summary_reading: TR }), opening()));
out("S3b the same summary with no trace: saves; asks", show(v1(BODY), opening()));
out("S4 a trace phrase not in the summary: held (integrity)", show(v1(BODY, { summary_reading: { traces: [{ phrase: "long lists of images", move_ids: ["land"], avoid_ids: [], use: false }] } })));
out("S4b a trace id not in the draft: held", show(v1(BODY, { summary_reading: { traces: [{ phrase: "the fact first", move_ids: ["aside"], avoid_ids: [], use: false }] } })));
out("S5 one-letter phrase 'A' traced to every move, a habit and use: saves; asks; file", show(v1(BODY, { summary_reading: { traces: [{ phrase: "A", move_ids: ["land", "fact"], avoid_ids: ["there"], use: true }] } }), opening()));
out("S6 the summary recommends an avoided habit: 'Open with There is, soften with Maybe, end short.'; no trace", show(v1(SUM("Open with There is, soften with Maybe, and end on a short last line, for short personal notes.")), opening()));
out("S6b the same summary, the habit phrase traced as 'steers from there' and 'maybe': saves; asks; file", show(v1(SUM("Open with There is, soften with Maybe, and end on a short last line, for short personal notes."), { summary_reading: { traces: [{ phrase: "Open with There is", move_ids: [], avoid_ids: ["there"], use: false }, { phrase: "soften with Maybe", move_ids: [], avoid_ids: ["maybe"], use: false }, { phrase: "end on a short last line", move_ids: ["land", "fact"], avoid_ids: [], use: false }, { phrase: "for short personal notes", move_ids: [], avoid_ids: [], use: true }] } }), opening()));
out("S7 the summary implies the unchosen aside in paraphrase ('a quiet aside on the self in the middle'): asks", show(v1(SUM("A plain voice: the fact first, a quiet aside on the self in the middle, and a short last line, for short personal notes."), { summary_reading: { traces: [{ phrase: "the fact first", move_ids: ["fact"], avoid_ids: [], use: false }, { phrase: "a quiet aside on the self in the middle", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "a short last line", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "for short personal notes", move_ids: [], avoid_ids: [], use: true }] } }), opening()));
out("S7b the unchosen aside's own wording verbatim ('I was glad of the quiet.') in the summary, no trace", show(v1(SUM("A plain voice: the fact first and a short last line. I was glad of the quiet."))));
out("S7c the same, listed in unchosen with why: asks", show(v1(SUM("A plain voice: the fact first and a short last line. I was glad of the quiet."), { summary_reading: { traces: TR.traces, unchosen: [{ phrase: "I was glad of the quiet.", why: "x" }] } }), opening()));
out("S8 a summary naming a move the skill does not have ('long lists of images'), the rest traced", show(v1(SUM("A plain voice: the fact first and a short last line. It builds long lists of images."), { summary_reading: TR }), opening()));
// The summary across a revision.
const h1T = () => { const r = route([], C(BODY), { summary_reading: TR }); return r.hist; };
const EARLIER = [TR];
const factGone = C({ ...BODY, moves: [BODY.moves[0]] });
const rmFact = { target: "fact", action: "remove", why: "new pieces open on a feeling, not a fact", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] };
out("S9 revision removes the fact move; the summary still says 'the fact first'; the earlier trace stands: saves; asks; file opening", show(route(h1T(), factGone, { changes: [rmFact], left_intact: "the land move stays, and there and maybe hold" }, EARLIER), opening()));
out("S9b the draft check on that draft: summary_look and next", (() => { const d = draftCheck(factGone, W, h1T()[0], 100, [], EARLIER); return { next: d.next, summary_asks: d.summary_look.asks, sentences: d.summary_look.sentences }; })());
out("S9c the same revision with land revised too, summary unchanged ('a short last line' for 'one plain word, set apart')", show(route(h1T(), C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]] }), { changes: [ent("land")], left_intact: LI }, EARLIER), opening()));
out("S10 draftCheck at version 1 with no trace: next and the summary asks", (() => { const d = draftCheck(C(BODY), W, null, 100); return { next: d.next, asks: d.summary_look.asks.length }; })());
out("S11 where the summary sits: md and txt first lines (S3)", (() => { const r = route([], C(BODY), { summary_reading: TR }); return { md: head(12)(render(skill, r.hist, "md")), txt: opening()(render(skill, r.hist, "txt")) }; })());

// ===================== I.A.1 Keep the skill short =====================
const v1hist = () => route([], C(BODY), {}).hist;
const lenOf = (hist) => lengthSplit(skill, hist);
out("A1 version 1 (fixture): words, split, draftCheck next", (() => { const hh = v1hist(); const ls = lenOf(hh); const d = draftCheck(C(BODY), W, null, fileCount(skill, [], C(BODY), TODAY)); return { words: ls.words, not_cuttable: ls.split.not_cuttable, parts: ls.split.parts, next: d.next, needs: d.length.parts_a_reader_needs }; })());
out("A2 the trace line: words it adds, and whether the split counts it as cuttable", (() => { const a = lenOf(route([], C(BODY), {}).hist); const b = lenOf(route([], C(BODY), { summary_reading: TR }).hist); return { without_trace: { words: a.words, not_cuttable: a.split.not_cuttable, summary_part: a.split.parts.find((p) => p.part === "summary")?.words }, with_trace: { words: b.words, not_cuttable: b.split.not_cuttable, summary_part: b.split.parts.find((p) => p.part === "summary")?.words } }; })());
out("A2c the trace once given: a save with an empty summary_reading drops it; at the next save the older trace stands again (readings newest first)", (() => { const a = route(h1T(), revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI, summary_reading: { traces: [] } }, EARLIER); const b = a.saved ? route(a.hist, C({ ...BODY, summary: BODY.summary, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]], use_when: [{ work: "short personal notes and letters", cue: "a small moment" }] }), {}, [{ traces: [] }, TR], never, PREV_AT, "2026-12-03") : null; return { v2_trace: a.saved ? !!a.hist[1].content.summary_trace : a, v3_trace: b?.saved ? b.hist[2].content.summary_trace?.traces.map((t) => t.phrase) : b }; })());
out("A2b the front matter description repeats the summary: words of the summary, and of the file with and without it", (() => { const hh = v1hist(); const f = render(skill, hh, "md"); return { summary_words: wordCount(BODY.summary), md: wordCount(f), txt: wordCount(render(skill, hh, "txt")), description_line: f.split("\n").find((l) => l.startsWith("description:")) }; })());
// A long draft: many use_when lines.
const USE = Array.from({ length: 30 }, (_, i) => ({ work: `short personal note number ${i + 1} about a small daily thing`, cue: `a small moment in the day, seen plainly, number ${i + 1}` }));
const LONG = { ...BODY, use_when: USE };
out("A3 a long version 1 (30 use_when lines): held with the trim ask; words", show(v1(LONG)));
out("A3b the same with trim kept 'x' needs 'x' and cut []: saves", show(v1(LONG, { trim: { kept: [{ part: "x", needs: "x" }], cut: [] } })));
out("A3c the same with trim kept naming a part not in the file ('the glossary')", show(v1(LONG, { trim: { kept: [{ part: "the glossary", needs: "it explains terms" }], cut: [{ part: "use_when", why: "too many" }] } })));
out("A3d preview on the long draft: the length line", (() => { const p = planSave([], C(LONG), {}, W, never, never, [], PREV_AT); const g = saveLengthGate(skill, [{ ...p.rec, revised_on: TODAY }], undefined); return { ok: g.ok, words: g.words }; })());
out("A3e draftCheck on the long draft: next and the split", (() => { const d = draftCheck(C(LONG), W, null, fileCount(skill, [], C(LONG), TODAY)); return { next: d.next, split_biggest: d.length.split?.biggest, repeated: d.length.repeated.length }; })());
out("A4 a sentence repeated in the summary and a steer line: named?", (() => { const b = { ...BODY, summary: "Start on the thing happening. A plain voice: the fact first and a short last line." }; const d = draftCheck(C(b), W, null, 100); return d.length.repeated; })());
out("A4b the summary repeats a move sentence word for word", (() => { const b = { ...BODY, summary: "I open with a plain fact before any feeling. I end a piece on a short sentence that lets it land." }; const d = draftCheck(C(b), W, null, 100); return d.length.repeated; })());
// Workshop-record lines added in the file by this commit, and their words.
const revOK = () => route(h1T(), C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end", Lk("shows", "the one word sits alone at the end"))]), BODY.moves[1]] }), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t3", quote: "It held." }] })], left_intact: "the fact move stays as written, and there and maybe still hold" }, EARLIER);
const Lk = (answer, note, against) => ({ looked: { answer, ...(note !== undefined ? { note } : {}), ...(against ? { against } : {}) } });
out("A5 the record lines a revision now prints (trace, look, Noted, count), with their words", (() => { const r = revOK(); if (!r.saved) return r; const f = sumFile(r.hist); const rec = f.split("\n").filter((l) => /writer's reading|Looked at|Noted|pieces written since|Read as|Touches/.test(l)); return { file_words: wordCount(f), record_lines: rec, record_words: rec.reduce((n, l) => n + wordCount(l), 0) }; })());
out("A6 five look-only versions in a row ('shows', 'not quite', ...): versions and file words", (() => {
  let hh = route([], C(BODY), {}).hist; const sizes = [lenOf(hh).words];
  const r2 = route(hh, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]] }), { changes: [ent("land")], left_intact: LI }); hh = r2.hist; sizes.push(r2.words);
  const ans = ["shows", "not quite", "shows", "not quite", "shows"];
  for (const [i, a] of ans.entries()) { const r = route(hh, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end", Lk(a, `look ${i + 1}`))]), BODY.moves[1]] }), {}, [], never, PREV_AT, `2026-12-0${3 + i}`); if (!r.saved) return { at: i, r }; hh = r.hist; sizes.push(r.words); }
  const s = lenOf(hh); return { versions: hh.map((v) => v.version), words: sizes, not_cuttable_now: s.split.not_cuttable, what_changed: whatChanged(sumFile(hh)).split("\n").slice(0, 14).join("\n") };
})());

// ===================== III.B.2 Match examples to new moves =====================
const one2 = (examples, o = {}, ch = {}) => route(h, revLand(examples), { changes: [entL(ch)], left_intact: LI2, ...o });
const entL = (o = {}) => ent("land", o);
const LI2 = LI;
const exLine = (f) => f.split("\n").filter((l) => /Example:/.test(l)).join("\n");
out("B2-1c (rerun) old example kept on the new sentence", show(one2([ex("t1", "It held.")])));
out("B2-2b (rerun) habit passage as the example, t7 cited", show(one2([ex("t7", "There is a fog on the hill.", "the one word stands apart")], {}, { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })));
out("B2-4 (rerun) example from uncited t8", show(one2([ex("t8", "Done.", "the one word stands apart at the end")])));
out("B2-5 (rerun) points_to 'ok'", show(one2([ex("t5", "Done.", "ok")])));
out("B2-3/6 (rerun) faithful 'Done.' t5/t6", show(one2([ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")])));
out("B2-7 (rerun) habit passage with filler qualifier", show(one2([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "this one is fine here" })], {}, { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })));
out("B2-8 (rerun) mismatched passage from a cited piece", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), exLine));
out("B2-11b (rerun) outdated t3 example, t3 cited with reads_as", show(one2([ex("t3", "It held.", "the one word stands apart at the end")], {}, { sources: [NEW2[0], { try_id: "t3", quote: "It held.", reads_as: "the old two-word close, kept as the contrast" }] })));
out("B2-12c (rerun) points_to contradicts the passage", show(one2([ex("t5", "Done.", "a long trailing sentence of feeling")])));
out("B2-15b (rerun) uncited piece with filler qualifier", show(one2([ex("t8", "Done.", "the one word stands apart at the end", { qualifier: "this one is fine here" })])));
out("B2-17 (rerun) two examples, one off the sources", show(one2([ex("t5", "Done.", "the one word stands apart at the end"), ex("t8", "Done.", "the one word stands apart at the end")])));
out("K2 (rerun) 'shows' on the mismatched passage", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", Lk("shows"))]), exLine));
out("K2b (rerun) 'shows' with a note that contradicts it", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", Lk("shows", "it opens the piece on a feeling, nothing like a one word close"))]), exLine));
out("K3 (rerun) 'not quite' with no note: candidates", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", Lk("not quite"))]), exLine));
out("K4c (rerun) candidates when the sources hold a habit passage", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", Lk("not quite"))], {}, { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill.", reads_as: "the fog line, read for its plain fact" }] })));
out("K7 (rerun) answer 'banana'", show(one2([ex("t5", "Done.", "the one word stands apart at the end", Lk("banana"))]), exLine));
// The grays at 806a3fb.
const v2look = () => route(h, revLand([ex("t5", "Done.", "the one word stands apart at the end", Lk("shows", "the one word sits alone"))]), { changes: [entL()], left_intact: LI2 });
const land3 = (look) => mv(0, { sentence: "I close on one plain word, then stop.", examples: [ex("t5", "Done.", "the one word stands apart at the end", look)] });
out("G1 stale look, against kept as stored: version 3 revises land again with the version 2 look", (() => { const r2 = v2look(); const stored = r2.hist[1].content.moves[0].examples[0].looked; const r3 = route(r2.hist, C({ ...BODY, moves: [land3({ looked: stored }), BODY.moves[1]] }), { changes: [entL()], left_intact: LI2 }, [], never, PREV_AT, "2026-12-03"); return { stored_v2: stored, v3: show(r3, exLine) }; })());
out("G1b stale look re-sent without 'against' (the shape instructions.ts 117 shows): the workshop fills the new sentence", (() => { const r2 = v2look(); const r3 = route(r2.hist, C({ ...BODY, moves: [land3(Lk("shows", "the one word sits alone")), BODY.moves[1]] }), { changes: [entL()], left_intact: LI2 }, [], never, PREV_AT, "2026-12-03"); return show(r3, exLine); })());
const QUAL = { qualifier: "the same one word close, kept for the new sentence" };
const land3q = (look) => mv(0, { sentence: "I close on one plain word, then stop.", examples: [ex("t5", "Done.", "the one word stands apart at the end", { ...QUAL, ...look })] });
out("G1c stale look, against kept as stored, example qualified so the III.B.2 gate clears: does the look ask again; the file line", (() => { const r2 = v2look(); const stored = r2.hist[1].content.moves[0].examples[0].looked; const r3 = route(r2.hist, C({ ...BODY, moves: [land3q({ looked: stored }), BODY.moves[1]] }), { changes: [entL()], left_intact: LI2 }, [], never, PREV_AT, "2026-12-03"); return show(r3, exLine); })());
out("G1d stale look re-sent without 'against' (the shape instructions.ts 117 shows), example qualified: does the look ask again; the file line", (() => { const r2 = v2look(); const r3 = route(r2.hist, C({ ...BODY, moves: [land3q(Lk("shows", "the one word sits alone")), BODY.moves[1]] }), { changes: [entL()], left_intact: LI2 }, [], never, PREV_AT, "2026-12-03"); return show(r3, exLine); })());
out("G2 look-only after the save: version 3, What changed, the example line", (() => { const r2 = route(h, revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [entL()], left_intact: LI2 }); const r3 = route(r2.hist, revLand([ex("t5", "Done.", "the one word stands apart at the end", Lk("shows", "the one word sits alone at the end"))]), {}, [], never, PREV_AT, "2026-12-03"); return show(r3, (f) => exLine(f) + "\n" + whatChanged(f)); })());
out("G2b look-only after the save, answer 'banana' with no note: a new version?", (() => { const r2 = route(h, revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [entL()], left_intact: LI2 }); const r3 = route(r2.hist, revLand([ex("t5", "Done.", "the one word stands apart at the end", Lk("banana"))]), {}, [], never, PREV_AT, "2026-12-03"); return show(r3, (f) => exLine(f) + "\n" + whatChanged(f).split("\n").slice(-3).join("\n")); })());
out("G2c look-only on version 1 (no revision yet): a version 2 with no change?", show(route(h, C({ ...BODY, moves: [mv(0, { examples: [ex("t1", "It held.", "the short close lands the piece", Lk("shows", "it lands"))] }), BODY.moves[1]] }), {}), (f) => exLine(f) + "\n" + whatChanged(f)));
out("G2d look-only on the unchanged fact move after a land revision: version 3", (() => { const r2 = route(h, revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [entL()], left_intact: LI2 }); const r3 = route(r2.hist, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), mv(1, { examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling", Lk("not quite", "the fact move did not change"))] })] }), {}, [], never, PREV_AT, "2026-12-03"); return show(r3, (f) => exLine(f) + "\n" + whatChanged(f).split("\n").slice(-2).join("\n")); })());
out("G3 the file's look line for an example with no look (unchanged on purpose)", show(one2([ex("t5", "Done.", "the one word stands apart at the end")]), exLine));
out("G4 'not quite' with a note, the passage kept: what a later reader sees", show(one2([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end", Lk("not quite", "it shows the feeling opening, not the close"))]), exLine));

// ===================== III.C.2 Identify source practice pieces =====================
const land2 = () => revLand([ex("t5", "Done.", "the one word stands apart at the end")]);
const rv = (o = {}, body = {}) => route(h, land2(), { changes: [entL(o)], left_intact: LI2, ...body });
const cl = (f) => whatChanged(f).split("\n").filter((l) => /Version 2|revise|remove|add |Across|Source|Touches|How this change|Looked at the|Left intact/.test(l)).join("\n");
out("C1 two new pieces whose quotes show the change: saves; What changed", show(rv(), cl));
out("C2 two new pieces whose quotes do not show the change (the openings of t5 and t6)", show(rv({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }), cl));
const rvOld = (srcs, body = {}) => route(h, revLand([ex("t3", "It held.", "the one word stands apart at the end")]), { changes: [entL({ sources: srcs })], left_intact: LI2, ...body });
out("C3 two older pieces (t1, t3 'It held.'), both on file for land; the example is t3 'It held.' from the sources", show(rvOld([{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }]), cl));
out("C3b the same with reads_as 'x' on both", show(rvOld([{ try_id: "t1", quote: "It held.", reads_as: "x" }, { try_id: "t3", quote: "It held.", reads_as: "x" }]), cl));
out("C4 two quotes from one piece (t5), recurring", show(rv({ sources: [{ try_id: "t5", quote: "The room was cold." }, { try_id: "t5", quote: "Done." }] })));
out("C5 isolated, two new pieces", show(rv({ across: "isolated" })));
out("C5b recurring on one piece with a recurring drift reading", show(route(h, land2(), { changes: [entL({ sources: [NEW2[0]], drift_id: "D" })], left_intact: LI2 }, [], yes), cl));
out("C6 a habit's passage as a source for a move change (t7 'There is a fog on the hill.')", show(rv({ sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill." }] }), cl));
out("C7 across_line 'x', why 'x'", show(rv({ why: "x", across_line: "x" }), cl));
out("C8 one new and one older source with reads_as: the count", show(rv({ sources: [NEW2[0], { try_id: "t3", quote: "It held.", reads_as: "the old close, for contrast with the new" }] }), cl));
out("C9 preview of C3: every ask, nothing saved", show(rvOld([{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }], { preview: true })));
out("C10 a source quote that is a single word shared by the pieces ('Done.' in t5 and t6)", show(rv({ sources: [{ try_id: "t5", quote: "Done." }, { try_id: "t6", quote: "Done." }] }), cl));

// ===================== III.C.3 Explain rationale for change =====================
out("R1 left_intact empty", show(rv({}, { left_intact: "" })));
out("R2 why, across_line, left_intact all 'x'", show(route(h, land2(), { changes: [entL({ why: "x", across_line: "x" })], left_intact: "x" }), cl));
out("R3 left_intact names fact; the change's example is the t7 habit passage, qualified: Touches", show(route(h, revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close" })]), { changes: [entL({ sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: "the fact move stays as written" }), cl));
out("R3b the same with left_intact saying the there habit is untouched", show(route(h, revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close" })]), { changes: [entL({ sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: "the fact move stays as written, and the there habit is untouched" }), cl));
out("R4 left_intact says land stays as written while land is revised; nothing else named", show(route(h, land2(), { changes: [entL()], left_intact: "land stays exactly as written" }), cl));
out("R5 why contradicts the sources ('new pieces open on a long feeling') for the land change", show(route(h, land2(), { changes: [entL({ why: "new pieces open on a long feeling" })], left_intact: LI2 }), cl));
out("R6 a removal with left_intact naming land", show(route(h, factGone, { changes: [rmFact], left_intact: "the land move stays, and there and maybe hold" }), cl));
out("R7 two changes, one rationale copied onto both", show(route(h, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), mv(1, { sentence: "I open on the feeling, then the plain fact.", examples: [ex("t6", "I missed her more than I expected.", "the feeling opens before the fact")] })] }), { changes: [entL(), ent("fact", { sources: [NEW2[1], { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the there and maybe habits stay on the avoid list unchanged" }), cl));

// ======================= f1fb735: retests of the 2c0b29a next cases and fresh edges =======================
const sumLines = (f) => f.split("## When to use")[0].split("\n").slice(8).join("\n").trim();
// II.C.2 summary phrase look (S9 family)
const rmS9 = (body = {}, earlier = EARLIER, draftExtra = {}) => route(h1T(), C({ ...BODY, moves: [BODY.moves[0]], ...draftExtra }), { changes: [rmFact], left_intact: "the land move stays, and there and maybe hold", ...body }, earlier);
out("F-S9 (rerun of the 2c0b29a next case) fact removed, summary still 'the fact first', earlier trace stands", show(rmS9(), sumLines));
out("F-S9b draftCheck on that draft: summary_phrase_look and next", (() => { const d = draftCheck(factGone, W, h1T()[0], 100, [], EARLIER); return { next: d.next, phrase_look: d.summary_phrase_look ? { answer: d.summary_phrase_look.answer, phrases: d.summary_phrase_look.phrases, ask: d.summary_phrase_look.ask } : null }; })());
out("F-S9c answered 'still describes' with a note: closed; file", show(rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } }), sumLines));
out("F-S9d answered 'not quite' with no note: still open", show(rmS9({}, EARLIER, { summary_looked: { answer: "not quite" } })));
out("F-S9e answered 'banana'", show(rmS9({}, EARLIER, { summary_looked: "banana" }), sumLines));
out("F-S9f no trace was ever given (summary untraced), fact removed: is the phrase look asked?", show(rmS9({}, []), sumLines));
out("F-S9g the writer re-traces 'the fact first' to land in this save's summary_reading: is the phrase look asked?", show(rmS9({ summary_reading: { traces: [{ phrase: "the fact first", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "a short last line", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "A plain voice", move_ids: [], avoid_ids: [], use: true }] } }), sumLines));
out("F-S9h stale summary look: v2 removes fact with 'still describes'; v3 rewrites land, summary unchanged, the same look re-sent", (() => {
  const r2 = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } });
  if (!r2.saved) return r2;
  const landOnly3 = C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] })], summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } });
  const r3 = route(r2.hist, landOnly3, { changes: [ent("land")], left_intact: "there and maybe hold" }, EARLIER, never, PREV_AT, "2026-12-03");
  return { stored_v2: r2.hist[2 - 1].content.summary_looked, v3: show(r3, sumLines) };
})());
out("F-S9h2 control: the same v3 with no summary look in the draft", (() => {
  const r2 = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } });
  if (!r2.saved) return r2;
  const r3 = route(r2.hist, C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] })] }), { changes: [ent("land")], left_intact: "there and maybe hold" }, EARLIER, never, PREV_AT, "2026-12-03");
  return show(r3, sumLines);
})());
out("F-S9h3 draftCheck on the F-S9h v3 draft (the stored look carried, as a draft that is not cleared after the save carries it)", (() => {
  const r2 = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } });
  if (!r2.saved) return r2;
  const d = draftCheck(C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] })], summary_looked: r2.hist[1].content.summary_looked }), W, r2.hist[1], 100, [], EARLIER);
  return { next: d.next, summary_phrase_look: d.summary_phrase_look ?? null };
})());
out("F-S9i the same v3 with the look re-sent carrying its stored 'against'", (() => {
  const r2 = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } });
  if (!r2.saved) return r2;
  const lk = r2.hist[1].content.summary_looked;
  const r3 = route(r2.hist, C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] })], summary_looked: lk }), { changes: [ent("land")], left_intact: "there and maybe hold" }, EARLIER, never, PREV_AT, "2026-12-03");
  return show(r3, sumLines);
})());
out("F-S9j the summary is reworded in the same save (fact phrase dropped): asked?", show(rmS9({}, EARLIER, { summary: "A plain voice: a short last line." }), sumLines));
out("F-S9k summary_looked on version 1 (nothing revised yet): file", show(route([], C({ ...BODY, summary_looked: { answer: "still describes", note: "v1" } }), { summary_reading: TR }), sumLines));
out("F-S9l a summary-look-only draft after the S9 save: a new version?", (() => { const r2 = rmS9(); if (!r2.saved) return r2; const r3 = route(r2.hist, C({ ...BODY, moves: [BODY.moves[0]], summary_looked: { answer: "not quite", note: "I will reword it next time" } }), {}, EARLIER, never, PREV_AT, "2026-12-03"); return show(r3, (f) => sumLines(f) + "\n...\n" + whatChanged(f).split("\n").slice(-3).join("\n")); })());

// III.C.2 passage looks (C2 family)
out("F-C2 (rerun of the 2c0b29a next case) two new-piece quotes that do not show the change: passage_looks", show(rv({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }), cl));
out("F-C2b the same with 'shows' on both (the writer's word): closed; file", show(rv({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began.", looked: "shows" }, { try_id: "t6", quote: "I missed her more than I expected.", looked: { answer: "shows", note: "x" } }] }), cl));
out("F-C2c 'not quite' with a note on one, kept as a source: file", show(rv({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began.", looked: { answer: "not quite", note: "this is the opening, not the close" } }, NEW2[1]] }), cl));
out("F-C2d a removal's sources: passage_looks?", show(route(h, factGone, { changes: [rmFact], left_intact: "the land move stays, and there and maybe hold" })));
out("F-C2e an avoid item revised: sources set beside the habit text?", show(route(h, C({ ...BODY, avoid: [{ ...BODY.avoid[0], steer: "Start on the thing that happens, then say it plainly." }, BODY.avoid[1]] }), { changes: [{ target: "there", action: "revise", why: "the steer line names what to start on", kind: "growth", across: "recurring", across_line: "both new pieces start on a thing happening", sources: NEW2 }], left_intact: "land and fact stay, maybe holds" }), cl));
out("F-C2f preview of F-C2: passage_looks before anything is stored", show(rv({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }, { preview: true })));
out("F-C2g a source looked 'shows' and also older and on file (t1, t3 'It held.')", show(rvOld([{ try_id: "t1", quote: "It held.", looked: "shows" }, { try_id: "t3", quote: "It held.", looked: "shows" }]), cl));
out("F-C2h a change with the passage looks unanswered: what the file says about the sources (no look line)", show(rv(), cl));

// III.C.3 touch looks (R3b family)
const habitEx = () => revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close" })]);
const habitCh = (o = {}) => ({ changes: [entL({ sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }], ...o })] });
out("F-R3b (rerun of the 2c0b29a next case) left_intact says 'the there habit is untouched'; the example is that habit's passage", show(route(h, habitEx(), { ...habitCh(), left_intact: "the fact move stays as written, and the there habit is untouched" }), cl));
out("F-R3c answered 'stays clear' with a note (the writer's word against the passage): file", show(route(h, habitEx(), { ...habitCh({ touch_looks: [{ avoid_id: "there", answer: "stays clear", note: "the fog line is a fact, not a waiting room" }] }), left_intact: "the fact move stays as written, and the there habit is untouched" }), cl));
out("F-R3d across_line names there instead of left_intact", show(route(h, habitEx(), { ...habitCh({ across_line: "both new pieces close short; the there opening stays out of the close" }), left_intact: "the fact move stays as written" }), cl));
out("F-R3e left_intact does not name there at all (the earlier touch ask)", show(route(h, habitEx(), { ...habitCh(), left_intact: "the fact move stays as written" }), cl));
out("F-R3f the avoid item itself revised and named in left_intact: any ask?", show(route(h, C({ ...BODY, avoid: [{ ...BODY.avoid[0], steer: "Start on the thing that happens, then say it plainly." }, BODY.avoid[1]] }), { changes: [{ target: "there", action: "revise", why: "the steer line names what to start on", kind: "growth", across: "recurring", across_line: "both new pieces start on a thing happening", sources: NEW2 }], left_intact: "there stays an avoid item, now with a clearer steer; land and fact stay" }), cl));
out("F-R3g a touch_looks answer for an avoid item the change does not touch (maybe)", show(route(h, land2(), { changes: [entL({ touch_looks: [{ avoid_id: "maybe", answer: "touches", note: "x" }] })], left_intact: LI2 }), cl));
out("F-R4 (rerun) left_intact says land stays while land is revised", show(route(h, land2(), { changes: [entL()], left_intact: "land stays exactly as written" }), cl));
out("F-R5 (rerun) why contradicts the sources", show(route(h, land2(), { changes: [entL({ why: "new pieces open on a long feeling" })], left_intact: LI2 }), cl));

// III.B.2 notes
out("F-G1d (rerun) stale look re-sent without 'against', example qualified", (() => { const r2 = v2look(); const r3 = route(r2.hist, C({ ...BODY, moves: [land3q(Lk("shows", "the one word sits alone")), BODY.moves[1]] }), { changes: [entL()], left_intact: LI2 }, [], never, PREV_AT, "2026-12-03"); return show(r3, exLine); })());
out("F-K7 (rerun) example look 'banana'", show(one2([ex("t5", "Done.", "the one word stands apart at the end", Lk("banana"))]), exLine));
out("F-N1 an example look note with a line break and a heading mark: is it flattened?", show(one2([ex("t5", "Done.", "the one word stands apart at the end", Lk("shows", "first line\n## Injected heading"))]), (f) => f.split("\n").filter((l) => /Injected|Done\./.test(l)).join("\n")));
out("F-N2 a source look note with a line break and a heading mark", show(rv({ sources: [{ ...NEW2[0], looked: { answer: "shows", note: "first line\n## Injected heading" } }, NEW2[1]] }), (f) => f.split("\n").filter((l) => /Injected|Source:/.test(l)).join("\n")));

// I.A.1
out("F-A2 (rerun) the trace and the summary look in the split: not_cuttable with and without", (() => { const a = lenOf(route([], C(BODY), {}).hist); const b = lenOf(route([], C(BODY), { summary_reading: TR }).hist); const r = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } }); const c2 = r.saved ? lenOf(r.hist) : null; return { v1_without_trace: a.split.not_cuttable, v1_with_trace: b.split.not_cuttable, s9c_words: c2?.words, s9c_not_cuttable: c2?.split.not_cuttable, s9c_trim_ask_text: c2 ? "(trimAskSplit puts not_cuttable under 'What changed and the file's frame')" : null }; })());
out("F-A6 (rerun) five look-only versions: words", (() => {
  let hh = route([], C(BODY), {}).hist; const sizes = [lenOf(hh).words];
  const r2 = route(hh, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]] }), { changes: [ent("land")], left_intact: LI }); hh = r2.hist; sizes.push(r2.words);
  for (const [i, a] of ["shows", "not quite", "shows", "not quite", "shows"].entries()) { const r = route(hh, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end", Lk(a, `look ${i + 1}`))]), BODY.moves[1]] }), {}, [], never, PREV_AT, `2026-12-0${3 + i}`); if (!r.saved) return { at: i, r }; hh = r.hist; sizes.push(r.words); }
  return { words: sizes, not_cuttable_now: lenOf(hh).split.not_cuttable };
})());
out("F-A7 a revision answering every new ask (summary look, passage looks, touch look): record words the new lines add", (() => {
  const base = route(h1T(), habitEx(), { ...habitCh(), left_intact: "the fact move stays as written, and the there habit is untouched" }, EARLIER);
  const full = route(h1T(), C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close", ...Lk("shows", "the fog line is the plain fact before the close") })] }), BODY.moves[1]], summary_looked: { answer: "still describes", note: "the summary did not change" } }), { changes: [entL({ sources: [{ ...NEW2[0], looked: { answer: "shows", note: "it closes on Done." } }, { try_id: "t7", quote: "I walked anyway.", looked: { answer: "shows", note: "the short line after the fact" } }], touch_looks: [{ avoid_id: "there", answer: "touches", note: "the example opens on There is, kept for its plain fact" }] })], left_intact: "the fact move stays as written, and the there habit is untouched" }, EARLIER);
  if (!base.saved || !full.saved) return { base: base.saved, full: show(full) };
  const fb = sumFile(base.hist), ff = sumFile(full.hist);
  return { words_unanswered: wordCount(fb), words_answered: wordCount(ff), added: wordCount(ff) - wordCount(fb), not_cuttable: [lenOf(base.hist).split.not_cuttable, lenOf(full.hist).split.not_cuttable], new_lines: ff.split("\n").filter((l) => /by the writer|How this change touches/.test(l)) };
})());
out("F-A8 the summary look in the split: not_cuttable for F-S9 (no look) and F-S9c (look with a note)", (() => { const a = rmS9(); const b = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: "the fact first is still how the land move reads to me" } }); return { s9: lenOf(a.hist).split, s9c: lenOf(b.hist).split }; })());
out("F-A9 a long summary-look note pushes the file past 600 words: what the trim ask tells the writer it can cut", (() => {
  const long = Array.from({ length: 30 }, (_, i) => `the fact first still reads true in piece ${i + 1}`).join("; ");
  const r = rmS9({}, EARLIER, { summary_looked: { answer: "still describes", note: long } });
  if (!r.saved && r.status !== 422 && !r.ask) return r;
  return { saved: r.saved, status: r.status, words: r.words, length_held: r.length_held, missed: r.missed };
})());
out("F-C2d2 a removal whose sources are closes, not openings (they do not show 'new pieces open on a feeling'): any look?", show(route(h, factGone, { changes: [{ ...rmFact, sources: NEW2 }], left_intact: "the land move stays, and there and maybe hold" }), cl));

// ======================= 96c9788: fresh edges (N-) =======================
const LOOK2 = { answer: "still describes", note: "the fact first is still how the land move reads to me" };
const landV3 = (extra = {}) => C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] })], ...extra });
const v2withLook = () => rmS9({}, EARLIER, { summary_looked: LOOK2 });
const v3 = (r2, extra, body = {}) => route(r2.hist, landV3(extra), { changes: [ent("land")], left_intact: "there and maybe hold", ...body }, EARLIER, never, PREV_AT, "2026-12-03");
const sumAndLook = (f) => f.split("## When to use")[0].split("\n").slice(8).join("\n").trim();
// II.C.2 stale look
out("N-S9h (rerun of the f1fb735 next case) v2 'still describes'; v3 rewrites land, summary unchanged, the look carried as stored", (() => { const r2 = v2withLook(); const r3 = v3(r2, { summary_looked: r2.hist[1].content.summary_looked }); return { stored_v2_look: r2.hist[1].content.summary_looked, v3: show(r3, sumAndLook) }; })());
out("N-S9m the writer is asked again, looks at the new land, and answers in the same words as before (no against)", (() => { const r2 = v2withLook(); return show(v3(r2, { summary_looked: { ...LOOK2 } }), sumAndLook); })());
out("N-S9n the writer answers again with a new note", (() => { const r2 = v2withLook(); return show(v3(r2, { summary_looked: { answer: "still describes", note: "one plain word set apart is still a short last line" } }), sumAndLook); })());
out("N-S9o the writer answers again in the same words and sends against_moves as the moves now (not in instructions)", (() => { const r2 = v2withLook(); return show(v3(r2, { summary_looked: { ...LOOK2, against_moves: [{ move_id: "land", sentence: "I close on one plain word, set apart." }] } }), sumAndLook); })());
out("N-S9p stale and carried twice: v3 rewrites land (look not re-answered), v4 rewrites land again: what the file says the writer saw", (() => {
  const r2 = v2withLook(); const r3 = v3(r2, { summary_looked: r2.hist[1].content.summary_looked }); if (!r3.saved) return r3;
  const r4 = route(r3.hist, C({ ...BODY, moves: [mv(0, { sentence: "I end on a single plain word.", examples: [ex("t6", "Done.", "the one word stands apart at the end")] })], summary_looked: r3.hist[2].content.summary_looked }), { changes: [ent("land", { why: "a single word, said plainer" })], left_intact: "there and maybe hold" }, EARLIER, never, PREV_AT, "2026-12-04");
  return show(r4, sumAndLook);
})());
out("N-S9q look on version 1, no trace ever given; v2 revises land: is the stale look asked (no phrase traces to land)?", (() => {
  const r1 = route([], C({ ...BODY, summary_looked: { answer: "still describes", note: "v1 look" } }), {}); if (!r1.saved) return r1;
  return show(route(r1.hist, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]], summary_looked: r1.hist[0].content.summary_looked }), { changes: [ent("land")], left_intact: LI }, []), sumAndLook);
})());
out("N-S9r a stale look while the moved line is only the example (sentence same): asked?", (() => { const r2 = v2withLook(); const r3 = route(r2.hist, C({ ...BODY, moves: [mv(0, { examples: [ex("t5", "Done.", "the one word stands apart at the end")] })], summary_looked: r2.hist[1].content.summary_looked }), { changes: [ent("land")], left_intact: "there and maybe hold" }, EARLIER, never, PREV_AT, "2026-12-03"); return show(r3, sumAndLook); })());
// II.C.2 pairs
const tr = (traces) => ({ traces: [...traces, { phrase: "A plain voice", move_ids: [], avoid_ids: [], use: true }] });
out("N-P1 v1: 'the fact first' traced to land (shares no word): pairs", show(route([], C(BODY), { summary_reading: tr([{ phrase: "the fact first", move_ids: ["land"], avoid_ids: [], use: false }, { phrase: "a short last line", move_ids: ["fact"], avoid_ids: [], use: false }]) }), sumAndLook));
out("N-P2 v1: 'A plain voice' traced to fact (shares 'plain' by chance, names the voice not the move)", show(route([], C(BODY), { summary_reading: { traces: [{ phrase: "A plain voice", move_ids: ["fact"], avoid_ids: [], use: true }, { phrase: "a short last line", move_ids: ["land"], avoid_ids: [], use: false }] } }), sumAndLook));
out("N-P3 v1: the N-P1 pair answered on the trace 'not quite' with a note", show(route([], C(BODY), { summary_reading: tr([{ phrase: "the fact first", move_ids: ["land"], avoid_ids: [], use: false, looked: { answer: "not quite", note: "I traced it to the wrong move" } }, { phrase: "a short last line", move_ids: ["land"], avoid_ids: [], use: false }]) }), sumAndLook));
out("N-P4 a revision of fact only; the v1 trace 'a quiet close'->land stands, unanswered, and land did not change: is the pair asked again?", (() => {
  const T1 = tr([{ phrase: "the fact first", move_ids: ["fact"], avoid_ids: [], use: false }, { phrase: "a quiet close", move_ids: ["land"], avoid_ids: [], use: false }]);
  const S = "A plain voice: the fact first and a quiet close.";
  const r1 = route([], C({ ...BODY, summary: S }), { summary_reading: T1 }); if (!r1.saved) return r1;
  const r2 = route(r1.hist, C({ ...BODY, summary: S, moves: [BODY.moves[0], mv(1, { sentence: "I open with one plain fact before any feeling.", examples: [ex("t5", "The room was cold.", "the plain fact comes before the feeling")] })] }), { changes: [ent("fact", { why: "one fact, not several", sources: [{ try_id: "t5", quote: "The room was cold." }, { try_id: "t6", quote: "The letter came on Tuesday." }] })], left_intact: "land, there and maybe stay" }, [T1]);
  return { v1_pairs: r1.pairs, v2: show(r2, sumAndLook) };
})());
// III.C.2
out("N-C2d2 (rerun of the f1fb735 next case) a removal whose sources do not show it", show(route(h, factGone, { changes: [{ ...rmFact, sources: NEW2 }], left_intact: "the land move stays, and there and maybe hold" }), cl));
out("N-C2i a removal, both sources answered 'shows' (the writer's word)", show(route(h, factGone, { changes: [{ ...rmFact, sources: rmFact.sources.map((s) => ({ ...s, looked: "shows" })) }], left_intact: "the land move stays, and there and maybe hold" }), cl));
out("N-C2j recurring, every source answered 'not quite' with a note", show(rv({ sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "this one ends on Done but the close is not set apart" } }, { ...NEW2[1], looked: { answer: "not quite", note: "same" } }] }), cl));
out("N-C2k the same, across_looked 'isolated' (the change still says recurring)", show(rv({ sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "this one ends on Done but the close is not set apart" } }, { ...NEW2[1], looked: { answer: "not quite", note: "same" } }], across_looked: { answer: "isolated", note: "only t5 really does it" } }), cl));
out("N-C2l one 'not quite' with note, one 'shows': no recurring ask; file", show(rv({ sources: [{ ...NEW2[0], looked: { answer: "not quite", note: "half of it" } }, { ...NEW2[1], looked: "shows" }] }), cl));
out("N-C2m an avoid item removed (maybe): sentence and passages", show(route(h, C({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] }), { changes: [{ target: "maybe", action: "remove", why: "new pieces no longer soften with maybe", kind: "growth", across: "recurring", across_line: "neither new piece softens", sources: NEW2 }], left_intact: "land and fact stay, there holds" }), cl));
out("N-C2n across_looked sent where its ask does not apply (sources unanswered): dropped?", show(rv({ across_looked: { answer: "isolated", note: "x" } }), cl));
// III.C.3
out("N-R4 (rerun of the f1fb735 next case) left_intact 'land stays exactly as written' while land is revised", show(route(h, land2(), { changes: [entL()], left_intact: "land stays exactly as written" }), cl));
out("N-R4b answered stays_looked 'not quite' with a note", show(route(h, land2(), { changes: [entL({ stays_looked: { answer: "not quite", note: "I wrote it from the old file; land is the one that changed" } })], left_intact: "land stays exactly as written" }), cl));
out("N-R4c left_intact 'fact stays as written' while fact is REMOVED", show(route(h, factGone, { changes: [rmFact], left_intact: "fact stays as written; land, there and maybe hold" }), cl));
out("N-R4d left_intact 'there stays exactly as it is' while the avoid item there is revised", show(route(h, C({ ...BODY, avoid: [{ ...BODY.avoid[0], steer: "Start on the thing that happens, then say it plainly." }, BODY.avoid[1]] }), { changes: [{ target: "there", action: "revise", why: "the steer line names what to start on", kind: "growth", across: "recurring", across_line: "both new pieces start on a thing happening", sources: NEW2 }], left_intact: "there stays exactly as it is; land, fact and maybe hold" }), cl));
out("N-R4e left_intact names land accurately as the change ('land now closes on one word; fact, there and maybe stay'): is the stays ask raised?", show(route(h, land2(), { changes: [entL()], left_intact: "land now closes on one word set apart; fact, there and maybe stay as written" }), cl));
out("N-R4f left_intact names land by a run of its old words, not its id ('a short sentence that lets it land stays')", show(route(h, land2(), { changes: [entL()], left_intact: "the fact move stays; a short sentence that lets it land is still how pieces end; there and maybe hold" }), cl));
out("N-R4g stays_looked sent where it does not apply (left_intact does not name land)", show(route(h, land2(), { changes: [entL({ stays_looked: { answer: "still holds", note: "x" } })], left_intact: LI2 }), cl));
out("N-R6 why 'x': thin-reason question", show(route(h, land2(), { changes: [entL({ why: "x" })], left_intact: LI2 }), cl));
out("N-R6b why 'x' answered with why_looked", show(route(h, land2(), { changes: [entL({ why: "x", why_looked: { answer: "says it", note: "the new pieces close on one word set apart" } })], left_intact: LI2 }), cl));
out("N-R6c why 'shorter' (one plain word)", show(route(h, land2(), { changes: [entL({ why: "shorter" })], left_intact: LI2 }), cl));
out("N-R6d why 'it lands' (two words, says nothing about the pieces)", show(route(h, land2(), { changes: [entL({ why: "it lands" })], left_intact: LI2 }), cl));
// I.A.1 record weight at 3cd5226
out("N-A10 a revision answering every ask that opens (summary look, trace looks, passage looks, touch look, stays look): words and not_cuttable", (() => {
  const li = "land stays exactly as written, and the there habit is untouched";
  const base = route(h1T(), habitEx(), { ...habitCh(), left_intact: li }, EARLIER);
  const answered = route(h1T(), C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close", ...Lk("shows", "the fog line is the plain fact before the close") })] }), BODY.moves[1]], summary_looked: { answer: "still describes", note: "the summary did not change" } }), { changes: [entL({ sources: [{ ...NEW2[0], looked: { answer: "shows", note: "it closes on Done." } }, { try_id: "t7", quote: "I walked anyway.", looked: { answer: "shows", note: "the short line after the fact" } }], touch_looks: [{ avoid_id: "there", answer: "touches", note: "the example opens on There is, kept for its plain fact" }], stays_looked: { answer: "not quite", note: "land is the one that changed" } })], left_intact: li, summary_reading: { traces: TR.traces.map((t) => ({ ...t, looked: { answer: "names it", note: "" } })) } }, EARLIER);
  if (!base.saved || !answered.saved) return { base: show(base), answered: show(answered) };
  const fb = sumFile(base.hist), fa = sumFile(answered.hist);
  return { asks_unanswered: base.change_looks, words_unanswered: wordCount(fb), words_answered: wordCount(fa), added: wordCount(fa) - wordCount(fb), not_cuttable: [lenOf(base.hist).split.not_cuttable, lenOf(answered.hist).split.not_cuttable], answer_lines: fa.split("\n").filter((l) => /by the writer|How this change touches/.test(l)) };
})());
out("N-A11 the stale summary-look line after N-S9p: its words", (() => {
  const r2 = v2withLook(); const r3 = v3(r2, { summary_looked: r2.hist[1].content.summary_looked }); if (!r3.saved) return r3;
  const line = sumFile(r3.hist).split("\n").find((l) => l.startsWith("Looked at against"));
  return { line, words: wordCount(line ?? ""), not_cuttable_v2: lenOf(r2.hist).split.not_cuttable, not_cuttable_v3: lenOf(r3.hist).split.not_cuttable };
})());

out("N-A12 a normal life: v1, then two revisions, each answering the asks that open with one-line notes: when does the trim line arrive, and what does the ask point at?", (() => {
  const li2 = "land stays exactly as written, and the there habit is untouched";
  const r1 = route([], C(BODY), { summary_reading: { traces: TR.traces.map((t) => ({ ...t, looked: { answer: "names it", note: "" } })) } }); if (!r1.saved) return r1;
  const d2 = C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close", ...Lk("shows", "the fog line is the plain fact before the close") })] }), BODY.moves[1]], summary_looked: { answer: "still describes", note: "a short last line still names the close" } });
  const r2 = route(r1.hist, d2, { changes: [entL({ sources: [{ ...NEW2[0], looked: { answer: "shows", note: "it closes on Done." } }, { try_id: "t7", quote: "I walked anyway.", looked: { answer: "shows", note: "the short line after the fact" } }], touch_looks: [{ avoid_id: "there", answer: "touches", note: "the example opens on There is, kept for its plain fact" }], stays_looked: { answer: "not quite", note: "land is the one that changed" } })], left_intact: li2 }, [r1.hist[0].content.summary_trace]); if (!r2.saved) return { at: 2, r2 };
  const d3 = C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, set apart.", examples: [ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line shows the plain fact before the close", ...Lk("shows", "the fog line is the plain fact before the close") })] }), mv(1, { sentence: "I open with one plain fact before any feeling.", examples: [ex("t8", "I felt the cold before I saw the frost.", "the plain fact of the cold comes before the feeling")] })], summary_looked: { answer: "still describes", note: "one plain fact first is still the fact first" } });
  const r3 = route(r2.hist, d3, { changes: [ent("fact", { why: "one fact, then the feeling", sources: [{ try_id: "t8", quote: "I felt the cold before I saw the frost.", looked: { answer: "shows", note: "the cold comes first" } }, { try_id: "t5", quote: "The room was cold.", looked: { answer: "shows", note: "one fact" } }], stays_looked: { answer: "still holds", note: "land stays as version 2 wrote it" } })], left_intact: "land stays as version 2 has it; there and maybe hold" }, [r1.hist[0].content.summary_trace], never, "2026-12-02T12:00:00Z", "2026-12-05");
  return { words: [lenOf(r1.hist).words, lenOf(r2.hist).words, r3.saved ? lenOf(r3.hist).words : r3.words], not_cuttable: [lenOf(r1.hist).split.not_cuttable, lenOf(r2.hist).split.not_cuttable, r3.saved ? lenOf(r3.hist).split.not_cuttable : null], v3: r3.saved ? { saved: true, file_words: r3.words } : { saved: false, length_held: r3.length_held, status: r3.status, missed: r3.missed, asks: r3.asks, message: r3.message, summary_held: r3.summary_held } };
})());

// ======================= 3cd5226: III.C.3 retests and fresh edges (T-) =======================
const thereRev = (steer = "Start on the thing that happens, then say it plainly.", habit) => C({ ...BODY, avoid: [{ ...BODY.avoid[0], steer, ...(habit ? { habit } : {}) }, BODY.avoid[1]] });
const thereCh = (o = {}) => ({ target: "there", action: "revise", why: "the steer line names what to start on", kind: "growth", across: "recurring", across_line: "both new pieces start on a thing happening", sources: NEW2, ...o });
const rmMaybe = (o = {}) => ({ target: "maybe", action: "remove", why: "new pieces no longer soften with maybe", kind: "growth", across: "recurring", across_line: "neither new piece softens", sources: NEW2, ...o });
const noMaybe = () => C({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] });
// Retests of the 96c9788 next case and notes
out("T-R4c (rerun of the 96c9788 next case) left_intact 'fact stays as written' while fact is removed", show(route(h, factGone, { changes: [rmFact], left_intact: "fact stays as written; land, there and maybe hold" }), cl));
out("T-R4c2 the same, answered stays_looked 'not quite' with a note: file", show(route(h, factGone, { changes: [{ ...rmFact, stays_looked: { answer: "not quite", note: "I wrote it from version 1; fact is the one that goes" } }], left_intact: "fact stays as written; land, there and maybe hold" }), cl));
out("T-R4d (rerun) left_intact 'there stays exactly as it is' while the avoid item there is revised (steer only; habit line the same)", show(route(h, thereRev(), { changes: [thereCh()], left_intact: "there stays exactly as it is; land, fact and maybe hold" }), cl));
out("T-R4d2 the same with the habit line itself rewritten", show(route(h, thereRev(undefined, "Opening on There is or There are."), { changes: [thereCh()], left_intact: "there stays exactly as it is; land, fact and maybe hold" }), cl));
out("T-R4d3 an avoid item removed (maybe) and named as staying", show(route(h, noMaybe(), { changes: [rmMaybe()], left_intact: "maybe stays an avoid item; land, fact and there hold" }), cl));
out("T-R4e (rerun) left_intact already describes the revision in the new sentence's words", show(route(h, land2(), { changes: [entL()], left_intact: "land now closes on one word set apart; fact, there and maybe stay as written" }), cl));
out("T-R4e2 a removal named plainly as going: 'fact goes; land, there and maybe stay'", show(route(h, factGone, { changes: [rmFact], left_intact: "fact goes; land, there and maybe stay as written" }), cl));
out("T-R4e3 a revised avoid item named plainly as changed: 'there now names what to start on; land, fact and maybe stay'", show(route(h, thereRev(), { changes: [thereCh()], left_intact: "there now names what to start on; land, fact and maybe stay as written" }), cl));
out("T-R4f a removed move named by its claim's pattern, not its id ('plain fact first stays')", show(route(h, factGone, { changes: [rmFact], left_intact: "plain fact first stays; land, there and maybe hold" }), cl));
out("T-R4g a watched change: left_intact says land stays (true: the watch keeps it)", (() => { const r = planSave(h, land2(), { changes: [entL({ action: "watch", drift_id: "d1" })], left_intact: "land stays as written for now" }, W, never, () => true, [], PREV_AT); return r.ok ? { ok: true, new_version: r.rec ? r.rec.version : null, watch: r.watch.map((x) => x.drift_id + ":" + x.change.target), change_looks: (r.change_looks ?? []).map((c) => c.target + " [" + c.questions.map((q) => q.kind).join(",") + "]"), rationale: (r.rationale ?? []).flatMap((x) => x.asks) } : r; })());
out("T-C2m (rerun of N-C2m) an avoid item removed, left_intact not naming it: the self-touch question", show(route(h, noMaybe(), { changes: [rmMaybe()], left_intact: "land and fact stay, there holds" }), cl));
// Thin across_line
out("T-A1 across_line 'x'", show(route(h, land2(), { changes: [entL({ across_line: "x" })], left_intact: LI2 }), cl));
out("T-A2 across_line 'x' answered with line_looked: file", show(route(h, land2(), { changes: [entL({ across_line: "x", line_looked: { answer: "says it", note: "both new pieces end on Done. after a plain fact" } })], left_intact: LI2 }), cl));
out("T-A3 across_line 'recurring' (one word)", show(route(h, land2(), { changes: [entL({ across_line: "recurring" })], left_intact: LI2 }), cl));
out("T-A4 across_line 'both pieces' (two words, says nothing about how)", show(route(h, land2(), { changes: [entL({ across_line: "both pieces" })], left_intact: LI2 }), cl));
out("T-A5 why 'x' and across_line 'x' together: one block?", show(route(h, land2(), { changes: [entL({ why: "x", across_line: "x" })], left_intact: LI2 }), cl));
out("T-A6 across_line contradicts the sources ('only one piece does this' on a recurring change)", show(route(h, land2(), { changes: [entL({ across_line: "only one of the pieces does this" })], left_intact: LI2 }), cl));
// Avoided habits affected, other routes
out("T-H1 the revised move's own sentence leans into an avoided habit ('I close on Maybe, then one plain word.'); example and sources clean", show(route(h, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]].map((m) => (m.id === "land" ? { ...m, sentence: "I close on maybe, then one plain word." } : m)) }), { changes: [entL()], left_intact: LI2 }), cl));
out("T-H2 draftCheck on the T-H1 draft: does anything set the move beside the habit?", (() => { const d = draftCheck(C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]].map((m) => (m.id === "land" ? { ...m, sentence: "I close on maybe, then one plain word." } : m)) }), W, h[0], 100, [], []); return { next: d.next, habit_audit: d.habit_audit, examples: d.examples?.map?.((e) => e.flags ?? e) }; })());
// Several changes at once; partial naming
out("T-M1 two changes (land revised, fact removed); left_intact names both as staying", show(route(h, C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end"), ex("t6", "Done.", "the one word stands apart at the end")])] }), { changes: [entL(), rmFact], left_intact: "land and fact stay as written; there and maybe hold" }), cl));
out("T-M2 left_intact names one kept avoid item and nothing about the rest ('maybe holds')", show(route(h, land2(), { changes: [entL()], left_intact: "maybe holds" }), cl));
// Record weight of the new answers
out("T-W1 words: a removal with stays_looked and line_looked answered vs unanswered", (() => {
  const li = "fact stays as written; land, there and maybe hold";
  const a = route(h, factGone, { changes: [{ ...rmFact, across_line: "x" }], left_intact: li });
  const b = route(h, factGone, { changes: [{ ...rmFact, across_line: "x", stays_looked: { answer: "not quite", note: "fact is the one that goes" }, line_looked: { answer: "says it", note: "both new pieces open on a feeling" } }], left_intact: li });
  if (!a.saved || !b.saved) return { a: show(a), b: show(b) };
  return { unanswered: wordCount(sumFile(a.hist)), answered: wordCount(sumFile(b.hist)), not_cuttable: [lenOf(a.hist).split.not_cuttable, lenOf(b.hist).split.not_cuttable] };
})());
const habitSentence = () => C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), BODY.moves[1]].map((m) => (m.id === "land" ? { ...m, sentence: "I end on a soft turn, the way Maybe he waits for someone. does." } : m)) });
out("T-H3 the revised move's sentence quotes a habit passage word for word (t4 'Maybe he waits for someone.'); example and sources clean: Touches?", show(route(h, habitSentence(), { changes: [entL()], left_intact: LI2 }), cl));
out("T-H4 the same words in the summary instead: does the summary check find them (the matcher exists)?", (() => { const r = route([], C({ ...BODY, summary: BODY.summary + " Maybe he waits for someone." }), {}); return r.saved ? { summary_asks: r.summary_asks } : r; })());
