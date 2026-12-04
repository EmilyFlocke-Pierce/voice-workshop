// The voice skill in parts, as the agent writes it, and the world the workshop checks it against.
// Every sentence is the agent's. The workshop checks quotes word for word and ties each part to a claim.
import { str } from "../http.ts";
import type { Sources, ClaimSrc } from "./sources.ts";

export interface TryRow { id: string; text: string; created_at: string; session_id: string; style: string | null }
export interface World { tries: Map<string, TryRow>; sources: Sources }

// A quote from one of the agent's tries. piece names it for a reader of the file: its date, style, and opening words.
export interface Ref { try_id: string; quote: string; piece: string }
// III.B.2: the writer's own look at an example against its move, on a revision. Optional; the workshop asks and never reads it.
// "against" is the move sentence the look was made beside. The workshop fills it from the draft when the writer sends none, so a look that
// travels onto a later, revised sentence shows which sentence it was made against (the ask and the file both say so). III.B.2 grays at c6f6df0.
// II.C.2: a summary look also carries the moves it was made beside ("against_moves": each move's id and the sentence it read then), so the look can tell when those
// moves were rewritten after it and the file does not claim the writer looked at moves it did not see (looks.ts, settleSummaryLook).
export interface Looked { answer: string; note: string; against?: string; against_moves?: { move_id: string; sentence: string }[] }
export interface Example extends Ref { points_to: string; qualifier: string | null; looked?: Looked }
export interface Move { id: string; sentence: string; claim_ids: string[]; examples: Example[] }
export interface Avoid { id: string; claim_ids: string[]; habit: string; effect: { said: string; as_pitfall: string }; shows_as: Ref[]; steer: string }
export interface PitfallPattern { avoid_ids: string[]; how_they_pull: string; steer: string }
export interface Lookalike { move_id: string; avoid_id: string; move_quote: Ref; habit_quote: Ref; boundary: string }
export interface Ambiguous { passage: Ref; features: string[]; traced_to: string; boundary: string }
// II.C.2: the writer's own trace of the summary: each phrase, and the moves, habits, or use it comes from. Optional. The workshop asks for it and
// never reads it for meaning; it prints under the summary so a later reader sees how the writer read it. Set by the save, never by the draft.
// "looked" is the writer's answer on whether a phrase names the move it is traced to ({"answer": "names it | not quite", "note"}). Optional, kept as given.
export interface SumTrace { phrase: string; move_ids: string[]; avoid_ids: string[]; use: boolean; looked?: { answer: string; note: string } }
export interface SumReading { traces: SumTrace[]; unchosen: { phrase: string; why: string }[] }
export interface Content {
  summary: string;
  summary_trace?: SumReading;
  // II.C.2: the writer's look at the summary beside the revised moves. Optional, kept as given, never refused. The workshop asks and never reads it.
  summary_looked?: Looked;
  use_when: { work: string; cue: string }[];
  steer_clear_when: { work: string; why: string }[];
  moves: Move[];
  avoid: Avoid[];
  pitfall_patterns: PitfallPattern[];
  lookalikes: Lookalike[];
  ambiguous: Ambiguous[];
}

export const EMPTY: Content = { summary: "", use_when: [], steer_clear_when: [], moves: [], avoid: [], pitfall_patterns: [], lookalikes: [], ambiguous: [] };

export function pieceName(t: TryRow): string {
  const opening = t.text.trim().split(/\s+/).slice(0, 5).join(" ");
  return `the piece of ${t.created_at.slice(0, 10)}${t.style ? `, ${t.style}` : ""}, opening "${opening}${t.text.trim().split(/\s+/).length > 5 ? " ..." : ""}"`;
}

// Collects every problem before answering, so one reply names them all.
export class Checker {
  missed: string[] = [];
  need(ok: boolean, line: string) {
    if (!ok) this.missed.push(line);
    return ok;
  }
  // A {try_id, quote} pair, checked word for word against the try under this key.
  ref(w: World, raw: unknown, at: string): Ref | null {
    const r = (raw ?? {}) as Record<string, unknown>;
    const id = str(r.try_id);
    const quote = typeof r.quote === "string" && r.quote.trim() ? r.quote : null;
    if (!this.need(!!id && !!quote, `${at}: takes "try_id" and an exact "quote".`)) return null;
    const t = w.tries.get(id!);
    if (!this.need(!!t, `${at}: no try ${id} under your key.`)) return null;
    if (!this.need(t!.text.includes(quote!), `${at}: "${quote}" is not in try ${id} as written.`)) return null;
    return { try_id: id!, quote: quote!, piece: pieceName(t!) };
  }
  text(v: unknown, at: string, what: string): string {
    const s = str(v);
    this.need(!!s, `${at}: ${what}`);
    return s ?? "";
  }
}

