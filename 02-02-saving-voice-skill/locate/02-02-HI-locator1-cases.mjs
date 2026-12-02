// Locate 02-02-HI, Locator 1: III.B.1, III.B.2, III.B.3, III.C.1, III.C.2, III.C.3 at 1a4c98b.
// Imports the clone's app/src/voice read-only (./vw-hi-relocate/app/src/voice). Writes nothing under app/.
import { readDraft } from "./vw-hi-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-hi-relocate/app/src/voice/sources.ts";
import { render, versionLine } from "./vw-hi-relocate/app/src/voice/render.ts";
import { draftCheck, exampleFlags } from "./vw-hi-relocate/app/src/voice/check.ts";
import { planSave, diffContent } from "./vw-hi-relocate/app/src/voice/save.ts";
import { checkVoiceReading, recurringOn } from "./vw-hi-relocate/app/src/voice/readings.ts";
import { filenameMisses } from "./vw-hi-relocate/app/src/voice/naming.ts";
import * as Q from "./vw-hi-relocate/app/src/voice/invites.ts";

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
  ],
  pieces: ["t1", "t2", "t3", "t4"].flatMap((t, i) => [{ lookback_id: "L1", label: `P${i + 1}`, try_id: t }]),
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
    { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held.", "the short close lands the piece")] },
    { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling")] },
  ],
  avoid: [
    { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." },
    { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut the Maybe sentence." },
  ],
  pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut both." }],
};
const C = (b) => { const r = readDraft(W, b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const V1 = () => ({ version: 1, revised_on: "2026-11-30", content: C(BODY), changes: [], left_out: [], left_intact: null });
const never = () => false;
const skill = { name: "plain landing", format: "md" };
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);
const sv = (r) => r.ok ? { ok: true, version: r.rec ? r.rec.version : "no new version (watch only)", changes: r.rec?.changes.map((c) => `${c.action} ${c.target} ${c.kind} ${c.across}`) } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks?.map((a) => a.ask), ask: r.ask };
const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
const ent = (target, o = {}) => ({ target, action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "two pieces", sources: two, ...o });
const mv = (i, o) => ({ ...BODY.moves[i], ...o });
const h = [V1()];
const reviseBoth = C({ ...BODY, moves: [mv(0, { sentence: "I end on three words or fewer." }), mv(1, { sentence: "I open on the fact, unless the feeling is the news." })] });

// ================= III.B.1 Revise changed moves only =================
out("B1-0 baseline: two pieces, both moves revised, left_intact given: saves (control)", sv(planSave(h, reviseBoth, { changes: [ent("land"), ent("fact")], left_intact: "the avoid items stay" }, W, never, never)));
const dropFact = C({ ...BODY, moves: [BODY.moves[0]] });
out("B1-1 REMOVE a move on ONE piece, across isolated: the one-piece ask is skipped for remove (save.ts 137)", sv(planSave(h, dropFact, { changes: [{ target: "fact", action: "remove", why: "I stopped opening on a fact", kind: "growth", across: "isolated", across_line: "one piece", sources: [two[0]] }], left_intact: "land stays" }, W, never, never)));
out("B1-1b the same one piece as a REVISE of fact: asked (control)", sv(planSave(h, C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: "I open on the fact, unless the feeling is the news." })] }), { changes: [ent("fact", { across: "isolated", sources: [two[0]] })], left_intact: "land stays" }, W, never, never)));
const dropMaybe = C({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] });
out("B1-1c REMOVE an old-habit avoid item on one piece, isolated: saves; pitfall_patterns dropped with it, listed nowhere", sv(planSave(h, dropMaybe, { changes: [{ target: "maybe", action: "remove", why: "it did not return", kind: "old habit", across: "isolated", across_line: "one piece", sources: [two[0]] }], left_intact: "moves stay" }, W, never, never)));
out("B1-2 recurring sources from the two pieces that BUILT version 1 (t1 and t3, written before the version): saves as recurring", sv(planSave(h, reviseBoth, { changes: [ent("land", { sources: [{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }] }), ent("fact", { sources: [{ try_id: "t1", quote: "The kettle boiled at six." }, { try_id: "t3", quote: "The bus was late again." }] })], left_intact: "avoid items stay" }, W, never, never)));
out("B1-3 recurring sources that do not touch the move at all (room was cold; letter came on Tuesday) for 'land': saves", sv(planSave(h, reviseBoth, { changes: [ent("land", { sources: [{ try_id: "t5", quote: "The room was cold." }, { try_id: "t6", quote: "The letter came on Tuesday." }] }), ent("fact")], left_intact: "avoid items stay" }, W, never, never)));
out("B1-4 summary rewritten with NO changes entry and no left_intact (only 'other parts' differ): saves version 2", sv(planSave(h, C({ ...BODY, summary: "A loud, hedged voice." }), {}, W, never, never)));
const sumOnly = planSave(h, C({ ...BODY, summary: "A loud, hedged voice." }), {}, W, never, never);
if (sumOnly.ok) { const rec = { ...sumOnly.rec, revised_on: "2026-12-02" }; const f = render(skill, [...h, rec], "md"); out("B1-4b version 2 What changed section (md)", f.slice(f.indexOf("## What changed"))); out("B1-4c diff names it", (({ kept, changed, other_parts_changed }) => ({ other_parts_changed, changed }))(diffContent(h[0].content, rec.content))); }
out("B1-5 summary AND use_when AND the pitfall pattern rewritten beside one listed move revise: only the move is listed", (() => { const d = C({ ...BODY, summary: "A different voice altogether.", use_when: [{ work: "loud rooms", cue: "a crowd" }], pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "Different pull.", steer: "Different steer." }], moves: [mv(0, { sentence: "I end on three words or fewer." }), BODY.moves[1]] }); const r = planSave(h, d, { changes: [ent("land")], left_intact: "fact stays" }, W, never, never); return { ...sv(r), other_parts_changed: r.ok ? diffContent(h[0].content, r.rec.content).other_parts_changed : null }; })());
out("B1-6 kind 'old habit' and kind 'drift' on a revise are stored like growth", sv(planSave(h, reviseBoth, { changes: [ent("land", { kind: "old habit" }), ent("fact", { kind: "drift" })], left_intact: "avoid stays" }, W, never, never)));
out("B1-7 a revision with the same draft: refused", sv(planSave(h, C(BODY), { changes: [], left_intact: "x" }, W, never, never)));
out("B1-8 watch only: no new version, content held at version-n form", sv(planSave(h, reviseBoth, { changes: [ent("land", { action: "watch", drift_id: "D", across: "isolated", sources: [two[0]] }), ent("fact", { action: "watch", drift_id: "D", across: "isolated", sources: [two[0]] })] }, W, never, (d) => d === "D")));

