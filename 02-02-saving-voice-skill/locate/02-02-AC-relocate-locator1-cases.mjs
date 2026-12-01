// Locate 02-02-AC relocate, Locator 1. Re-runs C run1 next cases (1f, 1g, 2f, 3d)
// plus fresh edges near each boundary, and I.A.1 lift-2 / I.A.3 cases.
// Imports app/src/voice read-only. Writes nothing under app/.
// Fixture: app/test/voice.test.ts lines 20-68, with additions where a case says so.
import { readDraft } from "../../app/src/voice/content.ts";
import { buildSources } from "../../app/src/voice/sources.ts";
import { draftCheck, fileCount, saveLengthGate, TRIM_FROM_WORDS } from "../../app/src/voice/check.ts";
import { planSave } from "../../app/src/voice/save.ts";
import { render, wordCount } from "../../app/src/voice/render.ts";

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
const ex = (try_id, quote, points_to = "it shows the move") => ({ try_id, quote, points_to });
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
const SK = { name: "plain landing", format: "md" };
const read = (b) => readDraft(W, b);
const content = (b = BODY) => { const r = read(b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const chk = (b) => { const r = read(b); if (!r.ok) return { refused: r.missed }; return draftCheck(r.content, W, null, 100); };
const save1 = (b, body = {}) => { const r = read(b); if (!r.ok) return { refused: r.missed }; const p = planSave([], r.content, body, W, () => false, () => false); return p.ok ? { saved: `version ${p.rec.version}`, left_out: p.rec.left_out } : { status: p.status, ask: p.ask, missed: p.missed }; };
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);

const v1 = () => ({ version: 1, revised_on: "2026-11-30", content: content(), changes: [], left_out: [], left_intact: null });
const longHistory = (n) => {
  const src = { try_id: "t5", quote: "It held.", piece: "the piece of 2026-11-30, plain" };
  const why = "the landing held in the new pieces, and the reader needed the short close to know the piece had ended where it meant to end";
  const h = [v1()];
  for (let v = 2; v <= n; v++) h.push({ version: v, revised_on: "2026-12-01", content: content(), changes: [{ target: "land", part: "move", action: "revise", why, kind: "growth", sources: [src, src], across: "recurring", across_line: "two pieces close on a short line after a plain fact", drift_id: null }], left_intact: "the fact move stays as it was, and both pitfalls stay as written", left_out: [] });
  return h;
};

// ---------- I.C.1: run1 next case 1f, 1g, plus fresh ----------
const onlyThere = { ...BODY, avoid: [aThere], pitfall_patterns: [] };
const c1f = chk(onlyThere);
out("1f named old habit cm left out of avoid (run1 next case)", {
  habit_audit_missing: c1f.habit_audit?.missing,
  next: c1f.next,
  save: save1(onlyThere),
  save_with_left_out: save1(onlyThere, { left_out: [{ claim_id: "cm", why: "it belongs to the letters skill" }] }),
});
const afterLeft = (() => {
  const r = read(onlyThere);
  const p = planSave([], r.content, { left_out: [{ claim_id: "cm", why: "it belongs to the letters skill" }] }, W, () => false, () => false);
  const later = draftCheck(r.content, W, null, 100);
  const v2 = planSave([ { ...p.rec, revised_on: "2026-11-30" } ], r.content, { changes: [], left_intact: "moves stay" }, W, () => false, () => false);
  return { check_after_v1_left_out: { missing: later.habit_audit.missing, next: later.next }, v2_same_draft: v2.ok ? v2 : { status: v2.status, message: v2.message } };
})();
out("1f-later after v1 left_out, same draft checked and a v2 save", afterLeft);

const merged = { ...BODY, avoid: [{ ...aThere, claim_ids: ["ct", "cm"] }], pitfall_patterns: [] };
const c1g = chk(merged);
out("1g one avoid item citing ct and cm with said only from ct (run1 gray)", {
  ok: read(merged).ok,
  habit_audit: c1g.habit_audit,
  next: c1g.next,
  save: save1(merged),
  unclear: c1g.unclear,
});

out("1h thin said 'a' / as_pitfall 'x'", { next: chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "a", as_pitfall: "x" } }, aMaybe] }).next, unclear: chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "a", as_pitfall: "x" } }, aMaybe] }).unclear });
out("1i pitfall copies said words", chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "a waiting room", as_pitfall: "a waiting room" } }, aMaybe] }).unclear);
out("1j said 'the reader' (two words from the claim, not the whole effect)", { ok: read({ ...BODY, avoid: [{ ...aThere, effect: { said: "the reader", as_pitfall: "The reader waits." } }, aMaybe] }).ok, unclear: chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "the reader", as_pitfall: "The reader waits." } }, aMaybe] }).unclear });
out("1k one-word said 'room' and two-letter said 'it' (run1 1e)", {
  room: { ok: read({ avoid: [{ ...aThere, effect: { said: "room", as_pitfall: "The reader waits." } }] }).ok, unclear: chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "room", as_pitfall: "The reader waits." } }, aMaybe] }).unclear.filter((u) => /said|pitfall|habit/.test(JSON.stringify(u))) },
  it: { ok: read({ avoid: [{ ...aThere, effect: { said: "it", as_pitfall: "The reader waits." } }] }).ok, unclear: chk({ ...BODY, avoid: [{ ...aThere, effect: { said: "it", as_pitfall: "The reader waits." } }, aMaybe] }).unclear.filter((u) => /said/.test(JSON.stringify(u))) },
});

