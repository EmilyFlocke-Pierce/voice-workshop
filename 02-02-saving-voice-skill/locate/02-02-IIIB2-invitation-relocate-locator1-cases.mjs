// Locate 02-02-IIIB2 invitation relocate, Locator 1: III.B.2 Match examples to new moves at 9b3abc5.
// Run from %TEMP%: node 02-02-IIIB2-invitation-relocate-locator1-cases.mjs
// Imports the scratch clone app/src/voice read-only (./vw-iiib2-invitation-relocate/app/src/voice, at 9b3abc5). Writes nothing under app/.
// Calls planSave, exampleFlags, draftCheck and render in process, as test:voice does. Cases named "(rerun)" repeat the 0d7e84b IIIB2 relocate B2 cases.
// Fixture: the test fixture pieces with dates. t1-t4 built version 1 (Nov 28, saved 12:00 UTC); t5-t8 are new practice (Dec 1).
import { readDraft } from "./vw-iiib2-invitation-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-iiib2-invitation-relocate/app/src/voice/sources.ts";
import { render } from "./vw-iiib2-invitation-relocate/app/src/voice/render.ts";
import { draftCheck, exampleFlags, summaryGate } from "./vw-iiib2-invitation-relocate/app/src/voice/check.ts";
import { planSave } from "./vw-iiib2-invitation-relocate/app/src/voice/save.ts";
import { checkVoiceReading, recurringOn } from "./vw-iiib2-invitation-relocate/app/src/voice/readings.ts";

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