// ================= III.B.2 Match examples to new moves =================
const revSent = "I open on the fact, unless the feeling is the news.";
const carried = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent })] });
const carriedCheck = draftCheck(carried, W, h[0], 100);
out("B2-1 revised sentence, OLD example kept: check flags it", carriedCheck.examples.find((e) => e.move_id === "fact").flags);
out("B2-1b ... and the check's next", carriedCheck.next);
out("B2-1c ... the save of that revision (not held on the carried example)", sv(planSave(h, carried, { changes: [ent("fact")], left_intact: "land and avoid stay" }, W, never, never)));
const habitEx = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent, examples: [ex("t2", "There is a crack in the cup.", "the fact opens")] })] });
out("B2-2 revised move's example is the habit's passage: flags", draftCheck(habitEx, W, h[0], 100).examples.find((e) => e.move_id === "fact").flags);
out("B2-2b ... the save of it (not held)", sv(planSave(h, habitEx, { changes: [ent("fact")], left_intact: "land and avoid stay" }, W, never, never)));
const newEx = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent, examples: [ex("t6", "I missed her more than I expected.", "the feeling is the news, so it opens")] })] });
out("B2-3 revised move's example from a NEW piece the change cites (t6): flags", draftCheck(newEx, W, h[0], 100).examples.find((e) => e.move_id === "fact").flags);
out("B2-3b ... check next for that clean-intent revision", draftCheck(newEx, W, h[0], 100).next);
const unrelatedEx = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent, examples: [ex("t3", "I was glad of the quiet.", "the feeling is the news, so it opens")] })] });
out("B2-4 revised move's example comes from a piece the change does NOT cite (t3), and the quote is not the move: save runs", sv(planSave(h, unrelatedEx, { changes: [ent("fact")], left_intact: "land and avoid stay" }, W, never, never)));
const thinPts = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent, examples: [ex("t6", "I missed her more than I expected.", "ok")] })] });
out("B2-5 points_to 'ok' on the new example: check names it unclear (standalone), save", { standalone: draftCheck(thinPts, W, h[0], 100).standalone.moves_with_examples, unclear: draftCheck(thinPts, W, h[0], 100).unclear.map((u) => u.entry + ": " + u.why), save: sv(planSave(h, thinPts, { changes: [ent("fact")], left_intact: "land and avoid stay" }, W, never, never)) });
const qualified = C({ ...BODY, moves: [BODY.moves[0], mv(1, { sentence: revSent, examples: [{ ...ex("t6", "I missed her more than I expected.", "the feeling is the news, so it opens"), qualifier: "from a letter piece; shows the feeling-first branch only" }] })] });
out("B2-6 same with a qualifier: check next", draftCheck(qualified, W, h[0], 100).next);