// ---------- I.C.2: run1 next case 2f, plus fresh ----------
const moved = { ...BODY, avoid: [aThere, { ...aMaybe, shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }] }] };
const c2f = chk(moved);
out("2f shows_as in different pieces; claim instances sit together (run1 next case)", {
  shares: c2f.avoid?.map((a) => ({ id: a.id, shares_pieces_with: a.shares_pieces_with })),
  pitfall_candidates: c2f.pitfall_candidates,
  next: c2f.next,
});
const noPat = { ...BODY, pitfall_patterns: [] };
const c2i = chk(noPat);
out("2i two pitfalls share pieces and no pattern is written (run1 2i)", { candidates: c2i.pitfall_candidates, next: c2i.next });
const fake = { ...BODY, avoid: [aThere, { ...aMaybe, shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }] }], pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They always come in the same piece.", steer: "Cut both." }] };
const c2g = chk(fake);
out("2g pattern says 'same piece' while shows_as sit apart (claims still share)", { ok: read(fake).ok, shares: c2g.avoid?.map((a) => a.shares_pieces_with), candidates: c2g.pitfall_candidates, next: c2g.next, unclear: c2g.unclear });
out("2c empty shows_as (run1 silent)", { next: chk({ ...BODY, avoid: [{ ...aThere, shows_as: [] }, aMaybe], pitfall_patterns: [] }).next, unclear: chk({ ...BODY, avoid: [{ ...aThere, shows_as: [] }, aMaybe], pitfall_patterns: [] }).unclear, standalone: chk({ ...BODY, avoid: [{ ...aThere, shows_as: [] }, aMaybe], pitfall_patterns: [] }).standalone });
out("2d shows_as for There is quoting 'It held.' (land's instance)", chk({ ...BODY, avoid: [{ ...aThere, shows_as: [{ try_id: "t1", quote: "It held." }] }, aMaybe], pitfall_patterns: [] }).avoid?.map((a) => ({ id: a.id, shows_as: a.shows_as })));
out("2h one pitfall as a pattern", read({ ...BODY, pitfall_patterns: [{ avoid_ids: ["there"], how_they_pull: "When it recurs, every piece starts by waiting.", steer: "Check each opening." }] }).missed);
out("2-dup [there, there]", read({ ...BODY, pitfall_patterns: [{ avoid_ids: ["there", "there"], how_they_pull: "They come together.", steer: "Cut both." }] }).missed);
const noShare = { ...BODY, avoid: [{ ...aThere, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], claim_ids: ["ct"] }, { ...aMaybe, shows_as: [{ try_id: "t6", quote: "The letter came on Tuesday." }], claim_ids: ["cm"] }], pitfall_patterns: [] };
// t6 is not an instance of maybe; this should be flagged outside and shares may still come from claim instances (t2,t4)
out("2-t6 shows_as outside maybe instances, shares still via claims?", (() => {
  const r = chk({ ...BODY, avoid: [aThere, { ...aMaybe, shows_as: [{ try_id: "t6", quote: "The letter came on Tuesday." }] }], pitfall_patterns: [] });
  return { maybe_shows_flags: r.avoid?.find((a) => a.id === "maybe")?.shows_as, shares: r.avoid?.map((a) => ({ id: a.id, shares: a.shares_pieces_with })), candidates: r.pitfall_candidates, next: r.next };
})());