const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
// A writer's note is flattened to one line where it is stored, so a note with a line break or a heading mark cannot open a heading in the file.
export const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
// II.C.2, III.C.2, III.C.3: the writer's look in the shape III.B.2 uses: {"answer": ..., "note": "in your words"}, or a bare answer. Kept as given, never refused.
// "against" is read only when the writer sends it; the save fills it where it matters (looks.ts, settleSummaryLook).
export function readLook(raw: unknown): Looked | null {
  const lk = typeof raw === "string" ? { answer: raw } : ((raw ?? {}) as Record<string, unknown>);
  const answer = typeof lk.answer === "string" ? oneLine(lk.answer).toLowerCase().replace(/[_-]+/g, " ") : "";
  const note = typeof lk.note === "string" ? oneLine(lk.note) : "";
  const against = typeof lk.against === "string" && lk.against.trim() ? oneLine(lk.against) : undefined;
  const am = Array.isArray(lk.against_moves) ? lk.against_moves.flatMap((m: unknown) => { const r = (m ?? {}) as Record<string, unknown>; return typeof r.move_id === "string" && typeof r.sentence === "string" ? [{ move_id: r.move_id, sentence: r.sentence }] : []; }) : [];
  return answer || note ? { answer, note, ...(against ? { against } : {}), ...(am.length ? { against_moves: am } : {}) } : null;
}
const ids = (v: unknown): string[] => list(v).filter((x): x is string => typeof x === "string");

function claimLine(c: ClaimSrc | undefined, id: string): string {
  return c ? `${c.id} (${c.pattern}, ${c.kind})` : id;
}

