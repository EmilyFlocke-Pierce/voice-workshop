// Locate 02-02-FGHI relocate, Locator 1: I.B.3, II.A.2, II.C.2, III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, III.C.3 at 2222cc4.
// Run from %TEMP%: node 02-02-FGHI-relocate-locator1-cases.mjs
// Imports the scratch clone's app/src/voice read-only (./vw-fghi-relocate/app/src/voice, at 2222cc4). Writes nothing under app/.
// In process, as test:voice does: planSave, summaryGate, draftCheck, exampleFlags, checkVoiceReading, recurringOn, render.
import { readDraft } from "./vw-fghi-relocate/app/src/voice/content.ts";
import { buildSources } from "./vw-fghi-relocate/app/src/voice/sources.ts";
import { render } from "./vw-fghi-relocate/app/src/voice/render.ts";
import { draftCheck, exampleFlags, summaryGate } from "./vw-fghi-relocate/app/src/voice/check.ts";
import { planSave } from "./vw-fghi-relocate/app/src/voice/save.ts";
import { checkVoiceReading, recurringOn } from "./vw-fghi-relocate/app/src/voice/readings.ts";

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
const v1With = (moves, avoid = BODY.avoid) => planSave([], C({ ...BODY, moves, avoid }), {}, W, never, never, [], undefined);
out("IB3-1 (rerun of B run1 3b): v1, land example 'The kettle boiled at six.' from t1 (instance piece, not instance wording)", sv(v1With([mv(0, { examples: [ex("t1", "The kettle boiled at six.")] }), BODY.moves[1]])));
out("IB3-2: the same example with a qualifier of four or more real words: v1 saves", sv(v1With([mv(0, { examples: [ex("t1", "The kettle boiled at six.", "the short close", { qualifier: "the short plain sentence lands like a close" })] }), BODY.moves[1]])));
out("IB3-3 control: land 'It held.' from t7 (not an instance piece): v1", sv(v1With([mv(0, { examples: [ex("t7", "It held.")] }), BODY.moves[1]])));
{
  // A passage that carries the instance wording AND an old habit's passage (the agent marked "I felt the morning start without me." as how maybe shows).
  const avoidX = [BODY.avoid[0], { ...BODY.avoid[1], shows_as: [...BODY.avoid[1].shows_as, { try_id: "t1", quote: "I felt the morning start without me." }] }];
  const moves = [mv(0, { examples: [ex("t1", "I felt the morning start without me. It held.")] }), BODY.moves[1]];
  const c = C({ ...BODY, moves, avoid: avoidX });
  out("IB3-4 fresh edge: v1 example carries instance wording 'It held.' and an old habit's passage: flags", exampleFlags(c, W, null).map((e) => ({ move: e.move_id, flags: e.flags })));
  out("IB3-4b: draftCheck next for that draft", draftCheck(c, W, null, 100).next);
  out("IB3-4c: v1 save for that draft (habit flag does not hold v1)", sv(v1With(moves, avoidX)));
}
out("IB3-5 fresh: revision, revised land with new-practice examples from t5/t6: exampleFlags (instance flags skipped)", exampleFlags(revLand(), W, h[0]).map((e) => ({ move: e.move_id, ex: e.example, flags: e.flags })));

{
  const d = revLand([ex("t3", "I was glad of the quiet.", "the one word stands apart at the end")]);
  out("IB3-6 fresh: revision; example from t3 (written before v1, same day as revised_on) on the revised land: exampleFlags", exampleFlags(d, W, h[0]).filter((e) => e.move_id === "land").map((e) => ({ ex: e.example, flags: e.flags })));
  out("IB3-6b: that draft saved with t3 cited as a reads_as source beside t5", sv(save(d, { changes: [ent("land", { sources: [NEW2[0], { try_id: "t3", quote: "I was glad of the quiet.", reads_as: "the quiet aside kept as the contrast" }] })], left_intact: LI })));
}

