// Locate 02-02-F, Locator 1.
// Own cases near II.C.1, II.C.2, II.C.3 boundaries.
// Imports the clone's app/src/voice read-only. Writes nothing under app/.
import { checkVoiceReading } from "./vw-02-02-F/app/src/voice/readings.ts";
import { draftCheck } from "./vw-02-02-F/app/src/voice/check.ts";
import { planSave } from "./vw-02-02-F/app/src/voice/save.ts";
import { render, versionLine } from "./vw-02-02-F/app/src/voice/render.ts";
import { readDraft } from "./vw-02-02-F/app/src/voice/content.ts";
import { shorthandIn } from "./vw-02-02-F/app/src/voice/shorthand.ts";
import { buildSources } from "./vw-02-02-F/app/src/voice/sources.ts";
import * as Q from "./vw-02-02-F/app/src/voice/invites.ts";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
const T = (id, text, n, session = "s1") => ({ id, text, created_at: at(n), session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", 1),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", 2),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", 3),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", 4),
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
const ex = (try_id, quote, points_to) => ({ try_id, quote, points_to });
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
const content = (b = BODY) => { const r = readDraft(W, b); if (!r.ok) throw new Error(JSON.stringify(r.missed)); return r.content; };
const v1 = () => ({ version: 1, revised_on: "2026-11-30", content: content(), changes: [], left_out: [], left_intact: null });
const h = [v1()];
const ctx = (over = {}) => ({
  w: W, h, filename: "voice-plain-landing/SKILL.md", folder: "~/notes/skills",
  session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, at(10)]]),
  hashes: [], drift: null, others: [], ...over,
});
const reading = (body, c = ctx()) => {
  const r = checkVoiceReading(body, c);
  if (r.ok) return { ok: true, found: r.found, parts: r.parts };
  return { ok: false, message: r.message, missed: r.missed };
};
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);

const notice = (over = {}) => ({
  kind: "notice",
  place: "the README in the shared project folder, where my human reads my work",
  link: "~/notes/skills/voice-plain-landing/SKILL.md",
  text: "My voice skill is at voice-plain-landing/SKILL.md and holds my chosen moves with examples.",
  opens: true,
  checked_how: "I followed the path from the README and the file opened",
  ...over,
});

out("C1/C3 happy path: filename in text, opens true", { ok: reading(notice()).ok, found: reading(notice()).found, place: reading(notice()).parts?.place });
out("C3 no path, vague text refused", reading(notice({ text: "I saved my voice somewhere.", link: "x" })));
out("C1 path via folder + base without the full filename string", reading(notice({ text: "My voice skill is in ~/notes/skills as SKILL.md and holds the moves I chose with examples." })));
out("C1 no folder on file: filename alone still names the path", reading(notice(), ctx({ folder: null })));
out("C1 missing folder and not the filename is refused, even if folder is set", reading(notice({ text: "The skill is in ~/notes/skills and holds my chosen moves with examples." })));
out("C3 opens false still stores (verification is recorded, not required to be true)", reading(notice({ opens: false, checked_how: "the link did not open" })));
out("C3 opens missing refused", reading(notice({ opens: undefined })));
out("C3 short text (under 6 words besides the filename) refused", reading(notice({ text: "At voice-plain-landing/SKILL.md." })));
out("C3 place missing refused", reading(notice({ place: "" })));
out("C3 checked_how missing refused", reading({ kind: "notice", place: "README", link: "x", text: "My voice skill is at voice-plain-landing/SKILL.md and holds my moves with examples.", opens: true }));
out("C3 six words besides the path stores", reading(notice({ text: "voice-plain-landing/SKILL.md holds my chosen moves with examples." })));

const md = render({ name: "plain landing" }, h, "md");
out("C2 file starts with version line then summary, before When to use and Moves", {
  has_front_description: md.includes('description: "A plain voice: the fact first and a short last line."'),
  version_then_summary: md.includes("Version 1, revised 2026-11-30.\n\nA plain voice: the fact first and a short last line.\n\n## When to use it"),
  summary_before_examples: md.indexOf("A plain voice:") < md.indexOf("## Moves") && md.indexOf("A plain voice:") < md.indexOf("Example:"),
});

const chk = (b, kept = []) => draftCheck(content(b), W, null, 100, kept);
out("C2 shorthand in the summary is named and becomes next", (() => {
  const r = chk({ ...BODY, summary: "From my look back and P3: the fact first." });
  return { shorthand: r.summary.shorthand, next: r.next, all_shorthand: r.shorthand };
})());
out("C2 habit wording in the summary is named but next is still Save (does not hold)", (() => {
  const r = chk({ ...BODY, summary: "A plain voice that opens There is a crack in the cup and then lands short." });
  return { habit_wording: r.summary.habit_wording, shorthand: r.summary.shorthand, next: r.next };
})());
out("C2 empty summary: standalone does not list it, next is Save, and version 1 can be planned", (() => {
  const r = chk({ ...BODY, summary: "" });
  const p = planSave([], content({ ...BODY, summary: "" }), {}, W, () => false, () => false);
  return { standalone: r.standalone, summary: r.summary, next: r.next, save: p.ok ? { saved: `version ${p.rec.version}` } : { status: p.status, ask: p.ask, missed: p.missed } };
})());
out("C2 one-word summary is not unclear and can save", (() => {
  const r = chk({ ...BODY, summary: "Plain." });
  const p = planSave([], content({ ...BODY, summary: "Plain." }), {}, W, () => false, () => false);
  return { summary: r.summary, next: r.next, save_ok: p.ok };
})());
out("C2 summary names no move and does not say when to use it; traces of one phrase still store; unchosen can be omitted", (() => {
  const c = content({ ...BODY, summary: "A quiet way of writing." });
  const hx = [{ version: 1, revised_on: "2026-11-30", content: c, changes: [], left_out: [], left_intact: null }];
  const cx = ctx(); cx.h = hx;
  return {
    file_has_summary: render({ name: "plain landing" }, hx, "md").includes("A quiet way of writing."),
    one_trace: reading({ kind: "summary", traces: [{ phrase: "A quiet way", move_ids: ["land"] }] }, cx),
    phrase_not_in_summary: reading({ kind: "summary", traces: [{ phrase: "the fact first", move_ids: ["fact"] }] }, cx),
    empty_traces: reading({ kind: "summary", traces: [] }, cx),
    bad_move_id: reading({ kind: "summary", traces: [{ phrase: "A quiet way", move_ids: ["nope"] }] }, cx),
  };
})());
out("C2 full traces plus unchosen (walkthrough shape) stores", reading({
  kind: "summary",
  traces: [
    { phrase: "the fact first", move_ids: ["fact"] },
    { phrase: "a short last line", move_ids: ["land"] },
  ],
  unchosen: [{ phrase: "A plain voice", why: "plain could read as flat, which I did not choose; the moves say what plain means here" }],
}));
out("C2 shorthandIn list", shorthandIn("a stitch, a seam, a knot, a stack look, a layering, a taste claim, a default claim, a look back, P3"));
out("C2 asks", { shorthandAsk: Q.shorthandAsk(["look back in summary"]), summaryNext: Q.NEXT.summary, noticeNext: Q.NEXT.notice, noticeQ: Q.NOTICE_Q, summaryQ: Q.SUMMARY_Q });

