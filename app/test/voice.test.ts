// Checks for 02-02 Saving voice skill: render determinism and hashes, the selection audit, every guard,
// the filename check, the shorthand list, the judging-word check on every workshop line, and timing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { judgingWord } from "../src/feedback/words.ts";
import { CAPS } from "../src/caps.ts";
import { readDraft, type Content, type TryRow, type World } from "../src/voice/content.ts";
import { buildSources, type SourceRows } from "../src/voice/sources.ts";
import { render, sha256, variants, versionLine, wordCount, type VersionRec } from "../src/voice/render.ts";
import { draftCheck, fileCount, lengthSplit, saveLengthGate, sentenceShape, TRIM_FROM_WORDS } from "../src/voice/check.ts";
import { planSave, diffContent } from "../src/voice/save.ts";
import { checkVoiceReading, recurringOn, type RCtx } from "../src/voice/readings.ts";
import { driftView } from "../src/voice/drift.ts";
import { filenameMisses } from "../src/voice/naming.ts";
import { shorthandIn } from "../src/voice/shorthand.ts";
import { NUDGE_WRITE, nudgeDrift } from "../src/voice/nudge.ts";
import { ARRIVAL } from "../src/instructions.ts";
import * as Q from "../src/voice/invites.ts";

const at = (n: number) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
const T = (id: string, text: string, n: number, session = "s1"): TryRow => ({ id, text, created_at: at(n), session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", 1),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", 2),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", 3),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", 4),
  T("t5", "I was tired before the meeting began. The room was cold. It held.", 20, "s2"),
  T("t6", "I missed her more than I expected. The letter came on Tuesday. Done.", 21, "s2"),
];
const claimRow = (id: string, pattern_id: string, kind: string, n: number, interpretation: string) => ({ id, pattern_id, kind, function: null, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: at(n) });
const rows: SourceRows = {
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
  marks: [{ try_id: "t1", what_tried: "plain", why_back: "it sounds like me", own_lines: JSON.stringify(["It held."]) }],
  strategies: [{ look_id: "K", parts: JSON.stringify({ recurs: [{ strategy: "facts low, tone on top" }] }) }],
};
const tries = new Map(P.map((t) => [t.id, t]));
const W: World = { tries, sources: buildSources(rows, tries) };
const ex = (try_id: string, quote: string, points_to = "it shows the move") => ({ try_id, quote, points_to });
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
const content = (b: Record<string, unknown> = BODY): Content => {
  const r = readDraft(W, b);
  assert.ok(r.ok, JSON.stringify(!r.ok && r.missed));
  return r.content;
};
const v1 = (): VersionRec => ({ version: 1, revised_on: "2026-11-30", content: content(), changes: [], left_out: [], left_intact: null });
const never = () => false;

test("sources: taste is chosen, default is an old habit, and the latest claim per pattern name stands", () => {
  assert.deepEqual(W.sources.chosen.map((c) => c.id), ["cl", "cf"]);
  assert.deepEqual(W.sources.habits.map((c) => c.id), ["ct", "cm"]);
  assert.deepEqual(W.sources.not_chosen.map((c) => c.id), ["co2"]);
  assert.equal(W.sources.overridden[0].stands.id, "co2");
  assert.equal(W.sources.overridden[0].earlier[0].id, "co");
  assert.equal(W.sources.chosen[0].instances[0].try_id, "t1");
  assert.equal(W.sources.context.strategies[0].strategy, "facts low, tone on top");
});

test("guards on the draft: default, earlier, and mixture claims stay out of moves; only default claims go in avoid; said is the agent's own words", () => {
  const miss = (b: Record<string, unknown>) => {
    const r = readDraft(W, b);
    assert.equal(r.ok, false);
    return (r as { missed: string[] }).missed.join(" | ");
  };
  assert.match(miss({ moves: [{ sentence: "I open with There is to set a scene.", claim_ids: ["ct"], examples: [ex("t2", "There is")] }] }), /not a repeat you chose/);
  assert.match(miss({ moves: [{ sentence: "I close on one word every time.", claim_ids: ["co"], examples: [ex("t2", "Enough.")] }] }), /later claim on the same pattern/);
  assert.match(miss({ avoid: [{ ...BODY.avoid[0], claim_ids: ["cl"] }] }), /Only default claims go in "avoid"/);
  assert.match(miss({ avoid: [{ ...BODY.avoid[0], effect: { said: "it bores readers", as_pitfall: "x" } }] }), /is not in what you said/);
  assert.match(miss({ moves: [{ ...BODY.moves[0], examples: [ex("t1", "It held firm.")] }] }), /is not in try t1 as written/);
  assert.match(miss({ pitfall_patterns: [{ avoid_ids: ["there"], how_they_pull: "x", steer: "y" }], avoid: BODY.avoid }), /two or more avoid items/);
  assert.match(miss({ moves: [BODY.moves[0], { ...BODY.moves[1], id: "land" }] }), /already used/);
});

test("the selection audit: included, missing, and untraceable", () => {
  const c = content({ ...BODY, moves: [BODY.moves[0]] });
  const r = draftCheck(c, W, null, 100);
  assert.deepEqual(r.audit.missing.map((m) => m.claim_id), ["cf"]);
  assert.deepEqual(r.audit.included.map((m) => m.claim_id), ["cl"]);
  assert.equal(r.next, Q.missingAsk(["plain fact first (cf)"]));
  // A later look back that claims the pattern differently makes the move untraceable.
  const later = { ...rows, patterns: [...rows.patterns, { id: "pl2", lookback_id: "L2", name: "short landing", inclusion_rule: "x", instances: "[]" }], claims: [...rows.claims, claimRow("cl2", "pl2", "mixture", 9, "x")] };
  const W2: World = { tries, sources: buildSources(later, tries) };
  assert.equal(draftCheck(c, W2, null, 100).audit.untraceable[0].move_id, "land");
});

test("example flags: an old habit's passage, a piece outside the instances, and an example carried over onto a revised move", () => {
  const c = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], examples: [ex("t2", "There is a crack in the cup.")] }] });
  const r = draftCheck(c, W, null, 100);
  const flags = r.examples.find((e) => e.move_id === "fact")!.flags;
  assert.ok(flags.includes(Q.habitFlag("There is opening")));
  assert.ok(flags.includes(Q.OUTSIDE_FLAG));
  assert.ok(r.lookalike_candidates.some((l) => l.move_id === "fact" && l.avoid_id === "there"));
  const revised = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open with a plain fact unless the feeling is the news." }] });
  assert.ok(draftCheck(revised, W, v1(), 100).examples.find((e) => e.move_id === "fact")!.flags.includes(Q.carriedAsk(1)));
});

test("sentence shape, overlap, shorthand, length, and the trim invitation", () => {
  assert.deepEqual(sentenceShape("I end a piece on a short sentence."), []);
  assert.ok(sentenceShape("Landing: short").length >= 2);
  const c = content({ ...BODY, summary: "From my look back and P3: It held.", moves: [BODY.moves[0], { ...BODY.moves[1], claim_ids: ["cf"], sentence: "I end a piece on a short sentence that lets it land." }] });
  const r = draftCheck(c, W, null, TRIM_FROM_WORDS + 50);
  assert.ok(r.moves[0].overlaps.length === 1);
  assert.deepEqual(r.summary.shorthand, ["look back", "piece label (P1, P2, ...)"]);
  assert.ok(r.length.repeated.length >= 1);
  const clean = draftCheck(content(), W, null, TRIM_FROM_WORDS + 50);
  assert.equal(clean.next, Q.trimAsk(TRIM_FROM_WORDS + 50));
  assert.deepEqual(shorthandIn("a stitch, a seam, a knot, a stack look, a layering, a taste claim, a default claim"), ["stitch", "seam", "knot", "taste claim", "default claim", "stack look", "layering"]);
});

test("render: the same parts render to the same bytes in every format; hashes match with other line endings", async () => {
  const h = [v1()];
  for (const f of ["md", "txt", "json"] as const) assert.equal(render({ name: "plain" }, h, f), render({ name: "plain" }, h, f));
  const md = render({ name: "plain" }, h, "md");
  assert.ok(md.startsWith('---\nname: "plain"\ndescription: "A plain voice: the fact first and a short last line."\nversion: 1\nrevised: 2026-11-30\n---\n'));
  assert.ok(md.includes("\nVersion 1, revised 2026-11-30.\n"));
  assert.equal(JSON.parse(render({ name: "plain" }, h, "json")).version_line, versionLine(h[0]));
  const crlf = variants(md).find((v) => v.as === "CRLF line endings")!;
  assert.equal(crlf.text, md.replace(/\n/g, "\r\n"));
  assert.equal((await sha256(md)).length, 64);
  assert.ok(wordCount(md) > 50);
});

test("the save: version 1 asks about a chosen repeat left out, and takes left_out with why", () => {
  const c = content({ ...BODY, moves: [BODY.moves[0]] });
  const r = planSave([], c, {}, W, never, never);
  assert.ok(!r.ok && r.status === 409 && r.ask === Q.missingAsk(["plain fact first (cf)"]));
  const ok = planSave([], c, { left_out: [{ claim_id: "cf", why: "it belongs to another skill" }] }, W, never, never);
  assert.ok(ok.ok && ok.rec?.version === 1 && ok.rec.left_out[0].pattern === "plain fact first");
  assert.ok(!planSave([], content({ ...BODY, moves: [] }), {}, W, never, never).ok);
});