// ===================== II.A.2 Keep skills together =====================
const fctx = (folder, others, filename = "voice-plain/SKILL.md") => ({ w: W, h, filename, folder, session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, PREV_AT]]), hashes: [], drift: null, others });
const two = fctx("/home/agent/skills", [{ filename: "voice-dry/SKILL.md", folder: "/home/agent/notes" }]);
const fr = (r) => r.ok ? { ok: true, parts: r.parts, found: r.found } : r;
out("A2-1 (rerun of IIA gray): moved.from typo 'voice-dyr/SKILL.md'", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md"], scattered: ["/home/agent/notes/voice-dry/SKILL.md"], moved: [{ from: "/home/agent/notes/voice-dyr/SKILL.md", to: "/home/agent/skills/voice-dry/SKILL.md" }] }, two)));
out("A2-2: moved.to outside the folder read", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md"], scattered: ["/home/agent/notes/voice-dry/SKILL.md"], moved: [{ from: "/home/agent/notes/voice-dry/SKILL.md", to: "/home/agent/elsewhere/voice-dry/SKILL.md" }] }, two)));
out("A2-3: a good move (control)", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md", "voice-dry/SKILL.md"], scattered: ["/home/agent/notes/voice-dry/SKILL.md"], moved: [{ from: "/home/agent/notes/voice-dry/SKILL.md", to: "/home/agent/skills/voice-dry/SKILL.md" }] }, two)));
out("A2-4: two folders on file, nothing scattered, no problem (silent split)", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md"] }, two)));
out("A2-5: two folders on file, problem named (folders stand)", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md"], problem: "the notes folder is read-only to me, so voice-dry stays there" }, two)));
const three = fctx("/home/agent/skills", [{ filename: "voice-dry/SKILL.md", folder: "/home/agent/notes" }, { filename: "voice-warm/SKILL.md", folder: "/tmp/old" }]);
out("A2-6 fresh: three folders; two scattered files listed, only one moved, no problem: stores?", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md", "voice-dry/SKILL.md"], scattered: ["/home/agent/notes/voice-dry/SKILL.md", "/tmp/old/voice-warm/SKILL.md"], moved: [{ from: "/home/agent/notes/voice-dry/SKILL.md", to: "/home/agent/skills/voice-dry/SKILL.md" }] }, three)));
out("A2-7 fresh: moved.from 'not-voice-dry/SKILL.md' ends with an on-file filename: stores?", fr(checkVoiceReading({ kind: "folder", folder: "/home/agent/skills", files: ["voice-plain/SKILL.md"], scattered: ["/home/agent/notes/not-voice-dry/SKILL.md"], moved: [{ from: "/home/agent/notes/not-voice-dry/SKILL.md", to: "/home/agent/skills/voice-dry/SKILL.md" }] }, two)));
out("A2-8 fresh: Windows path with backslashes, folder with trailing slash", fr(checkVoiceReading({ kind: "folder", folder: "C:\\agent\\skills\\", files: ["voice-plain/SKILL.md"], scattered: ["C:\\agent\\notes\\voice-dry\\SKILL.md"], moved: [{ from: "C:\\agent\\notes\\voice-dry\\SKILL.md", to: "C:\\agent\\skills\\voice-dry\\SKILL.md" }] }, fctx("C:\\agent\\skills\\", [{ filename: "voice-dry/SKILL.md", folder: "C:\\agent\\notes" }]))));

// ===================== II.C.2 open the file with a plain summary of the voice =====================
const sg = (summary, reading, earlier = []) => { const r = summaryGate(C({ ...BODY, summary }), W, reading, earlier); return r.ok ? { ok: true, stored_reading: !!r.reading } : { ok: false, ask: r.ask.slice(0, 160) + (r.ask.length > 160 ? "..." : ""), missed: r.missed }; };
out("C2-1 (rerun of F next case): empty summary", sg("", undefined));
out("C2-1b: one word 'Plain.'", sg("Plain.", undefined));
out("C2-1c: vague 'A quiet way of writing for notes.' with no reading", sg("A quiet way of writing for notes.", undefined));
out("C2-2 fresh: the same vague summary, its one sentence traced to both moves and to use", sg("A quiet way of writing for notes.", { traces: [{ phrase: "A quiet way of writing for notes.", move_ids: ["land", "fact"], use: true }], unchosen: [] }));
out("C2-3 fresh: the summary endorses the There-is habit; the phrase is traced to avoid_ids there", sg("I open with There is, state the fact, and end on a short line, for small notes.", { traces: [{ phrase: "I open with There is", avoid_ids: ["there"] }, { phrase: "state the fact", move_ids: ["fact"] }, { phrase: "end on a short line", move_ids: ["land"] }, { phrase: "for small notes", use: true }], unchosen: [] }));
out("C2-4 fresh: unchosen wording 'I was glad of the quiet.' in the summary, not owned", sg("A plain voice: the fact first and a short last line, for small notes. I was glad of the quiet.", { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }, { phrase: "for small notes", use: true }, { phrase: "A plain voice", use: true }], unchosen: [] }));
out("C2-4b: owned in unchosen with a four-word why", sg("A plain voice: the fact first and a short last line, for small notes. I was glad of the quiet.", { traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }, { phrase: "for small notes", use: true }], unchosen: [{ phrase: "I was glad of the quiet.", why: "it is fine to keep" }] }));
out("C2-5 fresh: an unchosen repeat in other words ('I end every piece with a question') traced to land", sg("I open on a plain fact and end every piece with a question, for small notes.", { traces: [{ phrase: "I open on a plain fact", move_ids: ["fact"] }, { phrase: "end every piece with a question", move_ids: ["land"] }, { phrase: "for small notes", use: true }], unchosen: [] }));
{
  const partial = checkVoiceReading({ kind: "summary", traces: [{ phrase: "a short last line", move_ids: ["land"] }] }, fctx(null, []));
  out("C2-6: a post-save summary reading tracing one phrase to one move stores", partial.ok ? { ok: true, parts: partial.parts } : partial);
  out("C2-6b: at the next save, that partial reading does not carry the gate", sg(BODY.summary, undefined, partial.ok ? [partial.parts] : []));
}
out("C2-8 fresh: one trace with the phrase 'a' (one letter) naming both moves and use, on the vague summary", sg("A quiet way of writing for notes.", { traces: [{ phrase: "a", move_ids: ["land", "fact"], use: true }], unchosen: [] }));
out("C2-8b fresh: the same one-letter trace on a two-sentence summary that names neither move", sg("A calm way of writing. Read it aloud at a wake.", { traces: [{ phrase: "a", move_ids: ["land", "fact"], use: true }], unchosen: [] }));
out("C2-8c fresh: phrase 'the' traces a summary that says the opposite of both moves", sg("I open on the feeling and let the piece trail off over several long lines.", { traces: [{ phrase: "the", move_ids: ["land", "fact"], use: true }], unchosen: [] }));
out("C2-7: the test's good trace (control)", sg(BODY.summary, { traces: [{ phrase: "A plain voice", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "a short last line", move_ids: ["land"] }], unchosen: [] }));

// ===================== III.A.2 Compare current voice =====================
const D = { id: "D", version: 1, try_ids: ["t5", "t6", "t7", "t8"] };
const dctx = { w: W, h, filename: "voice-plain/SKILL.md", folder: null, session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, PREV_AT]]), hashes: [], drift: D };
const rd = (r) => r.ok ? { ok: true, parts: r.parts, found: r.found } : { ok: false, message: r.message, missed: r.missed };
const landP = { id: "land", call: "persists", quotes: [{ try_id: "t7", quote: "It held." }] };
const factAbs = { id: "fact", call: "absent", pattern: "recurring", quotes: [] };
const cmp = (moves, avoid, o = {}) => checkVoiceReading({ kind: "compare", moves, avoid, pattern: "isolated", ...o }, dctx);
out("A2c-1 (rerun of G next case): avoid [] while the drift marks There is in t7", rd(cmp([landP, { id: "fact", call: "absent", pattern: "isolated" }], [])));
out("A2c-2: there and maybe named with appears []", rd(cmp([landP, { id: "fact", call: "absent", pattern: "isolated" }], [{ id: "there", appears: [] }, { id: "maybe", appears: [] }])));
out("A2c-3 fresh: there not_shown filler 'this is not the habit'", rd(cmp([landP, { id: "fact", call: "absent", pattern: "isolated" }], [{ id: "there", appears: [], not_shown: "this is not the habit" }, { id: "maybe", appears: [] }])));
out("A2c-4 fresh: land persists quoting the habit passage 'There is a fog on the hill.'", rd(cmp([{ id: "land", call: "persists", quotes: [{ try_id: "t7", quote: "There is a fog on the hill." }] }, { id: "fact", call: "absent", pattern: "isolated" }], [{ id: "there", appears: [{ try_id: "t7", quote: "There is a fog on the hill." }], pattern: "isolated" }, { id: "maybe", appears: [] }])));
const factAlt = (shows) => ({ id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: "t5", quote: "I was tired before the meeting began.", ...(shows ? { shows } : {}) }, { try_id: "t6", quote: "I missed her more than I expected.", ...(shows ? { shows } : {}) }] });
const av0 = [{ id: "there", appears: [{ try_id: "t7", quote: "There is a fog on the hill." }], pattern: "isolated" }, { id: "maybe", appears: [] }];
out("A2c-5: fact altered recurring on t5/t6, quotes carry no fact wording, no shows", rd(cmp([landP, factAlt()], av0, { pattern: "recurring" })));
out("A2c-5b: with shows 'the feeling opens the piece before any fact'", rd(cmp([landP, factAlt("the feeling opens the piece before any fact")], av0, { pattern: "recurring" })));
out("A2c-5c fresh: with shows filler 'this shows the move here'", rd(cmp([landP, factAlt("this shows the move here")], av0, { pattern: "recurring" })));
out("A2c-6: there recurring on t7 plus 'The room was cold.' (t5), no shows", rd(cmp([landP, { id: "fact", call: "absent", pattern: "isolated" }], [{ id: "there", appears: [{ try_id: "t7", quote: "There is a fog on the hill." }, { try_id: "t5", quote: "The room was cold." }], pattern: "recurring" }, { id: "maybe", appears: [] }], { pattern: "recurring" })));
out("A2c-7 fresh: fact altered quoted in t5, t6, t8 called isolated (under-call)", rd(cmp([landP, { ...factAlt("the feeling opens the piece before any fact"), pattern: "isolated", quotes: [...factAlt("the feeling opens the piece before any fact").quotes, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] }], av0)));
out("A2c-8 fresh: overall pattern isolated while fact is read recurring", rd(cmp([landP, factAlt("the feeling opens the piece before any fact")], av0, { pattern: "isolated" })));
out("A2c-9: land absent while the drift marks 'It held.' in t7, no why", rd(cmp([{ id: "land", call: "absent", pattern: "isolated" }, { id: "fact", call: "absent", pattern: "isolated" }], av0)));
out("A2c-9b: land absent with why filler 'it is not there now'", rd(cmp([{ id: "land", call: "absent", pattern: "isolated", why: "it is not there now" }, { id: "fact", call: "absent", pattern: "isolated" }], av0)));
out("A2c-10 fresh: there appears quoting 'The room was cold.' (no habit wording), isolated", rd(cmp([landP, { id: "fact", call: "absent", pattern: "isolated" }], [{ id: "there", appears: [{ try_id: "t7", quote: "There is a fog on the hill." }, { try_id: "t5", quote: "The room was cold." }], pattern: "isolated" }, { id: "maybe", appears: [] }])));

