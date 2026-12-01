// Locate 02-02-C run 1, Locator 1: own cases for I.C.1, I.C.2, I.C.3.
// Imports app/src/voice read-only and writes nothing under app/. Fixture: app/test/voice.test.ts lines 20-68, with additions where a case says so.
import { readDraft } from "../../app/src/voice/content.ts";
import { buildSources } from "../../app/src/voice/sources.ts";
import { draftCheck } from "../../app/src/voice/check.ts";
import { planSave } from "../../app/src/voice/save.ts";
import { render } from "../../app/src/voice/render.ts";
import { driftView } from "../../app/src/voice/drift.ts";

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
const skill = { name: "plain", format: "md" };
const read = (b) => readDraft(W, b);
const chk = (b) => { const r = read(b); if (!r.ok) return { refused: r.missed }; return draftCheck(r.content, W, null, 100); };
const file = (b) => { const r = read(b); return r.ok ? render(skill, [{ version: 1, revised_on: "2026-11-30", content: r.content, changes: [], left_out: [], left_intact: null }], "md") : "REFUSED " + r.missed.join(" | "); };
const save1 = (b) => { const r = read(b); if (!r.ok) return { refused: r.missed }; const p = planSave([], r.content, {}, W, () => false, () => false); return p.ok ? { saved: `version ${p.rec.version}` } : p; };
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);
const fileLines = (b, re) => file(b).split("\n").filter((l) => re.test(l)).join("\n");

// ---------- I.C.1 ----------
out("1a sources: old habits (default claims) and the rest", { habits: W.sources.habits.map((c) => `${c.id} ${c.pattern}`), chosen: W.sources.chosen.map((c) => c.id), not_chosen: W.sources.not_chosen.map((c) => `${c.id} ${c.kind}`) });
out("1b avoid citing a taste claim (cl), an unclear claim (co2), an earlier claim (co): refused", [
  read({ avoid: [{ ...aThere, claim_ids: ["cl"] }] }).missed,
  read({ avoid: [{ ...aThere, claim_ids: ["co2"] }] }).missed,
  read({ avoid: [{ ...aThere, claim_ids: ["co"] }] }).missed,
]);
out("1c said not in the claim: refused", read({ avoid: [{ ...aThere, effect: { said: "it bores readers", as_pitfall: "The reader leaves." } }] }).missed);
out("1d said in the claim: file shows said beside the pitfall", fileLines(BODY, /There is|What I said|The pitfall/));
out("1e one-word said ('room') and two-letter said ('it') pass word for word", [read({ avoid: [{ ...aThere, effect: { said: "room", as_pitfall: "The reader waits." } }] }).ok, read({ avoid: [{ ...aThere, effect: { said: "it", as_pitfall: "The reader waits." } }] }).ok]);
const onlyThere = { ...BODY, avoid: [aThere], pitfall_patterns: [] };
const c1f = chk(onlyThere);
out("1f named old habit cm (maybe softening) left out of avoid: check and save", { standalone_steer_away_from: c1f.standalone.steer_away_from, avoid_view: c1f.avoid, any_line_naming_cm: JSON.stringify(c1f).includes("cm") || JSON.stringify(c1f).includes("maybe softening"), next: c1f.next, save: save1(onlyThere) });
const merged = { ...BODY, avoid: [{ ...aThere, claim_ids: ["ct", "cm"] }], pitfall_patterns: [] };
const c1g = chk(merged);
out("1g one avoid item citing ct and cm with the effect said only from ct", { ok: read(merged).ok, next: c1g.next, file: fileLines(merged, /There is|What I said|The pitfall/) });

// ---------- I.C.2 ----------
out("2a pitfalls listed by name in the file", fileLines(BODY, /^- .*\[(there|maybe)\]$/));
out("2b shows_as quote not in the try: refused", read({ avoid: [{ ...aThere, shows_as: [{ try_id: "t2", quote: "There is a crack in the mug." }] }] }).missed);
const noShows = { ...BODY, avoid: [{ ...aThere, shows_as: [] }, aMaybe], pitfall_patterns: [] };
const c2c = chk(noShows);
out("2c avoid item with no shows_as: stored, check silent", { ok: read(noShows).ok, standalone: c2c.standalone, unclear: c2c.unclear, next: c2c.next, file: fileLines(noShows, /There is|Shows as|Steer clear/) });
const wrongShows = { ...BODY, avoid: [{ ...aThere, shows_as: [{ try_id: "t1", quote: "It held." }] }, aMaybe], pitfall_patterns: [] };
const c2d = chk(wrongShows);
out("2d shows_as for There is quoting 'It held.' (the land move's own instance)", { ok: read(wrongShows).ok, land_example_flags: c2d.examples.find((e) => e.move_id === "land").flags, next: c2d.next, drift_marks_t5: driftView(read(wrongShows).content, 1, [P[4]], W).pieces[0].marks });
const c2e = chk(BODY);
out("2e shares_pieces_with when both shows_as sit in t2 (right side)", c2e.avoid);
const apart = { ...BODY, avoid: [aThere, { ...aMaybe, shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }] }], pitfall_patterns: [] };
out("2f shows_as in different pieces (t2, t4) although both habits' claim instances sit in t2 and t4", chk(apart).avoid);
const fakeTogether = { ...BODY, avoid: [aThere, { ...aMaybe, shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }] }], pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They always come in the same piece.", steer: "Cut both." }] };
const c2g = chk(fakeTogether);
out("2g pattern says 'same piece' while shares_pieces_with is empty", { ok: read(fakeTogether).ok, avoid: c2g.avoid, next: c2g.next });
out("2h one pitfall that recurs (there in t2 and t4) written as a pattern", read({ ...BODY, avoid: [{ ...aThere, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }, { try_id: "t4", quote: "There is a dog asleep on the step." }] }, aMaybe], pitfall_patterns: [{ avoid_ids: ["there"], how_they_pull: "When it recurs piece after piece, every piece starts by waiting.", steer: "Check each opening." }] }).missed);
const sharedNoPattern = { ...BODY, pitfall_patterns: [] };
out("2i two pitfalls share t2 and no pattern is written: next move", { shares: chk(sharedNoPattern).avoid.map((a) => a.shares_pieces_with), next: chk(sharedNoPattern).next });