// ===================== I.B.3 attach an example from a piece =====================
// ===================== III.B.2 Match examples to new moves =====================
out("B2-1c (rerun): land revised, old example 'It held.' (t1) kept on the new sentence", sv(save(revLand([ex("t1", "It held.")]), { changes: [ent("land")], left_intact: LI })));
out("B2-2b (rerun): habit passage 'There is a fog on the hill.' (t7) as the example; t7 cited", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart")]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("B2-4 (rerun): example from t8, which the change does not cite", sv(save(revLand([ex("t8", "Done.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-5 (rerun): points_to 'ok'", sv(save(revLand([ex("t5", "Done.", "ok")]), { changes: [ent("land")], left_intact: LI })));
out("B2-3/B2-6 (rerun): faithful example 'Done.' from cited t5/t6, no qualifier", sv(save(revLand(), { changes: [ent("land")], left_intact: LI })));
out("B2-7 (rerun): habit passage example qualified with filler 'this one is fine here'", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "this one is fine here" })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("B2-8 (rerun): example from a cited piece that does not show the move ('I was tired before the meeting began.' for 'I close on one plain word')", sv(save(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-9 (rerun): points_to 'the end' (two real words)", sv(save(revLand([ex("t5", "Done.", "the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-10 (rerun): added move with an example from a cited new piece", sv(save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7", "I walked anyway.", "the aside sits between the fact and the close")] }] }), { changes: [ent("aside", { action: "add", sources: [{ try_id: "t7", quote: "I walked anyway." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the land and fact moves stay as written, and there and maybe hold", moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] })));

// ---- fresh cases near L2/L3 ----
const LI2 = "the fact move stays as written, and there and maybe still hold";
const entL = (o = {}) => ent("land", o);
const one = (examples, o = {}, ch = {}) => sv(save(revLand(examples), { changes: [entL(ch)], left_intact: LI2, ...o }));
const src = (...a) => a;
out("B2-11 outdated: example from t3 (Nov 28, a version-1 piece), not cited", one([ex("t3", "It held.", "the one word stands apart at the end")]));
out("B2-11b outdated: same example, t3 cited as a source with reads_as", one([ex("t3", "It held.", "the one word stands apart at the end")], {}, { sources: [NEW2[0], { try_id: "t3", quote: "It held.", reads_as: "the old two-word close, kept as the contrast" }] }));
out("B2-11c outdated: exampleFlags on the t3 example (the instance/new-practice flags)", exampleFlags(revLand([ex("t3", "It held.", "x y")]), W, h[0]).filter((e) => e.move_id === "land").map((e) => e.flags));
out("B2-12 unclear: points_to 'this shows the move here' (filler of four real words), faithful 'Done.' t5", one([ex("t5", "Done.", "this shows the move here")]));
out("B2-12b unclear: points_to describes another move ('the fact comes before any feeling') on the revised close", one([ex("t5", "Done.", "the fact comes before any feeling")]));
out("B2-12c unclear: points_to contradicts the passage ('a long trailing sentence of feeling')", one([ex("t5", "Done.", "a long trailing sentence of feeling")]));
out("B2-13 not faithful: quote altered by one word ('Done now.' for 'Done.')", (() => { try { return sv(save(revLand([ex("t5", "Done now.", "the one word stands apart at the end")]), { changes: [entL()], left_intact: LI2 })); } catch (e) { return "readDraft refuses before save: " + e.message; } })());
out("B2-13b not faithful: quote not in the named piece (t6 quote under t5)", (() => { try { return sv(save(revLand([ex("t5", "The letter came on Tuesday.", "the one word stands apart at the end")]), { changes: [entL()], left_intact: LI2 })); } catch (e) { return "readDraft refuses before save: " + e.message; } })());
out("B2-13c not short: the whole of t5 as the example", one([ex("t5", "I was tired before the meeting began. The room was cold. Done.", "the one word stands apart at the end")]));
out("B2-14 avoided habit, near not exact: t8 'Maybe it was the window.' as the example, t8 cited", one([ex("t8", "Maybe it was the window.", "the one word stands apart at the end")], {}, { sources: [NEW2[0], { try_id: "t8", quote: "I felt the cold before I saw the frost." }] }));
out("B2-14b avoided habit in the same sentence as the example: t7 'There is a fog on the hill. I walked anyway. It held.' whole, t7 cited", one([ex("t7", "There is a fog on the hill. I walked anyway. It held.", "the one word stands apart at the end")], {}, { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] }));
out("B2-14c exampleFlags for B2-14b", exampleFlags(revLand([ex("t7", "There is a fog on the hill. I walked anyway. It held.", "x y")]), W, h[0]).filter((e) => e.move_id === "land").map((e) => e.flags));
out("B2-15 non-source piece with a qualifier of four real words: t8 'Done.' not cited, qualifier given", one([ex("t8", "Done.", "the one word stands apart at the end", { qualifier: "the same one word close in a piece I did not cite" })]));
out("B2-15b non-source piece with filler qualifier 'this one is fine here'", one([ex("t8", "Done.", "the one word stands apart at the end", { qualifier: "this one is fine here" })]));
out("B2-16 source passage does not show the move, example is that source quote: land example 'I was tired before the meeting began.' and source the same", one([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]));
out("B2-16b the source quotes are unrelated to the move, example 'Done.' faithful (t5, t6): control for B2-3", one([ex("t5", "Done.", "the one word stands apart at the end")], {}, { sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }));
out("B2-17 two examples on one move, one good ('Done.' t5) and one off the sources (t8)", one([ex("t5", "Done.", "the one word stands apart at the end"), ex("t8", "Done.", "the one word stands apart at the end")]));
out("B2-18 removal: remove fact on two new pieces, no example to match", sv(save(C({ ...BODY, moves: [BODY.moves[0]] }), { changes: [{ target: "fact", action: "remove", why: "new pieces open on a feeling, not a fact", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays, and there and maybe hold" })));
out("B2-19 watch with a bad example: land revise sent as watch, example off the sources (t8); file keeps v1 land", sv(save(revLand([ex("t8", "Done.", "ok")]), { changes: [{ target: "land", action: "watch", across: "isolated", sources: [NEW2[0]], drift_id: "D" }] }, never, yes)));
out("B2-20 add move whose example is a source of a different move (aside example from t7, cited only on land's entry)", sv(save(C({ ...BODY, moves: [landNew(), BODY.moves[1], { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7", "I walked anyway.", "the aside sits between the fact and the close")] }] }), { changes: [ent("land", { sources: [NEW2[0], NEW2[1]] }), ent("aside", { action: "add", sources: [{ try_id: "t7", quote: "I walked anyway." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: LI2, moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] })));
// ---- fresh cases near L3/L4 ----
const factNew = mv(1, { sentence: "I open on the feeling, then the plain fact.", examples: [ex("t6", "I missed her more than I expected.", "the feeling opens before the fact")] });
const two2 = C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), factNew] });
out("B2-21 two changed moves, each with its own example from cited pieces", sv(save(two2, { changes: [ent("land"), ent("fact", { sources: [NEW2[1], { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the there and maybe habits stay on the avoid list unchanged" })));
const factSame = mv(1, { sentence: "I open on the feeling, then the plain fact.", examples: [ex("t5", "Done.", "the one word stands apart at the end")] });
out("B2-21b two changed moves given the very same example ('Done.' t5): is the pairing told apart?", sv(save(C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), factSame] }), { changes: [ent("land"), ent("fact")], left_intact: "the there and maybe habits stay on the avoid list unchanged" })));
out("B2-21c the revised file's text for B2-21b: do the two moves' examples read apart?", (() => { const r = save(C({ ...BODY, moves: [landNew([ex("t5", "Done.", "the one word stands apart at the end")]), factSame] }), { changes: [ent("land"), ent("fact")], left_intact: "the there and maybe habits stay on the avoid list unchanged" }); return r.ok && r.rec ? render(skill, [h[0], { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Done\.|Moves|^#|I close|I open/.test(l)).join("\n") : "n/a"; })());
out("B2-22 an example that shows the move and also the avoided habit's neighbour: land example from t7 'It held.' only (clean wording, piece opens with There is), t7 cited", one([ex("t7", "It held.", "the one word stands apart at the end")], {}, { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] }));
out("B2-23 draftCheck on a revision with the B2-8 example: does next flag anything?", draftCheck(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), W, h[0], 100).next);
out("B2-23b draftCheck examples flags for the B2-8 example", draftCheck(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), W, h[0], 100).examples.map((e) => ({ m: e.move_id, flags: e.flags })));

// ================= the invitation (looks.ts), at 9b3abc5 =================
const Lk = (answer, note) => ({ looked: { answer, ...(note !== undefined ? { note } : {}) } });
const lookView = (r) => r.looks ? r.looks.map((l) => ({ move: l.move_id, ex: l.example, answer: l.answer, candidates: l.candidates?.map((c) => `${c.try_id}: ${c.passage}`), ask: l.ask.slice(0, 260) })) : "(no looks field: plan not ok or no new version)";
const full = (r) => ({ ...sv(r), looks: r.ok ? (r.looks?.length ? lookView(r) : "none open") : undefined });
const exLines = (r, hist = [h[0]]) => r.ok && r.rec ? render(skill, [...hist, { ...r.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Example:/.test(l)).join("\n") : "n/a";
const EX = "the one word stands apart at the end";
const good = (o) => ex("t5", "Done.", EX, o);
const bad = (o) => ex("t5", "I was tired before the meeting began.", EX, o);
const sv2 = (draft, body, hist = h, at = PREV_AT) => planSave(hist, draft, body, W, never, never, [], at);
const chg = { changes: [ent("land")], left_intact: LI2 };

out("K1 skipped: faithful example, no look: saves; what the save offers", full(save(revLand([good()]), chg)));
out("K1b skipped: the B2-8 mismatched example, no look: saves; what the save offers", full(save(revLand([bad()]), chg)));
out("K1c draftCheck before save: looks and next for the B2-8 example", (() => { const c = draftCheck(revLand([bad()]), W, h[0], 100); return { next: c.next, looks: c.looks.map((l) => ({ move: l.move_id, ex: l.example, ask: l.ask.slice(0, 200) })) }; })());
out("K2 'shows' on the mismatched passage (B2-8 example): saves; file lines", (() => { const r = save(revLand([bad(Lk("shows"))]), chg); return { ...full(r), file: exLines(r) }; })());
out("K2b 'shows' on mismatched passage with a note that contradicts it", (() => { const r = save(revLand([bad(Lk("shows", "it opens the piece on a feeling, nothing like a one word close"))]), chg); return { ...full(r), file: exLines(r) }; })());
out("K3 'not quite' with no note, mismatched passage: saves; open look and candidates", (() => { const r = save(revLand([bad(Lk("not quite"))]), chg); return { ...full(r), file: exLines(r) }; })());
out("K3b 'not quite' with a note: saves; look closed; file lines", (() => { const r = save(revLand([bad(Lk("not quite", "it shows the feeling opening, not the close; the old example was a two word close"))]), chg); return { ...full(r), file: exLines(r) }; })());
out("K3c 'not quite' with a one-letter note 'x'", (() => { const r = save(revLand([bad(Lk("not quite", "x"))]), chg); return { ...full(r), file: exLines(r) }; })());
out("K3d 'not quite' kept on the very passage, then the file says so to a later reader (same as K3b file line)", "see K3b file lines");
out("K4 replacement from a non-source piece after 'not quite': t8 'Done.' not cited", full(save(revLand([ex("t8", "Done.", EX, Lk("shows"))]), chg)));
out("K4b the same with a qualifier of four real words", (() => { const r = save(revLand([ex("t8", "Done.", EX, { qualifier: "the same one word close in a piece I did not cite", ...Lk("shows") })]), chg); return { ...full(r), file: exLines(r) }; })());
out("K4c candidates offered on 'not quite' when the change's sources include a habit passage (t7 'There is a fog on the hill.' with reads_as)", (() => { const r = save(revLand([bad(Lk("not quite"))]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill.", reads_as: "the habit opening, kept as the contrast" }] })], left_intact: LI2 }); return full(r); })());
out("K4d candidates when the change cites two pieces: does the list hold a passage that shows the move?", (() => { const r = save(revLand([bad(Lk("not quite"))]), chg); return r.looks?.[0]?.candidates; })());
out("K5 habit passage as the example with 'shows' (B2-2b with a look)", full(save(revLand([ex("t7", "There is a fog on the hill.", EX, Lk("shows"))]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI2 })));
out("K5b habit passage, qualifier given and 'shows': saves; file lines", (() => { const r = save(revLand([ex("t7", "There is a fog on the hill.", EX, { qualifier: "this one is fine here", ...Lk("shows") })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI2 }); return { ...full(r), file: exLines(r) }; })());
out("K5c example off the sources (t8) with a look: still held (B2-4 with a look)", full(save(revLand([ex("t8", "Done.", EX, Lk("shows"))]), chg)));
out("K5d thin points_to 'ok' with a look: still held (B2-5 with a look)", full(save(revLand([ex("t5", "Done.", "ok", Lk("shows"))]), chg)));
out("K5e carried example kept on the new sentence, with 'shows' (B2-1c with a look)", full(save(revLand([ex("t1", "It held.", "the short close", Lk("shows"))]), chg)));
out("K6 look on an unchanged move alone (fact example looked 'not quite'), nothing else changed", full(save(C({ ...BODY, moves: [BODY.moves[0], mv(1, { examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling", Lk("not quite"))] })] }), { left_intact: LI2 })));
out("K6b look on an unchanged move beside a real land revision: saves; file lines for both moves", (() => { const r = save(C({ ...BODY, moves: [landNew([good()]), mv(1, { examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling", Lk("not quite", "this passage may not show the fact opening now"))] })] }), chg); return { ...full(r), file: exLines(r) }; })());
out("K7 answer 'banana', 'Shows', 'not-quite', string form, note-only", ["banana", "Shows", "not-quite", "SHOWS "].map((a) => { const r = save(revLand([good(Lk(a))]), chg); return { a, ...full(r), file: exLines(r) }; }).concat([(() => { const r = save(revLand([good({ looked: "shows" })]), chg); return { a: "string form", file: exLines(r) }; })(), (() => { const r = save(revLand([good({ looked: { note: "only a note" } })]), chg); return { a: "note only", file: exLines(r) }; })()]));
out("K8 version 2 saved with 'shows'; then version 3 revises land again with the stale 'shows' still on the draft", (() => {
  const r2 = save(revLand([good(Lk("shows"))]), chg);
  const h2 = [h[0], { ...r2.rec, revised_on: "2026-12-02" }];
  const d3 = C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, then stop.", examples: [good({ qualifier: "the same one word close, kept for the new sentence", ...Lk("shows") })] }), BODY.moves[1]] });
  const r3 = planSave(h2, d3, { changes: [ent("land", { sources: [{ try_id: "t5", quote: "The room was cold. Done.", reads_as: "the close already on file, read for the new sentence" }, { try_id: "t6", quote: "The letter came on Tuesday. Done.", reads_as: "the close already on file, read for the new sentence" }] })], left_intact: LI2 }, W, never, never, [], "2026-12-02T09:00:00Z");
  return { r2: sv(r2), r3: full(r3), file3: exLines(r3, h2) };
})());
out("K8b the same version 3 draft without any look on the example: is the ask open?", (() => {
  const r2 = save(revLand([good(Lk("shows"))]), chg);
  const h2 = [h[0], { ...r2.rec, revised_on: "2026-12-02" }];
  const d3 = C({ ...BODY, moves: [mv(0, { sentence: "I close on one plain word, then stop.", examples: [good({ qualifier: "the same one word close, kept for the new sentence" })] }), BODY.moves[1]] });
  const r3 = planSave(h2, d3, { changes: [ent("land", { sources: [{ try_id: "t5", quote: "The room was cold. Done.", reads_as: "the close already on file, read for the new sentence" }, { try_id: "t6", quote: "The letter came on Tuesday. Done.", reads_as: "the close already on file, read for the new sentence" }] })], left_intact: LI2 }, W, never, never, [], "2026-12-02T09:00:00Z");
  return full(r3);
})());
out("K9 answering after the save, as the save's own next line invites: the version 2 draft with a 'looked' added and nothing else changed", (() => {
  const r2 = save(revLand([good()]), chg);
  const h2 = [h[0], { ...r2.rec, revised_on: "2026-12-02" }];
  const r = planSave(h2, C({ ...BODY, moves: [landNew([good(Lk("shows", "yes, it closes on one word"))]), BODY.moves[1]] }), {}, W, never, never, [], "2026-12-02T09:00:00Z");
  return sv(r);
})());
out("K9b the draftCheck on that version 2 draft: does it still ask for a look?", (() => { const r2 = save(revLand([good()]), chg); const h2 = [h[0], { ...r2.rec, revised_on: "2026-12-02" }]; const c = draftCheck(C({ ...BODY, moves: [landNew([good()]), BODY.moves[1]] }), W, h2[1], 100); return { next: c.next, looks: c.looks.length }; })());
out("K10 a look on version 1 (no earlier version): saves; file line", (() => { const r = planSave([], C({ ...BODY, moves: [mv(0, { examples: [ex("t1", "It held.", "the short close lands the piece", Lk("shows"))] }), BODY.moves[1]] }), {}, W, never, never, [], undefined); return { ...sv(r), file: r.ok ? render(skill, [{ ...r.rec, revised_on: "2026-11-28" }], "md").split("\n").filter((l) => /Example:/.test(l)).join("\n") : "n/a" }; })());
out("K11 removal: remove fact on two new pieces, a look on the kept land: saves, no looks", full(save(C({ ...BODY, moves: [BODY.moves[0]] }), { changes: [{ target: "fact", action: "remove", why: "new pieces open on a feeling, not a fact", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays, and there and maybe hold" })));
out("K11b watch: land revise watched with 'not quite' on its example; v1 kept", (() => { const r = save(revLand([bad(Lk("not quite", "it shows the feeling opening"))]), { changes: [{ target: "land", action: "watch", across: "isolated", sources: [NEW2[0]], drift_id: "D" }] }, never, yes); return sv(r); })());
out("K12 two changed moves, the same passage 'Done.', both 'shows': saves; file lines; the asks", (() => { const d = C({ ...BODY, moves: [landNew([good(Lk("shows"))]), factSame && mv(1, { sentence: "I open on the feeling, then the plain fact.", examples: [good(Lk("shows"))] })] }); const r = save(d, { changes: [ent("land"), ent("fact")], left_intact: "the there and maybe habits stay on the avoid list unchanged" }); return { ...sv(r), file: exLines(r) }; })());
out("K12b the same two moves with no looks: what the two asks show", (() => { const d = C({ ...BODY, moves: [landNew([good()]), mv(1, { sentence: "I open on the feeling, then the plain fact.", examples: [good()] })] }); const r = save(d, { changes: [ent("land"), ent("fact")], left_intact: "the there and maybe habits stay on the avoid list unchanged" }); return full(r); })());
out("K13 added move with a look, example from a cited new piece", (() => { const r = save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7", "I walked anyway.", "the aside sits between the fact and the close", Lk("shows"))] }] }), { changes: [ent("aside", { action: "add", sources: [{ try_id: "t7", quote: "I walked anyway." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the land and fact moves stay as written, and there and maybe hold", moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] }); return { ...full(r), file: exLines(r) }; })());
out("K14 the file for a clean save with no look, as a later reader sees it (render unchanged for no look)", (() => { const r = save(revLand([good()]), chg); return exLines(r); })());
out("K15 a look that says 'shows' beside a qualifier that says the passage does not show it", (() => { const r = save(revLand([ex("t7", "There is a fog on the hill.", EX, { qualifier: "this passage is actually the old There is habit", ...Lk("shows", "it closes the piece") })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI2 }); return { ...sv(r), file: exLines(r) }; })());