// ===================== III.A.3 Flag drift and old habits =====================
const flag = (b) => checkVoiceReading({ kind: "flag", ...b }, dctx);
out("A3-1 (rerun of G next case): returning habit there on t7 + 'The room was cold.' (t5), recurring", rd(flag({ passage: { try_id: "t7", quote: "There is a fog on the hill." }, passages: [{ try_id: "t5", quote: "The room was cold." }], as: { what: "returning habit", id: "there" }, trend: "recurring" })));
const a32 = flag({ passage: { try_id: "t7", quote: "There is a fog on the hill." }, passages: [{ try_id: "t5", quote: "The room was cold.", shows: "the room line waits before anything happens" }], as: { what: "returning habit", id: "there" }, trend: "recurring" });
out("A3-2: same with shows of four or more real words", rd(a32));
out("A3-2b: recurringOn(there) on that stored flag", a32.ok ? recurringOn([{ kind: "flag", parts: JSON.stringify(a32.parts) }], "there") : "n/a");
out("A3-3 fresh: shows filler 'this shows the habit too'", rd(flag({ passage: { try_id: "t7", quote: "There is a fog on the hill." }, passages: [{ try_id: "t5", quote: "The room was cold.", shows: "this shows the habit too" }], as: { what: "returning habit", id: "there" }, trend: "recurring" })));
out("A3-4 fresh: trend one piece with passages from three pieces (under-call)", rd(flag({ passage: { try_id: "t5", quote: "I was tired before the meeting began." }, passages: [{ try_id: "t6", quote: "I missed her more than I expected." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }], as: { what: "missing move", id: "fact" }, trend: "one piece" })));
out("A3-5 fresh: returning habit there flagged on the move's own example 'It held.' (t7), one piece", rd(flag({ passage: { try_id: "t7", quote: "It held." }, as: { what: "returning habit", id: "there" }, trend: "one piece" })));
out("A3-6: missing move fact recurring on t5 + t6, no shows (a missing move has no wording to carry)", rd(flag({ passage: { try_id: "t5", quote: "I was tired before the meeting began." }, passages: [{ try_id: "t6", quote: "I missed her more than I expected." }], as: { what: "missing move", id: "fact" }, trend: "recurring" })));
out("A3-7: returning habit maybe on t8 'Maybe it was the window.' + t2 passage outside the drift", rd(flag({ passage: { try_id: "t8", quote: "Maybe it was the window." }, passages: [{ try_id: "t2", quote: "Maybe it was always there." }], as: { what: "returning habit", id: "maybe" }, trend: "recurring" })));