// ================= III.B.3 Save in place =================
const rec2 = (() => { const r = planSave(h, reviseBoth, { changes: [ent("land"), ent("fact")], left_intact: "avoid items stay" }, W, never, never); return { ...r.rec, revised_on: "2026-12-02" }; })();
const h2 = [...h, rec2];
const rctx = (over = {}) => ({ w: W, h: h2, filename: "voice-plain-landing/SKILL.md", folder: "~/notes/skills", session_id: "s2", versionSessions: new Map([[1, "s1"], [2, "s2"]]), versionTimes: new Map(), hashes: [], drift: null, others: [], ...over });
const vr = (b, c = rctx()) => { const r = checkVoiceReading(b, c); return r.ok ? { ok: true, found: r.found, parts: r.parts } : { ok: false, message: r.message, missed: r.missed }; };
out("B3-1 verify v2: landed for each listed change and kept_read_as_before", vr({ kind: "verify", version: 2, landed: [{ target: "land", landed: true }, { target: "fact", landed: true }], kept_read_as_before: true }));
out("B3-2 verify missing landed for one listed change", vr({ kind: "verify", version: 2, landed: [{ target: "land", landed: true }], kept_read_as_before: true }));
out("B3-3 verify with landed:true for a target that is not in the version, and a made-up one", vr({ kind: "verify", version: 2, landed: [{ target: "land", landed: true }, { target: "fact", landed: true }, { target: "nope", landed: true }], kept_read_as_before: true }).ok);
// version 3: summary rewritten, no changes listed; verify v3
const r3 = planSave(h2, C({ ...BODY, moves: reviseBoth.moves.map((m) => ({ id: m.id, sentence: m.sentence, claim_ids: m.claim_ids, examples: m.examples })), summary: "A loud, hedged voice." }), {}, W, never, never);
out("B3-4 v3: summary only; planSave", sv(r3));
if (r3.ok) {
  const h3 = [...h2, { ...r3.rec, revised_on: "2026-12-03" }];
  out("B3-4b verify v3, kept_read_as_before true: accepted; found lists", vr({ kind: "verify", version: 3, landed: [], kept_read_as_before: true }, rctx({ h: h3, versionSessions: new Map([[1, "s1"], [2, "s2"], [3, "s2"]]) })));
}
out("B3-5 check reading for the v2 hash from a DIFFERENT path than the home folder", vr({ kind: "check", path: "C:/Users/x/Downloads/copy-of-skill.md", sha256: "a".repeat(64), version_line: versionLine(rec2), call: "lasts", evidence: "I opened it" }, rctx({ hashes: [{ version: 2, format: "md", as: "as rendered", sha: "a".repeat(64), session_id: "s2" }] })));
out("B3-6 a second voice skill with the same name and a different filename: naming check", filenameMisses("plain landing", "voice-plain-landing-v2/SKILL.md", "md", ["voice-plain-landing/SKILL.md"]));
out("B3-7 same filename: refused", filenameMisses("plain landing", "voice-plain-landing/SKILL.md", "md", ["voice-plain-landing/SKILL.md"]));

