// Slice 09, fix 3: the stack audit. The same check as 04's audit (a quoted span of 3 words or more, read against
// the note's expected texts and the chain's other versions), with one change: a note on a layer above the base
// also expects the latest version of the layer below, since a layer note quotes the layer it builds on by design.
import { chainRoot, type TryIn } from "../lookback/corpus.ts";
import type { StackNote } from "./plan.ts";
import { belowAsOf, layerIndex, stackVersionGroup, stageKey, type Stage, type StackRows } from "./versions.ts";

export type Placement = "placed" | "ambiguous" | "misplaced";
export interface AuditItem { note_id: string; try_id: string; span: string; result: Placement; expected: string[]; also_in: string[] }

export const SPAN = /"([^"]+)"|\u201c([^\u201d]+)\u201d/g;

// The texts a note is expected to quote: its own try; the parent for a change note, a diagnosis, or a carried note;
// and, for a try at a stage above the base, the latest version of the stage below as it stood then, with the version it was built on.
export function expectedFor(n: StackNote, byTry: Map<string, TryIn>, groupOf: (id: string) => string, stages: Map<string, Stage>): string[] {
  const t = byTry.get(n.try_id);
  if (!t) return [];
  const expected = [t.id];
  if (t.parent_id && (n.kind === "change_note" || n.kind === "diagnosis" || n.carried_from_parent)) expected.push(t.parent_id);
  const stage = stages.get(groupOf(t.id));
  if (stage && stage.seq > 0) {
    const below = stages.get(stageKey(stage.layering_id, stage.seq - 1));
    if (below) {
      // The latest version of the stage below as it stood when this try was written, and the version this try was built on.
      const ids = [belowAsOf(below, t.created_at).try_id, ...(t.parent_id && below.versions.some((v) => v.try_id === t.parent_id) ? [t.parent_id] : [])];
      for (const id of ids) if (!expected.includes(id)) expected.push(id);
    }
  }
  return expected;
}

export function stackAudit(rows: StackRows, notes: StackNote[], stages: Map<string, Stage>): AuditItem[] {
  const byTry = new Map(rows.tries.map((t) => [t.id, t]));
  const layerOf = layerIndex(rows.layers);
  const groupOf = (id: string) => stackVersionGroup(byTry, layerOf, id);
  const chainOf = new Map<string, string[]>();
  for (const t of rows.tries) {
    const r = chainRoot(byTry, t.id);
    chainOf.set(r, [...(chainOf.get(r) ?? []), t.id]);
  }
  const items: AuditItem[] = [];
  for (const n of notes) {
    if (!n.free_text) continue;
    const t = byTry.get(n.try_id);
    if (!t) continue;
    const expected = expectedFor(n, byTry, groupOf, stages);
    const others = (chainOf.get(chainRoot(byTry, t.id)) ?? []).filter((id) => !expected.includes(id));
    for (const m of n.free_text.matchAll(SPAN)) {
      const span = (m[1] ?? m[2]).trim();
      if (span.split(/\s+/).length < 3) continue;
      const inExpected = expected.some((id) => byTry.get(id)?.text.includes(span));
      const inOther = others.filter((id) => byTry.get(id)?.text.includes(span));
      if (!inExpected && !inOther.length) continue;
      items.push({ note_id: n.id, try_id: n.try_id, span, result: !inOther.length ? "placed" : inExpected ? "ambiguous" : "misplaced", expected, also_in: inOther });
    }
  }
  return items;
}
