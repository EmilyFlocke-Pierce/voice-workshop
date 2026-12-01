// The draft check: plain lines on what the draft holds and where it may mislead. It describes; each call stays the agent's.
import { sentencesOf, wordsOf } from "../feedback/text.ts";
import { stem } from "../lookback/near.ts";
import type { Content, World } from "./content.ts";
import type { VersionRec } from "./render.ts";
import { findIn, overlaps, sharedRun } from "./match.ts";
import { shorthandIn } from "./shorthand.ts";
import * as Q from "./invites.ts";

export const TRIM_FROM_WORDS = 600;

export function audit(c: Content, w: World) {
  const chosen = w.sources.chosen;
  const cited = new Set(c.moves.flatMap((m) => m.claim_ids));
  const untraceable = c.moves.flatMap((m) => {
    const off = m.claim_ids.filter((id) => !chosen.some((x) => x.id === id));
    return !m.claim_ids.length ? [{ move_id: m.id, why: "names no claim" }] : off.length ? [{ move_id: m.id, why: `${off.join(", ")} ${off.length === 1 ? "is" : "are"} no longer a standing taste claim` }] : [];
  });
  return {
    chosen: chosen.map((x) => ({ claim_id: x.id, pattern: x.pattern })),
    included: chosen.filter((x) => cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern, in_moves: c.moves.filter((m) => m.claim_ids.includes(x.id)).map((m) => m.id) })),
    missing: chosen.filter((x) => !cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern })),
    untraceable,
  };
}