// ================= III.C.1 / III.C.2 / III.C.3 =================
const f2 = render(skill, h2, "md");
out("C-1 What changed section of version 2 (md): ids, why, kind, across, sources; no before or after wording", f2.slice(f2.indexOf("## What changed")));
const removed = planSave(h, dropFact, { changes: [{ target: "fact", action: "remove", why: "I stopped opening on a fact", kind: "growth", across: "recurring", across_line: "two pieces now open on the feeling", sources: two }], left_intact: "land stays" }, W, never, never);
if (removed.ok) { const f = render(skill, [...h, { ...removed.rec, revised_on: "2026-12-02" }], "md"); out("C-2 after REMOVING move fact: the file's text of the removed move", { sentenceStillInFile: f.includes("plain fact before any feeling"), changedSection: f.slice(f.indexOf("## What changed")) }); }
out("C-3 thin why/across_line/left_intact ('x', 'x', 'x'): saves", sv(planSave(h, reviseBoth, { changes: [ent("land", { why: "x", across_line: "x" }), ent("fact", { why: "x", across_line: "x" })], left_intact: "x" }, W, never, never)));
out("C-4 a revise labelled growth whose two sources are the HABIT's passages (t2, t4 'There is ...'): saves as growth", sv(planSave(h, reviseBoth, { changes: [ent("land", { sources: [{ try_id: "t2", quote: "There is a crack in the cup." }, { try_id: "t4", quote: "There is a dog asleep on the step." }] }), ent("fact")], left_intact: "avoid items stay" }, W, never, never)));
out("C-5 left_intact that names nothing about the avoid items or the unchanged parts ('fine'): saves", sv(planSave(h, C({ ...BODY, moves: [mv(0, { sentence: "I end on three words or fewer." }), BODY.moves[1]] }), { changes: [ent("land")], left_intact: "fine" }, W, never, never)));
out("C-6 sources quote text that is not in the named piece: refused (control)", (() => { const r = planSave(h, reviseBoth, { changes: [ent("land", { sources: [{ try_id: "t5", quote: "no such line" }, two[1]] }), ent("fact")], left_intact: "x" }, W, never, never); return sv(r); })());
out("C-7 a change entry with kind 'watch' action and no sources (control for sources need)", sv(planSave(h, reviseBoth, { changes: [ent("land", { sources: [] }), ent("fact")], left_intact: "x" }, W, never, never)));
out("C-8 recurringOn: a compare reading calling 'fact' altered/isolated does not make it recurring; planSave never consults that reading when two pieces are cited", {
  recurringOn_isolatedReading: recurringOn([{ kind: "compare", parts: JSON.stringify({ moves: [{ id: "fact", pattern: "isolated" }], avoid: [] }) }], "fact"),
  recurringOn_recurringReading: recurringOn([{ kind: "compare", parts: JSON.stringify({ moves: [{ id: "fact", pattern: "recurring" }], avoid: [] }) }], "fact"),
  save_with_two_pieces_despite_isolated_reading: sv(planSave(h, reviseBoth, { changes: [ent("land"), ent("fact", { drift_id: "D" })], left_intact: "x" }, W, (d, t) => false, (d) => d === "D")),
});