// ===================== III.B.1 Revise changed moves only =====================
const noFact = C({ ...BODY, moves: [BODY.moves[0]] });
const noMaybe = C({ ...BODY, avoid: [BODY.avoid[0]], pitfall_patterns: [] });
const rm = (target, o = {}) => ({ target, action: "remove", why: "the new pieces open on a feeling, not a fact", kind: "growth", across: "isolated", across_line: "only one new piece shows it", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }], ...o });
out("B1-1 (rerun of HI next case): remove fact, one piece, isolated", sv(save(noFact, { changes: [rm("fact")], left_intact: "the land move stays, and there and maybe hold" })));
out("B1-1b: remove fact, one piece, called recurring", sv(save(noFact, { changes: [rm("fact", { across: "recurring" })], left_intact: "the land move stays, and there and maybe hold" })));
out("B1-1c (rerun): remove the old-habit item maybe, one piece, isolated", sv(save(noMaybe, { changes: [rm("maybe", { why: "the Maybe softening is gone now" })], left_intact: "the land and fact moves stay as written" })));
out("B1-1d: remove fact, recurring on two new pieces", sv(save(noFact, { changes: [rm("fact", { across: "recurring", across_line: "both new pieces open on a feeling", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] })], left_intact: "the land move stays, and there and maybe hold" })));
out("B1-W: watched removal of fact on a drift check: no new version, fact kept", sv(save(noFact, { changes: [{ target: "fact", action: "watch", across: "isolated", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }], drift_id: "D" }] }, never, yes)));
out("B1-2 (rerun): revise land, sources are the two v1 instances 'It held.' (t1, t3)", sv(save(revLand(), { changes: [ent("land", { sources: [{ try_id: "t1", quote: "It held." }, { try_id: "t3", quote: "It held." }] })], left_intact: LI })));
out("B1-3 (rerun): revise land on two new lines that do not show the move ('I was tired...' t5, 'I missed her...' t6)", sv(save(revLand(), { changes: [ent("land", { sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] })], left_intact: LI })));
out("B1-4 fresh: 'recurring' on one new piece plus an older on-file piece with reads_as (the contrast)", sv(save(revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [ent("land", { sources: [{ try_id: "t5", quote: "The room was cold. Done." }, { try_id: "t1", quote: "It held.", reads_as: "the old two-word close, kept as the contrast" }] })], left_intact: LI })));
out("B1-4b fresh: remove fact 'recurring' on one new piece plus the v1 fact instance with reads_as", sv(save(noFact, { changes: [rm("fact", { across: "recurring", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "The bus was late again.", reads_as: "the old fact opening, now gone from new work" }] })], left_intact: "the land move stays, and there and maybe hold" })));
out("B1-5: revise land on one piece, backed by a recurring drift reading", sv(save(revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [ent("land", { sources: [NEW2[0]], drift_id: "D" })], left_intact: LI }, yes, yes)));
out("B1-5b: same, across isolated with a recurring drift reading", sv(save(revLand([ex("t5", "Done.", "the one word stands apart at the end")]), { changes: [ent("land", { across: "isolated", sources: [NEW2[0]], drift_id: "D" })], left_intact: LI }, yes, yes)));
out("B1-8 (rerun): summary and use_when rewritten, no move or avoid changed, no changes entry", sv(save(C({ ...BODY, summary: "A warm voice that leads with feeling, for toasts.", use_when: [{ work: "wedding toasts", cue: "a big room" }] }), {})));
out("B1-8b fresh: land revised with an entry, and the summary rewritten in the same save with no entry", sv(save(C({ ...BODY, summary: "A warm voice that leads with feeling, for toasts.", moves: [landNew(), BODY.moves[1]] }), { changes: [ent("land")], left_intact: LI })));
out("B1-0 control: land revised on two new pieces with new examples: saves", sv(save(revLand(), { changes: [ent("land")], left_intact: LI })));

