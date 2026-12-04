// Locate 02-02 2c0b29a relocate, Locator 1: I.A.1, II.C.2, III.B.2, III.C.2, III.C.3 at 2c0b29a.
// Run from %TEMP%: node 02-02-2c0b29a-relocate-locator1-cases.mjs
// Imports the scratch clone app/src/voice read-only (./vw-2c0b29a-relocate/app/src/voice, at 2c0b29a). Writes nothing under app/.
// Calls planSave, summaryGate, saveLengthGate, draftCheck, exampleFlags and render in process, in the order routes.ts 224-262 runs them ("route" below; no DB).
// Fixture: the test fixture pieces with dates. t1-t4 built version 1 (Nov 28, saved 12:00 UTC); t5-t8 are new practice (Dec 1).
import { readDraft } from "./vw-2c0b29a-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-2c0b29a-relocate/app/src/voice/sources.ts";
import { render, wordCount } from "./vw-2c0b29a-relocate/app/src/voice/render.ts";
import { draftCheck, exampleFlags, summaryGate, saveLengthGate, lengthSplit, fileCount, summaryLook, summaryReadingIn } from "./vw-2c0b29a-relocate/app/src/voice/check.ts";
import { planSave } from "./vw-2c0b29a-relocate/app/src/voice/save.ts";
import { checkVoiceReading, recurringOn } from "./vw-2c0b29a-relocate/app/src/voice/readings.ts";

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
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);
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
// routes.ts 224-262 in order: planSave, summaryGate (409 on empty or mismatch), the trace set on the version, the length gate on the file it would write.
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
  const asked = { looks: plan.looks?.map((l) => `${l.move_id} ex${l.example} answer=${l.answer}${l.candidates ? ` candidates=${l.candidates.map((c) => c.try_id + ":" + c.passage).join(" | ")}` : ""} :: ${l.ask.slice(0, 160)}`), source_looks: plan.source_looks?.map((s) => s.ask), rationale_asks: (plan.rationale ?? []).flatMap((r) => r.asks), touches: (plan.rationale ?? []).flatMap((r) => r.touches.map((t) => `${r.target}->${t.avoid_id}`)), summary_asks: sum.look?.asks };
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
const cl = (f) => whatChanged(f).split("\n").filter((l) => /Version 2|revise|remove|add |Across|Source|Touches|Left intact/.test(l)).join("\n");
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
