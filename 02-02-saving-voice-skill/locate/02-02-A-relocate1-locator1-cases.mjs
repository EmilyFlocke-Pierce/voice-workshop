// Locator 1, locate 02-02-A relocate 1: run1's cases and lifting case re-run against 004e435, plus new boundary cases.
// Imports the pure modules from app/src/voice read-only; writes nothing under app/.
// Run from the repo root: node 02-02-saving-voice-skill/locate/02-02-A-relocate1-locator1-cases.mjs
// The fixture is the one in 02-02-A-run1-locator1-cases.mjs (from app/test/voice.test.ts lines 20-68).
// Where run1 passed a word count by hand, this run uses fileCount, as routes.ts now does.
import { readDraft } from "../../app/src/voice/content.ts";
import { buildSources } from "../../app/src/voice/sources.ts";
import { render, wordCount } from "../../app/src/voice/render.ts";
import { draftCheck, fileCount, partsRead, agentLines, TRIM_FROM_WORDS } from "../../app/src/voice/check.ts";
import { planSave } from "../../app/src/voice/save.ts";
import { checkVoiceReading } from "../../app/src/voice/readings.ts";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
const T = (id, text, n, session = "s1") => ({ id, text, created_at: at(n), session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", 1),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", 2),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", 3),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", 4),
  T("t5", "I was tired before the meeting began. The room was cold. It held.", 20, "s2"),
  T("t6", "I missed her more than I expected. The letter came on Tuesday. Done.", 21, "s2"),
  T("t7", "The snow came at noon. I watched it fill the yard. It stayed.", 40, "s3"),
];
const claimRow = (id, pattern_id, kind, n, interpretation) => ({ id, pattern_id, kind, function: null, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: at(n) });
const rows = {
  patterns: [
    { id: "pl", lookback_id: "L1", name: "short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }, { piece: "P3", quote: "It held." }]) },
    { id: "pf", lookback_id: "L1", name: "plain fact first", inclusion_rule: "fact opens", instances: JSON.stringify([{ piece: "P1", quote: "The kettle boiled at six." }, { piece: "P3", quote: "The bus was late again." }]) },
    { id: "pt", lookback_id: "L1", name: "There is opening", inclusion_rule: "opens with There is", instances: JSON.stringify([{ piece: "P2", quote: "There is" }, { piece: "P4", quote: "There is" }]) },
    { id: "pm", lookback_id: "L1", name: "maybe softening", inclusion_rule: "Maybe", instances: JSON.stringify([{ piece: "P2", quote: "Maybe it was always there." }, { piece: "P4", quote: "Maybe he waits for someone." }]) },
  ],
  pieces: ["t1", "t2", "t3", "t4"].map((t, i) => ({ lookback_id: "L1", label: `P${i + 1}`, try_id: t })),
  claims: [
    claimRow("cl", "pl", "taste", 1, "a short last line lets the piece land"),
    claimRow("cf", "pf", "taste", 2, "the fact comes before the feeling"),
    claimRow("ct", "pt", "default", 3, "it puts the reader in a waiting room before anything happens"),
    claimRow("cm", "pm", "default", 4, "Maybe takes back what the fact just said"),
  ],
  marks: [], strategies: [],
};
const tries = new Map(P.map((t) => [t.id, t]));
const W = { tries, sources: buildSources(rows, tries) };
const ex = (try_id, quote, points_to = "it shows the move") => ({ try_id, quote, points_to });
const BODY = {
  summary: "A plain voice: the fact first and a short last line.",
  use_when: [{ work: "short personal notes", cue: "a small moment" }],
  steer_clear_when: [{ work: "toasts", why: "they want the feeling first" }],
  moves: [
    { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held."), ex("t3", "It held.")] },
    { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six."), ex("t3", "The bus was late again.")] },
  ],
  avoid: [
    { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }, { try_id: "t4", quote: "There is a dog asleep on the step." }], steer: "Start on the thing happening." },
    { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut both." },
  ],
  pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut both." }],
};
const content = (b) => { const r = readDraft(W, b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const skill = { name: "plain-landing", format: "md" };
const TODAY = "2026-12-01";
const show = (name, v) => console.log(`\n## ${name}\n` + JSON.stringify(v, null, 1));
const fc = (c, h = [], s = skill) => fileCount(s, h, c, TODAY);
const chk = (c, h = []) => draftCheck(c, W, h[h.length - 1] ?? null, fc(c, h));

// ---------- I.A.1 (run1 A1, the lifting case)
const c0 = content(BODY);
const v1 = { version: 1, revised_on: "2026-11-30", content: c0, changes: [], left_out: [], left_intact: null };
const src = (id, quote) => ({ try_id: id, quote, piece: `the piece of ${tries.get(id).created_at.slice(0, 10)}, plain, opening "${tries.get(id).text.split(/\s+/).slice(0, 5).join(" ")} ..."` });
const rev = (n, target, why) => ({ version: n, revised_on: "2026-12-0" + n, content: c0, changes: [{ target, part: "move", action: "revise", why, kind: "growth", sources: [src("t5", "It held."), src("t7", "It stayed.")], across: "recurring", across_line: "Two later pieces land on a two-word line, so the landing holds across sessions.", drift_id: null }], left_out: [], left_intact: "The other moves and both avoid items read as before; the change touches neither habit." });
let hist = [v1];
const growth = [];
for (let n = 2; n <= 8; n++) {
  hist = [...hist, rev(n, n % 2 ? "land" : "fact", "The landing now allows a two-word close as well as a short sentence, as the later pieces show.")];
  const nextFile = wordCount(render(skill, [...hist, { version: n + 1, revised_on: TODAY, content: c0, changes: [], left_out: [], left_intact: null }], "md"));
  growth.push({ saved_version: n, saved_file_words: wordCount(render(skill, hist, "md")), check_counts: fc(c0, hist).words, next_file_as_counted: nextFile });
}
show("A1. saved file words vs what the check counts now, version by version, same content", growth);
const c8 = chk(c0, hist);
show("A1. draftCheck at version 8 (lifting case)", { TRIM_FROM_WORDS, counted: c8.length.counted, words: c8.length.words, next: c8.next });
show("A1b. v1 draft only: count and next", { words: chk(c0).length.words, counted: chk(c0).length.counted, next: chk(c0).next });
show("A1c. the same draft counted in txt and json", { md: fc(c0, hist).words, txt: fc(c0, hist, { ...skill, format: "txt" }).words, json: fc(c0, hist, { ...skill, format: "json" }).words });
// A1d. The draft is under 600 with history, and the save's own changes push the file past 600.
let hh = [v1];
for (let n = 2; n <= 3; n++) hh = [...hh, rev(n, "land", "The landing now allows a two-word close as well as a short sentence, as the later pieces show.")];
const before = fc(c0, hh).words;
const bigWhy = Array.from({ length: 12 }, (_, i) => `The later pieces ${i} land on a two-word line and the landing holds across sessions.`).join(" ");
const savedWith = wordCount(render(skill, [...hh, { ...rev(4, "land", bigWhy), revised_on: TODAY }], "md"));
show("A1d. counted before save vs saved file after a long change why", { counted_before_save: before, next_before_save: chk(c0, hh).next, saved_file_words: savedWith });

// ---------- I.A.1 (run1 A2) long draft with no use_when
const long = { ...BODY, use_when: [], steer_clear_when: [], summary: Array.from({ length: 60 }, (_, i) => `The plain fact comes first in piece ${i}, and the landing is short.`).join(" ") };
const cl = content(long);
const rl = chk(cl);
show("A2. long draft with no use_when: standalone and next", { words: rl.length.words, standalone: rl.standalone, next: rl.next });

// ---------- I.A.1 (run1 A3) repeats
show("A3. exact repeat 'Cut both.' (avoid steer, pitfall steer)", chk(c0).length.repeated);
const near = { ...BODY, avoid: BODY.avoid.map((a) => (a.id === "maybe" ? { ...a, steer: "Cut both lines." } : a)), pitfall_patterns: [{ ...BODY.pitfall_patterns[0], steer: "Cut both sentences." }] };
show("A3. near repeat ('Cut both lines.' / 'Cut both sentences.')", chk(content(near)).length.repeated);
const cross = { ...BODY, use_when: [{ work: "Short personal notes.", cue: "a small moment" }], steer_clear_when: [{ work: "Short personal notes.", why: "they want the feeling first" }] };
show("A3b. the same line as use_when.work and steer_clear_when.work", chk(content(cross)).length.repeated);
show("A3c. points_to 'it shows the move' on four examples", chk(content({ ...BODY })).length.repeated.filter((r) => /shows the move/.test(r.sentence)));
const amb = { ...BODY, lookalikes: [], ambiguous: [
  { passage: { try_id: "t1", quote: "It held." }, features: ["two words"], traced_to: "land", boundary: "It ends the piece, so it is the landing." },
  { passage: { try_id: "t3", quote: "It held." }, features: ["two words"], traced_to: "land", boundary: "It is the last line, so it is the landing." },
] };
show("A3d. two ambiguous passages traced to the same move id", chk(content(amb)).length.repeated);
show("A3e. which fields agentLines reads (wheres)", [...new Set(agentLines(content(amb)).map((l) => l.where.replace(/\[\d+\]|\.(land|fact|there|maybe)\./g, (m) => (m.startsWith("[") ? "[i]" : ".id."))))]);
show("A4. parts_a_reader_needs vs standalone keys", { parts_a_reader_needs: chk(c0).length.parts_a_reader_needs, standalone_keys: Object.keys(chk(c0).standalone) });

// ---------- readings on version 1 (readings.ts unchanged since 35d3699)
const ctx = { w: W, h: [v1], filename: "SKILL.md", folder: null, session_id: "s3", versionSessions: new Map([[1, "s2"]]), versionTimes: new Map([[1, at(30)]]), hashes: [], drift: null };
const R = (body) => { const r = checkVoiceReading(body, ctx); return r.ok ? { ok: true } : { ok: false, missed: r.missed ?? r.message }; };
show("A5. trim reading cutting 'When to use it'", R({ kind: "trim", cut: [{ part: "When to use it", why: "the moves say enough" }], kept: [{ part: "Moves", needs: "to write" }] }));

// ---------- I.A.3 (run1 C1 to C7)
show("C1. standalone after the save, two gaps", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["fact", "land"], habits_steered: ["there"], gaps: [{ part: "Moves", unclear: "how short is short", needs: "a word count" }, { part: "When to use it", unclear: "is a eulogy a small moment", needs: "a line on grief" }] }));
show("C2. standalone, piece before the save", R({ kind: "standalone", file_only: true, try_id: "t1", moves_used: ["fact"], gaps: [{ part: "x", unclear: "x", needs: "x" }] }));
show("C3. standalone without file_only", R({ kind: "standalone", try_id: "t7", moves_used: ["fact"], no_gaps: "checked each part" }));
show("C4. one-word no_gaps, empty habits_steered", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["fact", "land"], no_gaps: "none" }));
show("C5. moves_used land for a piece ending 'It stayed.'", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["land"], no_gaps: "each part read" }));
const bare = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], examples: [] }] });
show("C6. a move with no example: standalone and next; then save", { standalone: chk(bare).standalone, next: chk(bare).next, save: planSave([], bare, {}, W, () => false, () => false).message });
const noUse = content({ ...BODY, use_when: [], steer_clear_when: [] });
show("C7. no when parts: standalone and next", { standalone: chk(noUse).standalone, next: chk(noUse).next });