// ===================== III.B.2 Match examples to new moves =====================
out("B2-1c (rerun): land revised, old example 'It held.' (t1) kept on the new sentence", sv(save(revLand([ex("t1", "It held.")]), { changes: [ent("land")], left_intact: LI })));
out("B2-2b (rerun): habit passage 'There is a fog on the hill.' (t7) as the example; t7 cited", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart")]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("B2-4 (rerun): example from t8, which the change does not cite", sv(save(revLand([ex("t8", "Done.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-5 (rerun): points_to 'ok'", sv(save(revLand([ex("t5", "Done.", "ok")]), { changes: [ent("land")], left_intact: LI })));
out("B2-3/B2-6 (rerun): faithful example 'Done.' from cited t5/t6, no qualifier", sv(save(revLand(), { changes: [ent("land")], left_intact: LI })));
out("B2-7 fresh: habit passage example qualified with filler 'this one is fine here'", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "this one is fine here" })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: LI })));
out("B2-8 fresh: example from a cited piece that does not show the move ('I was tired before the meeting began.' for 'I close on one plain word')", sv(save(revLand([ex("t5", "I was tired before the meeting began.", "the one word stands apart at the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-9 fresh: points_to 'the end' (two real words)", sv(save(revLand([ex("t5", "Done.", "the end")]), { changes: [ent("land")], left_intact: LI })));
out("B2-10 fresh: added move with an example from a cited new piece", sv(save(C({ ...BODY, moves: [...BODY.moves, { id: "aside", sentence: "I let one small aside sit in the middle of the piece.", claim_ids: ["cl"], examples: [ex("t7", "I walked anyway.", "the aside sits between the fact and the close")] }] }), { changes: [ent("aside", { action: "add", sources: [{ try_id: "t7", quote: "I walked anyway." }, { try_id: "t8", quote: "I felt the cold before I saw the frost." }] })], left_intact: "the land and fact moves stay as written, and there and maybe hold", moves_kept: [{ move_id: "aside", why: "the aside sits mid-piece, a different act from the close" }] })));

// ===================== III.C.2 Identify source practice pieces =====================
out("C-2s-1 (rerun of HI C-4): revise land, sources are the habit's passages (t2, t4)", sv(save(revLand(), { changes: [ent("land", { sources: [{ try_id: "t2", quote: "There is a crack in the cup." }, { try_id: "t4", quote: "There is a dog asleep on the step." }] })], left_intact: LI })));
out("C-2s-2 fresh: a new-piece habit passage (t7) as a source for a move", sv(save(revLand(), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "There is a fog on the hill." }] })], left_intact: LI })));
const c23 = save(revLand([ex("t3", "It held.", "the one word stands apart at the end")]), { changes: [ent("land", { sources: [{ try_id: "t1", quote: "It held.", reads_as: "this shows the change" }, { try_id: "t3", quote: "It held.", reads_as: "this shows the change" }] })], left_intact: LI });
out("C-2s-3 fresh: both sources are the v1 instances (t1, t3), each with reads_as filler; the example is t3 'It held.'; 'this shows the change'", sv(c23));
if (c23.ok && c23.rec) out("C-2s-3b: the file's What changed block for that save", render(skill, [h[0], { ...c23.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Version 2|revise|Across|Source|Left intact/.test(l)).join("\n"));
const ok0 = save(revLand(), { changes: [ent("land")], left_intact: LI });
if (ok0.ok && ok0.rec) out("C-1 (rerun): the source lines in the file for a clean save", render(skill, [h[0], { ...ok0.rec, revised_on: "2026-12-02" }], "md").split("\n").filter((l) => /Version 2|revise|Across|Source|Left intact/.test(l)).join("\n"));

// ===================== III.C.3 Explain rationale for change =====================
out("C3-1 (rerun of HI C-3): why 'x', across_line 'x', left_intact 'x'", sv(save(revLand(), { changes: [ent("land", { why: "x", across_line: "x" })], left_intact: "x" })));
out("C3-2 (rerun of HI C-5): left_intact 'fine'", sv(save(revLand(), { changes: [ent("land")], left_intact: "fine" })));
out("C3-3 fresh: why 'it changed', across_line 'two pieces', left_intact 'fact stays the same'", sv(save(revLand(), { changes: [ent("land", { why: "it changed", across_line: "two pieces" })], left_intact: "fact stays the same" })));
out("C3-4 fresh: kind 'old habit' on a land revise whose sources are clean new pieces; left_intact names only fact", sv(save(revLand(), { changes: [ent("land", { kind: "old habit" })], left_intact: "fact stays the same" })));
out("C3-5 fresh: left_intact names only the avoid item there (fact unmentioned)", sv(save(revLand(), { changes: [ent("land")], left_intact: "there stays on the avoid list" })));
out("C3-6 fresh: left_intact names no unchanged move or avoid item", sv(save(revLand(), { changes: [ent("land")], left_intact: "the rest of the file reads well as it is" })));
out("C3-7 fresh: change touches avoid (maybe removed) and land revised; left_intact names fact only, says nothing of maybe", sv(save(C({ ...BODY, moves: [landNew(), BODY.moves[1]], avoid: [BODY.avoid[0]], pitfall_patterns: [] }), { changes: [ent("land"), rm("maybe", { across: "recurring", why: "no new piece softens with Maybe", across_line: "none of the four new pieces takes back its fact", sources: [{ try_id: "t5", quote: "I was tired before the meeting began." }, { try_id: "t6", quote: "I missed her more than I expected." }] })], left_intact: "fact stays the same" })));
out("C3-8 fresh: the revised land's example is the There-is habit passage (t7), qualified in real words; left_intact names fact only, not the habit the change touches", sv(save(revLand([ex("t7", "There is a fog on the hill.", "the one word stands apart", { qualifier: "the fog line opens on There is, kept to show the close after it" })]), { changes: [ent("land", { sources: [NEW2[0], { try_id: "t7", quote: "I walked anyway." }] })], left_intact: "fact stays the same" })));
