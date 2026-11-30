// Slice 09, fix 1: a stage and its versions. A try with a layers row is a version of that layer.
// A plain retry of a layer, with no layers row, is a newer version of its nearest layered ancestor's layer.
// Pure functions over plain rows, so test:stacks runs them without D1.
import { chainRoot, type TryIn } from "../lookback/corpus.ts";

export interface LayeringIn {
  id: string; base_style_id: string; own_styles: string; foundation: string | null; aim: string | null;
  plan_order: string; order_note: string | null; count: number; count_note: string | null; ranking: string | null;
  status: string; created_at: string;
}
export interface LayerRowIn { layering_id: string; seq: number; version: number; style_id: string; try_id: string; created_at: string }
export interface LayerNoteIn { id: string; layering_id: string; seq: number; try_id: string; kind: string; parts: string; quotes: string; created_at: string }
export interface FrictionIn { id: string; layering_id: string; seq: number; try_id: string; quote: string; what_differs: string; serves: string | null; choice: string | null; created_at: string }
export interface RevisionIn { id: string; layering_id: string; field: string; before: string | null; after: string | null; reason: string; at_seq: number; created_at: string }

export interface StackRows {
  tries: TryIn[]; // every try under the key, in created order
  layerings: LayeringIn[];
  layers: LayerRowIn[];
  lnotes: LayerNoteIn[];
  frictions: FrictionIn[];
  revisions: RevisionIn[];
}

export interface Version { try_id: string; created_at: string; source: "layer" | "retry"; v: number }
export interface Stage { key: string; layering_id: string; seq: number; style_id: string; versions: Version[] }

export const stageKey = (layeringId: string, seq: number) => `layer:${layeringId}:${seq}`;

// The try ids that carry a layers row, each with its layer.
export function layerIndex(layers: LayerRowIn[]): Map<string, LayerRowIn> {
  return new Map(layers.map((l) => [l.try_id, l]));
}

// The version group for a try: 04's layer key for a layered try or a plain retry of one, and 04's chain root otherwise.
export function stackVersionGroup(byTry: Map<string, TryIn>, layerOf: Map<string, LayerRowIn>, tryId: string): string {
  const seen = new Set<string>();
  let cur = byTry.get(tryId);
  while (cur && !seen.has(cur.id)) {
    const l = layerOf.get(cur.id);
    if (l) return stageKey(l.layering_id, l.seq);
    seen.add(cur.id);
    cur = cur.parent_id ? byTry.get(cur.parent_id) : undefined;
  }
  return chainRoot(byTry, tryId);
}

// Every stage of every layering, each with its versions in created order. The last version is the stage's current text.
export function stagesOf(rows: StackRows): Map<string, Stage> {
  const byTry = new Map(rows.tries.map((t) => [t.id, t]));
  const layerOf = layerIndex(rows.layers);
  const stages = new Map<string, Stage>();
  for (const l of rows.layers) {
    const key = stageKey(l.layering_id, l.seq);
    if (!stages.has(key)) stages.set(key, { key, layering_id: l.layering_id, seq: l.seq, style_id: l.style_id, versions: [] });
  }
  for (const t of rows.tries) {
    const key = stackVersionGroup(byTry, layerOf, t.id);
    const s = stages.get(key);
    if (s) s.versions.push({ try_id: t.id, created_at: t.created_at, source: layerOf.has(t.id) ? "layer" : "retry", v: 0 });
  }
  for (const s of stages.values()) {
    s.versions.sort((a, b) => (a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0));
    s.versions.forEach((v, i) => (v.v = i + 1));
  }
  return stages;
}

export const latestOf = (s: Stage) => s.versions[s.versions.length - 1];

// The stage below as it stood when a version was written: its last version at or before that time.
export function belowAsOf(below: Stage, at: string): Version {
  const before = below.versions.filter((v) => v.created_at <= at);
  return before.length ? before[before.length - 1] : below.versions[0];
}
