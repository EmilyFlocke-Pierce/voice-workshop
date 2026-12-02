import { pathToFileURL } from "node:url";
const A = "C:/Users/hellz/AppData/Local/Temp/vw-fghi-relocate/app/src/voice/";
const imp = (p) => import(pathToFileURL(A + p).href);
const { readDraft } = await imp("content.ts");
const { buildSources } = await imp("sources.ts");
const { draftCheck, summaryGate, qualifierReads, exampleFlags, CLEAR_LINE_WORDS, CLEAR_PAIR_WORDS, SUMMARY_WORDS } = await imp("check.ts");
const { planSave, diffContent } = await imp("save.ts");
const { checkVoiceReading } = await imp("readings.ts");
const { render } = await imp("render.ts");
const Q = await imp("invites.ts");

const at = (n, session = "s1") => ({ id: "t", created: `2026-11-30T10:${String(n).padStart(2,"0")}:00Z`, session });
const T = (id, text, n, session = "s1") => ({ id, text, created_at: `2026-11-30T10:${String(n).padStart(2,"0")}:00Z`, session_id: session, style: "plain" });
const P = [
  T("t1","The kettle boiled at six. I felt the morning start without me. It held.",1),
  T("t2","There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.",2),
  T("t3","The bus was late again. I was glad of the quiet. It held.",3),
  T("t4","There is a dog asleep on the step. Maybe he waits for someone. Fine.",4),
  T("t5","I was tired before the meeting began. The room was cold. It held.",20,"s2"),
  T("t6","I missed her more than I expected. The letter came on Tuesday. Done.",21,"s2"),
];
const claimRow = (id, pattern_id, kind, n, interpretation) => ({ id, pattern_id, kind, function: null, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: `2026-11-30T10:${String(n).padStart(2,"0")}:00Z` });
const rows = {
  patterns: [
    { id: "pl", lookback_id: "L1", name: "short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }, { piece: "P3", quote: "It held." }]) },
    { id: "pf", lookback_id: "L1", name: "plain fact first", inclusion_rule: "fact opens", instances: JSON.stringify([{ piece: "P1", quote: "The kettle boiled at six." }, { piece: "P3", quote: "The bus was late again." }]) },
    { id: "pt", lookback_id: "L1", name: "There is opening", inclusion_rule: "opens with There is", instances: JSON.stringify([{ piece: "P2", quote: "There is" }, { piece: "P4", quote: "There is" }]) },
    { id: "pm", lookback_id: "L1", name: "maybe softening", inclusion_rule: "Maybe", instances: JSON.stringify([{ piece: "P2", quote: "Maybe it was always there." }, { piece: "P4", quote: "Maybe he waits for someone." }]) },
    { id: "po", lookback_id: "L1", name: "one-word ending", inclusion_rule: "one word", instances: JSON.stringify([{ piece: "P2", quote: "Enough." }]) },
    { id: "po2", lookback_id: "L2", name: "One-word ending", inclusion_rule: "one word", instances: JSON.stringify([{ piece: "P4", quote: "Fine." }]) },
  ],
  pieces: ["t1","t2","t3","t4"].flatMap((t,i) => [{ lookback_id: "L1", label: `P${i+1}`, try_id: t }, { lookback_id: "L2", label: `P${i+1}`, try_id: t }]),
  claims: [
    claimRow("cl","pl","taste",1,"a short last line lets the piece land"),
    claimRow("cf","pf","taste",2,"the fact comes before the feeling"),
    claimRow("ct","pt","default",3,"it puts the reader in a waiting room before anything happens"),
    claimRow("cm","pm","default",4,"Maybe takes back what the fact just said"),
    claimRow("co","po","taste",5,"a one-word close"),
    claimRow("co2","po2","unclear",6,"I cannot tell yet"),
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
    { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1","It held.","the short close lands the piece")] },
    { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1","The kettle boiled at six.","the fact comes before any feeling")] },
  ],
  avoid: [
    { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." },
    { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses weight." }, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }], steer: "Cut the Maybe sentence." },
  ],
  pitfall_patterns: [{ avoid_ids: ["there","maybe"], how_they_pull: "They come together in the same pieces.", steer: "Cut both." }],
};
const never = () => false;
const rd = (b) => { const r = readDraft(W, b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const v1 = () => ({ version: 1, revised_on: "2026-11-30", content: rd(BODY), changes: [], left_out: [], left_intact: null });
const show = (label, obj) => console.log(JSON.stringify({ label, ...obj }));
const hold = (r) => r && (r.ok === false || r.ok === undefined && (r.status === 409 || r.status === 400));
const gate = (c, raw, earlier = []) => summaryGate(c, W, raw, earlier);

const traces = [{ phrase: "A plain voice", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }];

// ----- II.C.2 lift cases from 1a4c98b -----
const empty = rd({ ...BODY, summary: "" });
const oneWord = rd({ ...BODY, summary: "Plain." });
const vague = rd({ ...BODY, summary: "A quiet way of writing." });
const sh = rd({ ...BODY, summary: "A voice from my look back: a short landing on the fact." });
show("II.C.2 empty summaryGate", { holds: !gate(empty, undefined).ok, ask: gate(empty, undefined).ask, planSaveStillOk: planSave([], empty, {}, W, never, never).ok });
show("II.C.2 empty draftCheck next", { next: draftCheck(empty, W, null, 100).next });
show("II.C.2 one-word summaryGate", { holds: !gate(oneWord, undefined).ok, ask: gate(oneWord, undefined).ask });
show("II.C.2 vague no moves no use", { holds: !gate(vague, undefined).ok, missed: gate(vague, undefined).missed });
const shg = gate(sh, undefined);
show("II.C.2 shorthand summaryGate", { holds: !shg.ok, ask: shg.ask, planSaveStillOk: planSave([], sh, {}, W, never, never).ok, next: draftCheck(sh, W, null, 100).next });
const untraced = gate(rd(BODY), undefined);
show("II.C.2 untraced BODY summary", { holds: !untraced.ok, missed: untraced.missed });
show("II.C.2 traced at save", { ok: gate(rd(BODY), { traces, unchosen: [] }).ok });
show("II.C.2 earlier trace stands", { ok: gate(rd(BODY), undefined, [{ traces, unchosen: [] }]).ok });
const five = rd({ ...BODY, summary: "One two three four five" });
show("II.C.2 five real words", { holds: !gate(five, undefined).ok, ask: gate(five, undefined).ask, words: 5, floor: SUMMARY_WORDS });
const habitSum = rd({ ...BODY, summary: "A plain voice: the fact first and a short last line. There is a crack in the cup." });
show("II.C.2 habit wording untraced", { holds: !gate(habitSum, { traces, unchosen: [] }).ok, missed: gate(habitSum, { traces, unchosen: [] }).missed });
show("II.C.2 habit wording steered", { ok: gate(habitSum, { traces: [...traces, { phrase: "There is a crack in the cup.", avoid_ids: ["there"] }], unchosen: [] }).ok });
show("II.C.2 unchosen why thin", { holds: !gate(habitSum, { traces, unchosen: [{ phrase: "There is a crack in the cup.", why: "ok" }] }).ok });
show("II.C.2 unchosen why four words", { ok: gate(habitSum, { traces, unchosen: [{ phrase: "There is a crack in the cup.", why: "it could read as the habit I steer from, but I kept the words to name it" }] }).ok });
show("II.C.2 stale earlier trace after habit added", { holds: !gate(habitSum, undefined, [{ traces, unchosen: [] }]).ok });

// ----- I.B.3 -----
const withEx = (e) => ({ ...BODY, moves: [{ ...BODY.moves[0], examples: [e] }, BODY.moves[1]] });
const flagged = planSave([], rd(withEx(ex("t1","The kettle boiled at six."))), {}, W, never, never);
show("I.B.3 v1 unqualified not-instance", { holds: !flagged.ok, status: flagged.status, ask: flagged.ask });
const thinQ = planSave([], rd(withEx({ ...ex("t1","The kettle boiled at six."), qualifier: "it does show" })), {}, W, never, never);
show("I.B.3 v1 three-word qualifier", { qualifierReads: qualifierReads("it does show"), holds: !thinQ.ok, next: draftCheck(rd(withEx({ ...ex("t1","The kettle boiled at six."), qualifier: "it does show" })), W, null, 100).next?.slice(0,80) });
const okQ = planSave([], rd(withEx({ ...ex("t1","The kettle boiled at six."), qualifier: "this passage opens the piece; the close is the move" })), {}, W, never, never);
show("I.B.3 v1 four-plus-word qualifier saves", { ok: okQ.ok, qualifierReads: qualifierReads("this passage opens the piece; the close is the move") });

// ----- II.A.2 typo fix -----
const folderCtx = { w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: "~/notes", session_id: "s1", versionSessions: new Map([[1,"s1"]]), versionTimes: new Map([[1, P[0].created_at]]), hashes: [], drift: null, others: [{ filename: "voice-short/SKILL.md", folder: "~/drafts" }] };
const folderBody = (moved, over = {}) => ({ kind: "folder", folder: "~/notes", files: ["voice-plain/SKILL.md"], scattered: ["~/drafts/voice-short/SKILL.md"], moved, ...over });
const typo = checkVoiceReading(folderBody([{ from: "~/drafts/voice-shrot/SKILL.md", to: "~/notes/voice-short/SKILL.md" }]), folderCtx);
const away = checkVoiceReading(folderBody([{ from: "~/drafts/voice-short/SKILL.md", to: "~/elsewhere/voice-short/SKILL.md" }]), folderCtx);
const okMove = checkVoiceReading(folderBody([{ from: "C:\\Users\\me\\drafts\\voice-short\\SKILL.md", to: "~/notes/voice-short/SKILL.md" }]), folderCtx);
const problemOnly = checkVoiceReading({ kind: "folder", folder: "~/notes", files: ["voice-plain/SKILL.md"], scattered: [], moved: [], problem: "the drafts folder stands because that skill is a scratch copy I do not reuse" }, folderCtx);
show("II.A.2 typo from", { holds: !typo.ok, missed: typo.missed });
show("II.A.2 to outside folder", { holds: !away.ok, missed: away.missed });
show("II.A.2 windows path from endsWith", { ok: okMove.ok });
show("II.A.2 problem without move, two folders on file, nothing scattered", { ok: problemOnly.ok, missed: problemOnly.missed });

// ----- III.A.2 / A.3 -----
const dctx = { w: W, h: [v1()], filename: "voice-plain/SKILL.md", folder: null, session_id: "s2", versionSessions: new Map([[1,"s1"]]), versionTimes: new Map([[1, P[0].created_at]]), hashes: [], drift: { id: "D", version: 1, try_ids: ["t4","t5","t6"] } };
const land = { id: "land", call: "persists", quotes: [{ try_id: "t5", quote: "It held." }] };
const fact = { id: "fact", call: "absent", pattern: "isolated", why: "neither new piece opens on a plain fact" };
const cmp = (avoid, over = {}) => checkVoiceReading({ kind: "compare", moves: [land, fact], avoid, pattern: "isolated", ...over }, dctx);
show("III.A.2 avoid empty (L1 next case)", { holds: !cmp([]).ok, missed: cmp([]).missed });
show("III.A.2 appears empty on marked habits", { holds: !cmp([{ id: "there", appears: [] }, { id: "maybe", appears: [] }]).ok, missed: cmp([{ id: "there", appears: [] }, { id: "maybe", appears: [] }]).missed });
const readAvoid = [{ id: "there", appears: [{ try_id: "t4", quote: "There is a dog asleep on the step." }], pattern: "isolated" }, { id: "maybe", appears: [], not_shown: "the Maybe line here is a question the piece answers" }];
show("III.A.2 quoted or not_shown stores", { ok: cmp(readAvoid).ok });
show("III.A.2 not_shown three words", { holds: !cmp([{ id: "there", appears: [{ try_id: "t4", quote: "There is a dog asleep on the step." }], pattern: "isolated" }, { id: "maybe", appears: [], not_shown: "just a maybe" }]).ok });
show("III.A.2 overall why omitted still stores", { ok: cmp(readAvoid).ok, why: cmp(readAvoid).parts?.why ?? null });
const decoy = checkVoiceReading({ kind: "flag", as: { what: "returning habit", id: "there" }, trend: "recurring", passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, passages: [{ try_id: "t5", quote: "The room was cold." }] }, dctx);
show("III.A.3 decoy second piece (L1 next case)", { holds: !decoy.ok, message: decoy.message });
const thinShows = checkVoiceReading({ kind: "flag", as: { what: "returning habit", id: "there" }, trend: "recurring", passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, passages: [{ try_id: "t5", quote: "The room was cold.", shows: "a cold room" }] }, dctx);
show("III.A.3 shows three words", { holds: !thinShows.ok, message: thinShows.message });
const okShows = checkVoiceReading({ kind: "flag", as: { what: "returning habit", id: "there" }, trend: "recurring", passage: { try_id: "t4", quote: "There is a dog asleep on the step." }, passages: [{ try_id: "t5", quote: "The room was cold.", shows: "it sets a scene before anything happens" }] }, dctx);
show("III.A.3 shows four-plus words stores", { ok: okShows.ok });

// ----- revisions: helpers -----
const landRev = rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer." }, BODY.moves[1]] });
const chg = (over = {}) => ({ target: "land", action: "revise", why: "three words is what I meant to keep", kind: "growth", across: "recurring", across_line: "two new pieces still land short", sources: [{ try_id: "t5", quote: "It held." }, { try_id: "t6", quote: "Done." }], ...over });
// t6 "Done." is a close, not on file for land instances (t1/t3 It held). May be ok as new source.
// Wait: land examples still the v1 "It held." from t1 - carried! Need to handle.
const ps = (draft, body, prevAt = `2026-11-30T10:10:00Z`) => planSave([v1()], draft, body, W, never, never, [], prevAt);

// III.B.1 isolated removal
const noFact = rd({ ...BODY, moves: [BODY.moves[0]] });
const remIso = ps(noFact, { changes: [{ target: "fact", action: "remove", why: "x", kind: "growth", across: "isolated", across_line: "one piece", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }] }], left_intact: "the land move stays as written in version 1" });
show("III.B.1 isolated removal (L1 next case)", { holds: !remIso.ok, status: remIso.status, asks: remIso.asks });
const remWatch = ps(noFact, { changes: [{ target: "fact", action: "watch", drift_id: "D", across: "isolated", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }], why: "one piece so far" }] }, `2026-11-30T10:10:00Z`);
// driftExists never() so watch may fail missing drift
const remWatch2 = planSave([v1()], noFact, { changes: [{ target: "fact", action: "watch", drift_id: "D", across: "isolated", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }], why: "one piece so far" }] }, W, never, (d) => d === "D", [], `2026-11-30T10:10:00Z`);
show("III.B.1 watched removal keeps item", { ok: remWatch2.ok, version: remWatch2.rec?.version ?? null, watch: remWatch2.watch?.length, contentHasFact: remWatch2.ok && (remWatch2.rec ? remWatch2.rec.content.moves.some((m) => m.id === "fact") : rd(BODY).moves.some((m) => m.id === "fact") && remWatch2.watch?.length === 1) });

// III.B.2 carried / habit on revision
const carried = ps(landRev, { changes: [chg()], left_intact: "the fact move stays as written in version 1" });
show("III.B.2 carried v1 example still on revised sentence", { holds: !carried.ok, status: carried.status, ask: carried.ask });
const habitEx = rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer.", examples: [ex("t4","There is a dog asleep on the step.","a close after a scene")] }, BODY.moves[1]] });
const habitSave = ps(habitEx, { changes: [chg({ sources: [{ try_id: "t5", quote: "It held." }, { try_id: "t6", quote: "Done." }] })], left_intact: "the fact move stays as written in version 1" });
show("III.B.2 habit example on revised move", { holds: !habitSave.ok, ask: habitSave.ask });
const thinQualRev = ps(rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer.", examples: [{ ...ex("t1","It held.","the short close lands the piece"), qualifier: "it does show" }] }, BODY.moves[1]] }), { changes: [chg()], left_intact: "the fact move stays as written in version 1" });
show("III.B.2 three-word qualifier on carried", { holds: !thinQualRev.ok, ask: thinQualRev.ask });
const okQualRev = ps(rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer.", examples: [{ ...ex("t1","It held.","the short close lands the piece"), qualifier: "the short close still lands the piece as revised" }] }, BODY.moves[1]] }), { changes: [chg()], left_intact: "the fact move stays as written in version 1" });
show("III.B.2 four-word qualifier on carried saves", { ok: okQualRev.ok, missed: okQualRev.missed, asks: okQualRev.asks, ask: okQualRev.ask });
const thinPt = ps(rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer.", examples: [ex("t5","It held.","x")] }, BODY.moves[1]] }), { changes: [chg()], left_intact: "the fact move stays as written in version 1" });
show("III.B.2 thin points_to on new-piece example", { holds: !thinPt.ok, ask: thinPt.ask });

// III.C.2 older / on-file / other-side / thin reads_as
const factRev = rd({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open with a plain fact, unless the feeling is the news." }] });
const factChg = (sources) => ({ changes: [{ target: "fact", action: "revise", why: "in two new pieces the feeling was the news", kind: "growth", across: "recurring", across_line: "two pieces open on feeling", sources }], left_intact: "the land move stays as written in version 1" });
const older = ps(factRev, factChg([{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "The bus was late again." }]));
show("III.C.2 older on-file source", { holds: !older.ok, asks: older.asks });
const thinRead = ps(factRev, factChg([{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "The bus was late again.", reads_as: "old fact" }]));
show("III.C.2 reads_as three words? 'old fact' is two", { holds: !thinRead.ok, asks: thinRead.asks });
const okRead = ps(factRev, factChg([{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "The bus was late again.", reads_as: "the old fact-first opening, kept as the contrast" }]));
show("III.C.2 reads_as four-plus words saves", { ok: okRead.ok });
const newSrc = ps(factRev, factChg([{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }]));
show("III.C.2 two new pieces save", { ok: newSrc.ok });

// III.C.3 why x / left_intact x
const whyX = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "x", kind: "growth", across: "recurring", across_line: "two pieces open on feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays as written in version 1" });
show("III.C.3 why x", { holds: !whyX.ok, missed: whyX.missed });
const acrossX = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "the feeling led twice", kind: "growth", across: "recurring", across_line: "x", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays as written in version 1" });
show("III.C.3 across_line x", { holds: !acrossX.ok, missed: acrossX.missed });
const liX = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "the feeling led twice", kind: "growth", across: "recurring", across_line: "two pieces", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "x" });
show("III.C.3 left_intact x", { holds: !liX.ok, missed: liX.missed });
const liNoName = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "the feeling led twice", kind: "growth", across: "recurring", across_line: "two pieces", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "everything else is fine as it is" });
show("III.C.3 left_intact four words no name", { holds: !liNoName.ok, missed: liNoName.missed });
const whyTwo = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "feeling first", kind: "growth", across: "recurring", across_line: "two pieces", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays as written in version 1" });
show("III.C.3 why two words (line floor)", { ok: whyTwo.ok, missed: whyTwo.missed });
const liOk = ps(factRev, { changes: [{ target: "fact", action: "revise", why: "the feeling led twice", kind: "growth", across: "recurring", across_line: "two pieces", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] }], left_intact: "the land move stays as written in version 1" });
show("III.C.3 left_intact names land saves", { ok: liOk.ok });

