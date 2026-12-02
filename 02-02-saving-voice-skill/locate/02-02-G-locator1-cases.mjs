// Locate 02-02-G, Locator 1. Edge cases near the III.A.1, III.A.2 and III.A.3 boundaries.
// Imports the clone's app/src/voice read-only (clone at 1a4c98b in %TEMP%\vw-G). Writes nothing under app/.
import { checkVoiceReading, recurringOn } from "./vw-G/app/src/voice/readings.ts";
import { driftView } from "./vw-G/app/src/voice/drift.ts";

const DP = [
  "The train left at nine. I felt nothing much until the bridge. It held.",
  "I was tired before the meeting began. The room was cold. It held.",
  "I missed her more than I expected. The letter came on Tuesday. Done.",
  "There is a light on in the kitchen. The kettle is cold. It held.",
];
const tries = new Map(DP.map((text, i) => [`t${i + 1}`, { id: `t${i + 1}`, text, created_at: `2026-12-01T1${i}:00:00Z`, session_id: "s2", style: null }]));
tries.set("t0", { id: "t0", text: "The bus came at eight. It held. Maybe it was always there.", created_at: "2026-11-29T10:00:00Z", session_id: "s1", style: null });
const w = { tries, sources: { chosen: [], habits: [], not_chosen: [], overridden: [], byId: new Map(), latestByName: new Map(), context: { marks: [], strategies: [] } } };
const ref = (t, q) => ({ try_id: t, quote: q, piece: t });
const content = {
  summary: "Plain facts first, the feeling second and smaller, and a short last line.",
  use_when: [], steer_clear_when: [],
  moves: [
    { id: "fact", sentence: "I open on a plain fact.", claim_ids: ["c1"], examples: [{ ...ref("t0", "The bus came at eight."), points_to: "a fact opens", qualifier: null }] },
    { id: "feel", sentence: "The feeling comes second and smaller.", claim_ids: ["c2"], examples: [] },
    { id: "land", sentence: "I end on a short sentence.", claim_ids: ["c3"], examples: [{ ...ref("t0", "It held."), points_to: "short close", qualifier: null }] },
  ],
  avoid: [
    { id: "there", claim_ids: ["d1"], habit: "opening with There is", effect: { said: "x", as_pitfall: "a soft opening" }, shows_as: [ref("t0", "There is a light on in the kitchen.")], steer: "open on the thing" },
    { id: "maybe", claim_ids: ["d2"], habit: "softening with Maybe", effect: { said: "y", as_pitfall: "a hedged fact" }, shows_as: [ref("t0", "Maybe it was always there.")], steer: "say the fact" },
  ],
  pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "both soften", steer: "state it" }],
  lookalikes: [{ move_id: "fact", avoid_id: "there", move_quote: ref("t0", "The bus came at eight."), habit_quote: ref("t0", "Maybe it was always there."), boundary: "a fact names the thing" }],
  ambiguous: [],
};
const h = [{ version: 1, revised_on: "2026-11-30", content, changes: [], left_out: [], left_intact: null }];
const drift = { id: "D", version: 1, try_ids: ["t1", "t2", "t3", "t4"] };
const ctx = (over = {}) => ({ w, h, filename: "voice-plain/SKILL.md", folder: "~/skills", session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, "2026-11-30T10:00:00Z"]]), hashes: [], drift, others: [], ...over });
const R = (body, c = ctx()) => { const r = checkVoiceReading(body, c); return r.ok ? { ok: true, parts: r.parts } : { ok: false, message: r.message, missed: r.missed }; };
const out = (label, v) => console.log(`\n## ${label}\n${JSON.stringify(v, null, 2)}`);

// ----- III.A.1 -----
const dv = driftView(content, 1, [...tries.values()].filter((t) => t.id !== "t0"), w);
out("A1 driftView baseline keys (summary, moves with examples, avoid with pitfall and steer)", { keys: Object.keys(dv.baseline), summary: dv.baseline.summary, moves: dv.baseline.moves, avoid: dv.baseline.avoid });
out("A1 FRESH: driftView baseline leaves out pitfall_patterns, lookalikes and ambiguous", { has_pitfall_patterns: "pitfall_patterns" in dv.baseline, has_lookalikes: "lookalikes" in dv.baseline, has_ambiguous: "ambiguous" in dv.baseline });
out("A1 marks per piece", dv.pieces.map((p) => ({ try_id: p.try_id, marks: p.marks.map((m) => `${m.kind}:${m.id}:${m.how}:${m.found}`) })));
const base = { kind: "baseline", moves: [{ id: "fact", line: "I open on a plain fact." }, { id: "feel", line: "The feeling comes second." }, { id: "land", line: "The last line is short." }], avoid: [{ id: "there", line: "I do not open with There is." }, { id: "maybe", line: "I do not soften with Maybe." }] };
out("A1 baseline: every move and habit once, separate lists, stores", R(base));
out("A1 baseline: a habit id in the moves list is refused", R({ ...base, moves: [...base.moves, { id: "there", line: "x" }] }));
out("A1 baseline: a move left out is refused", R({ ...base, moves: base.moves.slice(0, 2) }));
out("A1 baseline: a move named twice is refused", R({ ...base, moves: [...base.moves, { id: "land", line: "again" }] }));
out("A1 baseline: no drift_id is refused", R(base, ctx({ drift: null })));
out("A1 FRESH: a move line that restates a habit (\"I open with There is.\") still stores", R({ ...base, moves: [{ id: "fact", line: "I open with There is." }, base.moves[1], base.moves[2]] }));
out("A1 FRESH: the same line under a move and a habit stores", R({ ...base, moves: [{ id: "fact", line: "Open soft." }, base.moves[1], base.moves[2]], avoid: [{ id: "there", line: "Open soft." }, base.avoid[1]] }));