export function sentenceShape(s: string): string[] {
  const out: string[] = [];
  if (!/[.!?]["'\u201d\u2019)]*$/.test(s.trim())) out.push("It does not end as a sentence.");
  if (wordsOf(s).length < 5) out.push("It holds fewer than five words.");
  if (/^[^.!?:]{1,40}:\s*\S/.test(s.trim()) && wordsOf(s.split(":")[0]).length <= 4) out.push('It reads as a label ("Label: ..."); a move states what the writing does.');
  return out;
}

const stems = (s: string) => new Set(wordsOf(s).map(stem));
function shareMost(a: string, b: string): boolean {
  const x = stems(a);
  const y = stems(b);
  const inter = [...x].filter((s) => y.has(s)).length;
  return inter / Math.max(1, Math.min(x.size, y.size)) >= 0.7;
}

export function draftCheck(c: Content, w: World, prev: VersionRec | null, words: number) {
  const textOf = (id: string) => w.tries.get(id)?.text;
  const a = audit(c, w);
  const standalone = {
    when_to_use: c.use_when.length ? "present" : "missing",
    moves_with_examples: c.moves.length && c.moves.every((m) => m.examples.length) ? "present" : c.moves.length ? "a move has no example" : "missing",
    steer_away_from: c.avoid.length ? "present" : w.sources.habits.length ? "missing" : "no old habit is claimed yet",
    when_to_steer_clear: c.steer_clear_when.length ? "present" : "missing",
  };
  const moves = c.moves.map((m) => ({
    id: m.id,
    shape: sentenceShape(m.sentence),
    overlaps: c.moves.filter((o) => o.id !== m.id && (o.claim_ids.some((id) => m.claim_ids.includes(id)) || shareMost(o.sentence, m.sentence))).map((o) => ({ with: o.id, line: Q.SAME_THING })),
  }));
  const habitQuotes = [
    ...w.sources.habits.flatMap((h) => h.instances.map((i) => ({ name: h.pattern, try_id: i.try_id, quote: i.quote }))),
    ...c.avoid.flatMap((x) => x.shows_as.map((s) => ({ name: x.habit, try_id: s.try_id, quote: s.quote }))),
  ];
  const prevMoves = new Map((prev?.content.moves ?? []).map((m) => [m.id, m]));
  const examples = c.moves.flatMap((m) => m.examples.map((e, i) => {
    const flags: string[] = [];
    for (const h of habitQuotes) if (overlaps(e, h, textOf) && !flags.includes(Q.habitFlag(h.name))) flags.push(Q.habitFlag(h.name));
    const instTries = new Set(m.claim_ids.flatMap((id) => w.sources.byId.get(id)?.instances.map((x) => x.try_id) ?? []));
    if (!instTries.has(e.try_id)) flags.push(Q.OUTSIDE_FLAG);
    const pm = prevMoves.get(m.id);
    if (prev && pm && pm.sentence !== m.sentence && pm.examples.some((x) => x.try_id === e.try_id && x.quote === e.quote)) flags.push(Q.carriedAsk(prev.version));
    return { move_id: m.id, example: i, quote: e.quote, try_id: e.try_id, flags, qualifier: e.qualifier };
  }));
  const avoid = c.avoid.map((x) => ({ id: x.id, claims: x.claim_ids.map((id) => ({ claim_id: id, pattern: w.sources.byId.get(id)?.pattern ?? null, kind: w.sources.byId.get(id)?.kind ?? null })), shares_pieces_with: c.avoid.filter((o) => o.id !== x.id && o.shows_as.some((s) => x.shows_as.some((t) => t.try_id === s.try_id))).map((o) => o.id) }));
  const lookalike_candidates = c.moves.flatMap((m) => c.avoid.flatMap((x) => {
    const hq = [...x.shows_as, ...x.claim_ids.flatMap((id) => (w.sources.byId.get(id)?.instances ?? []).map((i) => ({ try_id: i.try_id ?? "", quote: i.quote })))];
    const shared = m.examples.flatMap((e) => hq.flatMap((h) => {
      const run = sharedRun(e.quote, h.quote);
      return e.try_id === h.try_id || run ? [{ try_id: e.try_id === h.try_id ? e.try_id : null, words: run }] : [];
    }));
    if (!shared.length) return [];
    const piece = shared.find((s) => s.try_id)?.try_id;
    return [{ move_id: m.id, avoid_id: x.id, shared, ask: Q.lookalikeAsk(piece ? `try ${piece}` : `the wording "${shared[0].words}"`) }];
  }));
  const summary = {
    shorthand: shorthandIn(c.summary),
    habit_wording: habitQuotes.filter((h) => c.summary && findIn(c.summary, h.quote).length).map((h) => `The summary holds "${h.quote}", wording from the habit ${h.name}.`),
  };
  const agentSentences = [c.summary, ...c.moves.map((m) => m.sentence), ...c.avoid.flatMap((x) => [x.habit, x.effect.as_pitfall, x.steer]), ...c.use_when.map((u) => u.cue)].flatMap((t) => sentencesOf(t).map((s) => s.text));
  const counts = new Map<string, number>();
  for (const s of agentSentences) counts.set(s.toLowerCase(), (counts.get(s.toLowerCase()) ?? 0) + 1);
  const repeated = [...counts].filter(([, n]) => n > 1).map(([s, n]) => ({ sentence: s, times: n }));
  const length = { words: words, repeated, parts_a_reader_needs: ["moves with examples", "when to use it", "what to steer away from"] };

  const flagged = examples.filter((e) => e.flags.length && !e.qualifier);
  let next: string;
  if (a.missing.length) next = Q.missingAsk(a.missing.map((m) => `${m.pattern} (${m.claim_id})`));
  else if (flagged.length) next = `Replace or qualify the flagged examples (${flagged.map((e) => `${e.move_id} example ${e.example}`).join(", ")}): swap in a passage that shows the move, or add a "qualifier" that says what the passage shows and what it does not.`;
  else if (lookalike_candidates.length && !c.lookalikes.length) next = lookalike_candidates[0].ask;
  else if (words > TRIM_FROM_WORDS) next = Q.trimAsk(words);
  else if (Object.values(standalone).includes("missing")) next = `Write the missing parts: ${Object.entries(standalone).filter(([, v]) => v === "missing").map(([k]) => k.replace(/_/g, " ")).join(", ")}.`;
  else next = "Save the draft as the next version: POST /voice-skills/:id/save.";
  return { standalone, audit: a, moves, examples, avoid, lookalike_candidates, summary, length, next };
}
