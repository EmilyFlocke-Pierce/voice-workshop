// Locator 1, locate 02-02-B run 1: own cases on both sides of I.B.1, I.B.2, I.B.3.
// Imports the pure modules from app/src/voice read-only; writes nothing under app/.
// Run from the repo root: node 02-02-saving-voice-skill/locate/02-02-B-run1-locator1-cases.mjs
// Fixture copied from app/test/voice.test.ts lines 20-68, with one later claim added where a case says so.
import { readDraft } from "../../app/src/voice/content.ts";
import { buildSources, sourcesView } from "../../app/src/voice/sources.ts";
import { audit, draftCheck, sentenceShape } from "../../app/src/voice/check.ts";
import { planSave } from "../../app/src/voice/save.ts";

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
const baseRows = {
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
const worldOf = (rows) => ({ tries, sources: buildSources(rows, tries) });
const W = worldOf(baseRows);
const ex = (try_id, quote, points_to = "it shows the move", qualifier) => ({ try_id, quote, points_to, ...(qualifier ? { qualifier } : {}) });
const LAND = { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held.")] };
const FACT = { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.")] };
const AVOID = [
  { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." },
  { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut the Maybe sentence." },
];
const BODY = { summary: "A plain voice: the fact first and a short last line.", use_when: [{ work: "short personal notes", cue: "a small moment" }], steer_clear_when: [{ work: "toasts", why: "they want the feeling first" }], moves: [LAND, FACT], avoid: AVOID };
const draft = (b, w = W) => readDraft(w, b);
const content = (b, w = W) => { const r = draft(b, w); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const show = (name, v) => console.log(`\n## ${name}\n` + JSON.stringify(v, null, 1));
const v = (n, c, left_out = []) => ({ version: n, revised_on: "2026-11-30", content: c, changes: [], left_out, left_intact: null });

// ---------- I.B.1
const sv = sourcesView(W.sources);
show("1a. sources: chosen, old habits, not chosen, overridden", { chosen: sv.chosen.map((c) => c.claim_id), old_habits: sv.old_habits.map((c) => c.claim_id), not_chosen: sv.not_chosen.map((c) => [c.claim_id, c.kind]), overridden: sv.overridden.map((o) => [o.pattern, o.stands.id, o.earlier.map((e) => e.id)]) });
show("1b. a move citing a default claim (ct)", draft({ ...BODY, moves: [{ ...LAND, claim_ids: ["ct"] }] }));
show("1b. a move citing an earlier taste claim (co, overridden by co2)", draft({ ...BODY, moves: [{ ...LAND, claim_ids: ["co"] }] }));
show("1b. a move citing a standing unclear claim (co2)", draft({ ...BODY, moves: [{ ...LAND, claim_ids: ["co2"] }] }));
show("1b. a move citing a taste and a default claim together (cl, ct)", draft({ ...BODY, moves: [{ ...LAND, claim_ids: ["cl", "ct"] }] }));
show("1b. an avoid item citing a taste claim (cl)", draft({ ...BODY, avoid: [{ ...AVOID[0], claim_ids: ["cl"] }] }));
const onlyLand = content({ ...BODY, moves: [LAND] });
show("1c. audit with the fact move left out", audit(onlyLand, W));
show("1d. save v1 with fact missing", planSave([], onlyLand, {}, W, () => false, () => false));
const savedLeftOut = planSave([], onlyLand, { left_out: [{ claim_id: "cf", why: "the fact-first move belongs to my report voice, not this one" }] }, W, () => false, () => false);
show("1d. save v1 with left_out cf and why", { ok: savedLeftOut.ok, version: savedLeftOut.rec?.version, left_out: savedLeftOut.rec?.left_out });
const h1 = [v(1, onlyLand, savedLeftOut.rec.left_out)];
const afterLeftOut = draftCheck(onlyLand, W, h1[0], 200);
show("1e. the check on the same draft after v1 saved with left_out cf", { missing: afterLeftOut.audit.missing, next: afterLeftOut.next });
// A new taste claim after version 1 (a later look back), then a version 2 that changes only the summary.
const rowsNew = { ...baseRows, patterns: [...baseRows.patterns, { id: "pq", lookback_id: "L3", name: "question close", inclusion_rule: "ends on a question", instances: JSON.stringify([{ piece: "P1", quote: "It held." }]) }], pieces: [...baseRows.pieces, { lookback_id: "L3", label: "P1", try_id: "t5" }], claims: [...baseRows.claims, claimRow("cq", "pq", "taste", 30, "the close turns to the reader")] };
const Wn = worldOf(rowsNew);
const full = content(BODY, Wn);
const v2draft = { ...full, summary: "A plain voice: the fact first, then a short last line." };
const s2 = planSave([v(1, full)], v2draft, {}, Wn, () => false, () => false);
show("1f. save v2 (summary changed) while a newer taste claim cq is in no move", { ok: s2.ok, version: s2.ok ? s2.rec?.version : null, message: s2.message ?? null, check_missing: draftCheck(v2draft, Wn, v(1, full), 200).audit.missing });
// A later look back re-claims "short landing" as default: the saved move's claim no longer stands.
const rowsFlip = { ...baseRows, patterns: [...baseRows.patterns, { id: "pl2", lookback_id: "L4", name: "Short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }]) }], pieces: [...baseRows.pieces, { lookback_id: "L4", label: "P1", try_id: "t1" }], claims: [...baseRows.claims, claimRow("cl2", "pl2", "default", 31, "it closes every piece the same way")] };
const Wf = worldOf(rowsFlip);
show("1g. saved move land (cl) after short landing is re-claimed default (cl2)", { audit_untraceable: audit(full, Wf).untraceable, chosen_now: Wf.sources.chosen.map((c) => c.id), redraft: draft(BODY, Wf) });

// ---------- I.B.2
for (const s of ["Short landing.", "Landing: short last line.", "I end a piece on a short sentence that lets it land.", "Short sentences at the very end.", "Ends short"]) show(`2a. sentenceShape("${s}")`, sentenceShape(s));
const twin = content({ ...BODY, moves: [LAND, { ...FACT, sentence: "I open with a plain fact before the feeling." }, { id: "fact2", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t3", "The bus was late again.")] }] });
show("2b. near-identical move sentences and a shared claim", draftCheck(twin, W, null, 200).moves.map((m) => [m.id, m.overlaps.map((o) => o.with)]));
const para = content({ ...BODY, moves: [LAND, { ...FACT, sentence: "Every piece closes on a brief line of a few words." }] });
show("2c. a paraphrase of land written under the fact claim (cf)", { overlaps: draftCheck(para, W, null, 200).moves.map((m) => [m.id, m.overlaps.length]), audit_included: audit(para, W).included.map((i) => i.claim_id) });
const merged = content({ ...BODY, moves: [{ id: "both", sentence: "I open on a plain fact and end on a short sentence that lets it land.", claim_ids: ["cl", "cf"], examples: [ex("t1", "The kettle boiled at six."), ex("t1", "It held.")] }] });
show("2d. one sentence carrying two chosen repeats", { shape: sentenceShape(merged.moves[0].sentence), included: audit(merged, W).included.map((i) => [i.claim_id, i.in_moves]), missing: audit(merged, W).missing });
const label = content({ ...BODY, moves: [{ ...LAND, sentence: "Landing: short last line." }, FACT] });
show("2e. the check's next move with a label-shaped move", { shape: draftCheck(label, W, null, 200).moves[0].shape, next: draftCheck(label, W, null, 200).next, save_ok: planSave([], label, {}, W, () => false, () => false).ok });

// ---------- I.B.3
const exCheck = (examples, move = LAND) => draftCheck(content({ ...BODY, moves: [{ ...move, examples }, move === LAND ? FACT : LAND] }), W, null, 200).examples.filter((e) => e.move_id === move.id).map((e) => ({ quote: e.quote, try_id: e.try_id, flags: e.flags }));
show("3a. land with its instance passage (t1, It held.)", exCheck([ex("t1", "It held.")]));
show("3b. land with an incidental passage from an instance piece (t1, The kettle boiled at six.)", exCheck([ex("t1", "The kettle boiled at six.", "the piece lands")]));
show("3c. land with It held. from t5 (not an instance piece)", exCheck([ex("t5", "It held.")]));
show("3d. fact with an old habit's passage (t2, There is a crack in the cup.)", exCheck([ex("t2", "There is a crack in the cup.")], FACT));
show("3e. fact with a near match of a habit instance (t4, Maybe he waits for someone.)", exCheck([ex("t4", "Maybe he waits for someone.")], FACT));
show("3f. a quote not in the try", draft({ ...BODY, moves: [{ ...LAND, examples: [ex("t1", "It held fast.")] }, FACT] }));
show("3f. an example with no points_to", draft({ ...BODY, moves: [{ ...LAND, examples: [{ try_id: "t1", quote: "It held." }] }, FACT] }));
const q = draftCheck(content({ ...BODY, moves: [LAND, { ...FACT, examples: [ex("t2", "There is a crack in the cup.", "the plain thing comes first", "This piece opens with There is; read it for the plain fact, not its opening.")] }] }), W, null, 200);
show("3g. a qualified flagged example: flags kept, next", { flags: q.examples.find((e) => e.move_id === "fact").flags, qualifier: q.examples.find((e) => e.move_id === "fact").qualifier, next: q.next });
const flaggedWithMissing = content({ ...BODY, moves: [{ ...LAND, examples: [ex("t2", "There is a crack in the cup.")] }] });
const fm = draftCheck(flaggedWithMissing, W, v(1, onlyLand, savedLeftOut.rec.left_out), 200);
show("3h. a flagged example on a draft whose only missing repeat was left out on purpose at v1", { flags: fm.examples[0].flags, next: fm.next });