test("a revision: unlisted changes are refused, one-piece changes ask, two pieces or a recurring drift reading save, and left_intact is asked", () => {
  const h = [v1()];
  // III.B.2: an example carried onto a revised sentence holds the save until a qualifier says what it shows now.
  const q = (m: (typeof BODY.moves)[number], qualifier: string) => ({ ...m, examples: m.examples.map((e) => ({ ...e, qualifier })) });
  const draft = content({ ...BODY, moves: [q({ ...BODY.moves[0], sentence: "I end on three words or fewer." }, "two words close it, inside the new limit"), q({ ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news." }, "the plain fact still opens this piece")] });
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const entry = (target: string, extra: Record<string, unknown> = {}) => ({ target, action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "two pieces", sources: two, ...extra });
  const unlisted = planSave(h, draft, { changes: [entry("fact")], left_intact: "x" }, W, never, never);
  assert.ok(!unlisted.ok && unlisted.missed!.some((m) => /Not in changes: land changed/.test(m)));
  const stray = planSave(h, content({ ...BODY, moves: [BODY.moves[0], draft.moves[1]] }), { changes: [entry("fact"), entry("land")], left_intact: "x" }, W, never, never);
  assert.ok(!stray.ok && stray.missed!.some((m) => /land reads the same as in version 1/.test(m)));
  const onePiece = planSave(h, draft, { changes: [entry("fact"), entry("land", { across: "isolated", sources: [two[0]] })], left_intact: "x" }, W, never, never);
  assert.ok(!onePiece.ok && onePiece.status === 409 && onePiece.asks!.some((a) => a.ask.includes(Q.ONE_PIECE_ASK)));
  const falseRecurring = planSave(h, draft, { changes: [entry("fact"), entry("land", { sources: [two[0]] })], left_intact: "x" }, W, never, never);
  assert.ok(!falseRecurring.ok && falseRecurring.asks!.some((a) => /needs sources from two or more pieces/.test(a.ask)));
  const LI = "the avoid items there and maybe stay as written, since neither piece shows them";
  const byDrift = planSave(h, draft, { changes: [entry("fact"), entry("land", { sources: [two[0]], drift_id: "D" })], left_intact: LI }, W, (d, t) => d === "D" && t === "land", (d) => d === "D");
  assert.ok(byDrift.ok && byDrift.rec?.version === 2, JSON.stringify(byDrift));
  const noIntact = planSave(h, draft, { changes: [entry("fact"), entry("land")] }, W, never, never);
  assert.ok(!noIntact.ok && /left_intact/.test(noIntact.message));
  const watch = planSave(h, content({ ...BODY, moves: [draft.moves[0], BODY.moves[1]] }), { changes: [{ target: "land", action: "watch", drift_id: "D", across: "isolated", sources: [two[0]] }] }, W, never, (d) => d === "D");
  assert.ok(watch.ok && watch.rec === null && watch.watch.length === 1);
  const d = diffContent(h[0].content, byDrift.ok ? byDrift.rec!.content : h[0].content);
  assert.deepEqual(d.changed, ["move land", "move fact"]);
  assert.ok(d.kept.includes("avoid there") && d.kept.includes("summary"));
});

test("readings: check, standalone, notice, baseline, compare, flag, and verify guards", async () => {
  const h = [v1()];
  const md = render({ name: "plain" }, h, "md");
  const sha = await sha256(md.replace(/\n/g, "\r\n"));
  const ctx = (over: Partial<RCtx> = {}): RCtx => ({ w: W, h, filename: "voice-plain/SKILL.md", folder: "~/skills", session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [{ version: 1, format: "md", as: "CRLF line endings", sha, session_id: "s1" }], drift: null, ...over });
  const chk = checkVoiceReading({ kind: "check", path: "~/skills/voice-plain/SKILL.md", sha256: sha, version_line: "Version 1, revised 2026-11-30.", call: "lasts", evidence: "a new session" }, ctx());
  assert.ok(chk.ok && (chk.found.matched as { as: string }).as === "CRLF line endings" && chk.found.session === "a later session than the save" && chk.found.version_line === "matches the saved version");
  const same = checkVoiceReading({ kind: "check", path: "p", sha256: sha, version_line: "Version 2", call: "this session only", evidence: "x" }, ctx({ session_id: "s1" }));
  assert.ok(same.ok && same.found.session === "the same session as the save" && /differs/.test(String(same.found.version_line)));
  assert.ok(!checkVoiceReading({ kind: "standalone", file_only: true, try_id: "t1", moves_used: ["land"], gaps: [{ part: "a", unclear: "b", needs: "c" }] }, ctx()).ok);
  assert.ok(checkVoiceReading({ kind: "standalone", file_only: true, try_id: "t5", moves_used: ["land"], gaps: [{ part: "Moves", unclear: "how short", needs: "a count" }] }, ctx()).ok);
  assert.ok(!checkVoiceReading({ kind: "notice", place: "README", link: "x", text: "My voice is saved somewhere safe for you.", opens: true, checked_how: "x" }, ctx()).ok);
  assert.ok(checkVoiceReading({ kind: "notice", place: "README", link: "x", text: "My voice skill is at voice-plain/SKILL.md and holds my moves with examples.", opens: true, checked_how: "x" }, ctx()).ok);
  const drift = { id: "D", version: 1, try_ids: ["t5", "t6"] };
  assert.ok(!checkVoiceReading({ kind: "baseline", moves: [{ id: "land", line: "a" }, { id: "fact", line: "b" }, { id: "there", line: "c" }], avoid: [{ id: "maybe", line: "d" }] }, ctx({ drift })).ok);
  assert.ok(checkVoiceReading({ kind: "baseline", moves: [{ id: "land", line: "a" }, { id: "fact", line: "b" }], avoid: [{ id: "there", line: "c" }, { id: "maybe", line: "d" }] }, ctx({ drift })).ok);
  const NONE = [{ id: "there", appears: [] }, { id: "maybe", appears: [] }];
  const cmp = (q: { try_id: string; quote: string; shows?: string }[], avoid: unknown[] = NONE) => checkVoiceReading({ kind: "compare", moves: [{ id: "land", call: "persists", quotes: [{ try_id: "t5", quote: "It held." }] }, { id: "fact", call: "altered", pattern: "recurring", quotes: q }], avoid, pattern: "recurring" }, ctx({ drift }));
  assert.ok(!cmp([{ try_id: "t5", quote: "I was tired before the meeting began." }]).ok);
  const good = cmp([{ try_id: "t5", quote: "I was tired before the meeting began.", shows: "the feeling comes before the fact" }, { try_id: "t6", quote: "I missed her more than I expected.", shows: "the feeling leads with no fact first" }]);
  assert.ok(good.ok, JSON.stringify(good));
  assert.ok(recurringOn([{ kind: "compare", parts: JSON.stringify((good as { parts: unknown }).parts) }], "fact"));
  assert.ok(!checkVoiceReading({ kind: "compare", moves: [{ id: "land", call: "persists", quotes: [{ try_id: "t1", quote: "It held." }] }, { id: "fact", call: "absent", pattern: "isolated" }], avoid: [], pattern: "isolated" }, ctx({ drift })).ok);
  const flag = checkVoiceReading({ kind: "flag", passage: { try_id: "t5", quote: "I was tired before the meeting began." }, as: { what: "altered move", id: "fact" }, trend: "recurring" }, ctx({ drift }));
  assert.ok(!flag.ok && /rests on one piece/.test(flag.message));
  assert.ok(!checkVoiceReading({ kind: "verify", landed: [], kept_read_as_before: true }, ctx()).ok);
  assert.ok(!checkVoiceReading({ kind: "flag" }, ctx()).ok);
  assert.ok(!checkVoiceReading({ kind: "trim", cut: [], kept: [] }, ctx()).ok);
});

test("the filename check: the skill's name, the extension for the format, and one file per skill", () => {
  assert.deepEqual(filenameMisses("plain landing", "voice-plain-landing/SKILL.md", "md", []), []);
  assert.equal(filenameMisses("plain landing", "notes.md", "md", []).length, 1);
  assert.equal(filenameMisses("plain landing", "plain-landing.txt", "md", []).length, 1);
  assert.equal(filenameMisses("plain landing", "plain-landing.json", "json", ["Plain-Landing.json"]).length, 1);
});

test("every workshop line passes 01-01's word check", () => {
  const sample = draftCheck(content({ ...BODY, summary: "From my look back.", moves: [BODY.moves[0], { ...BODY.moves[1], examples: [ex("t2", "There is a crack in the cup.")] }] }), W, v1(), 700);
  const save = planSave([v1()], content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end on three words." }, BODY.moves[1]] }), { changes: [{ target: "land", action: "revise", why: "x", kind: "growth", across: "isolated", across_line: "x", sources: [{ try_id: "t5", quote: "It held." }] }] }, W, never, never);
  const lines = [
    ...Object.values(Q).flatMap((v) => (typeof v === "string" ? [v] : typeof v === "function" ? [] : Object.values(v as Record<string, string>))),
    Q.missingAsk(["a"]), Q.trimAsk(700), Q.trimAskSplit(900, 300, 600, ["moves (120 words, most in land, 60)"]), Q.lookalikeAsk("try t1"), Q.foldersLine(["a", "b"]), Q.homeHoldAsk(["~/x is marked \"unsure\" for still being there next session", "you say your other voice skills sit elsewhere"]), Q.folderAsk(["~/a", "~/b"]), Q.splitStandsAsk(["~/a", "~/b"]), Q.carriedAsk(1), Q.habitFlag("x"),
    Q.summaryThinAsk(3), Q.summaryEmptyAsk, Q.summaryHeldAsk(["traces[0]: x is not in the summary as written."]), Q.summaryMoveAsk("A plain voice.", "land", "I end on three words."), Q.summarySentenceAsk("x"), Q.summaryShorthandAsk(["P1"]), Q.summaryNext(2), Q.summaryWordingAsk("There is", "the habit There is opening"), Q.countAsk("land", 2, 1, 1), Q.summaryPhraseAsk({ phrases: [{ phrase: "the fact first", moves: [{ move_id: "fact", status: "removed", was: "I open on a fact.", now: null }, { move_id: "land", status: "changed", was: "I end short.", now: "I end on three words." }] }], moves_now: [{ move_id: "land", sentence: "I end on three words." }], answer: "not quite", hasNote: false, carried: true }), Q.summaryPhraseNext, Q.passageAsk({ target: "land", what: "move", text: "I end on three words.", quote: "It held.", piece: "the piece of 2026-11-30", reads_as: "the close", answer: "not quite", hasNote: false }), Q.touchLookAsk({ target: "fact", avoid_id: "there", habit: "Opening with There is.", from: "left_intact", line: "the there habit is untouched", quote: "There is a fog.", piece: "the piece of 2026-11-30", as: "example" }), Q.touchAsk("fact", "there", "Opening with There is.", "the land move stays"), Q.staysAsk(["land", "there"], "the rest holds"), Q.sourceAsk("land", "It held.", ["from a piece written before version 1", "already on file for land"], "t1", "the close changed"), Q.summaryWordingFlag("There is", "the habit There is opening"), Q.moveMatchAsk("~/a/voice-plian/SKILL.md", ["voice-plain/SKILL.md"]), Q.moveToAsk("~/b/x.md", "~/a"),
    Q.habitMarkedAsk("there", ["try t5"]), Q.moveMarkedAsk("land", ["try t5"]), Q.notShownLine("passages[0]", "The room was cold.", "the habit there"), Q.revisionExampleAsk(["land example 0: x"]), Q.lookAsk({ move_id: "land", move: "I end on three words.", quote: "It held.", piece: "the piece of 2026-11-30", before: [{ quote: "It held.", piece: "the piece of 2026-11-30" }], answer: null, hasNote: false, candidates: 0 }),
    Q.lookAsk({ move_id: "land", move: "I end on three words.", quote: "It held.", piece: "the piece of 2026-11-30", before: [], answer: "not quite", hasNote: false, candidates: 2 }), Q.lookAsk({ move_id: "land", move: "x", quote: "y", piece: "p", before: [], answer: "maybe", hasNote: false, candidates: 0 }), Q.lookNext(2), Q.sourceAsk("land", "It held.", ["from a piece written before version 1"], "t1"),
    NUDGE_WRITE, nudgeDrift(1, 4, "id"),
    ARRIVAL.slice(ARRIVAL.indexOf("Save your voice"), ARRIVAL.indexOf("Leave")),
    sample.next, ...sample.examples.flatMap((e) => e.flags), ...sample.moves.flatMap((m) => [...m.shape, ...m.overlaps.map((o) => o.line)]), ...sample.lookalike_candidates.map((l) => l.ask),
    ...(save.ok ? [] : [save.message, ...(save.asks ?? []).map((a) => a.ask)]),
  ];
  assert.ok(lines.length > 30);
  for (const l of lines) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("I.A.1 lift: the check counts the file as it would be saved, history included; a short version 1 still goes straight to save", () => {
  const skill = { name: "plain landing", format: "md" };
  const src = { try_id: "t5", quote: "It held.", piece: "the piece of 2026-11-30, plain" };
  const why = "the landing held in the new pieces, and the reader needed the short close to know the piece had ended where it meant to end";
  const h: VersionRec[] = [v1()];
  for (let v = 2; v <= 8; v++) h.push({ version: v, revised_on: "2026-12-0" + (v % 9), content: content(), changes: [{ target: "land", part: "move", action: "revise", why, kind: "growth", sources: [src, src], across: "recurring", across_line: "two pieces close on a short line after a plain fact", drift_id: null }], left_out: [], left_intact: "the fact move stays as it was, and both pitfalls stay as written" });
  const draftOnly = fileCount(skill, [], content(), "2026-12-09");
  const full = fileCount(skill, h, content(), "2026-12-09");
  assert.ok(draftOnly.words < TRIM_FROM_WORDS, `version 1 is ${draftOnly.words} words`);
  assert.ok(full.words > TRIM_FROM_WORDS, `version 9 with history is ${full.words} words`);
  assert.equal(full.words, wordCount(render(skill, [...h, { version: 9, revised_on: "2026-12-09", content: content(), changes: [], left_out: [], left_intact: null }], "md")));
  assert.match(full.counted, /What changed for versions 1 to 8/);
  const late = draftCheck(content(), W, h[h.length - 1], full);
  assert.equal(late.length.words, full.words);
  assert.equal(late.next, Q.trimAskSplit(full.words, full.words - full.split.not_cuttable, full.split.not_cuttable, full.split.biggest));
  const early = draftCheck(content(), W, null, draftOnly);
  assert.match(early.next, /^Save the draft as the next version/);
  assert.deepEqual(early.length.repeated, []);
  const asJson = fileCount({ ...skill, format: "json" }, h, content(), "2026-12-09");
  assert.match(asJson.counted, /\(json\)/);
});

test("I.A.1 lift: the repeat check reads every line the agent wrote, and names where each repeat sits", () => {
  const b = {
    ...BODY,
    use_when: [{ work: "Cut the Maybe sentence.", cue: "a small moment" }],
    steer_clear_when: [{ work: "toasts", why: "Cut both." }],
    moves: [BODY.moves[0], { ...BODY.moves[1], examples: [ex("t1", "The kettle boiled at six.", "Start on the thing happening.")] }],
    pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut the Maybe sentence." }],
  };
  const r = draftCheck(content(b), W, null, 100);
  const find = (t: string) => r.length.repeated.find((x) => x.sentence === t);
  assert.deepEqual(find("Cut the Maybe sentence.")?.where.sort(), ["avoid.maybe.steer", "pitfall_patterns[0].steer", "use_when[0].work"]);
  assert.deepEqual(find("Start on the thing happening.")?.where.sort(), ["avoid.there.steer", "moves.fact.examples[0].points_to"]);
  assert.equal(draftCheck(content(), W, null, 100).length.repeated.length, 0);
});

// Lift 2 of I.A.1 (CANDY's relocate 1 at 004e435): a long history the agent cannot cut.
const longHistory = (n: number, why = "the landing held in the new pieces, and the reader needed the short close to know the piece had ended where it meant to end"): VersionRec[] => {
  const src = { try_id: "t5", quote: "It held.", piece: "the piece of 2026-11-30, plain" };
  const h: VersionRec[] = [v1()];
  for (let v = 2; v <= n; v++) h.push({ version: v, revised_on: "2026-12-01", content: content(), changes: [{ target: "land", part: "move", action: "revise", why, kind: "growth", sources: [src, src], across: "recurring", across_line: "two pieces close on a short line after a plain fact", drift_id: null }], left_intact: "the fact move stays as it was, and both pitfalls stay as written", left_out: [] });
  return h;
};
const SK = { name: "plain landing", format: "md" };

test("I.A.1 lift 2: at version 9, with the history alone past 600 words, a draft missing its use sections gets the missing-parts ask, not the trim ask", () => {
  const h = longHistory(8);
  const short = content({ ...BODY, use_when: [], steer_clear_when: [] });
  const count = fileCount(SK, h, short, "2026-12-02");
  assert.ok(count.split.not_cuttable > TRIM_FROM_WORDS, `history and frame: ${count.split.not_cuttable}`);
  const r = draftCheck(short, W, h[h.length - 1], count);
  assert.equal(r.next, "Write the missing parts: when to use, when to steer clear.");
});

test("I.A.1 lift 2: the trim ask splits the count into what the agent can cut, by part, and the history it cannot, and names the biggest parts", () => {
  const h = longHistory(8);
  const count = fileCount(SK, h, content(), "2026-12-02");
  const s = count.split;
  assert.equal(s.parts.reduce((n, p) => n + p.words, 0) + s.not_cuttable, count.words);
  assert.ok(s.parts.some((p) => p.part === "moves") && s.items.some((i) => i.part === "moves" && i.id === "land"));
  const r = draftCheck(content(), W, h[h.length - 1], count);
  assert.match(r.next, new RegExp(`^The file is ${count.words} words: ${count.words - s.not_cuttable} in the parts you wrote, and ${s.not_cuttable} in What changed and the file's frame, which you cannot cut in a draft\\. The biggest parts you can cut: `));
  assert.ok(s.biggest.length === 3 && s.biggest.every((b) => r.next.includes(b)), r.next);
  assert.match(s.biggest.find((b) => b.startsWith("moves"))!, /most in (land|fact)/);
  // Other formats split the same way.
  const t = lengthSplit({ ...SK, format: "txt" }, [...h, { version: 9, revised_on: "2026-12-02", content: content(), changes: [], left_out: [], left_intact: null }]);
  assert.equal(t.split.parts.reduce((n, p) => n + p.words, 0) + t.split.not_cuttable, t.words);
});

test("I.A.1 lift 2: the changes sent at save are counted; a check under 600 that would save past it gets the trim ask, and saves with trim kept", () => {
  // Grow the history until the draft check sits just under 600 words.
  let n = 1;
  while (fileCount(SK, longHistory(n + 1), content(), "2026-12-02").words <= TRIM_FROM_WORDS) n++;
  const h = longHistory(n);
  const check = fileCount(SK, h, content(), "2026-12-02");
  assert.ok(check.words > 450 && check.words <= TRIM_FROM_WORDS, `check ${check.words}`);
  assert.match(draftCheck(content(), W, h[h.length - 1], check).next, /^Save the draft/);
  const src = { try_id: "t6", quote: "Done.", piece: "the piece of 2026-11-30, plain, opening \"I missed her more than ...\"" };
  const big = (target: string) => ({ target, part: "move" as const, action: "revise" as const, why: "in the meeting piece and the letter piece the feeling was the news, and opening on the fact first would have hidden what the piece was for, so the move now says when the feeling comes first", kind: "growth" as const, sources: [src, { ...src, try_id: "t5", quote: "It held." }], across: "recurring" as const, across_line: "the meeting piece and the letter piece both open on the feeling and both still land short", drift_id: null });
  const rec: VersionRec = { version: n + 1, revised_on: "2026-12-02", content: content(), changes: [big("fact"), big("land")], left_out: [], left_intact: "the landing stays as it was, and both pitfalls stay as written, since no new piece opened on There is" };
  const held = saveLengthGate(SK, [...h, rec], undefined);
  assert.ok(!held.ok && held.words > TRIM_FROM_WORDS, `save ${held.words}`);
  if (!held.ok) assert.match(held.ask, /^The file is \d+ words: \d+ in the parts you wrote/);
  const half = saveLengthGate(SK, [...h, rec], { cut: [{ part: "moves" }] });
  assert.ok(!half.ok && half.missed.length >= 2);
  const kept = saveLengthGate(SK, [...h, rec], { kept: [{ part: "moves", needs: "each move with its example is how a reader uses the voice" }], cut: [] });
  assert.ok(kept.ok && kept.trim?.kept.length === 1);
  const short = saveLengthGate(SK, [v1()], undefined);
  assert.ok(short.ok && short.trim === null && short.words < TRIM_FROM_WORDS);
});

test("I.A.3 lift: a thin part reads as unclear, shorthand is named in moves and steer lines, and a plain complete draft comes back clean", () => {
  const thin = draftCheck(content({ ...BODY, use_when: [{ work: "stuff", cue: "x" }] }), W, null, 100);
  assert.equal(thin.standalone.when_to_use, "unclear");
  assert.equal(thin.unclear[0].entry, "use_when[0]");
  assert.match(thin.next, /^These parts say too little/);
  const short = draftCheck(content({ ...BODY, use_when: [{ work: "notes", cue: "tbd" }], steer_clear_when: [{ work: "x", why: "x" }] }), W, null, 100);
  assert.equal(short.standalone.when_to_use, "unclear");
  assert.equal(short.standalone.when_to_steer_clear, "unclear");
  const sh = draftCheck(content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end like P1 does, on a short sentence." }, BODY.moves[1]], avoid: [BODY.avoid[0], { ...BODY.avoid[1], steer: "Drop it, as my taste claim says." }] }), W, null, 100);
  assert.deepEqual(sh.shorthand, [{ where: "moves.land.sentence", words: ["piece label (P1, P2, ...)"] }, { where: "avoid.maybe.steer", words: ["taste claim"] }]);
  assert.match(sh.next, /^A reader outside the workshop would not know these words: .*moves\.land\.sentence.*avoid\.maybe\.steer/);
  const clean = draftCheck(content(), W, null, 100);
  assert.deepEqual(clean.standalone, { when_to_use: "present", moves_with_examples: "present", steer_away_from: "present", when_to_steer_clear: "present" });
  assert.deepEqual([clean.unclear, clean.shorthand, clean.summary.shorthand], [[], [], []]);
  assert.match(clean.next, /^Save the draft as the next version/);
  for (const l of [thin.next, sh.next, Q.unclearAsk(["a"]), Q.shorthandAsk(["P1 in x"])]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("timing: a drift check over 50 pieces at the 8000-character cap stays under voice_cpu_ms", () => {
  const words = "the quiet morning held while I counted boats along the rail and the gate stayed shut".split(" ");
  const pieceText = (k: number) => {
    let s = "";
    let i = k;
    while (s.length < CAPS.draft_chars - 100) s += `${words[i++ % words.length]} ${words[(i * 7) % words.length]} ${words[(i * 3) % words.length]}. `;
    return s.slice(0, CAPS.draft_chars);
  };
  const pieces = Array.from({ length: CAPS.drift_pieces }, (_, k) => T(`d${k}`, pieceText(k), 30 + (k % 20)));
  const many = content({ ...BODY, moves: Array.from({ length: 8 }, (_, i) => ({ id: `m${i}`, sentence: `I write move number ${i} as a plain sentence.`, claim_ids: ["cl"], examples: [ex("t1", "The kettle boiled at six."), ex("t3", "I was glad of the quiet.")] })), avoid: BODY.avoid });
  const t0 = performance.now();
  const v = driftView(many, 1, pieces, W);
  const ms = performance.now() - t0;
  console.log(`drift check over ${pieces.length} pieces at ${CAPS.draft_chars} characters: ${Math.round(ms)} ms`);
  assert.equal(v.pieces.length, CAPS.drift_pieces);
  assert.ok(ms < CAPS.voice_cpu_ms, `${ms} ms`);
});

// 02-02-C lift: I.C.1 to I.C.3, each case with its flagged side and its clean side.
const avoidOnly = (ids: string[]) => ({ ...BODY, avoid: BODY.avoid.filter((x) => ids.includes(x.id)), pitfall_patterns: [] });
const withAvoid = (id: string, patch: Record<string, unknown>) => ({ ...BODY, avoid: BODY.avoid.map((x) => (x.id === id ? { ...x, ...patch } : x)) });
const RIGHT = { move_id: "fact", avoid_id: "there", move_quote: { try_id: "t1", quote: "The kettle boiled at six." }, habit_quote: { try_id: "t2", quote: "There is a crack in the cup." }, boundary: "The move states what happened; the habit says a thing exists and waits." };

test("I.C.1 lift: a named habit left out of avoid is named before save and gates version 1; thin said and as_pitfall read as too little", () => {
  const out = draftCheck(content(avoidOnly(["there"])), W, null, 100);
  assert.deepEqual(out.habit_audit.missing.map((m) => m.claim_id), ["cm"]);
  assert.equal(out.next, Q.habitMissingAsk(["maybe softening (cm)"]));
  const gate = planSave([], content(avoidOnly(["there"])), {}, W, never, never);
  assert.ok(!gate.ok && gate.status === 409 && gate.ask === Q.habitMissingAsk(["maybe softening (cm)"]));
  assert.ok(planSave([], content(avoidOnly(["there"])), { left_out: [{ claim_id: "cm", why: "it belongs to the letters skill" }] }, W, never, never).ok);
  // Clean side: both habits in avoid, nothing named.
  const clean = draftCheck(content(), W, null, 100);
  assert.deepEqual(clean.habit_audit.missing, []);
  assert.match(clean.next, /^Save the draft/);
  assert.ok(!clean.unclear.length);
  // Too little, by the same real-words rule as I.A.3.
  const thin = draftCheck(content(withAvoid("there", { effect: { said: "a", as_pitfall: "x" } })), W, null, 100);
  assert.equal(thin.standalone.steer_away_from, "unclear");
  const whys = thin.unclear.filter((u) => u.entry === "avoid.there").map((u) => u.why).join(" ");
  assert.match(whys, /"effect.said" holds 1 real word \("a"\)/);
  assert.match(whys, /"effect.as_pitfall" holds 0 real words \("x"\)/);
  assert.match(thin.next, /^These parts say too little for a reader to act on: avoid.there/);
  // A pitfall made only of the said words restates it; an interpreted pitfall is clean.
  const copy = draftCheck(content(withAvoid("there", { effect: { said: "a waiting room", as_pitfall: "a waiting room" } })), W, null, 100);
  assert.ok(copy.unclear.some((u) => u.entry === "avoid.there" && /only repeats what you said/.test(u.why)));
});

test("I.C.2 lift: a move's instance standing as the habit's appearance is flagged, empty shows_as is unclear, and the habit's own passage stays clean", () => {
  const bus = draftCheck(content(withAvoid("there", { shows_as: [{ try_id: "t3", quote: "The bus was late again." }] })), W, null, 100);
  const sa = bus.avoid.find((x) => x.id === "there")!.shows_as[0];
  assert.ok(sa.flags.includes(Q.moveInstanceFlag("fact")), JSON.stringify(sa));
  assert.match(bus.next, /^These passages may not show their habit: avoid.there shows_as\[0\] "The bus was late again."/);
  assert.deepEqual(draftCheck(content(), W, null, 100).avoid.find((x) => x.id === "there")!.shows_as[0].flags, []);
  const outside = draftCheck(content(withAvoid("there", { shows_as: [{ try_id: "t3", quote: "I was glad of the quiet." }] })), W, null, 100);
  assert.ok(outside.avoid[0].shows_as[0].flags.includes(Q.OUTSIDE_HABIT_FLAG));
  const empty = draftCheck(content(withAvoid("there", { shows_as: [] })), W, null, 100);
  assert.ok(empty.unclear.some((u) => u.entry === "avoid.there" && /"shows_as" holds no passage/.test(u.why)));
  // Duplicate pitfall ids, and the same pair twice, are refused.
  const dup = readDraft(W, { ...BODY, pitfall_patterns: [{ avoid_ids: ["there", "there"], how_they_pull: "They come together.", steer: "Cut both." }] });
  assert.ok(!dup.ok && dup.missed.some((m) => /two or more avoid items/.test(m)));
  const twice = readDraft(W, { ...BODY, pitfall_patterns: [BODY.pitfall_patterns[0], { ...BODY.pitfall_patterns[0], avoid_ids: ["maybe", "there"] }] });
  assert.ok(!twice.ok && twice.missed.some((m) => /already a pattern/.test(m)));
  // Shared pieces read the claims' instances too: maybe's passage moved to t4 still shares t2 and t4 with there through the claims.
  const moved = draftCheck(content(withAvoid("maybe", { shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }] })), W, null, 100);
  assert.deepEqual(moved.avoid.find((x) => x.id === "there")!.shares_pieces_with, ["maybe"]);
  // Habits that share pieces with no pattern for them are named; a pattern that covers them is clean.
  const noPat = draftCheck(content({ ...BODY, pitfall_patterns: [] }), W, null, 100);
  assert.deepEqual(noPat.pitfall_candidates.map((p) => p.avoid_ids), [["maybe", "there"]]);
  assert.deepEqual(draftCheck(content(), W, null, 100).pitfall_candidates, []);
  const thinPat = draftCheck(content({ ...BODY, pitfall_patterns: [{ ...BODY.pitfall_patterns[0], how_they_pull: "x" }] }), W, null, 100);
  assert.ok(thinPat.unclear.some((u) => u.entry === "pitfall_patterns[0]"));
});

test("I.C.3 lift: a swapped lookalike is flagged and asks which side each quote belongs to; the right-way pair stays clean; each candidate pair stays open on its own", () => {
  const ok = draftCheck(content({ ...BODY, lookalikes: [RIGHT] }), W, null, 100);
  assert.deepEqual(ok.lookalike_sides[0], { index: 0, move_id: "fact", avoid_id: "there", swapped: false, flags: [] });
  assert.match(ok.next, /^Save the draft/);
  const swapped = draftCheck(content({ ...BODY, lookalikes: [{ ...RIGHT, move_quote: RIGHT.habit_quote, habit_quote: RIGHT.move_quote }] }), W, null, 100);
  assert.ok(swapped.lookalike_sides[0].swapped);
  assert.match(swapped.next, /The quotes look swapped: "There is a crack in the cup." sits with the habit and "The kettle boiled at six." sits with the move\. Which side does each quote belong to\?$/);
  // One answered pair does not quiet another open pair.
  const plain = { ...BODY, moves: [...BODY.moves, { id: "plain", sentence: "I say the plain thing in the cup piece.", claim_ids: ["cf"], examples: [{ ...ex("t2", "The tea went cold while I read.", "a plain thing happens"), qualifier: "the cup piece also holds the habits" }] }] };
  const open = draftCheck(content({ ...plain, lookalikes: [RIGHT] }), W, null, 100);
  const pairs = open.lookalike_candidates.filter((l) => !l.answered).map((l) => `${l.move_id}/${l.avoid_id}`);
  assert.ok(pairs.includes("plain/there") && pairs.includes("plain/maybe"), JSON.stringify(pairs));
  assert.equal(open.next, open.lookalike_candidates.find((l) => !l.answered)!.ask);
  // A passage that holds a habit instance word for word, traced to the move, is flagged; a plain move passage stays clean.
  const amb = (quote: string, try_id: string, traced_to: string) => draftCheck(content({ ...BODY, lookalikes: [RIGHT], ambiguous: [{ passage: { try_id, quote }, features: ["a plain statement of a thing"], traced_to, boundary: "It states what is there with no wait." }] }), W, null, 100);
  assert.match(amb("There is a dog asleep on the step.", "t4", "fact").next, /^This passage holds "There is" from the habit there word for word, and is traced to the move fact\. Which one is this passage\?$/);
  assert.deepEqual(amb("The room was cold.", "t5", "fact").ambiguous_traces[0].flags, []);
  assert.deepEqual(amb("There is a dog asleep on the step.", "t4", "there").ambiguous_traces[0].flags, []);
  const thinB = draftCheck(content({ ...BODY, lookalikes: [{ ...RIGHT, boundary: "x" }] }), W, null, 100);
  assert.ok(thinB.unclear.some((u) => u.entry === "lookalikes[0]"));
});

test("I.B.2 lift: a move reads as a plain sentence; a label list without a colon, a colon label, and a placeholder line are named, and each holds next and the save until rewritten or kept with a reason", () => {
  // The list of labels with no colon (CANDY's case), and the same class: "and", slashes, and a longer tail.
  for (const s of ["Short endings, plain facts, quiet tone.", "Plain facts and quiet tone everywhere.", "Quiet tone / plain facts / short close.", "Short endings; plain facts; quiet tone."]) {
    assert.ok(sentenceShape(s).some((l) => /list of labels/.test(l)), s);
  }
  assert.ok(sentenceShape("Landing: short").some((l) => /reads as a label/.test(l)));
  assert.ok(!sentenceShape("Landing: short").some((l) => /list of labels/.test(l)));
  assert.match(sentenceShape("I do stuff and things.").join(" "), /holds 3 real words/);
  assert.match(sentenceShape("Stuff things stuff things stuff.").join(" "), /holds 0 real words/);
  // Complete sentences stay clean, commas and all.
  for (const s of ["I end a piece on a short sentence that lets it land.", "Sentences stop short, facts come first.", "Endings land soft, openings stay plain.", "I open on a fact, end on a short line, and skip the feeling."]) assert.deepEqual(sentenceShape(s), [], s);
  const labelBody = { ...BODY, moves: [{ ...BODY.moves[0], sentence: "Short endings, plain facts, quiet tone." }, BODY.moves[1]] };
  const labels = draftCheck(content(labelBody), W, null, 100);
  assert.ok(labels.moves[0].shape.some((l) => /list of labels/.test(l)));
  assert.match(labels.next, /^These moves are not yet plain sentences that say what your writing does: land "Short endings, plain facts, quiet tone\.": It reads as a list of labels/);
  assert.match(labels.next, /Rewrite each one before you save\./);
  const colon = draftCheck(content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "Landing: short" }, BODY.moves[1]] }), W, null, 100);
  assert.match(colon.next, /^These moves are not yet plain sentences/);
  assert.match(draftCheck(content(), W, null, 100).next, /^Save the draft/);
  assert.deepEqual(draftCheck(content(), W, null, 100).moves.map((m) => m.shape), [[], []]);
  // The save is held the same way, and nothing is stored.
  const held = planSave([], content(labelBody), {}, W, never, never);
  assert.ok(!held.ok && held.status === 409 && held.ask === labels.next);
  const heldColon = planSave([], content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "Landing: short" }, BODY.moves[1]] }), {}, W, never, never);
  assert.ok(!heldColon.ok && heldColon.status === 409);
  assert.ok(planSave([], content(), {}, W, never, never).ok);
  // A move kept as written needs the agent's reason, and is stored with the sentence it stood on.
  const thinWhy = planSave([], content(labelBody), { moves_kept: [{ move_id: "land", why: "ok" }] }, W, never, never);
  assert.ok(!thinWhy.ok && thinWhy.status === 400 && thinWhy.missed!.some((m) => /moves_kept\[0\]/.test(m)));
  const noMove = planSave([], content(labelBody), { moves_kept: [{ move_id: "nope", why: "it names the three things my closes hold" }] }, W, never, never);
  assert.ok(!noMove.ok && noMove.status === 400);
  const keptWhy = "it names the three things my closes hold, and the example shows them";
  const kept = planSave([], content(labelBody), { moves_kept: [{ move_id: "land", why: keptWhy }] }, W, never, never);
  assert.ok(kept.ok && kept.rec?.version === 1 && kept.kept_now.length === 1 && kept.kept_now[0].sentence === "Short endings, plain facts, quiet tone." && kept.kept_now[0].why === keptWhy);
  // Once kept, the check stops asking about that sentence; a new sentence is asked about again.
  const k = kept.ok ? kept.kept_now : [];
  assert.match(draftCheck(content(labelBody), W, null, 100, k).next, /^Save the draft/);
  assert.equal(draftCheck(content(labelBody), W, null, 100, k).moves[0].kept, true);
  assert.match(draftCheck(content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "Quiet tone, plain facts, short endings." }, BODY.moves[1]] }), W, null, 100, k).next, /^These moves are not yet plain sentences/);
  // A revision is held on a move that is not a plain sentence before its changes are read.
  const h = [v1()];
  const rev = planSave(h, content({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "Short endings, plain facts, quiet tone." }, BODY.moves[1]] }), {}, W, never, never);
  assert.ok(!rev.ok && rev.status === 409 && /^These moves are not yet plain sentences/.test(rev.ask!));
  // Two moves that may say the same thing: the pair is named once, holds next and the save, and one kept entry answers it.
  const pair = { ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], id: "close", claim_ids: ["cl"], examples: BODY.moves[0].examples, sentence: "I finish each piece on a brief closing line that rests." }, BODY.moves[1]] };
  const pc = draftCheck(content(pair), W, null, 100);
  assert.match(pc.next, /^These moves may say the same thing: close "I finish each piece on a brief closing line that rests\." and land "I end a piece on a short sentence that lets it land\."/);
  const pairHeld = planSave([], content(pair), {}, W, never, never);
  assert.ok(!pairHeld.ok && pairHeld.status === 409 && pairHeld.ask === pc.next);
  const pairKept = planSave([], content(pair), { moves_kept: [{ move_id: "close", why: "the close move is about the last line, and land is about the whole piece" }] }, W, never, never);
  assert.ok(pairKept.ok);
  assert.match(draftCheck(content(pair), W, null, 100, pairKept.ok ? pairKept.kept_now : []).next, /^Save the draft/);
  for (const l of [Q.shapeAsk(["a"]), Q.overlapAsk(["a and b"]), Q.listShapeFlag(["a", "b"]), Q.thinShapeFlag(1), labels.next, pc.next]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("I.B.3 lift: an example carries the pattern's instance wording, not only its piece; a clean example and a qualified one stay clean; version 1 waits on a flagged one", () => {
  const withEx = (e: ReturnType<typeof ex> & { qualifier?: string }) => ({ ...BODY, moves: [{ ...BODY.moves[0], examples: [e] }, BODY.moves[1]] });
  const kettle = draftCheck(content(withEx(ex("t1", "The kettle boiled at six."))), W, null, 100);
  const flags = kettle.examples.find((e) => e.move_id === "land")!.flags;
  assert.deepEqual(flags, [Q.NOT_INSTANCE_FLAG]);
  assert.match(kettle.next, /^Replace or qualify the flagged examples \(land example 0\)/);
  // The instance wording from t1 and t3 stays clean, as does a passage that holds it.
  for (const [t, q] of [["t1", "It held."], ["t3", "It held."], ["t1", "The kettle boiled at six. I felt the morning start without me. It held."]] as const) {
    const r = draftCheck(content(withEx(ex(t, q))), W, null, 100);
    assert.deepEqual(r.examples.find((e) => e.move_id === "land")!.flags, [], `${t} ${q}`);
    assert.match(r.next, /^Save the draft/);
  }
  // A piece outside the instances still reads as outside; a qualified flag stays visible and stops asking.
  assert.ok(draftCheck(content(withEx(ex("t2", "The tea went cold while I read."))), W, null, 100).examples[0].flags.includes(Q.OUTSIDE_FLAG));
  const qual = draftCheck(content(withEx({ ...ex("t1", "The kettle boiled at six."), qualifier: "this passage opens the piece; the close is the move" })), W, null, 100);
  assert.deepEqual(qual.examples[0].flags, [Q.NOT_INSTANCE_FLAG]);
  assert.match(qual.next, /^Save the draft/);
  // Version 1 is held on an unqualified flagged example, and the qualified one saves.
  const held = planSave([], content(withEx(ex("t1", "The kettle boiled at six."))), {}, W, never, never);
  assert.ok(!held.ok && held.status === 409 && held.ask === Q.flaggedAsk(["land example 0"]));
  assert.ok(planSave([], content(withEx({ ...ex("t1", "The kettle boiled at six."), qualifier: "this passage opens the piece; the close is the move" })), {}, W, never, never).ok);
  assert.ok(planSave([], content(withEx(ex("t3", "It held."))), {}, W, never, never).ok);
  // A revision's examples come from new pieces, so the flag holds next there and the change entry carries the reason.
  const two = [{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }];
  // III.C.2: these sources are the move's own instances on file, so the save names each one: an ask that holds nothing, and a note in the file.
  const revBody = (sources: unknown[]) => ({ changes: [{ target: "land", action: "revise", why: "the opening fact carried the piece", kind: "growth", across: "recurring", across_line: "two pieces", sources }], left_intact: "the fact move stays as written in version 1" });
  const onFile = planSave([v1()], content(withEx(ex("t1", "The kettle boiled at six."))), revBody(two), W, never, never);
  assert.ok(onFile.ok && onFile.source_looks!.length === 2 && onFile.source_looks!.every((a) => /already on file for land/.test(a.ask)) && /\(try t3\)/.test(onFile.source_looks![1].ask), JSON.stringify(onFile));
  const read = two.map((s) => ({ ...s, reads_as: "the close now lands after the opening fact" }));
  const rev = planSave([v1()], content(withEx(ex("t1", "The kettle boiled at six."))), revBody(read), W, never, never);
  assert.ok(rev.ok, JSON.stringify(rev));
  for (const l of [Q.sourceAsk("land", "It held.", ["already on file for land"], "t1")]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
  for (const l of [Q.NOT_INSTANCE_FLAG, Q.flaggedAsk(["land example 0"])]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("II.A.1 lift: a home reading commits a folder only when what stands against it is settled; a clean choice goes straight through", () => {
  const ctx = (over: Partial<RCtx> = {}): RCtx => ({ w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: null, session_id: "s1", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [], drift: null, others: [], ...over });
  const checks = { lasts_across_sessions: "files from last week are still there", agent_can_reach: "I read and write it every session", voice_skills_together: "it is where my other skills sit" };
  const candidates = [{ path: "~/notes", lasts: "yes", why: "it has held files for weeks" }, { path: "/tmp/x", lasts: "no", why: "it clears between sessions" }, { path: "~/drafts", lasts: "unsure", why: "it gets cleaned now and then" }];
  const home = (over: Record<string, unknown> = {}) => ({ kind: "home", candidates, chosen: "~/notes", together: "first", checks, conflicts: [], ...over });
  const settled = [{ conflict: "the folder may be cleared", settled: "I copy the file to ~/notes after each save and open it next session" }];
  const missed = (r: ReturnType<typeof checkVoiceReading>) => (r.ok ? [] : r.missed ?? []);
  // A folder that lasts, with the skills together or the first one, commits with no conflict.
  assert.ok(checkVoiceReading(home(), ctx()).ok);
  assert.ok(checkVoiceReading(home({ together: "yes" }), ctx({ others: [{ filename: "voice-short/SKILL.md", folder: "~/notes" }] })).ok);
  // Lasts "no" or "unsure" with no conflict names the reason and stores nothing; a settled conflict commits it.
  for (const [chosen, lasts] of [["/tmp/x", "no"], ["~/drafts", "unsure"]]) {
    const r = checkVoiceReading(home({ chosen }), ctx());
    assert.deepEqual(missed(r), [Q.homeHoldAsk([`${chosen} is marked "${lasts}" for still being there next session`])]);
    assert.ok(checkVoiceReading(home({ chosen, conflicts: settled }), ctx()).ok, chosen);
  }
  // Skills apart: the agent's own "no", or a skill the workshop has on file in another folder, holds the choice until a conflict is settled.
  assert.deepEqual(missed(checkVoiceReading(home({ together: "no" }), ctx())), [Q.homeHoldAsk(["you say your other voice skills sit elsewhere"])]);
  const apart = ctx({ others: [{ filename: "voice-short/SKILL.md", folder: "~/drafts" }] });
  assert.deepEqual(missed(checkVoiceReading(home({ together: "yes" }), apart)), [Q.homeHoldAsk(["voice-short/SKILL.md sits in ~/drafts"])]);
  const done = checkVoiceReading(home({ together: "no", conflicts: settled }), apart);
  assert.ok(done.ok && JSON.stringify(done.found.settled_against) === JSON.stringify(["you say your other voice skills sit elsewhere", "voice-short/SKILL.md sits in ~/drafts"]));
  // A conflict without its settled line, a missing "together", and one candidate are still refused.
  assert.ok(!checkVoiceReading(home({ conflicts: [{ conflict: "x" }] }), ctx()).ok);
  assert.deepEqual(missed(checkVoiceReading(home({ together: undefined }), ctx())), [Q.TOGETHER_ASK]);
  assert.ok(!checkVoiceReading(home({ candidates: [candidates[0]] }), ctx()).ok);
});

test("II.A.2 lift: with two folders on file, a folder reading names what sits apart or says why the folders stand", () => {
  const ctx = (over: Partial<RCtx> = {}): RCtx => ({ w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: "~/notes", session_id: "s1", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [], drift: null, others: [{ filename: "voice-short/SKILL.md", folder: "~/drafts" }], ...over });
  const body = (over: Record<string, unknown> = {}) => ({ kind: "folder", folder: "~/notes", files: ["voice-plain/SKILL.md"], ...over });
  const missed = (r: ReturnType<typeof checkVoiceReading>) => (r.ok ? [] : r.missed ?? []);
  // A split on file with nothing said about it is refused, and the ask names both folders.
  assert.deepEqual(missed(checkVoiceReading(body(), ctx())), [Q.splitStandsAsk(["~/notes", "~/drafts"])]);
  // Naming what sits apart with a move, or saying why the folders stand, stores.
  assert.ok(checkVoiceReading(body({ scattered: ["~/drafts/voice-short/SKILL.md"], moved: [{ from: "~/drafts/voice-short/SKILL.md", to: "~/notes/voice-short/SKILL.md" }] }), ctx()).ok);
  assert.ok(checkVoiceReading(body({ problem: "the short landing is a project voice and stays with that project" }), ctx()).ok);
  assert.ok(!checkVoiceReading(body({ scattered: ["~/drafts/voice-short/SKILL.md"] }), ctx()).ok);
  // One folder on file: files listed and nothing scattered is a clean reading, as before.
  assert.ok(checkVoiceReading(body(), ctx({ others: [{ filename: "voice-short/SKILL.md", folder: "~/notes" }] })).ok);
  assert.ok(checkVoiceReading(body(), ctx({ others: [] })).ok);
  assert.ok(checkVoiceReading(body(), ctx({ others: [{ filename: "voice-short/SKILL.md", folder: null }] })).ok);
});

test("II.C.2 invitation: the summary is set beside the moves, habits, and use it traces; a gap is asked about and holds nothing; an empty summary and a trace that does not match the draft still hold", async () => {
  const { summaryGate } = await import("../src/voice/check.ts");
  const c = content();
  const traces = [{ phrase: "A plain voice", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }];
  // An empty summary holds. A thin one and shorthand are asked about; the save goes through.
  const empty = summaryGate(content({ ...BODY, summary: "" }), W, undefined, []);
  assert.ok(!empty.ok && empty.ask === Q.summaryEmptyAsk);
  const thin = summaryGate(content({ ...BODY, summary: "Plain." }), W, undefined, []);
  assert.ok(thin.ok && thin.look.asks.some((a) => /holds 1 real word/.test(a)));
  const shorthand = summaryGate(content({ ...BODY, summary: "A plain voice for notes, as in P1 and P2." }), W, undefined, []);
  assert.ok(shorthand.ok && shorthand.look.asks.some((a) => /holds shorthand/.test(a)));
  // Untraced: it saves, and each gap is an ask with the summary beside the move.
  const untraced = summaryGate(c, W, undefined, []);
  assert.ok(untraced.ok && untraced.reading === null);
  assert.ok(untraced.ok && untraced.look.asks.some((a) => a.includes(`The summary reads "${BODY.summary}"`) && a.includes(BODY.moves[0].sentence)) && untraced.look.asks.includes(Q.SUMMARY_USE_ASK));
  // Traced to each move and to when to use it: no ask, each phrase listed beside its move. An earlier trace stands, and is not stored again.
  const good = summaryGate(c, W, { traces, unchosen: [] }, []);
  assert.ok(good.ok && good.fresh && good.look.asks.length === 0 && good.look.note === Q.SUMMARY_NOTE, JSON.stringify(good));
  assert.deepEqual(good.ok && good.look.moves.find((m) => m.move_id === "land")!.phrases, ["a short last line"]);
  const stands = summaryGate(c, W, undefined, [{ traces, unchosen: [] }]);
  assert.ok(stands.ok && !stands.fresh && stands.reading!.traces.length === 3 && stands.look.asks.length === 0);
  // A sentence traced to nothing and habit wording not marked as steered are asked about; the same wording traced to its avoid item is quiet.
  const extra = content({ ...BODY, summary: "A plain voice: the fact first and a short last line. There is a crack in the cup." });
  const r = summaryGate(extra, W, { traces, unchosen: [] }, []);
  assert.ok(r.ok && r.look.asks.some((a) => /is traced to no move, habit, or use/.test(a)) && r.look.asks.some((a) => /wording from the habit/.test(a) && /There is a crack in the cup/.test(a)), JSON.stringify(r));
  const steered = summaryGate(extra, W, { traces: [...traces, { phrase: "There is a crack in the cup.", avoid_ids: ["there"] }], unchosen: [] }, []);
  assert.ok(steered.ok && steered.look.asks.length === 0);
  // An earlier trace that no longer fits the draft shows its gaps as asks and holds nothing.
  const stale = summaryGate(extra, W, undefined, [{ traces, unchosen: [] }]);
  assert.ok(stale.ok && stale.look.asks.length >= 2);
  // The code cannot tell whether a phrase shows its move: a one-letter phrase traced to both moves and the use is listed beside each, never read.
  const letter = summaryGate(c, W, { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }], unchosen: [] }, []);
  assert.ok(letter.ok && letter.look.moves.every((m) => m.phrases.join() === "A"));
  // What still holds: a trace that does not match the draft.
  const bad = summaryGate(c, W, { traces: [{ phrase: "not in it", move_ids: ["nope"] }], unchosen: [{ phrase: "A plain voice", why: "" }] }, []);
  assert.ok(!bad.ok && bad.missed.length === 3 && bad.ask === Q.summaryHeldAsk(bad.missed));
  // The file prints the writer's trace under the summary; a draft with none prints as before.
  const rec = (content: Content): VersionRec => ({ version: 1, revised_on: "2026-11-30", content, changes: [], left_out: [], left_intact: null });
  const md = render({ name: "voice-plain" }, [rec({ ...c, summary_trace: { traces: [{ phrase: "A plain voice", move_ids: [], avoid_ids: [], use: true }, { phrase: "the fact first", move_ids: ["fact"], avoid_ids: [], use: false }], unchosen: [] } })], "md");
  assert.ok(md.includes('The writer\'s reading of this summary: "A plain voice" says when to use the voice; "the fact first" names the move fact.'));
  assert.ok(!render({ name: "voice-plain" }, [rec(c)], "md").includes("The writer's reading"));
  // On the draft check the asks ride after the save line in next and never replace it, even when the summary is thin.
  const dc = draftCheck(content({ ...BODY, summary: "Plain." }), W, null, 100, [], []);
  assert.ok(dc.next.startsWith("Save the draft as the next version") && dc.next.includes(Q.summaryNext(dc.summary_look.asks.length)) && dc.summary_look.asks.length > 0);
});

test("III.A.2 lift: a compare names every habit, reads a marked one, and counts a recurring piece only where its quote shows the move", () => {
  const h = [v1()];
  const drift = { id: "D", version: 1, try_ids: ["t4", "t5", "t6"] };
  const ctx: RCtx = { w: W, h, filename: "voice-plain/SKILL.md", folder: null, session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [], drift };
  const land = { id: "land", call: "persists", quotes: [{ try_id: "t5", quote: "It held." }] };
  const fact = { id: "fact", call: "absent", pattern: "isolated", why: "neither new piece opens on a plain fact" };
  const body = (avoid: unknown[], over: Record<string, unknown> = {}) => ({ kind: "compare", moves: [land, fact], avoid, pattern: "isolated", ...over });
  const missed = (r: ReturnType<typeof checkVoiceReading>) => (r.ok ? [] : r.missed ?? []);
  // An empty avoid list is refused, naming each habit.
  const empty = missed(checkVoiceReading(body([]), ctx));
  assert.ok(empty.some((m) => /name there once/.test(m)) && empty.some((m) => /name maybe once/.test(m)), JSON.stringify(empty));
  // t4 carries both habits; "appears": [] there is asked back with the marked piece.
  const blind = missed(checkVoiceReading(body([{ id: "there", appears: [] }, { id: "maybe", appears: [] }]), ctx));
  assert.ok(blind.includes(Q.habitMarkedAsk("there", ["try t4"])) && blind.includes(Q.habitMarkedAsk("maybe", ["try t4"])), JSON.stringify(blind));
  // Quoting where it appears, or saying what the marked wording shows instead, stores.
  const read = [{ id: "there", appears: [{ try_id: "t4", quote: "There is a dog asleep on the step." }], pattern: "isolated" }, { id: "maybe", appears: [], not_shown: "the Maybe line here is a question the piece answers" }];
  assert.ok(checkVoiceReading(body(read), ctx).ok);
  // A move called absent where the drift marks its example wording needs a why that reads.
  assert.ok(missed(checkVoiceReading(body(read, { moves: [{ id: "land", call: "absent", pattern: "isolated" }, { ...fact, call: "persists", quotes: [{ try_id: "t4", quote: "There is a dog asleep on the step." }] }] }), ctx)).includes(Q.moveMarkedAsk("land", ["try t5"])));
  // The decoy: a recurring call whose second quote carries none of the move's wording, with no "shows", is refused and does not stand under a revision.
  const decoy = body(read, { moves: [land, { id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: "t5", quote: "The room was cold." }, { try_id: "t6", quote: "The letter came on Tuesday." }] }], pattern: "recurring" });
  const dr = missed(checkVoiceReading(decoy, ctx));
  assert.ok(dr.some((m) => /recurring rests on passages that show the move/.test(m)), JSON.stringify(dr));
  const shown = JSON.parse(JSON.stringify(decoy));
  shown.moves[1].quotes = shown.moves[1].quotes.map((q: object) => ({ ...q, shows: "the fact now sits second, after the feeling" }));
  const ok = checkVoiceReading(shown, ctx);
  assert.ok(ok.ok && recurringOn([{ kind: "compare", parts: JSON.stringify(ok.parts) }], "fact"));
});

test("III.A.3 lift: a recurring flag counts a piece only where a passage shows the flagged thing; one occurrence stays one piece", () => {
  const drift = { id: "D", version: 1, try_ids: ["t4", "t5", "t6"] };
  const ctx: RCtx = { w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: null, session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [], drift };
  const flag = (over: Record<string, unknown>) => checkVoiceReading({ kind: "flag", as: { what: "returning habit", id: "there" }, trend: "recurring", ...over }, ctx);
  // A second piece's unrelated line does not make the habit recurring, and the refusal names that passage.
  const decoy = flag({ passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, passages: [{ try_id: "t5", quote: "The room was cold." }] });
  assert.ok(!decoy.ok && decoy.message.includes(Q.notShownLine("passages[0]", "The room was cold.", "the habit there")) && decoy.message.includes(Q.ONE_PIECE_FLAG), JSON.stringify(decoy));
  assert.ok(!recurringOn([], "there"));
  // A line that says what in it shows the habit counts.
  assert.ok(flag({ passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, passages: [{ try_id: "t5", quote: "The room was cold.", shows: "it sets a scene before anything happens" }] }).ok);
  // A move flag reads each passage by its "shows" line.
  const mv = checkVoiceReading({ kind: "flag", passage: { try_id: "t5", quote: "I was tired before the meeting began." }, passages: [{ try_id: "t6", quote: "I missed her more than I expected." }], as: { what: "altered move", id: "fact" }, trend: "recurring" }, ctx);
  assert.ok(!mv.ok && /ONE|one piece/.test(mv.message));
  assert.ok(checkVoiceReading({ kind: "flag", passage: { try_id: "t5", quote: "I was tired before the meeting began.", shows: "the feeling opens before any fact" }, passages: [{ try_id: "t6", quote: "I missed her more than I expected.", shows: "again the feeling leads the piece" }], as: { what: "altered move", id: "fact" }, trend: "recurring" }, ctx).ok);
});

test("III.B.1 lift: a removal on one piece gets the one-piece ask with a watch route, and a watched removal keeps the move", () => {
  const h = [v1()];
  const without = content({ ...BODY, moves: [BODY.moves[1]] });
  const LI = "the fact move stays as written, and the avoid items there and maybe hold";
  const rm = (across: string, sources: unknown[]) => planSave(h, without, { changes: [{ target: "land", action: "remove", why: "the short close no longer fits", kind: "growth", across, across_line: "the newest piece closes long", sources }], left_intact: LI }, W, never, never, [], at(10));
  const one = rm("isolated", [{ try_id: "t6", quote: "The letter came on Tuesday." }]);
  assert.ok(!one.ok && one.status === 409 && one.asks!.some((a) => a.ask.includes(Q.ONE_PIECE_ASK)), JSON.stringify(one));
  const thin = rm("recurring", [{ try_id: "t6", quote: "The letter came on Tuesday." }]);
  assert.ok(!thin.ok && thin.asks!.some((a) => /needs sources from two or more pieces/.test(a.ask)));
  assert.ok(rm("recurring", [{ try_id: "t5", quote: "The room was cold." }, { try_id: "t6", quote: "The letter came on Tuesday." }]).ok);
  const watch = planSave(h, without, { changes: [{ target: "land", action: "watch", drift_id: "D", across: "isolated", sources: [{ try_id: "t6", quote: "The letter came on Tuesday." }] }] }, W, never, (d) => d === "D", [], at(10));
  assert.ok(watch.ok && watch.rec === null && watch.watch.length === 1);
  // A watched removal beside a revision: the file keeps the move, in its version-1 place.
  const factNew = { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples: [ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")] };
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const both = planSave(h, content({ ...BODY, moves: [factNew] }), { changes: [{ target: "land", action: "watch", drift_id: "D", across: "isolated", sources: [{ try_id: "t6", quote: "Done." }] }, { target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: two }], left_intact: "the avoid items there and maybe stay as written" }, W, never, (d) => d === "D", [], at(10));
  assert.ok(both.ok && both.rec!.content.moves.map((m) => m.id).join() === "land,fact", JSON.stringify(both));
});

test("III.B.2 lift: each example on a revised move is checked against its passage; a habit's passage, a carried one, or one from outside the change holds until replaced or qualified", () => {
  const h = [v1()];
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const body = { changes: [{ target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: two }], left_intact: "the land move stays as written, and there and maybe hold" };
  const withFact = (examples: unknown[]) => content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples }] });
  const ask = (r: ReturnType<typeof planSave>) => (!r.ok && r.status === 409 ? r.ask ?? "" : "");
  // Carried over unchanged, from an old habit's passage, or from outside the change: each is named.
  assert.match(ask(planSave(h, withFact([ex("t1", "The kettle boiled at six.")]), body, W, never, never, [], at(10))), /fact example 0 .*from version 1/);
  assert.match(ask(planSave(h, withFact([ex("t2", "There is a crack in the cup.")]), body, W, never, never, [], at(10))), /also shows the habit/);
  assert.ok(ask(planSave(h, withFact([ex("t3", "The bus was late again.")]), body, W, never, never, [], at(10))).includes(Q.NOT_SOURCE_FLAG));
  // A thin points_to is named too.
  assert.match(ask(planSave(h, withFact([ex("t5", "I was tired before the meeting began.", "it")]), body, W, never, never, [], at(10))), /points_to/);
  // From the change's own pieces it saves; a carried example with a qualifier that reads saves; one that does not read stays held.
  assert.ok(planSave(h, withFact([ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")]), body, W, never, never, [], at(10)).ok);
  assert.ok(planSave(h, withFact([{ ...ex("t1", "The kettle boiled at six."), qualifier: "the fact still opens when no feeling is news" }]), body, W, never, never, [], at(10)).ok);
  assert.ok(!planSave(h, withFact([{ ...ex("t1", "The kettle boiled at six."), qualifier: "ok" }]), body, W, never, never, [], at(10)).ok);
});

test("III.C.2 invitation: a source the workshop can name something about is asked about and printed in the file; the count of new pieces is shown; nothing holds", () => {
  const h = [v1()];
  const draft = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples: [ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")] }] });
  const body = (sources: unknown[]) => ({ changes: [{ target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both pieces open on a feeling", sources }], left_intact: "the land move stays as written, and there and maybe hold" });
  const t5 = { try_id: "t5", quote: "I was tired before the meeting began." };
  const old = planSave(h, draft, body([t5, { try_id: "t3", quote: "The bus was late again." }]), W, never, never, [], at(10));
  assert.ok(old.ok && old.rec, JSON.stringify(old));
  const named = old.ok ? old.source_looks!.filter((l) => l.source) : [];
  assert.ok(named.length === 1 && /\(try t3\) is from a piece written before version 1, and already on file for fact/.test(named[0].ask) && named[0].ask.includes('Beside the change: "the feeling was the news twice"'), JSON.stringify(named));
  // The count: two pieces, one written since the version. Shown as an ask and stored for the file; the save is not held.
  assert.ok(old.ok && old.source_looks!.some((l) => !l.source && /rests on 2 pieces, 1 of them written since version 1/.test(l.ask)));
  assert.deepEqual(old.ok && old.rec!.changes[0].pieces, { since: 1, of: 2 });
  assert.deepEqual(old.ok && old.rec!.changes[0].sources[1].noted, ["from a piece written before version 1", "already on file for fact"]);
  const habit = planSave(h, draft, body([t5, { try_id: "t4", quote: "There is a dog asleep on the step." }]), W, never, never, [], at(10));
  assert.ok(habit.ok && habit.source_looks!.some((l) => l.reasons?.includes("an old habit's passage")));
  // A source the writer read keeps its note and prints "Read as"; it is not asked about again. Any words answer it.
  const read = planSave(h, draft, body([t5, { try_id: "t3", quote: "The bus was late again.", reads_as: "the old opening, kept as contrast" }]), W, never, never, [], at(10));
  assert.ok(read.ok && read.source_looks!.every((l) => !l.source));
  const md = render({ name: "plain" }, [h[0], { ...read.ok ? read.rec! : (null as never), revised_on: "2026-12-02" }], "md");
  assert.match(md, /Source: "The bus was late again\." \(.*\)\. Noted: from a piece written before version 1; already on file for fact\. Read as: the old opening, kept as contrast/);
  assert.match(md, /Across the pieces \(recurring\): both pieces open on a feeling \(1 of 2 pieces written since the version before\.\)/);
  // Two pieces written since the version: no note, no count, no ask.
  const fresh = planSave(h, draft, body([t5, { try_id: "t6", quote: "I missed her more than I expected." }]), W, never, never, [], at(10));
  assert.ok(fresh.ok && fresh.source_looks!.length === 0);
  const mdFresh = render({ name: "plain" }, [h[0], { ...fresh.ok ? fresh.rec! : (null as never), revised_on: "2026-12-02" }], "md");
  assert.ok(!mdFresh.includes("Noted:") && !mdFresh.includes("pieces written since"));
});

test("III.C.3 invitation: a change is set beside the avoid items it touches and what stays; a short reason holds nothing; an empty left_intact still holds", () => {
  const h = [v1()];
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const moveDraft = (examples: unknown[]) => content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples }] });
  const draft = moveDraft([ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")]);
  const save = (why: string, across_line: string, left_intact: string, d: Content = draft) => planSave(h, d, { changes: [{ target: "fact", action: "revise", why, kind: "growth", across: "recurring", across_line, sources: two }], left_intact }, W, never, never, [], at(10));
  // Short reasons save: the code cannot read whether a reason is true.
  assert.ok(save("x", "two pieces", "the land move stays as written").ok);
  // An empty left_intact holds, with the ask that names what it says.
  const none = save("the feeling led twice", "two pieces", "  ");
  assert.ok(!none.ok && none.status === 400 && none.missed!.includes(Q.LEFT_INTACT_ASK));
  // Naming nothing that stays is an ask beside what stays; naming a kept move quiets it.
  const vague = save("the feeling led twice", "two pieces", "the rest holds");
  assert.ok(vague.ok && vague.rationale!.some((r) => r.target === "left_intact" && /These moves and avoid items stay as they are: .*land/.test(r.asks[0]) && r.asks[0].includes('"the rest holds"')), JSON.stringify(vague));
  const named = save("the feeling led twice", "two pieces", "the land move stays as written in version 1");
  assert.ok(named.ok && named.rationale!.every((r) => r.target !== "left_intact"));
  // A change whose example carries an old habit's passage is set beside that avoid item. left_intact not naming it is an ask; the file prints the touch.
  const touching = moveDraft([{ ...ex("t4", "There is a dog asleep on the step.", "the dog opens the piece, and the feeling follows"), qualifier: "the passage opens on There is and the feeling follows it" }]);
  const touched = save("the feeling led twice", "two pieces", "the land move stays as written in version 1", touching);
  assert.ok(touched.ok && touched.rec!.changes[0].touches?.join() === "there", JSON.stringify(touched.ok ? touched.rationale : touched));
  assert.ok(touched.ok && touched.rationale!.find((r) => r.target === "fact")!.asks.length === 1 && /touches the avoid item there/.test(touched.rationale!.find((r) => r.target === "fact")!.asks[0]));
  const said = save("the feeling led twice", "two pieces", "the land move stays; the there habit stays too, and this change leans on its passage once", touching);
  assert.ok(said.ok && said.rationale!.find((r) => r.target === "fact")!.asks.length === 0 && said.rec!.changes[0].touches?.join() === "there");
  const md = render({ name: "plain" }, [h[0], { ...touched.ok ? touched.rec! : (null as never), revised_on: "2026-12-02" }], "md");
  assert.match(md, /\n {4}Touches: the avoid item Opening with There is \[there\]\./);
  // The rationale is shown beside the change's sources either way.
  assert.deepEqual(touched.ok && touched.rationale![0].sources.map((s) => s.quote), two.map((s) => s.quote));
});

test("II.A.2 fix: a moved entry names a skill on file and lands in the folder read; a typo is refused and nothing is stored", () => {
  const ctx: RCtx = { w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: "~/notes", session_id: "s1", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]), hashes: [], drift: null, others: [{ filename: "voice-short/SKILL.md", folder: "~/drafts" }] };
  const body = (moved: unknown[]) => ({ kind: "folder", folder: "~/notes", files: ["voice-plain/SKILL.md"], scattered: ["~/drafts/voice-short/SKILL.md"], moved });
  const typo = checkVoiceReading(body([{ from: "~/drafts/voice-shrot/SKILL.md", to: "~/notes/voice-short/SKILL.md" }]), ctx);
  assert.ok(!typo.ok && typo.missed!.includes(Q.moveMatchAsk("~/drafts/voice-shrot/SKILL.md", ["voice-plain/SKILL.md", "voice-short/SKILL.md"])), JSON.stringify(typo));
  const away = checkVoiceReading(body([{ from: "~/drafts/voice-short/SKILL.md", to: "~/elsewhere/voice-short/SKILL.md" }]), ctx);
  assert.ok(!away.ok && away.missed!.includes(Q.moveToAsk("~/elsewhere/voice-short/SKILL.md", "~/notes")));
  assert.ok(checkVoiceReading(body([{ from: "C:\\Users\\me\\drafts\\voice-short\\SKILL.md", to: "~/notes/voice-short/SKILL.md" }]), ctx).ok);
});

test("III.B.2 invitation: on a revision each example on a changed move is set beside its move and asked about; it holds nothing", () => {
  const h = [v1()];
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const body = { changes: [{ target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: two }], left_intact: "the land move stays as written, and there and maybe hold" };
  const newEx = ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens");
  const fact2 = (examples: unknown[]) => content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples }] });
  const save = (examples: unknown[]) => planSave(h, fact2(examples), body, W, never, never, [], at(10));

  // The ask appears for the changed move's example only, with the move sentence, the passage, and the old example beside it.
  const ck = draftCheck(fact2([newEx]), W, h[0], 100);
  assert.equal(ck.looks.length, 1);
  const lk = ck.looks[0];
  assert.deepEqual([lk.move_id, lk.example, lk.answer], ["fact", 0, null]);
  assert.ok(lk.ask.includes("I open on the fact, unless the feeling is the news.") && lk.ask.includes("I was tired before the meeting began.") && lk.ask.includes("The kettle boiled at six."), lk.ask);
  assert.ok(/optional/i.test(lk.ask) && !lk.candidates);
  assert.ok(ck.next.startsWith("Save the draft as the next version") && ck.next.includes(Q.lookNext(1)));

  // Version 1 and unchanged moves get no ask.
  assert.deepEqual(draftCheck(content(), W, null, 100).looks, []);
  assert.deepEqual(draftCheck(content(), W, h[0], 100).looks, []);

  // A save with no answer goes through; the ask stays open in the reply and the stored example carries no answer.
  const s0 = save([newEx]);
  assert.ok(s0.ok && s0.rec?.version === 2, JSON.stringify(s0));
  assert.equal(s0.ok && s0.looks?.length, 1);
  assert.ok(s0.ok && !("looked" in s0.rec!.content.moves[1].examples[0]));

  // "not quite" gets candidate passages: the change's own sources at save, the newer pieces in the draft check. Without a note the ask stays open; a note closes it. Neither holds the save.
  const nq = { ...newEx, looked: { answer: "not quite" } };
  const nqCheck = draftCheck(fact2([nq]), W, h[0], 100);
  assert.ok(nqCheck.looks[0].candidates!.length > 0 && nqCheck.looks[0].candidates!.every((c) => W.tries.get(c.try_id)!.text.includes(c.passage)));
  const nqSave = save([nq]);
  assert.ok(nqSave.ok);
  assert.deepEqual(nqSave.ok && nqSave.looks![0].candidates!.map((c) => c.passage), ["I missed her more than I expected."]);
  const noted = { ...newEx, looked: { answer: "not quite", note: "the passage opens on the feeling, where the old example opened on the fact" } };
  assert.deepEqual(draftCheck(fact2([noted]), W, h[0], 100).looks, []);
  const sNoted = save([noted]);
  assert.ok(sNoted.ok && sNoted.looks!.length === 0);

  // "shows" closes the ask. An answer the workshop does not know is kept, named back, and still saves.
  const shows = { ...newEx, looked: { answer: "shows" } };
  assert.deepEqual(draftCheck(fact2([shows]), W, h[0], 100).looks, []);
  const sShows = save([shows]);
  assert.ok(sShows.ok && sShows.looks!.length === 0);
  const odd = save([{ ...newEx, looked: { answer: "maybe" } }]);
  assert.ok(odd.ok && /takes "shows" or "not quite"/.test(odd.looks![0].ask));

  // The file prints the look beside the example; earlier saves render as before.
  const skill = { name: "voice-plain" };
  const rec2 = (r: typeof sNoted) => ({ ...(r.ok ? r.rec! : (null as never)), revised_on: "2026-12-02" });
  const md = render(skill, [h[0], rec2(sNoted)], "md");
  assert.match(md, /Example: "I was tired before the meeting began\." .*Looked at against the move, by the writer: not quite\. the passage opens on the feeling/);
  assert.match(render(skill, [h[0], rec2(sShows)], "md"), /Looked at against the move, by the writer: shows\./);
  assert.ok(!render(skill, [h[0], rec2(s0)], "md").includes("Looked at"));
  assert.ok(!render(skill, [h[0]], "md").includes("Looked at"));
  assert.match(render(skill, [h[0], rec2(sShows)], "json"), /"looked": \{\s+"answer": "shows"/);

  // The draft keeps no "looked" key unless the writer sends one, and a looked answer alone is not a change to the move.
  assert.ok(!("looked" in content().moves[0].examples[0]));
  assert.deepEqual(content({ ...BODY, moves: [{ ...BODY.moves[0], examples: [{ ...BODY.moves[0].examples[0], looked: { answer: "Not_quite", note: " n " } }] }, BODY.moves[1]] }).moves[0].examples[0].looked, { answer: "not quite", note: "n", against: BODY.moves[0].sentence });
  const onlyLooked = content({ ...BODY, moves: [{ ...BODY.moves[0], examples: [{ ...BODY.moves[0].examples[0], looked: { answer: "shows" } }] }, BODY.moves[1]] });
  assert.deepEqual(diffContent(h[0].content, onlyLooked).changed, []);
  assert.deepEqual(draftCheck(onlyLooked, W, h[0], 100).looks, []);
});

test("III.B.2 grays: a look-only draft after the save lands as the next version; a look names whose it is and the sentence it was made against; a look carried onto a revised sentence asks again", () => {
  const h = [v1()];
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const body = { changes: [{ target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both new pieces open on a feeling", sources: two }], left_intact: "the land move stays as written, and there and maybe hold" };
  const newEx = ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens");
  const S2 = "I open on the fact, unless the feeling is the news.";
  const fact = (sentence: string, examples: unknown[]) => content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence, examples }] });
  const s2 = planSave(h, fact(S2, [newEx]), body, W, never, never, [], at(10));
  assert.ok(s2.ok && s2.rec);
  const rec2: VersionRec = { ...s2.rec!, revised_on: "2026-12-02" };
  const h2 = [h[0], rec2];
  const skill = { name: "voice-plain" };

  // The ask promises a look before or after the save. After it, a draft that only adds a look lands as version 3, with no entry in changes.
  const lookedEx = { ...newEx, looked: { answer: "shows", note: "it opens on the feeling" } };
  const lo = planSave(h2, fact(S2, [lookedEx]), {}, W, never, never, [], at(30));
  assert.ok(lo.ok && lo.rec?.version === 3 && lo.rec.changes.length === 0 && lo.looks!.length === 0, JSON.stringify(lo));
  assert.equal(lo.ok && lo.rec!.content.moves[1].examples[0].looked?.against, S2);
  // A draft that differs from the saved version nowhere is still the same version.
  const nothing = planSave(h2, fact(S2, [newEx]), {}, W, never, never, [], at(30));
  assert.ok(!nothing.ok && nothing.status === 400 && /same as version 2/.test(nothing.message));
  // The saved file keeps its bytes; version 3 prints the look beside the example, says whose it is, and lists it in What changed.
  const rec3: VersionRec = { ...lo.rec!, revised_on: "2026-12-03" };
  const md3 = render(skill, [...h2, rec3], "md");
  assert.match(md3, /Example: "I was tired before the meeting began\." .*Looked at against the move, by the writer: shows\. it opens on the feeling/);
  assert.match(md3, /- Version 3, 2026-12-03:\n {2}- Looked at against the move, by the writer: fact example 0 \(shows\)\./);
  assert.ok(!render(skill, h2, "md").includes("Looked at"));
  assert.equal(render(skill, h2, "md"), render(skill, [h[0], rec2], "md"));

  // Revise the sentence again with the look carried: it was made against the earlier sentence, so the ask comes back and the file names that sentence.
  const S3 = "I open on the fact, and let the feeling follow it.";
  const carried = fact(S3, [{ ...newEx, looked: { answer: "shows", note: "it opens on the feeling", against: S2 } }]);
  const ck = draftCheck(carried, W, rec3, 100);
  assert.equal(ck.looks.length, 1);
  assert.match(ck.looks[0].ask, /was made when the move read differently/);
  assert.match(ck.looks[0].ask, new RegExp(S3.replace(/[.]/g, "\\.")));
  const rec4: VersionRec = { version: 4, revised_on: "2026-12-04", content: carried, changes: [], left_out: [], left_intact: null };
  assert.ok(render(skill, [...h2, rec3, rec4], "md").includes(`by the writer, when the move read "${S2}": shows.`));
  // Answering again on the new sentence (no "against" sent) closes it, and the ask itself holds nothing (the draft check only names it).
  assert.deepEqual(draftCheck(fact(S3, [{ ...newEx, looked: { answer: "shows" } }]), W, rec3, 100).looks, []);
});
// ---- 02-02 invitations, round three: II.C.2 phrase look, III.C.2 passage look, III.C.3 touch look (all optional, none holds).
const TRACE = { traces: [{ phrase: "A plain voice", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }], unchosen: [] };
const OLD_SUMMARY = BODY.summary;