// ---------- I.C.3: run1 next case 3d, plus 3c/3e/3f ----------
const RIGHT = { move_id: "fact", avoid_id: "there", move_quote: { try_id: "t1", quote: "The kettle boiled at six." }, habit_quote: { try_id: "t2", quote: "There is a crack in the cup." }, boundary: "The move starts on a thing that happens; the habit starts by saying a thing exists." };
const ambHabit = { ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t2", quote: "Maybe it was always there." }, features: ["a plain sentence about the cup"], traced_to: "fact", boundary: "A plain sentence is the move." }] };
const c3d = chk(ambHabit);
out("3d ambiguous passage that is the maybe instance, traced to fact (run1 next case)", { ok: read(ambHabit).ok, traces: c3d.ambiguous_traces, next: c3d.next });
const swapped = { ...BODY, lookalikes: [{ ...RIGHT, move_quote: RIGHT.habit_quote, habit_quote: RIGHT.move_quote }] };
out("3c swapped quotes (run1 gray)", { ok: read(swapped).ok, sides: chk(swapped).lookalike_sides, next: chk(swapped).next });
const ambFeat = { ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t1", quote: "The kettle boiled at six." }, features: ["opens with There is"], traced_to: "there", boundary: "Any opening is the habit." }] };
out("3e features 'opens with There is' on 'The kettle boiled at six.', traced to the habit", { ok: read(ambFeat).ok, traces: chk(ambFeat).ambiguous_traces, next: chk(ambFeat).next, unclear: chk(ambFeat).unclear });
const plain = { ...BODY, moves: [...BODY.moves, { id: "plain", sentence: "I say the plain thing in the cup piece.", claim_ids: ["cf"], examples: [{ ...ex("t2", "The tea went cold while I read.", "a plain thing happens"), qualifier: "the cup piece also holds the habits" }] }] };
out("3f candidates stay open once fact/there is written", { unanswered: chk({ ...plain, lookalikes: [RIGHT] }).lookalike_candidates?.filter((l) => !l.answered).map((l) => `${l.move_id}/${l.avoid_id}`), next: chk({ ...plain, lookalikes: [RIGHT] }).next });
const near = { ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t2", quote: "The tea went cold while I read." }, features: ["a fact sentence"], traced_to: "fact", boundary: "A fact sentence is the move." }] };
// not a near match of a habit; pick a near-reword of the maybe instance that IS in the try? "Maybe it was always there." - a near match not in the try would be refused. Use a different in-try phrase.
out("3g right-side habit trace stays clean", { traces: chk({ ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, features: ["opens with There is", "names a thing that exists"], traced_to: "there", boundary: "Opening on a thing that exists, not a thing that happens, is the habit." }] }).ambiguous_traces, next: chk({ ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, features: ["opens with There is", "names a thing that exists"], traced_to: "there", boundary: "Opening on a thing that exists is the habit." }] }).next });
// A passage that near-matches a habit instance (one word differs) and is in the try: not available as a reword. Test wordForWord vs a passage that merely sits in the same piece as a habit, traced to the move.
out("3-same-piece only, not word-for-word, traced to fact", { traces: chk({ ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t2", quote: "The tea went cold while I read." }, features: ["a plain fact in a There is piece"], traced_to: "fact", boundary: "A fact sentence is the move wherever it sits." }] }).ambiguous_traces, next: chk({ ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id: "t2", quote: "The tea went cold while I read." }, features: ["a plain fact in a There is piece"], traced_to: "fact", boundary: "A fact sentence is the move wherever it sits." }] }).next });

// ---------- I.A.1 lift 2 (relocate 1 next cases) ----------
const h8 = longHistory(8);
const shortDraft = content({ ...BODY, use_when: [], steer_clear_when: [] });
const countShort = fileCount(SK, h8, shortDraft, "2026-12-02");
const rA6 = draftCheck(shortDraft, W, h8[h8.length - 1], countShort);
out("A6 v9 history past 600, draft missing use sections (relocate1 next case)", { words: countShort.words, not_cuttable: countShort.split.not_cuttable, standalone: rA6.standalone, next: rA6.next });
const countFull = fileCount(SK, h8, content(), "2026-12-02");
const rTrim = draftCheck(content(), W, h8[h8.length - 1], countFull);
out("A6b complete draft at v9 gets split trim ask", { words: countFull.words, yours: countFull.words - countFull.split.not_cuttable, history: countFull.split.not_cuttable, biggest: countFull.split.biggest, next_starts: rTrim.next.slice(0, 180) });
const countV1 = fileCount(SK, [], content(), "2026-12-02");
out("A1b short v1", { words: countV1.words, next: draftCheck(content(), W, null, countV1).next });

let n = 1;
while (fileCount(SK, longHistory(n + 1), content(), "2026-12-02").words <= TRIM_FROM_WORDS) n++;
const hUnder = longHistory(n);
const checkUnder = fileCount(SK, hUnder, content(), "2026-12-02");
const src = { try_id: "t6", quote: "Done.", piece: "the piece of 2026-11-30, plain, opening \"I missed her more than ...\"" };
const big = (target) => ({ target, part: "move", action: "revise", why: "in the meeting piece and the letter piece the feeling was the news, and opening on the fact first would have hidden what the piece was for, so the move now says when the feeling comes first", kind: "growth", sources: [src, { ...src, try_id: "t5", quote: "It held." }], across: "recurring", across_line: "the meeting piece and the letter piece both open on the feeling and both still land short", drift_id: null });
const rec = { version: n + 1, revised_on: "2026-12-02", content: content(), changes: [big("fact"), big("land")], left_out: [], left_intact: "the landing stays as it was, and both pitfalls stay as written, since no new piece opened on There is" };
const held = saveLengthGate(SK, [...hUnder, rec], undefined);
const kept = saveLengthGate(SK, [...hUnder, rec], { kept: [{ part: "moves", needs: "each move with its example is how a reader uses the voice" }], cut: [] });
out("A1d check under 600, save with long changes held (relocate1 gap)", { n, check_words: checkUnder.words, check_next: draftCheck(content(), W, hUnder[hUnder.length - 1], checkUnder).next, held_ok: held.ok, held_words: held.words, held_ask_start: held.ok ? null : held.ask.slice(0, 160), kept_ok: kept.ok });

// ---------- I.A.3 ----------
out("U1 clean draft", { standalone: chk(BODY).standalone, unclear: chk(BODY).unclear, shorthand: chk(BODY).shorthand, next: chk(BODY).next });
out("U2 stuff/x use_when", { standalone: chk({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] }).standalone, unclear: chk({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] }).unclear, next: chk({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] }).next });
out("U-missing when, present avoid (missing parts vs unclear)", { standalone: chk({ ...BODY, use_when: [], steer_clear_when: [] }).standalone, next: chk({ ...BODY, use_when: [], steer_clear_when: [] }).next });
out("parts_a_reader_needs vs standalone keys", { parts: chk(BODY).length.parts_a_reader_needs, standalone_keys: Object.keys(chk(BODY).standalone) });