// Turns a draft body into Content, or names every part that missed. Partial drafts are fine; the check says what is missing.
export function readDraft(w: World, body: Record<string, unknown>): { ok: true; content: Content } | { ok: false; missed: string[] } {
  const c = new Checker();
  const S = w.sources;
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const summary_looked = readLook(body.summary_looked);
  const use_when = list(body.use_when).map((u, i) => {
    const x = (u ?? {}) as Record<string, unknown>;
    return { work: c.text(x.work, `use_when[${i}]`, '"work" names a kind of work or audience.'), cue: c.text(x.cue, `use_when[${i}]`, '"cue" says what in the work or audience shows it.') };
  });
  const steer_clear_when = list(body.steer_clear_when).map((u, i) => {
    const x = (u ?? {}) as Record<string, unknown>;
    return { work: c.text(x.work, `steer_clear_when[${i}]`, '"work" names a kind of work or audience.'), why: c.text(x.why, `steer_clear_when[${i}]`, '"why" says what pulls against the voice there.') };
  });
  const seen = new Set<string>();
  const idOf = (x: Record<string, unknown>, prefix: string, i: number) => {
    const id = str(x.id) ?? `${prefix}${i + 1}`;
    c.need(!seen.has(id), `${prefix === "m" ? "moves" : "avoid"}[${i}]: the id ${id} is already used; give each move and avoid item its own id.`);
    seen.add(id);
    return id;
  };
  const moves: Move[] = list(body.moves).map((m, i) => {
    const x = (m ?? {}) as Record<string, unknown>;
    const at = `moves[${i}]`;
    const claim_ids = ids(x.claim_ids);
    c.need(claim_ids.length > 0, `${at}: "claim_ids" names the taste claims this move comes from (GET /voice-skills/sources).`);
    for (const cid of claim_ids) {
      const cl = S.byId.get(cid);
      if (!c.need(!!cl, `${at}: no claim ${cid} under your key.`)) continue;
      if (cl!.standing === "earlier") c.need(false, `${at}: ${claimLine(cl, cid)} was followed by a later claim on the same pattern, which stands: ${S.latestByName.get(cl!.pattern.toLowerCase())?.id}.`);
      else c.need(cl!.kind === "taste", `${at}: ${claimLine(cl, cid)} is not a repeat you chose. A move comes from a taste claim; a default claim goes in "avoid".`);
    }
    const examples = list(x.examples).map((e, j) => {
      const ex = (e ?? {}) as Record<string, unknown>;
      const r = c.ref(w, ex, `${at}.examples[${j}]`);
      const points_to = c.text(ex.points_to, `${at}.examples[${j}]`, '"points_to" says what in the passage shows the move.');
      // III.B.2: "looked" is the writer's answer on whether the passage shows the move: {"answer": "shows | not quite", "note": "in your words"}.
      // Kept as given, never refused; a draft with no "looked" stores exactly what it stored before.
      const lk = typeof ex.looked === "string" ? { answer: ex.looked } : ((ex.looked ?? {}) as Record<string, unknown>);
      const answer = typeof lk.answer === "string" ? lk.answer.trim().toLowerCase().replace(/[_-]+/g, " ") : "";
      const note = typeof lk.note === "string" ? lk.note.trim() : "";
      const against = typeof lk.against === "string" && lk.against.trim() ? lk.against.trim() : str(x.sentence) ?? "";
      const looked: Looked | null = answer || note ? { answer, note, against } : null;
      return r ? { ...r, points_to, qualifier: str(ex.qualifier), ...(looked ? { looked } : {}) } : null;
    }).filter((e): e is Example => !!e);
    return { id: idOf(x, "m", i), sentence: c.text(x.sentence, at, '"sentence" states the move as one plain sentence.'), claim_ids, examples };
  });
  const avoid: Avoid[] = list(body.avoid).map((a, i) => {
    const x = (a ?? {}) as Record<string, unknown>;
    const at = `avoid[${i}]`;
    const claim_ids = ids(x.claim_ids);
    c.need(claim_ids.length > 0, `${at}: "claim_ids" names the default claims for this habit (GET /voice-skills/sources).`);
    const claims: ClaimSrc[] = [];
    for (const cid of claim_ids) {
      const cl = S.byId.get(cid);
      if (!c.need(!!cl, `${at}: no claim ${cid} under your key.`)) continue;
      if (cl!.standing === "earlier") c.need(false, `${at}: ${claimLine(cl, cid)} was followed by a later claim on the same pattern, which stands: ${S.latestByName.get(cl!.pattern.toLowerCase())?.id}.`);
      else if (c.need(cl!.kind === "default", `${at}: ${claimLine(cl, cid)} is not an old habit you named. Only default claims go in "avoid", so no habit enters that you did not name.`)) claims.push(cl!);
    }
    const ef = (x.effect ?? {}) as Record<string, unknown>;
    const said = typeof ef.said === "string" && ef.said.trim() ? ef.said : "";
    if (c.need(!!said, `${at}.effect: "said" quotes what you said this habit does to your voice, from the claim (its interpretation, function, future intent, qualifiers, or a quote in its evidence).`) && claims.length)
      c.need(claims.some((cl) => cl.said_texts.some((t) => t.includes(said))), `${at}.effect: "${said}" is not in what you said in ${claims.map((cl) => cl.id).join(", ")}, word for word.`);
    const shows_as = list(x.shows_as).map((r, j) => c.ref(w, r, `${at}.shows_as[${j}]`)).filter((r): r is Ref => !!r);
    return {
      id: idOf(x, "a", i), claim_ids, habit: c.text(x.habit, at, '"habit" names the old habit in plain words.'),
      effect: { said, as_pitfall: c.text(ef.as_pitfall, `${at}.effect`, '"as_pitfall" names the specific pitfall, in one sentence.') },
      shows_as, steer: c.text(x.steer, at, '"steer" says how to steer clear.'),
    };
  });
  const avoidIds = new Set(avoid.map((a) => a.id));
  const moveIds = new Set(moves.map((m) => m.id));
  const groups = new Set<string>();
  const pitfall_patterns = list(body.pitfall_patterns).map((p, i) => {
    const x = (p ?? {}) as Record<string, unknown>;
    const a = ids(x.avoid_ids);
    c.need(new Set(a).size >= 2 && a.every((id) => avoidIds.has(id)), `pitfall_patterns[${i}]: "avoid_ids" names two or more avoid items in this draft, each a different one.`);
    c.need(new Set(a).size === a.length, `pitfall_patterns[${i}]: "avoid_ids" names each avoid item once.`);
    const key = [...new Set(a)].sort().join(",");
    c.need(!groups.has(key), `pitfall_patterns[${i}]: the same avoid items are already a pattern; say both ways they pull in one.`);
    groups.add(key);
    return { avoid_ids: a, how_they_pull: c.text(x.how_they_pull, `pitfall_patterns[${i}]`, '"how_they_pull" says when they recur or come together, and how that pulls the writing.'), steer: c.text(x.steer, `pitfall_patterns[${i}]`, '"steer" is practical guidance for steering clear.') };
  });
  const lookalikes = list(body.lookalikes).map((l, i) => {
    const x = (l ?? {}) as Record<string, unknown>;
    const at = `lookalikes[${i}]`;
    c.need(moveIds.has(String(x.move_id)) && avoidIds.has(String(x.avoid_id)), `${at}: "move_id" and "avoid_id" name a move and an avoid item in this draft.`);
    const mq = c.ref(w, x.move_quote, `${at}.move_quote`);
    const hq = c.ref(w, x.habit_quote, `${at}.habit_quote`);
    return { move_id: String(x.move_id), avoid_id: String(x.avoid_id), move_quote: mq!, habit_quote: hq!, boundary: c.text(x.boundary, at, '"boundary" says what tells the move from the habit.') };
  });
  const ambiguous = list(body.ambiguous).map((a, i) => {
    const x = (a ?? {}) as Record<string, unknown>;
    const at = `ambiguous[${i}]`;
    const passage = c.ref(w, x.passage, `${at}.passage`);
    const features = list(x.features).filter((f): f is string => typeof f === "string" && !!f.trim());
    c.need(features.length > 0, `${at}: "features" lists what you can see in the passage.`);
    c.need(moveIds.has(String(x.traced_to)) || avoidIds.has(String(x.traced_to)), `${at}: "traced_to" names the move or avoid item the passage expresses.`);
    return { passage: passage!, features, traced_to: String(x.traced_to), boundary: c.text(x.boundary, at, '"boundary" says what sets the two apart.') };
  });
  if (c.missed.length) return { ok: false, missed: c.missed };
  return { ok: true, content: { summary, use_when, steer_clear_when, moves, avoid, pitfall_patterns, lookalikes, ambiguous, ...(summary_looked ? { summary_looked } : {}) } };
}