// ---------- I.A.3 new: partsRead on both sides
const pr = (b) => { const c = content(b); const r = partsRead(c, true); return { standalone: r.standalone, unclear: r.unclear.map((u) => `${u.entry}: ${u.why}`), next: chk(c).next }; };
show("U1. clean draft", pr(BODY));
show("U2. use_when 'stuff' / 'x'", pr({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] }));
show("U3. use_when 'toasts' / 'a wedding' (3 real words)", pr({ ...BODY, use_when: [{ work: "toasts", cue: "a wedding" }] }));
show("U4. steer_clear_when 'eulogies' / 'grief'", pr({ ...BODY, steer_clear_when: [{ work: "eulogies", why: "grief" }] }));
show("U5. use_when filler outside the list ('various kinds of writing' / 'when it seems right')", pr({ ...BODY, use_when: [{ work: "various kinds of writing", cue: "when it seems right" }] }));
show("U6. points_to 'it' and steer 'Cut.'", pr({ ...BODY, moves: [{ ...BODY.moves[0], examples: [ex("t1", "It held.", "it")] }, BODY.moves[1]], avoid: [{ ...BODY.avoid[0], steer: "Cut." }, BODY.avoid[1]] }));
show("U7. thin use_when on a draft also missing steer_clear_when", pr({ ...BODY, use_when: [{ work: "stuff", cue: "x" }], steer_clear_when: [] }));
const sh = (b) => { const c = content(b); const r = chk(c); return { shorthand: r.shorthand, next: r.next }; };
show("S1. shorthand in a move sentence and a steer (P1, taste claim)", sh({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a short sentence, as in P1." }, BODY.moves[1]], avoid: [BODY.avoid[0], { ...BODY.avoid[1], steer: "Drop it, as my taste claim says." }] }));
show("S2. ordinary English that is on the shorthand list (knot, seam)", sh({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a short sentence that ties the knot of the morning." }, { ...BODY.moves[1], sentence: "I open with a plain fact and let the seam between fact and feeling show." }] }));

// ---------- I.A.1 and I.A.3 together: once the history alone passes 600 words
const tiny = content({ ...BODY, summary: "A plain voice.", use_when: [], steer_clear_when: [] });
show("A6. a short draft with no when parts at version 9 (history past 600): count and next", { words: fc(tiny, hist).words, standalone: chk(tiny, hist).standalone, next: chk(tiny, hist).next });
const thinLate = content({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] });
show("A7. a thin use_when at version 9: next", { unclear: chk(thinLate, hist).unclear.map((u) => u.entry), next: chk(thinLate, hist).next });
