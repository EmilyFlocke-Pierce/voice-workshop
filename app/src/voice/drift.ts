// The drift check: the baseline from the version the agent's copy matches, and each new piece with wording marks.
// The marks say where wording matches a move's examples or a habit's instances. Whether the voice moved is the agent's call.
import type { Content, TryRow, World } from "./content.ts";
import { pieceName } from "./content.ts";
import { findIn } from "./match.ts";
import { MATCHES_ONLY } from "./invites.ts";

export function driftView(content: Content, version: number, pieces: TryRow[], w: World) {
  const habitQuotes = content.avoid.flatMap((a) => [
    ...a.shows_as.map((s) => s.quote),
    ...a.claim_ids.flatMap((id) => (w.sources.byId.get(id)?.instances ?? []).map((i) => i.quote)),
  ].map((quote) => ({ id: a.id, quote })));
  const moveQuotes = content.moves.flatMap((m) => m.examples.map((e) => ({ id: m.id, quote: e.quote })));
  return {
    version,
    baseline: {
      summary: content.summary,
      moves: content.moves.map((m) => ({ id: m.id, sentence: m.sentence, examples: m.examples.map((e) => e.quote) })),
      avoid: content.avoid.map((a) => ({ id: a.id, habit: a.habit, pitfall: a.effect.as_pitfall, steer: a.steer })),
    },
    marks_are: MATCHES_ONLY,
    pieces: pieces.map((t) => ({
      try_id: t.id, piece: pieceName(t), date: t.created_at.slice(0, 10), style: t.style, text: t.text,
      marks: [
        ...moveQuotes.flatMap((q) => findIn(t.text, q.quote).map((h) => ({ kind: "move", id: q.id, example: q.quote, found: h.found, how: h.how }))),
        ...habitQuotes.flatMap((q) => findIn(t.text, q.quote).map((h) => ({ kind: "habit", id: q.id, instance: q.quote, found: h.found, how: h.how }))),
      ].filter((m, i, all) => all.findIndex((o) => o.kind === m.kind && o.id === m.id && o.found === m.found) === i),
    })),
  };
}