test("II.C.2 phrase look: a phrase traced to a move this revision removes or rewrites is set beside the moves now; the answer is optional, printed, and asked again when the summary changes", async () => {
  const { summaryPhraseLook } = await import("../src/voice/check.ts");
  const { readLook, oneLine } = await import("../src/voice/content.ts");
  const { settleSummaryLook } = await import("../src/voice/looks.ts");
  const prev = v1();
  const dropFact = content({ ...BODY, moves: [BODY.moves[0]] });
  // Nothing to ask on version 1, with no trace on file, or when no move was removed or rewritten.
  assert.equal(summaryPhraseLook(dropFact, null, [TRACE], undefined), null);
  assert.equal(summaryPhraseLook(dropFact, prev, [], undefined), null);
  assert.equal(summaryPhraseLook(content(), prev, [TRACE], undefined), null);
  // A removed move: the phrase, the move it was traced to, and the moves now, side by side.
  const gone = summaryPhraseLook(dropFact, prev, [TRACE], undefined)!;
  assert.ok(gone && gone.phrases.length === 1 && gone.phrases[0].phrase === "the fact first" && gone.phrases[0].moves[0].status === "removed" && gone.moves_now.length === 1);
  assert.ok(gone.ask.includes('The summary says "the fact first" (traced to fact, which this draft removes)') && gone.ask.includes(`land: "${BODY.moves[0].sentence}"`) && /does the summary still describe the voice/.test(gone.ask) && /Optional, and it holds nothing/.test(gone.ask));
  // A rewritten move: the sentence it read and the sentence it reads now.
  const rewritten = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact unless the feeling is the news." }] });
  const chg = summaryPhraseLook(rewritten, prev, [TRACE], undefined)!;
  assert.ok(chg.phrases[0].moves[0].status === "changed" && chg.ask.includes(`which read "${BODY.moves[1].sentence}" and now reads "I open on the fact unless the feeling is the news."`));
  // The trace sent with the save is the one read; a trace that already leaves the removed move out has nothing to ask.
  assert.equal(summaryPhraseLook(dropFact, prev, [TRACE], { traces: [{ phrase: "a short last line", move_ids: ["land"] }] }), null);
  // A phrase the summary no longer holds is not asked about.
  assert.equal(summaryPhraseLook(content({ ...BODY, summary: "A plain voice that ends short.", moves: [BODY.moves[0]] }), prev, [TRACE], undefined), null);
  // The writer's answer: any "still describes" closes it; "not quite" waits for a note, then closes. Neither holds anything.
  const answered = (look: Record<string, unknown>) => summaryPhraseLook(content({ ...BODY, moves: [BODY.moves[0]], summary_looked: look }), prev, [TRACE], undefined);
  assert.equal(answered({ answer: "still describes" }), null);
  assert.ok(/Add a "note" in your words/.test(answered({ answer: "not quite" })!.ask));
  assert.equal(answered({ answer: "not quite", note: "it is a plain voice, and the fact does not come first now" }), null);
  assert.ok(answered({ answer: "maybe" }), "an answer outside the two words is asked again");
  // The look stays beside the summary it was made against. Changed summary: it asks again, whether or not the writer re-sent "against".
  const answeredPrev: VersionRec = { ...prev, version: 2, content: { ...prev.content, summary_looked: { answer: "still describes", note: "", against: OLD_SUMMARY } } };
  const edited = "A plain voice: the fact first, and a short last line that lands.";
  const carried = content({ ...BODY, summary: edited, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact unless the feeling is the news." }], summary_looked: { answer: "still describes", note: "read again after the edit" } });
  assert.equal(settleSummaryLook(carried, answeredPrev)!.against, edited, "a changed look is read against the current summary");
  const resent = content({ ...BODY, summary: edited, moves: [BODY.moves[0], BODY.moves[1]], summary_looked: { answer: "still describes", against: OLD_SUMMARY } });
  assert.ok(summaryPhraseLook({ ...resent, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact unless the feeling is the news." }] }, answeredPrev, [{ traces: [{ phrase: "the fact first", move_ids: ["fact"] }], unchosen: [] }], undefined)!.carried);
  // Word for word the look the last version holds, re-sent without "against" after the summary changed: it is that version's look, so it asks again.
  const same = content({ ...BODY, summary: edited, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact unless the feeling is the news." }], summary_looked: { answer: "still describes" } });
  const again = summaryPhraseLook(same, answeredPrev, [{ traces: [{ phrase: "the fact first", move_ids: ["fact"] }], unchosen: [] }], undefined);
  assert.ok(again && again.carried && /asks again/.test(again.ask), JSON.stringify(again));
  // The draft check carries it, and names it after the save line.
  const dc = draftCheck(dropFact, W, prev, 100, [], [TRACE]);
  assert.ok(dc.summary_phrase_look && dc.summary_phrase_look.phrases[0].phrase === "the fact first");
  assert.equal(draftCheck(content(), W, prev, 100, [], [TRACE]).summary_phrase_look, undefined);
  // The file prints the writer's look under the summary, says when it was made beside an earlier summary, and lists a look-only change in What changed.
  const recWith = (look: Record<string, unknown>, summary = OLD_SUMMARY): VersionRec => ({ version: 2, revised_on: "2026-12-02", content: content({ ...BODY, summary, summary_looked: look }), changes: [], left_out: [], left_intact: null });
  const md = render({ name: "plain" }, [prev, recWith({ answer: "still describes", note: "the voice is plain" })], "md");
  assert.ok(md.includes("Looked at against the revised moves, by the writer: still describes. the voice is plain"));
  assert.ok(md.includes("Looked at the summary against the revised moves, by the writer: still describes."));
  const old = render({ name: "plain" }, [prev, recWith({ answer: "not quite", note: "n", against: "An older summary." })], "md");
  assert.ok(old.includes('by the writer, when the summary read "An older summary.": not quite. n'));
  assert.ok(!render({ name: "plain" }, [prev], "md").includes("Looked at against the revised moves"));
  // The look is read as given; a note is flattened to one line so it cannot open a heading in the file.
  assert.deepEqual(readLook("Still_Describes"), { answer: "still describes", note: "" });
  assert.equal(readLook({ answer: "not quite", note: "a\n\n## b" })!.note, "a ## b");
  assert.equal(readLook({}), null);
  assert.equal(oneLine(" a \n b "), "a b");
  // Words the 01-01 check reads.
  for (const l of [gone.ask, chg.ask, Q.summaryPhraseNext, again!.ask]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("III.C.2 passage look: each cited passage is set beside the sentence it is cited for; the answer is optional, printed beside the source, and nothing holds", () => {
  const h = [v1()];
  const draft = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples: [ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")] }] });
  const t5 = { try_id: "t5", quote: "I was tired before the meeting began." };
  const t6 = { try_id: "t6", quote: "I missed her more than I expected." };
  const body = (sources: unknown[]) => ({ changes: [{ target: "fact", action: "revise", why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both pieces open on a feeling", sources }], left_intact: "the land move stays as written, and there and maybe hold" });
  const plan = (sources: unknown[]) => planSave(h, draft, body(sources), W, never, never, [], at(10));
  const open = plan([t5, t6]);
  assert.ok(open.ok && open.passage_looks!.length === 2, JSON.stringify(open));
  const first = open.ok ? open.passage_looks![0] : null;
  assert.ok(first && first.ask.includes('fact (the move as it reads now): "I open on the fact, unless the feeling is the news."') && first.ask.includes('Cited for it: "I was tired before the meeting began."') && /does it show that/.test(first.ask) && /Optional, and it holds nothing/.test(first.ask));
  // "shows" closes one; "not quite" waits for a note and then closes. A reads_as is shown in the ask, not mistaken for the answer.
  const some = plan([{ ...t5, looked: { answer: "shows" } }, { ...t6, reads_as: "the feeling opens it", looked: { answer: "not quite" } }]);
  assert.ok(some.ok && some.passage_looks!.length === 1 && /You read it as: the feeling opens it/.test(some.passage_looks![0].ask) && /Add a "note" in your words/.test(some.passage_looks![0].ask));
  const done = plan([{ ...t5, looked: { answer: "shows" } }, { ...t6, looked: { answer: "Not_Quite", note: "it opens the piece; the move is about how it ends" } }]);
  assert.ok(done.ok && done.passage_looks!.length === 0 && done.rec!.changes[0].sources[1].looked!.answer === "not quite" && done.rec!.changes[0].sources[0].looked!.note === "");
  // The file prints each answer beside its source as the writer's.
  const md = render({ name: "plain" }, [h[0], { ...(done.ok ? done.rec! : (null as never)), revised_on: "2026-12-02" }], "md");
  assert.match(md, /Source: "I was tired before the meeting began\." \(.*\)\. Looked at against the move, by the writer: shows\./);
  assert.match(md, /Looked at against the move, by the writer: not quite\. it opens the piece; the move is about how it ends/);
  // No answer, no change to what saves, and the earlier source asks stay.
  assert.ok(plan([t5, t6]).ok && !!open.rec);
  for (const l of [first!.ask, some.ok ? some.passage_looks![0].ask : ""]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quote: "", quotes: [] } as never), null, l);
});

test("III.C.3 touch look: a line of the writer's that names an avoid item is set beside that item's passage in the change; the answer is optional, printed under Touches, and nothing holds", () => {
  const h = [v1()];
  const two = [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }];
  const touching = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open on the fact, unless the feeling is the news.", examples: [{ ...ex("t4", "There is a dog asleep on the step.", "the dog opens the piece, and the feeling follows"), qualifier: "the passage opens on There is and the feeling follows it" }] }] });
  const save = (left_intact: string, across_line = "two pieces", touch_looks?: unknown[]) => planSave(h, touching, { changes: [{ target: "fact", action: "revise", why: "the feeling led twice", kind: "growth", across: "recurring", across_line, sources: two, ...(touch_looks ? { touch_looks } : {}) }], left_intact }, W, never, never, [], at(10));
  // left_intact names the habit: the two lines side by side, the how asked, no hold.
  const named = save("the land move stays; the there habit is untouched, since I did not revise it");
  assert.ok(named.ok && named.touch_looks!.length === 1 && named.rationale!.every((r) => r.asks.length === 0), JSON.stringify(named));
  const look = named.ok ? named.touch_looks![0] : null;
  assert.ok(look && look.named_in === "left_intact" && look.passage.as === "example" && look.passage.quote === "There is a dog asleep on the step." && look.line.includes("the there habit is untouched"));
  assert.ok(look!.ask.includes('your left_intact says "the land move stays; the there habit is untouched') && look!.ask.includes("names the avoid item Opening with There is [there]") && /how does this change touch it/.test(look!.ask) && /Optional, and it holds nothing/.test(look!.ask));
  // across_line naming it counts the same, and then the earlier "say how" ask is not asked a second time.
  const viaAcross = save("the land move stays as written in version 1", "both pieces open the way the there habit does");
  assert.ok(viaAcross.ok && viaAcross.touch_looks!.length === 1 && viaAcross.touch_looks![0].named_in === "across_line" && viaAcross.rationale!.every((r) => r.asks.length === 0), JSON.stringify(viaAcross));
  // The writer's answer: any words close it, it rides on the change, and the file prints it under Touches as the writer's.
  const answered = save("the land move stays; the there habit is untouched", "two pieces", [{ avoid_id: "there", answer: "touches", note: "the example opens on its words; the move says why it is allowed here" }, { avoid_id: "nope", answer: "touches" }]);
  assert.ok(answered.ok && answered.touch_looks!.length === 0);
  assert.deepEqual(answered.ok && answered.rec!.changes[0].touch_looks, [{ avoid_id: "there", answer: "touches", note: "the example opens on its words; the move says why it is allowed here" }]);
  const md = render({ name: "plain" }, [h[0], { ...(answered.ok ? answered.rec! : (null as never)), revised_on: "2026-12-02" }], "md");
  assert.match(md, /Touches: the avoid item Opening with There is \[there\]\.\n/);
  assert.match(md, /How this change touches the avoid item Opening with There is \[there\], by the writer: touches\. the example opens on its words/);
  // An item the writer's lines do not name keeps the earlier ask; nothing new appears for it.
  const unnamed = save("the land move stays as written in version 1");
  assert.ok(unnamed.ok && unnamed.touch_looks!.length === 0 && unnamed.rationale!.some((r) => r.asks.some((a) => /touches the avoid item there/.test(a))));
  for (const l of [look!.ask]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});
// ---- 02-02 invitations, round four (the f1fb735 relocate): six more looks and one grouped meeting per change. All optional, none holds.
const R4_FACT = "I open on the fact, unless the feeling is the news.";
const r4draft = () => content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: R4_FACT, examples: [ex("t5", "I was tired before the meeting began.", "the feeling is the news, so it opens")] }] });
const R4_T5 = { try_id: "t5", quote: "I was tired before the meeting began." };
const R4_T6 = { try_id: "t6", quote: "I missed her more than I expected." };
const r4plan = (over: Record<string, unknown> = {}, sources: unknown[] = [R4_T5, R4_T6], left_intact = "the land move stays as written, and there and maybe hold", draft = r4draft(), action = "revise") =>
  planSave([v1()], draft, { changes: [{ target: "fact", action, why: "the feeling was the news twice", kind: "growth", across: "recurring", across_line: "both pieces open on a feeling", sources, ...over }], left_intact }, W, never, never, [], at(10));

test("II.C.2 pairs: a phrase that shares no word with the move it is traced to is set beside it on the first save; the answer is optional, printed with the trace, and nothing holds", async () => {
  const { summaryGate, draftCheck: dcheck } = await import("../src/voice/check.ts");
  const c = content();
  const letter = { traces: [{ phrase: "A", move_ids: ["land", "fact"], use: true }], unchosen: [] };
  const g = summaryGate(c, W, letter, []);
  assert.ok(g.ok && g.look.pairs.length === 2 && g.look.pairs.every((p) => !p.answered));
  assert.ok(g.ok && g.look.asks.some((a) => /Beside each other: "A" and the move land/.test(a) && /"A" and the move fact/.test(a) && /does each phrase name the move it is traced to/i.test(a) && /holds nothing/.test(a)), JSON.stringify(g));
  // Phrases that carry a word of their move are not set beside it.
  const fine = summaryGate(c, W, { traces: [{ phrase: "A plain voice", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }], unchosen: [] }, []);
  assert.ok(fine.ok && fine.look.pairs.length === 0 && fine.look.asks.length === 0);
  // An answer on the trace closes it ("names it", or "not quite" with a note); a bare "not quite" stays open. The trace keeps the answer as given.
  const withLook = (looked: Record<string, unknown>) => summaryGate(c, W, { traces: [{ ...letter.traces[0], looked }], unchosen: [] }, []);
  const named = withLook({ answer: "Names_It", note: "A stands for the whole voice" });
  assert.ok(named.ok && named.look.asks.every((a) => !/Beside each other/.test(a)) && named.reading!.traces[0].looked!.answer === "names it");
  assert.ok(withLook({ answer: "not quite" }).ok && (withLook({ answer: "not quite" }) as { look: { pairs: { answered: boolean }[] } }).look.pairs.every((p) => !p.answered));
  assert.ok((withLook({ answer: "not quite", note: "it names nothing" }) as { look: { pairs: { answered: boolean }[] } }).look.pairs.every((p) => p.answered));
  // The first save's printed file carries the writer's answer beside the trace.
  const rec: VersionRec = { version: 1, revised_on: "2026-12-02", content: { ...c, summary_trace: named.ok ? named.reading! : undefined }, changes: [], left_out: [], left_intact: null };
  assert.match(render({ name: "plain" }, [rec], "md"), /"A" names the move land and fact .*\(looked at beside them, by the writer: names it\. A stands for the whole voice\)/);
  // The draft check carries the ask too, since it needs no changes body.
  const dc = dcheck(c, W, null, 100, [], [letter]);
  assert.ok(dc.summary_look.asks.some((a) => /Beside each other: "A"/.test(a)));
  assert.equal(judgingWord({ feature: g.ok ? g.look.asks.find((a) => /Beside each other/.test(a))! : "", where: "", pattern: "", quotes: [] }), null);
});

test("II.C.2 stale look: a summary look made beside moves that are rewritten later asks again and the file says what the writer saw", async () => {
  const { summaryPhraseLook } = await import("../src/voice/check.ts");
  const { settleSummaryLook, lookStale } = await import("../src/voice/looks.ts");
  const prev = v1();
  const moves = BODY.moves.map((m) => ({ move_id: m.id, sentence: m.sentence }));
  const lookedPrev: VersionRec = { ...prev, version: 2, content: { ...prev.content, summary_looked: { answer: "still describes", note: "fits", against: OLD_SUMMARY, against_moves: moves } } };
  // A new look is made beside the moves as they read now; the same words stay beside the moves they were made beside.
  const fresh = content({ ...BODY, summary_looked: { answer: "still describes", note: "new words" } });
  assert.deepEqual(settleSummaryLook(fresh, lookedPrev)!.against_moves, moves);
  const kept = content({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: R4_FACT }], summary_looked: { answer: "still describes", note: "fits" } });
  assert.deepEqual(settleSummaryLook(kept, lookedPrev)!.against_moves, moves, "the same words are the earlier look, still beside what it saw");
  // Rewrite fact later: the look is stale by that move, and the ask comes back naming what was seen, even though no phrase traces to the rewritten line.
  const st = lookStale(kept, settleSummaryLook(kept, lookedPrev)!);
  assert.ok(!st.summary && st.moves.length === 1 && st.moves[0].move_id === "fact" && st.moves[0].was === BODY.moves[1].sentence);
  const ask = summaryPhraseLook(kept, lookedPrev, [{ traces: [{ phrase: "a short last line", move_ids: ["land"] }], unchosen: [] }], undefined);
  assert.ok(ask && ask.carried && ask.phrases.length === 0 && /you saw fact: "/.test(ask.ask) && /asks again/.test(ask.ask) && ask.ask.includes(`The summary reads "${BODY.summary}"`), JSON.stringify(ask));
  // Moves unchanged: no ask. An older look with no stored moves is not stale by moves.
  assert.equal(summaryPhraseLook(content({ ...BODY, summary_looked: { answer: "still describes", note: "fits" } }), lookedPrev, [TRACE], undefined), null);
  assert.deepEqual(lookStale(kept, { answer: "still describes", note: "", against: BODY.summary }).moves, []);
  // The file prints what it read when the writer looked, so it does not claim a look at the rewritten line.
  const rec: VersionRec = { version: 3, revised_on: "2026-12-03", content: { ...kept, summary_looked: { answer: "still describes", note: "fits", against: BODY.summary, against_moves: moves } }, changes: [], left_out: [], left_intact: null };
  const md = render({ name: "plain" }, [prev, lookedPrev, rec], "md");
  assert.ok(md.includes(`by the writer, when fact read "${BODY.moves[1].sentence}": still describes. fits`), md);
  // The draft check carries it (it needs no changes body).
  const dc = draftCheck(kept, W, lookedPrev, 100, [], [{ traces: [{ phrase: "a short last line", move_ids: ["land"] }], unchosen: [] }]);
  assert.ok(dc.summary_phrase_look && dc.summary_phrase_look.carried);
  assert.equal(judgingWord({ feature: ask!.ask, where: "", pattern: "", quotes: [] }), null);
});

test("III.C.2 removal look: passages cited for a removed move are set beside the sentence it had, asking whether they show why it goes", () => {
  const plan = r4plan({ why: "the move no longer describes what the pieces do" }, [R4_T5, R4_T6], "the land move stays as written, and there and maybe hold", content({ ...BODY, moves: [BODY.moves[0]] }), "remove");
  assert.ok(plan.ok && plan.passage_looks!.length === 2 && plan.passage_looks!.every((p) => p.removed && p.text === BODY.moves[1].sentence), JSON.stringify(plan));
  const b = plan.ok ? plan.change_looks!.find((x) => x.target === "fact")! : null;
  assert.ok(b && b.removed && b.sentence === BODY.moves[1].sentence && b.passages.length === 2 && b.questions.some((q) => q.kind === "passages" && /why it goes/.test(q.ask)));
  assert.ok(b!.ask.includes(`"${BODY.moves[1].sentence}"`) && /now removed/.test(b!.ask));
  // The writer's answers on the sources close it; a removal still saves with none.
  const done = r4plan({ why: "the move no longer describes what the pieces do" }, [{ ...R4_T5, looked: { answer: "shows" } }, { ...R4_T6, looked: { answer: "not quite", note: "it shows a different move" } }], "the land move stays as written, and there and maybe hold", content({ ...BODY, moves: [BODY.moves[0]] }), "remove");
  assert.ok(done.ok && done.passage_looks!.length === 0 && !(done.change_looks ?? []).some((x) => x.questions.some((q) => q.kind === "passages")));
  for (const l of [b!.ask, plan.ok ? plan.passage_looks![0].ask : ""]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("III.B.1 recurring look: every source answered 'not quite' while the change saves as recurring is set beside the recurring claim; it still saves, and the answer is printed", () => {
  const nq = (t: { try_id: string; quote: string }) => ({ ...t, looked: { answer: "not quite", note: "it shows a different thing" } });
  const p = r4plan({}, [nq(R4_T5), nq(R4_T6)]);
  assert.ok(p.ok && !!p.rec && p.rec.changes[0].across === "recurring", "it still saves as recurring");
  const q = p.ok ? p.change_looks![0].questions.find((x) => x.kind === "recurring") : null;
  assert.ok(q && /you marked this change recurring \("both pieces open on a feeling"\) and answered "not quite" on every cited passage/.test(q.ask) && /holds nothing/.test(q.ask), JSON.stringify(p));
  // One source that shows, or a plain isolated change: no such ask.
  assert.ok(!(r4plan({}, [nq(R4_T5), { ...R4_T6, looked: { answer: "shows" } }]).ok && (r4plan({}, [nq(R4_T5), { ...R4_T6, looked: { answer: "shows" } }]) as { change_looks?: { questions: { kind: string }[] }[] }).change_looks?.some((x) => x.questions.some((y) => y.kind === "recurring"))));
  // The writer's answer closes it and is printed under the across line as theirs.
  const a = r4plan({ across_looked: { answer: "still recurring", note: "the pieces share the opening, not the passage" } }, [nq(R4_T5), nq(R4_T6)]);
  assert.ok(a.ok && !(a.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "recurring")));
  const md = render({ name: "plain" }, [v1(), { ...(a.ok ? a.rec! : (null as never)), revised_on: "2026-12-03" }], "md");
  assert.match(md, /Across the pieces \(recurring\): both pieces open on a feeling\n\s+Looked at the recurring claim against the passages, by the writer: still recurring\. the pieces share the opening/);
  // An answer sent where the ask does not apply is not printed.
  const off = r4plan({ across_looked: { answer: "isolated" } });
  assert.ok(off.ok && off.rec!.changes[0].across_looked === undefined);
  assert.equal(judgingWord({ feature: q!.ask, where: "", pattern: "", quotes: [] }), null);
});

test("III.C.3 thin reason look: a reason with no real word is set beside the move and its passages and asked about; no word floor, nothing holds", () => {
  const p = r4plan({ why: "x" });
  assert.ok(p.ok && !!p.rec && p.rec.changes[0].why === "x", "a one-letter reason still saves");
  const q = p.ok ? p.change_looks![0].questions.find((y) => y.kind === "why") : null;
  assert.ok(q && /your reason reads "x"/.test(q.ask) && q.ask.includes(R4_FACT) && /No length is asked/.test(q.ask), JSON.stringify(p));
  assert.ok(p.ok && p.change_looks![0].ask.includes("I was tired before the meeting began."), "the passages sit in the same block");
  // A reason with words opens nothing. The writer's own line closes it, and the file prints it.
  const ok = r4plan({ why: "the feeling led twice" });
  assert.ok(ok.ok && !(ok.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "why")));
  const a = r4plan({ why: "x", why_looked: { answer: "says it", note: "the feeling was the news in both pieces" } });
  assert.ok(a.ok && !(a.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "why")) && a.rec!.changes[0].why_looked!.answer === "says it");
  const md = render({ name: "plain" }, [v1(), { ...(a.ok ? a.rec! : (null as never)), revised_on: "2026-12-03" }], "md");
  assert.match(md, /Looked at the reason against the move and its passages, by the writer: says it\. the feeling was the news in both pieces/);
  assert.equal(judgingWord({ feature: q!.ask, where: "", pattern: "", quotes: [] }), null);
});

test("III.C.3 stays look: a left_intact line that names a move this version revises is set beside the revision; the answer is optional and printed", () => {
  const p = r4plan({}, [R4_T5, R4_T6], "fact stays exactly as written, and there and maybe hold; land stays too");
  assert.ok(p.ok && !!p.rec);
  const q = p.ok ? p.change_looks![0].questions.find((y) => y.kind === "stays") : null;
  assert.ok(q && q.ask.includes(`It read "${BODY.moves[1].sentence}"; it now reads "${R4_FACT}"`) && /does the line still hold/.test(q.ask) && /holds nothing/.test(q.ask), JSON.stringify(p));
  // A line that does not name the revised move has no such ask.
  const none = r4plan({}, [R4_T5, R4_T6], "the land move stays as written, and there and maybe hold");
  assert.ok(none.ok && !(none.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "stays")));
  // The writer's answer closes it and the file prints it under the change.
  const a = r4plan({ stays_looked: { answer: "not quite", note: "the move now opens on the feeling when it is the news" } }, [R4_T5, R4_T6], "fact stays exactly as written, and there and maybe hold; land stays too");
  assert.ok(a.ok && !(a.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "stays")));
  const md = render({ name: "plain" }, [v1(), { ...(a.ok ? a.rec! : (null as never)), revised_on: "2026-12-03" }], "md");
  assert.match(md, /Looked at the left_intact line against this revision, by the writer: not quite\. the move now opens on the feeling/);
  assert.equal(judgingWord({ feature: q!.ask, where: "", pattern: "", quotes: [] }), null);
});

test("Round four grouping: every look for one change arrives in one block, passages listed once, one numbered question per group; answers stay per item", () => {
  const p = r4plan({ why: "x" }, [{ ...R4_T5, looked: { answer: "not quite", note: "other" } }, { ...R4_T6, looked: { answer: "not quite", note: "other" } }], "fact stays exactly as written, and there and maybe hold");
  assert.ok(p.ok && p.change_looks!.length === 1, JSON.stringify(p));
  const b = p.ok ? p.change_looks![0] : null;
  const kinds = b!.questions.map((x) => x.kind);
  assert.ok(kinds.includes("recurring") && kinds.includes("why") && kinds.includes("stays"), kinds.join());
  assert.equal(b!.ask.split("I was tired before the meeting began.").length - 1, 1, "each passage is listed once in the block");
  assert.ok(/\(1\) .*\(2\) /.test(b!.ask));
  // Six sources on one change are one block, one passages question.
  const six = Array.from({ length: 6 }, (_, i) => ({ try_id: i % 2 ? "t6" : "t5", quote: i % 2 ? "I missed her more than I expected." : "I was tired before the meeting began." }));
  const s = r4plan({}, six);
  assert.ok(s.ok && s.change_looks!.length === 1 && s.change_looks![0].passages.length === 6 && s.change_looks![0].questions.filter((x) => x.kind === "passages").length === 1, JSON.stringify(s));
  // A change with nothing to ask has no block.
  const quiet = r4plan({}, [{ ...R4_T5, looked: { answer: "shows" } }, { ...R4_T6, looked: { answer: "shows" } }]);
  assert.ok(quiet.ok && !(quiet.change_looks ?? []).some((x) => x.questions.some((y) => y.kind === "passages")));
});
// ---- 02-02 invitations, round five (the 96c9788 relocate, III.C.3 at L2*): the stays line also meets removals and revised avoid items; a thin across_line gets the thin-words look.
const r5plan = (target: string, action: string, draft: Content, left_intact: string, over: Record<string, unknown> = {}) =>
  planSave([v1()], draft, { changes: [{ target, action, why: "the pieces changed what the voice does here", kind: "growth", across: "recurring", across_line: "both new pieces show it", sources: [R4_T5, R4_T6], ...over }], left_intact }, W, never, never, [], at(10));
const staysQ = (p: ReturnType<typeof r5plan>) => (p.ok ? (p.change_looks ?? []).flatMap((b) => b.questions).find((q) => q.kind === "stays") : undefined);

test("III.C.3 stays look, round five: a left_intact line that says a move stays while it is removed, or an avoid item stays while it is revised or removed, is set beside what this version did", () => {
  const noFact = content({ ...BODY, moves: [BODY.moves[0]] });
  // A removed move named as staying: the sentence it had, and that this version removes it.
  const rm = r5plan("fact", "remove", noFact, "fact stays as written; land, there and maybe hold");
  const q = staysQ(rm);
  assert.ok(rm.ok && !!rm.rec && q && /names the move fact, which this version removes/.test(q.ask) && q.ask.includes(`It read "${BODY.moves[1].sentence}"; this version removes it.`) && /does the line still hold/.test(q.ask) && /holds nothing/.test(q.ask), JSON.stringify(rm));
  // It sits in the removal's own block, beside the passages question that is already there.
  assert.ok(rm.ok && rm.change_looks!.filter((b) => b.target === "fact").length === 1 && rm.change_looks![0].questions.some((x) => x.kind === "passages"));
  // A removal the line does not name has no such ask.
  assert.equal(staysQ(r5plan("fact", "remove", noFact, "the land move stays as written, and there and maybe hold")), undefined);
  // A revised avoid item named as staying: the habit line as it read and as it reads now.
  const reHabit = content({ ...BODY, avoid: [{ ...BODY.avoid[0], habit: "Opening with There is or There are." }, BODY.avoid[1]] });
  const av = r5plan("there", "revise", reHabit, "there stays exactly as it is; land, fact and maybe hold");
  const qa = staysQ(av);
  assert.ok(av.ok && qa && /names the avoid item there, which this version revises/.test(qa.ask) && qa.ask.includes(`It read "${BODY.avoid[0].habit}"; it now reads "Opening with There is or There are."`), JSON.stringify(av));
  // An avoid item whose habit line is the same while other parts changed says so.
  const sameHabit = content({ ...BODY, avoid: [{ ...BODY.avoid[0], steer: "Start on the thing that is happening." }, BODY.avoid[1]] });
  const qs2 = staysQ(r5plan("there", "revise", sameHabit, "there stays exactly as it is; land, fact and maybe hold"));
  assert.ok(qs2 && /other parts of it changed in this version/.test(qs2.ask), qs2?.ask);
  // A removed avoid item named as staying.
  const noMaybe = content({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] });
  const ra = r5plan("maybe", "remove", noMaybe, "maybe stays as it is; land, fact and there hold");
  assert.ok(ra.ok && staysQ(ra) && /names the avoid item maybe, which this version removes/.test(staysQ(ra)!.ask), JSON.stringify(ra));
  // The answer closes it, rides on the change, and prints under the removal as the writer's.
  const done = r5plan("fact", "remove", noFact, "fact stays as written; land, there and maybe hold", { stays_looked: { answer: "not quite", note: "fact goes, so the line is out of date" } });
  assert.ok(done.ok && !staysQ(done) && done.rec!.changes[0].stays_looked!.answer === "not quite");
  const md = render({ name: "plain" }, [v1(), { ...(done.ok ? done.rec! : (null as never)), revised_on: "2026-12-04" }], "md");
  assert.match(md, /Looked at the left_intact line against this removal, by the writer: not quite\. fact goes, so the line is out of date/);
  // An answer sent where the line does not name the item is dropped.
  const off = r5plan("fact", "remove", noFact, "the land move stays as written, and there and maybe hold", { stays_looked: { answer: "still holds" } });
  assert.ok(off.ok && off.rec!.changes[0].stays_looked === undefined);
  for (const l of [q!.ask, qa!.ask, qs2!.ask]) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("III.C.3 across line look: an across_line under two real words is set beside the passages and the reason; no floor, nothing holds, the answer is printed under the across line", () => {
  const p = r4plan({ across_line: "x" });
  assert.ok(p.ok && !!p.rec && p.rec.changes[0].across_line === "x", "an across_line of x still saves");
  const q = p.ok ? p.change_looks![0].questions.find((y) => y.kind === "across_line") : null;
  assert.ok(q && /your across_line reads "x"/.test(q.ask) && q.ask.includes("the feeling was the news twice") && /No length is asked/.test(q.ask) && /holds nothing|leave it/.test(q.ask), JSON.stringify(p));
  // Same block as the passages, so the line sits beside them.
  assert.ok(p.ok && p.change_looks![0].passages.length === 2 && p.change_looks!.length === 1);
  // A line with words opens nothing; it is the writer's, printed as written.
  const ok = r4plan({ across_line: "both pieces open on a feeling" });
  assert.ok(ok.ok && !(ok.change_looks ?? []).some((b) => b.questions.some((y) => y.kind === "across_line")));
  // The answer (or a longer line) closes it; the file prints the answer under the across line.
  const a = r4plan({ across_line: "x", line_looked: { answer: "says it", note: "two new pieces open on the feeling before the fact" } });
  assert.ok(a.ok && !(a.change_looks ?? []).some((b) => b.questions.some((y) => y.kind === "across_line")) && a.rec!.changes[0].line_looked!.answer === "says it");
  const md = render({ name: "plain" }, [v1(), { ...(a.ok ? a.rec! : (null as never)), revised_on: "2026-12-04" }], "md");
  assert.match(md, /Across the pieces \(recurring\): x[^\n]*\n\s+Looked at the across line against the passages, by the writer: says it\. two new pieces open on the feeling/);
  // An answer sent where the line is not thin is dropped. An empty across_line still holds, as before.
  const off = r4plan({ line_looked: { answer: "says it" } });
  assert.ok(off.ok && off.rec!.changes[0].line_looked === undefined);
  const empty = r4plan({ across_line: "  " });
  assert.ok(!empty.ok && empty.status === 400);
  assert.equal(judgingWord({ feature: q!.ask, where: "", pattern: "", quotes: [] }), null);
});