// ----- III.A.2 -----
const moves = [
  { id: "land", call: "persists", quotes: [{ try_id: "t1", quote: "It held." }, { try_id: "t2", quote: "It held." }] },
  { id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: "t2", quote: "I was tired before the meeting began." }, { try_id: "t3", quote: "I missed her more than I expected." }] },
  { id: "feel", call: "persists", quotes: [{ try_id: "t1", quote: "I felt nothing much until the bridge." }] },
];
const cmp = (over = {}) => R({ kind: "compare", moves, avoid: [{ id: "there", appears: [{ try_id: "t4", quote: "There is a light on in the kitchen." }], pattern: "isolated" }], pattern: "recurring", why: "two pieces open on the feeling", ...over });
out("A2 walkthrough shape stores", cmp());
out("A2 recurring move on one piece is refused", cmp({ moves: [moves[0], { ...moves[1], quotes: [moves[1].quotes[0]] }, moves[2]] }));
out("A2 a move left out is refused", cmp({ moves: moves.slice(0, 2) }));
out("A2 a quote outside the drift pieces is refused", cmp({ moves: [{ ...moves[0], quotes: [{ try_id: "t0", quote: "It held." }] }, moves[1], moves[2]] }));
out("A2 overall recurring with no recurring entry is refused", cmp({ moves: [moves[0], { id: "fact", call: "altered", pattern: "isolated", quotes: [moves[1].quotes[0]] }, moves[2]] }));
out("A2 NEXT CASE: avoid left empty while the drift marks habit 'there' exact in t4 still stores", cmp({ avoid: [] }));
out("A2 FRESH: avoid item named with no appears and no pattern stores", cmp({ avoid: [{ id: "there" }] }));
out("A2 FRESH: an altered move with quotes in three pieces read 'isolated' stores", cmp({ moves: [moves[0], { id: "fact", call: "altered", pattern: "isolated", quotes: [...moves[1].quotes, { try_id: "t4", quote: "There is a light on in the kitchen." }] }, moves[2]], pattern: "isolated" }));
out("A2 FRESH: overall 'isolated' while a move is read recurring stores", cmp({ pattern: "isolated" }));
out("A2 FRESH: 'persists' for land quoting the habit passage stores (quotes not read against examples or marks)", cmp({ moves: [{ id: "land", call: "persists", quotes: [{ try_id: "t4", quote: "There is a light on in the kitchen." }] }, moves[1], moves[2]] }));
out("A2 FRESH: an unknown extra move id stores", cmp({ moves: [...moves, { id: "nope", call: "persists", quotes: [{ try_id: "t1", quote: "It held." }] }] }));
const pad = cmp({ avoid: [{ id: "there", appears: [{ try_id: "t4", quote: "There is a light on in the kitchen." }, { try_id: "t2", quote: "The room was cold." }], pattern: "recurring" }] });
out("A2 FRESH: habit 'there' read recurring on its one instance plus an unrelated line from t2 stores", pad);
out("A2 ... and recurringOn('there') then reads it as recurring", pad.ok && recurringOn([{ kind: "compare", parts: JSON.stringify(pad.parts) }], "there"));

// ----- III.A.3 -----
const P = { try_id: "t4", quote: "There is a light on in the kitchen." };
out("A3 one piece flagged recurring is refused", R({ kind: "flag", passage: P, as: { what: "returning habit", id: "there" }, trend: "recurring" }));
out("A3 one piece stored as one piece", R({ kind: "flag", passage: P, as: { what: "returning habit", id: "there" }, trend: "one piece", why: "once in four pieces" }));
out("A3 the same piece twice in passages stays refused as recurring", R({ kind: "flag", passage: P, passages: [{ try_id: "t4", quote: "The kettle is cold." }], as: { what: "returning habit", id: "there" }, trend: "recurring" }));
out("A3 a passage outside the drift pieces is refused", R({ kind: "flag", passage: { try_id: "t0", quote: "Maybe it was always there." }, as: { what: "returning habit", id: "maybe" }, trend: "one piece" }));
out("A3 returning habit with a move id is refused", R({ kind: "flag", passage: P, as: { what: "returning habit", id: "fact" }, trend: "one piece" }));
out("A3 altered move across two pieces stores as recurring", R({ kind: "flag", passage: { try_id: "t2", quote: "I was tired before the meeting began." }, passages: [{ try_id: "t3", quote: "I missed her more than I expected." }], as: { what: "altered move", id: "fact" }, trend: "recurring", why: "both open on the feeling" }));
const padF = R({ kind: "flag", passage: P, passages: [{ try_id: "t2", quote: "The room was cold." }], as: { what: "returning habit", id: "there" }, trend: "recurring" });
out("A3 NEXT CASE: returning habit 'there' on its one instance (t4) plus 'The room was cold.' from t2 stores as recurring", padF);
out("A3 ... and recurringOn('there') reads that flag as recurring (a save can rest on it)", padF.ok && recurringOn([{ kind: "flag", parts: JSON.stringify(padF.parts) }], "there"));
out("A3 FRESH: returning habit 'there' flagged on a move example ('It held.') stores, no line", R({ kind: "flag", passage: { try_id: "t1", quote: "It held." }, as: { what: "returning habit", id: "there" }, trend: "one piece" }));
out("A3 FRESH: 'one piece' with passages from three pieces stores", R({ kind: "flag", passage: P, passages: [{ try_id: "t2", quote: "The room was cold." }, { try_id: "t3", quote: "Done." }], as: { what: "returning habit", id: "there" }, trend: "one piece" }));
out("A3 FRESH: flag with no why stores", R({ kind: "flag", passage: P, as: { what: "returning habit", id: "there" }, trend: "one piece" }));
