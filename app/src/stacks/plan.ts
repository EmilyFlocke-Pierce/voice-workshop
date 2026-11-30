// Slice 09, fix 2: the notes the agent wrote while planning a layering, read with its other reflections.
// Each plan note is about the layering and sits on the latest version of its top layer,
// the way 04 places an exercise-level note on the exercise's last try. Plan notes stay out of the misplaced check.
import { layerName } from "../layers/compare.ts";
import { parseExtra } from "../lookback/corpus.ts";
import { latestOf, stageKey, type LayeringIn, type RevisionIn, type Stage } from "./versions.ts";

export interface StackNote {
  id: string;
  kind: string;
  try_id: string;
  text: string;
  free_text: string | null; // the text the misplaced check reads, or null when the kind is left out of it
  carried_from_parent: boolean;
  about: "try" | "exercise" | "layering";
  layering_id?: string;
  extra?: Record<string, unknown> | null;
}

const parse = <T,>(s: string | null, d: T): T => { if (s == null) return d; try { return JSON.parse(s) as T; } catch { return d; } };
const shown = (raw: string | null) => { const v = parse<unknown>(raw, raw); return typeof v === "string" ? v : JSON.stringify(v); };

// The top layer: the highest seq the layering has written.
export function topStage(layeringId: string, stages: Map<string, Stage>): Stage | null {
  let top: Stage | null = null;
  for (const s of stages.values()) if (s.layering_id === layeringId && (!top || s.seq > top.seq)) top = s;
  return top;
}

export function planNotes(lr: LayeringIn, revisions: RevisionIn[], stages: Map<string, Stage>): StackNote[] {
  const top = topStage(lr.id, stages);
  if (!top) return [];
  const on = latestOf(top).try_id;
  const note = (id: string, kind: string, text: string, extra?: Record<string, unknown> | null): StackNote => ({ id, kind, try_id: on, text, free_text: null, carried_from_parent: false, about: "layering", layering_id: lr.id, ...(extra ? { extra } : {}) });
  const out: StackNote[] = [];
  const order = parse<string[]>(lr.plan_order, []);
  if (lr.order_note) out.push(note(`plan:${lr.id}:order`, "plan order", lr.order_note, { order: [lr.base_style_id, ...order] }));
  if (lr.count_note) out.push(note(`plan:${lr.id}:count`, "plan count", lr.count_note, { count: lr.count }));
  const foundation = parseExtra(lr.foundation);
  if (foundation) out.push(note(`plan:${lr.id}:foundation`, "plan foundation", Object.entries(foundation).map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`).join("; "), foundation));
  if (lr.aim) out.push(note(`plan:${lr.id}:aim`, "plan aim", lr.aim));
  for (const r of revisions.filter((x) => x.layering_id === lr.id)) {
    out.push(note(`planrev:${r.id}`, "plan revision", `${r.field} changed from ${shown(r.before)} to ${shown(r.after)} at the ${layerName(r.at_seq)}: ${r.reason}`, { field: r.field, before: parse(r.before, r.before), after: parse(r.after, r.after), reason: r.reason, at_seq: r.at_seq, at_stage: stageKey(lr.id, r.at_seq) }));
  }
  return out;
}
