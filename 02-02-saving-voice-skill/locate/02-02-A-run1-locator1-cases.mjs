// Locator 1, locate 02-02-A run 1: own cases on both sides of I.A.1, I.A.2, I.A.3.
// Imports the pure modules from app/src/voice read-only; writes nothing under app/.
// Run from the repo root: node 02-02-saving-voice-skill/locate/02-02-A-run1-locator1-cases.mjs
// The fixture is copied from app/test/voice.test.ts lines 20-68 (P, rows, BODY).
import { readDraft } from "../../app/src/voice/content.ts";
import { buildSources } from "../../app/src/voice/sources.ts";
import { render, wordCount } from "../../app/src/voice/render.ts";
import { draftCheck, TRIM_FROM_WORDS } from "../../app/src/voice/check.ts";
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
const skill = { name: "plain-landing" };
const show = (name, v) => console.log(`\n## ${name}\n` + JSON.stringify(v, null, 1));
// How routes.ts line 193 counts: the draft rendered alone as one version.
const checkWords = (c) => wordCount(render(skill, [{ version: 1, revised_on: "2026-11-30", content: c, changes: [], left_out: [], left_intact: null }], "md"));

// ---- I.A.1
const c0 = content(BODY);
const v1 = { version: 1, revised_on: "2026-11-30", content: c0, changes: [], left_out: [], left_intact: null };
const src = (id, quote) => ({ try_id: id, quote, piece: `the piece of ${tries.get(id).created_at.slice(0, 10)}, plain, opening "${tries.get(id).text.split(/\s+/).slice(0, 5).join(" ")} ..."` });
const rev = (n, target, why) => ({ version: n, revised_on: "2026-12-0" + n, content: c0, changes: [{ target, part: "move", action: "revise", why, kind: "growth", sources: [src("t5", "It held."), src("t7", "It stayed.")], across: "recurring", across_line: "Two later pieces land on a two-word line, so the landing holds across sessions.", drift_id: null }], left_out: [], left_intact: "The other moves and both avoid items read as before; the change touches neither habit." });
let hist = [v1];
const growth = [];
for (let n = 2; n <= 8; n++) {
  hist = [...hist, rev(n, n % 2 ? "land" : "fact", "The landing now allows a two-word close as well as a short sentence, as the later pieces show.")];
  growth.push({ version: n, check_counts: checkWords(c0), file_words: wordCount(render(skill, hist, "md")) });
}
show("A1. words the check counts (routes.ts 193) vs words in the saved file, version by version, same content", growth);
const c8 = draftCheck(c0, W, hist[hist.length - 1], checkWords(c0));
show("A1. draftCheck.next at version 8 (file over 600 words)", { TRIM_FROM_WORDS, file_words: growth[growth.length - 1].file_words, next: c8.next });

// A2. Over 600 words and missing when to use / when to steer clear: which next move?
const long = { ...BODY, use_when: [], steer_clear_when: [], summary: Array.from({ length: 60 }, (_, i) => `The plain fact comes first in piece ${i}, and the landing is short.`).join(" ") };
const cl = content(long);
const rl = draftCheck(cl, W, null, checkWords(cl));
show("A2. long draft with no use_when: standalone parts and next", { words: checkWords(cl), standalone: rl.standalone, next: rl.next });

// A3. Repeated wording across sections: exact repeats are named, a one-word change is not.
show("A3. exact repeat ('Cut both.' in avoid steer and pitfall steer)", draftCheck(c0, W, null, checkWords(c0)).length.repeated);
const near = { ...BODY, avoid: BODY.avoid.map((a) => (a.id === "maybe" ? { ...a, steer: "Cut both lines." } : a)), pitfall_patterns: [{ ...BODY.pitfall_patterns[0], steer: "Cut both sentences." }] };
show("A3. near repeat ('Cut both lines.' / 'Cut both sentences.')", draftCheck(content(near), W, null, checkWords(content(near))).length.repeated);
show("A3. parts_a_reader_needs vs standalone keys", { parts_a_reader_needs: draftCheck(c0, W, null, 100).length.parts_a_reader_needs, standalone_keys: Object.keys(draftCheck(c0, W, null, 100).standalone) });