// ---------- I.C.3 ----------
const exThere = { ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], examples: [{ ...ex("t2", "The tea went cold while I read.", "a plain fact"), qualifier: "t2 is not one of the pattern's pieces; this sentence is the plain fact, not the There is opening" }] }], pitfall_patterns: [] };
const c3a = chk(exThere);
out("3a fact example from t2 (a There is piece): lookalike candidate and ask", { candidates: c3a.lookalike_candidates, next: c3a.next });
const goodLook = { ...exThere, lookalikes: [{ move_id: "fact", avoid_id: "there", move_quote: { try_id: "t1", quote: "The kettle boiled at six." }, habit_quote: { try_id: "t2", quote: "There is a crack in the cup." }, boundary: "The move starts on a thing that happens; the habit starts by saying a thing exists." }] };
out("3b lookalike with move and habit quotes the right way round: file", { ok: read(goodLook).ok, next: chk(goodLook).next, file: fileLines(goodLook, /Lookalikes|The move:|The habit:|exists/) });
const swapped = { ...exThere, lookalikes: [{ move_id: "fact", avoid_id: "there", move_quote: { try_id: "t2", quote: "There is a crack in the cup." }, habit_quote: { try_id: "t1", quote: "The kettle boiled at six." }, boundary: "The move starts on a thing that happens; the habit starts by saying a thing exists." }] };
const c3c = chk(swapped);
out("3c swapped quotes: the habit's own instance as move_quote, the move's instance as habit_quote", { ok: read(swapped).ok, any_flag_on_lookalike: JSON.stringify(c3c).includes("lookalikes["), next: c3c.next, file: fileLines(swapped, /The move:|The habit:/) });
const ambHabit = { ...goodLook, ambiguous: [{ passage: { try_id: "t2", quote: "Maybe it was always there." }, features: ["a plain sentence about the cup"], traced_to: "fact", boundary: "A plain sentence is the move." }] };
const c3d = chk(ambHabit);
out("3d ambiguous passage that is exactly an instance of the maybe habit, traced to the fact move", { ok: read(ambHabit).ok, any_line_on_ambiguous: JSON.stringify(c3d).includes("ambiguous["), next: c3d.next, file: fileLines(ambHabit, /Maybe it was always there/) });
const ambFeat = { ...goodLook, ambiguous: [{ passage: { try_id: "t1", quote: "The kettle boiled at six." }, features: ["opens with There is"], traced_to: "there", boundary: "Any opening is the habit." }] };
out("3e ambiguous passage whose listed feature is not in it ('opens with There is' on 'The kettle boiled at six.'), traced to the habit", { ok: read(ambFeat).ok, next: chk(ambFeat).next });
const twoPairs = { ...BODY, moves: [{ ...BODY.moves[0], examples: [{ ...ex("t2", "Enough.", "a one-word close lands it"), qualifier: "a short close in a There is piece" }] }, { ...BODY.moves[1], examples: exThere.moves[1].examples }], pitfall_patterns: [], lookalikes: goodLook.lookalikes };
const c3f = chk(twoPairs);
out("3f candidates beyond the first pair once one lookalike is written", { candidates: c3f.lookalike_candidates.map((l) => `${l.move_id}/${l.avoid_id}`), written: ["fact/there"], next: c3f.next });
const amb2 = { ...goodLook, ambiguous: [{ passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, features: ["opens with There is", "names a thing that exists"], traced_to: "there", boundary: "Opening on a thing that exists, not a thing that happens, is the habit." }] };
out("3g ambiguous passage traced to the habit it shows (right side)", { ok: read(amb2).ok, file: fileLines(amb2, /dog asleep/) });