// other_parts: summary change with no changes entry
const onlySum = rd({ ...BODY, summary: "A plain voice: the fact first and a short last line, used for notes." });
const sumOnly = ps(onlySum, { changes: [], left_intact: "the land move stays as written in version 1" });
show("III.B.1 summary-only other_parts (no changes)", { ok: sumOnly.ok, status: sumOnly.status, message: sumOnly.message, missed: sumOnly.missed });

// Isolated C.2/C.3/B.2 saves: new-piece examples on the revised fact/land, so the example gate is not in the way.
const factRevNew = rd({ ...BODY, moves: [BODY.moves[0], { ...BODY.moves[1], sentence: "I open with a plain fact, unless the feeling is the news.", examples: [ex("t5","I was tired before the meeting began.","the feeling is the news, so it opens")] }] });
const factBody = (over = {}) => ({ changes: [{ target: "fact", action: "revise", why: "in two new pieces the feeling was the news", kind: "growth", across: "recurring", across_line: "two pieces open on feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }], ...over }], left_intact: "the land move stays as written in version 1" });
const pshow = (label, r) => show(label, r.ok ? { ok: true, version: r.rec?.version } : { ok: false, status: r.status, message: r.message, missed: r.missed, asks: r.asks, ask: r.ask });
pshow("III.C.2 two new pieces, new example", ps(factRevNew, factBody()));
pshow("III.C.2 older source with reads_as four-plus, new example", ps(factRevNew, factBody({ sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "The bus was late again.", reads_as: "the old fact-first opening, kept as the contrast" }] })));
pshow("III.C.3 why two words with new example", ps(factRevNew, factBody({ why: "feeling first" })));
pshow("III.C.3 left_intact names land with new example", ps(factRevNew, factBody({ why: "the feeling led twice", across_line: "two pieces" })));
const landQual = rd({ ...BODY, moves: [{ ...BODY.moves[0], sentence: "I end a piece on a sentence of three words or fewer.", examples: [{ ...ex("t1","It held.","the short close lands the piece"), qualifier: "the short close still lands the piece as revised" }] }, BODY.moves[1]] });
pshow("III.B.2 carried plus qualifier, sources with reads_as", ps(landQual, { changes: [chg({ sources: [{ try_id: "t5", quote: "It held.", reads_as: "the short close still lands, now in three words" }, { try_id: "t6", quote: "Done." }] })], left_intact: "the fact move stays as written in version 1" }));
const sixVague = rd({ ...BODY, summary: "A quiet way of writing short notes." });
show("II.C.2 six-word vague no traces", { holds: !gate(sixVague, undefined).ok, ask: gate(sixVague, undefined).ask, missed: gate(sixVague, undefined).missed });