// ---- readings context on version 1
const ctx = { w: W, h: [v1], filename: "SKILL.md", folder: null, session_id: "s3", versionSessions: new Map([[1, "s2"]]), versionTimes: new Map([[1, at(30)]]), hashes: [], drift: null };
const R = (body) => { const r = checkVoiceReading(body, ctx); return r.ok ? { ok: true, parts: r.parts } : { ok: false, message: r.message, missed: r.missed }; };
show("A4. trim reading that cuts a part a reader needs (When to use it)", R({ kind: "trim", cut: [{ part: "When to use it", why: "the moves say enough" }], kept: [{ part: "Moves", needs: "to write" }] }));
show("A4. trim reading with cut only", R({ kind: "trim", cut: [{ part: "the second example", why: "one is enough" }] }));

// ---- I.A.2
const noUse = content({ ...BODY, use_when: [], steer_clear_when: [] });
const sv = planSave([], noUse, {}, W, () => false, () => false);
show("B1. save version 1 with no use_when and no steer_clear_when", { ok: sv.ok, version: sv.ok ? sv.rec.version : null });
const md = render(skill, [{ version: 1, revised_on: "2026-11-30", content: noUse, changes: [], left_out: [], left_intact: null }], "md");
show("B1. the saved file's when sections", md.split("\n").filter((l) => /When to|not written/.test(l)));
show("B2. fit yes, moves and pitfall named", R({ kind: "fit", assignment: "a note to a friend about the first snow", fits: "yes", moves_that_fit: ["land", "fact"], pitfalls_in_play: ["there"], why: "a small moment; There is snow pulls" }));
show("B3. fit yes with no moves", R({ kind: "fit", assignment: "a note", fits: "yes", moves_that_fit: [], pitfalls_in_play: ["there"], why: "x" }));
show("B4. fit no with no pitfall named", R({ kind: "fit", assignment: "a wedding toast", fits: "no", moves_that_fit: [], pitfalls_in_play: [], why: "a toast wants the feeling first" }));
show("B5. fit yes naming an avoid id as a move", R({ kind: "fit", assignment: "a note", fits: "yes", moves_that_fit: ["there"], pitfalls_in_play: ["maybe"], why: "x" }));
show("B6. fit partly", R({ kind: "fit", assignment: "a eulogy", fits: "partly", moves_that_fit: ["fact"], pitfalls_in_play: ["maybe"], why: "the facts fit; the short landing may read as cold here" }));
show("B7. fit 'maybe' (not a value)", R({ kind: "fit", assignment: "a note", fits: "maybe", moves_that_fit: ["land"], pitfalls_in_play: ["there"], why: "x" }));
const ctxNoUse = { ...ctx, h: [{ version: 1, revised_on: "2026-11-30", content: noUse, changes: [], left_out: [], left_intact: null }] };
const rNoUse = checkVoiceReading({ kind: "fit", assignment: "a toast", fits: "yes", moves_that_fit: ["land"], pitfalls_in_play: ["there"], why: "it fits" }, ctxNoUse);
show("B8. fit on a version with no use_when or steer_clear_when", { ok: rNoUse.ok });

// ---- I.A.3
show("C1. standalone, piece after the save, two gaps", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["fact", "land"], habits_steered: ["there"], gaps: [{ part: "Moves", unclear: "how short is short", needs: "a word count" }, { part: "When to use it", unclear: "is a eulogy a small moment", needs: "a line on grief" }] }));
show("C2. standalone, piece before the save", R({ kind: "standalone", file_only: true, try_id: "t1", moves_used: ["fact"], gaps: [{ part: "x", unclear: "x", needs: "x" }] }));
show("C3. standalone without file_only", R({ kind: "standalone", try_id: "t7", moves_used: ["fact"], no_gaps: "checked each part" }));
show("C4. standalone, no_gaps one word, habits_steered empty while two avoid items exist", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["fact", "land"], no_gaps: "none" }));
show("C5. standalone, moves_used names 'land' though t7 ends 'It stayed.' (no check against the piece)", R({ kind: "standalone", file_only: true, try_id: "t7", moves_used: ["land"], no_gaps: "each part read" }));
const bare = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], examples: [] }] });
const rb = draftCheck(bare, W, null, checkWords(bare));
show("C6. a move with no example: standalone and next; then save", { standalone: rb.standalone, next: rb.next, save: planSave([], bare, {}, W, () => false, () => false) });
show("C7. standalone on the version with no when parts (B1)", draftCheck(noUse, W, null, checkWords(noUse)).standalone);
