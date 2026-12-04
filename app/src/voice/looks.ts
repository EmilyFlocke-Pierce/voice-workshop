// III.B.2, the invitation: on a revision, each example on a changed or new move is set beside the move's sentence and asks the writer
// whether the passage shows the move as it is now. Optional, and it holds nothing: no refusal, no word count, no overlap check.
// An invitation on purpose. A writer refused with a 409 learns to copy wording until the save passes; the writer's own look at its passage
// builds recognition of the move. Nothing here reads the answer or scores it. The file prints it beside the example for a later reader.
import type { Content, Looked, Move, World } from "./content.ts";
import { pieceName } from "./content.ts";
import type { VersionRec } from "./render.ts";
import * as Q from "./invites.ts";

export const sansLooked = (m: Move) => ({ ...m, examples: m.examples.map(({ looked: _looked, ...e }) => e) });
// The changed-move test the example check uses: the move is new, or differs from the version being revised. A looked answer alone is not a change.
export const moveChanged = (pm: Move | undefined, m: Move) => !pm || JSON.stringify(sansLooked(pm)) !== JSON.stringify(sansLooked(m));

// II.C.2: the summary look carries the summary it was made beside ("against"). The writer need not send it. When the writer sends none, the look is read
// against the current summary, unless it is word for word the look the previous version holds: then it is that version's look, still beside that version's
// summary. So a look re-sent after the summary changed asks again, and a look re-sent as it was stays quiet while the summary stays. (The III.B.2 look
// fills "against" from the draft and so cannot tell; QUIRKS keeps that gray.)
// The look also stores the moves it was made beside (against_moves), with the same rule: a look in new words is beside the moves as they read now; the same
// words are the earlier look, still beside the moves it saw. A move rewritten or removed after the look makes it stale (lookStale), and the workshop asks again.
type Beside = { content: Pick<Content, "summary" | "moves" | "summary_looked"> };
const movesOf = (c: Pick<Content, "moves">) => c.moves.map((m) => ({ move_id: m.id, sentence: m.sentence }));
export function settleSummaryLook(c: Content, prev: Beside | null): Looked | undefined {
  const lk = c.summary_looked;
  if (!lk) return undefined;
  const was = prev?.content.summary_looked;
  const sameWords = !!was && was.answer === lk.answer && was.note === lk.note;
  return {
    ...lk,
    against: lk.against || (sameWords ? was!.against || prev!.content.summary : c.summary),
    against_moves: lk.against_moves ?? (sameWords ? was!.against_moves ?? movesOf(prev!.content) : movesOf(c)),
  };
}
// What the look was made beside that no longer reads that way: the summary, and the moves rewritten or removed since. An older look with no stored moves is not stale by moves.
export function lookStale(c: Content, lk: Looked): { summary: boolean; moves: { move_id: string; was: string; now: string | null }[] } {
  const moves = (lk.against_moves ?? []).flatMap((m) => { const now = c.moves.find((x) => x.id === m.move_id)?.sentence ?? null; return now === m.sentence ? [] : [{ move_id: m.move_id, was: m.sentence, now }]; });
  return { summary: !!lk.against && lk.against !== c.summary, moves };
}

export interface LookAsk {
  move_id: string; example: number; move: string;
  passage: { try_id: string; quote: string; piece: string };
  points_to: string;
  before: { quote: string; piece: string }[];
  answer: string | null;
  ask: string;
  // Offered when the answer is "not quite": passages from the change's pieces.
  candidates?: { try_id: string; piece: string; passage: string }[];
}

const OPENING_WORDS = 30;
const MAX_CANDIDATES = 4;
const opening = (text: string) => text.trim().match(new RegExp(`^(\\S+\\s+){0,${OPENING_WORDS - 1}}\\S+`))?.[0] ?? "";

// sources: the change's own quotes by move id, when the save has them. Without them, the pieces written since the version being revised.
export function lookAsks(c: Content, w: World, prev: VersionRec | null, sources: Map<string, { try_id: string; quote: string }[]> = new Map()): LookAsk[] {
  if (!prev) return [];
  const prevMoves = new Map(prev.content.moves.map((m) => [m.id, m]));
  const out: LookAsk[] = [];
  for (const m of c.moves) {
    const pm = prevMoves.get(m.id);
    if (!moveChanged(pm, m)) continue;
    const before = (pm?.examples ?? []).map((x) => ({ quote: x.quote, piece: w.tries.get(x.try_id) ? pieceName(w.tries.get(x.try_id)!) : x.piece }));
    m.examples.forEach((e, i) => {
      const answer = e.looked?.answer || null;
      const note = e.looked?.note ?? "";
      // A look made against an earlier sentence (looked.against) and carried onto a revised one asks again. The writer answers again, or leaves it;
      // it is an ask, so nothing holds. Why: the look says "this passage shows the move", and that stays true only for the sentence it was made beside.
      const carried = !!e.looked?.against && e.looked.against !== m.sentence;
      const open = carried || !answer || (answer !== "shows" && answer !== "not quite") || (answer === "not quite" && !note);
      if (!open) return;
      const piece = w.tries.get(e.try_id) ? pieceName(w.tries.get(e.try_id)!) : e.piece;
      let candidates: LookAsk["candidates"];
      if (answer === "not quite") {
        const own = new Set([e.quote, ...before.map((b) => b.quote)]);
        const fromChange = (sources.get(m.id) ?? []).filter((s) => !own.has(s.quote) && w.tries.get(s.try_id)).map((s) => ({ try_id: s.try_id, piece: pieceName(w.tries.get(s.try_id)!), passage: s.quote }));
        const fromNew = [...w.tries.values()].filter((t) => t.created_at.slice(0, 10) >= prev.revised_on && !before.some((b) => b.piece === pieceName(t))).sort((a, b) => b.created_at.localeCompare(a.created_at)).map((t) => ({ try_id: t.id, piece: pieceName(t), passage: opening(t.text) }));
        candidates = (fromChange.length ? fromChange : fromNew).filter((x) => x.passage).slice(0, MAX_CANDIDATES);
      }
      out.push({
        move_id: m.id, example: i, move: m.sentence, passage: { try_id: e.try_id, quote: e.quote, piece }, points_to: e.points_to, before, answer,
        ask: Q.lookAsk({ move_id: m.id, move: m.sentence, quote: e.quote, piece, before, answer, hasNote: !!note, candidates: candidates?.length ?? 0, carried }),
        ...(candidates ? { candidates } : {}),
      });
    });
  }
  return out;
}