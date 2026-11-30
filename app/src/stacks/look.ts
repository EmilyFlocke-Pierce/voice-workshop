// Slice 09: the stack look. Every layered piece as a stack: base, then each layer, each rework a newer version of its stage.
// Pure functions over plain rows, so test:stacks runs them without D1.
import { compareLayers, layerName, plainOnly, thirdsReading, type LayerStyle, type LayerText } from "../layers/compare.ts";
import { notesOf, type LNoteIn, type TryIn } from "../lookback/corpus.ts";
import { STYLE_BY_ID, type Targets } from "../styles/catalog.ts";
import { stackAudit, type AuditItem } from "./audit.ts";
import { planNotes, type StackNote } from "./plan.ts";
import * as Q from "./invites.ts";
import { belowAsOf, latestOf, layerIndex, stackVersionGroup, stageKey, stagesOf, type LayeringIn, type Stage, type StackRows } from "./versions.ts";

interface Own { name: string; features: string[] }
const parse = <T,>(s: string | null, d: T): T => { if (s == null) return d; try { return JSON.parse(s) as T; } catch { return d; } };

// A catalog style from slice 02, or the agent's own style from the layering.
export function styleOf(id: string, ownRaw: string): LayerStyle {
  const s = STYLE_BY_ID.get(id);
  if (s) return { id, name: s.name, targets: s.targets as Targets };
  const o = parse<Record<string, Own>>(ownRaw, {})[id];
  return { id, name: o?.name ?? id, targets: null };
}

export interface Look {
  rows: StackRows;
  layerings: LayeringIn[]; // in the look, in created order
  label: Map<string, string>; // layering id to S1..Sn
  stages: Map<string, Stage>; // every stage of the layerings in the look
  byTry: Map<string, TryIn>;
  notes: StackNote[];
  audit: AuditItem[];
  outside: number; // tries in no layered piece
}

const flat = (o: Record<string, unknown>) => Object.entries(o).filter(([, v]) => v != null && v !== "").map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`).join("; ");

export function buildLook(rows: StackRows, ids: string[] | null): Look {
  const layerings = rows.layerings.filter((l) => !ids || ids.includes(l.id)).sort((a, b) => (a.created_at < b.created_at ? -1 : 1));
  const inLook = new Set(layerings.map((l) => l.id));
  const all = stagesOf(rows);
  const stages = new Map([...all].filter(([, s]) => inLook.has(s.layering_id)));
  const byTry = new Map(rows.tries.map((t) => [t.id, t]));
  const inStage = new Set<string>();
  for (const s of all.values()) for (const v of s.versions) inStage.add(v.try_id);
  const lookTries = new Set<string>();
  for (const s of stages.values()) for (const v of s.versions) lookTries.add(v.try_id);
  const lnotes: LNoteIn[] = [
    ...rows.lnotes.filter((n) => inLook.has(n.layering_id)).map((n) => { const parts = parse<Record<string, unknown>>(n.parts, {}); return { id: n.id, source: "layer_note" as const, try_id: n.try_id, kind: n.kind, text: flat(parts), extra: parts }; }),
    ...rows.frictions.filter((f) => inLook.has(f.layering_id)).map((f) => { const choice = parse<Record<string, unknown> | null>(f.choice, null); return { id: f.id, source: "friction" as const, try_id: f.try_id, kind: "friction", text: `quote: ${JSON.stringify(f.quote)}; ${flat({ what_differs: f.what_differs, serves: f.serves, ...(choice ?? {}) })}`, extra: choice }; }),
  ];
  const fromCorpus = [...notesOf({ tries: rows.tries.filter((t) => lookTries.has(t.id)), marks: [], stitches: [], xnotes: null, exercises: null, placements: [], layers: null, lnotes }).values()] as StackNote[];
  const notes = [...fromCorpus, ...layerings.flatMap((l) => planNotes(l, rows.revisions, stages))];
  return {
    rows, layerings, stages, byTry, notes,
    label: new Map(layerings.map((l, i) => [l.id, `S${i + 1}`])),
    audit: stackAudit(rows, notes, stages),
    outside: rows.tries.filter((t) => !inStage.has(t.id)).length,
  };
}

export const stagesIn = (look: Look, lid: string) => [...look.stages.values()].filter((s) => s.layering_id === lid).sort((a, b) => a.seq - b.seq);
export const textOf = (look: Look, tryId: string) => look.byTry.get(tryId)?.text ?? "";

// "S2 second style v3"
export function versionLabel(look: Look, tryId: string): string {
  const layerOf = layerIndex(look.rows.layers);
  const s = look.stages.get(stackVersionGroup(look.byTry, layerOf, tryId));
  if (!s) return `outside the stacks (${tryId})`;
  const v = s.versions.find((x) => x.try_id === tryId)!;
  return `${look.label.get(s.layering_id)} ${layerName(s.seq)} v${v.v}`;
}

export function stageOfTry(look: Look, tryId: string): Stage | null {
  return look.stages.get(stackVersionGroup(look.byTry, layerIndex(look.rows.layers), tryId)) ?? null;
}

const noteView = (look: Look, n: StackNote) => {
  const s = stageOfTry(look, n.try_id);
  return { id: n.id, kind: n.kind, on: versionLabel(look, n.try_id), seq: s?.seq ?? null, text: n.text };
};

// The stack overview: each layering with its styles, stages, versions, notes, and plan notes.
export function stackView(look: Look, lid: string) {
  const lr = look.layerings.find((l) => l.id === lid)!;
  const stages = stagesIn(look, lid);
  const tries = new Set(stages.flatMap((s) => s.versions.map((v) => v.try_id)));
  const notes = look.notes.filter((n) => tries.has(n.try_id));
  const audit = look.audit.filter((a) => tries.has(a.try_id));
  return {
    label: look.label.get(lid),
    layering_id: lid,
    status: lr.status,
    styles: [lr.base_style_id, ...parse<string[]>(lr.plan_order, [])].map((id, seq) => ({ seq, layer: layerName(seq), id, name: styleOf(id, lr.own_styles).name })),
    stages: stages.map((s) => ({
      seq: s.seq,
      layer: layerName(s.seq),
      style: styleOf(s.style_id, lr.own_styles).name,
      versions: s.versions.map((v) => ({ v: v.v, try_id: v.try_id, source: v.source, created_at: v.created_at })),
      reworks: s.versions.length - 1,
      latest: { try_id: latestOf(s).try_id, text: textOf(look, latestOf(s).try_id) },
    })),
    notes: notes.filter((n) => n.about !== "layering").map((n) => noteView(look, n)),
    plan_notes: notes.filter((n) => n.about === "layering").map((n) => ({ id: n.id, kind: n.kind, text: n.text })),
    note_check: { placed: audit.filter((a) => a.result === "placed").length, ambiguous: audit.filter((a) => a.result === "ambiguous").length, misplaced: audit.filter((a) => a.result === "misplaced").length },
  };
}

export function limits(look: Look): string[] {
  const out = [Q.REWORK_LINE];
  if (look.outside) out.push(`${look.outside} ${look.outside === 1 ? "try is" : "tries are"} in no layered piece, so this look leaves ${look.outside === 1 ? "it" : "them"} out. ${Q.LOOKBACK_LINE}`);
  if (look.layerings.length < 3) out.push(`This look holds ${look.layerings.length} ${look.layerings.length === 1 ? "stack" : "stacks"}. ${Q.FEW_LINE}`);
  return plainOnly(out).lines;
}

const layerTexts = (look: Look, lid: string): LayerText[] => {
  const lr = look.layerings.find((l) => l.id === lid)!;
  return stagesIn(look, lid).map((s) => ({ seq: s.seq, style: styleOf(s.style_id, lr.own_styles), text: textOf(look, latestOf(s).try_id), try_id: latestOf(s).try_id }));
};

// Stages: each stage's latest text, its earlier versions with their change notes, and 03's compare against the stage below.
export function stagesView(look: Look, lid: string) {
  const c = compareLayers(layerTexts(look, lid));
  return {
    stack: look.label.get(lid),
    layering_id: lid,
    stages: stagesIn(look, lid).map((s, i) => ({
      ...c.layers[i],
      text: textOf(look, latestOf(s).try_id),
      versions: s.versions.map((v) => ({ v: v.v, try_id: v.try_id, source: v.source, change_note: look.byTry.get(v.try_id)?.change_note ?? null, ...(v.v < s.versions.length ? { text: textOf(look, v.try_id) } : {}) })),
    })),
    base_survivors: c.base_survivors,
    ask: Q.STAGE_Q,
  };
}

// Notes: each layer note and friction point beside its layer and the stage below, with the stack audit's result,
// and, for a stage with reworks, each version with its notes and the stage below as it stood then.
export function notesView(look: Look, lid: string) {
  const stages = stagesIn(look, lid);
  const bySeq = new Map(stages.map((s) => [s.seq, s]));
  const notesOn = (tryId: string) => look.notes.filter((n) => n.try_id === tryId && n.about !== "layering");
  const auditOf = (id: string) => look.audit.filter((a) => a.note_id === id).map((a) => ({ span: a.span, result: a.result, also_in: a.also_in.map((t) => versionLabel(look, t)) }));
  const notes = stages.flatMap((s) => s.versions.flatMap((v) => notesOn(v.try_id).map((n) => {
    const below = bySeq.get(s.seq - 1);
    return { ...noteView(look, n), layer: { seq: s.seq, try_id: latestOf(s).try_id, text: textOf(look, latestOf(s).try_id) }, below: below ? { seq: below.seq, try_id: latestOf(below).try_id, text: textOf(look, latestOf(below).try_id) } : null, note_check: auditOf(n.id) };
  })));
  const reworked = stages.filter((s) => s.versions.length > 1).map((s) => {
    const below = bySeq.get(s.seq - 1);
    return {
      seq: s.seq,
      layer: layerName(s.seq),
      versions: s.versions.map((v) => {
        const b = below ? belowAsOf(below, v.created_at) : null;
        return { v: v.v, try_id: v.try_id, text: textOf(look, v.try_id), notes: notesOn(v.try_id).map((n) => ({ id: n.id, kind: n.kind, text: n.text, note_check: auditOf(n.id) })), below_then: b ? { label: versionLabel(look, b.try_id), try_id: b.try_id, text: textOf(look, b.try_id) } : null };
      }),
    };
  });
  return { stack: look.label.get(lid), layering_id: lid, notes, reworked, ask: Q.NOTE_Q, ...(reworked.length ? { ask_reworks: Q.PREDECESSOR_Q } : {}) };
}

// Plan: the plan notes in order, every revision with its layer, beside the stack's styles.
export function planView(look: Look, lid: string) {
  const plan = look.notes.filter((n) => n.about === "layering" && n.layering_id === lid);
  const revisions = plan.filter((n) => n.kind === "plan revision");
  const lines = revisions.length ? [] : [Q.PLAN_KEPT];
  return { stack: look.label.get(lid), layering_id: lid, styles: stackView(look, lid).styles, plan_notes: plan.map((n) => ({ id: n.id, kind: n.kind, text: n.text, ...(n.extra ? { detail: n.extra } : {}) })), lines: plainOnly(lines).lines, ask: Q.PLAN_Q };
}

// Styles: each stack's style set and placement, and the configurations they share, counted.
export function stylesView(look: Look) {
  const per = look.layerings.map((lr) => {
    const ids = stagesIn(look, lr.id).map((s) => s.style_id);
    const names = ids.map((id) => styleOf(id, lr.own_styles).name);
    return { stack: look.label.get(lr.id)!, layering_id: lr.id, placement: names, set: [...names].sort() };
  });
  const count = (key: (p: (typeof per)[number]) => string) => {
    const m = new Map<string, string[]>();
    for (const p of per) m.set(key(p), [...(m.get(key(p)) ?? []), p.stack]);
    return [...m].map(([k, stacks]) => ({ configuration: k, stacks, count: stacks.length })).sort((a, b) => b.count - a.count);
  };
  const placements = count((p) => p.placement.join(", then "));
  const sets = count((p) => p.set.join(" + "));
  const at = new Map<string, Map<number, string[]>>();
  for (const p of per) p.placement.forEach((n, seq) => { const m = at.get(n) ?? new Map(); m.set(seq, [...(m.get(seq) ?? []), p.stack]); at.set(n, m); });
  const positions = [...at].map(([style, m]) => ({ style, at: [...m].sort((a, b) => a[0] - b[0]).map(([seq, stacks]) => ({ layer: layerName(seq), stacks })) }));
  const lines = plainOnly([
    ...placements.map((c) => `${c.configuration}: ${c.count} of ${per.length} ${per.length === 1 ? "stack" : "stacks"} (${c.stacks.join(", ")})`),
    ...positions.map((p) => `${p.style}: ${p.at.map((a) => `${a.layer} in ${a.stacks.join(", ")}`).join("; ")}`),
  ]).lines;
  return { stacks: per, placements, sets, positions, lines, ask: Q.GROUPING_Q };
}

const bandWord = (shows: number, thirdsWithText: number) => (thirdsWithText === 0 ? "too short to read" : shows === 3 ? "in its bands" : shows === 0 ? "out of its bands" : "partly");

// Evolution: each style read by third at every stage and version above its own, with a plain line per stage.
export function evolutionView(look: Look, lid: string) {
  const lr = look.layerings.find((l) => l.id === lid)!;
  const stages = stagesIn(look, lid);
  const styles = stages.map((s) => ({ seq: s.seq, style: styleOf(s.style_id, lr.own_styles) }));
  const out = styles.map((st) => {
    const rows = stages.filter((s) => s.seq >= st.seq).flatMap((s) => s.versions.map((v) => {
      const reading = thirdsReading(textOf(look, v.try_id), [st]);
      const shows = reading.filter((r) => r.shows.length).length;
      const sentences = reading.filter((r) => r.sentences).length;
      return { label: versionLabel(look, v.try_id), seq: s.seq, v: v.v, latest: v.try_id === latestOf(s).try_id, thirds: reading.map((r) => ({ third: r.third, bands: r.bands, shows: r.shows.length > 0 })), line: st.style.targets ? `${versionLabel(look, v.try_id)}: ${bandWord(shows, sentences)} (${shows} of 3 thirds)` : `${versionLabel(look, v.try_id)}: an own style has no targets, so the measures leave this to you` };
    }));
    return { style: st.style.name, id: st.style.id, from: layerName(st.seq), targets: st.style.targets, rows, lines: plainOnly(rows.map((r) => r.line)).lines };
  });
  return { stack: look.label.get(lid), layering_id: lid, styles: out, ask: Q.EVOLUTION_Q };
}

export interface ReadingRow { id: string; kind: string; layering_id: string | null; seq: number | null; parts: string; quotes: string; created_at: string }

// Strategies: every combination reading side by side, with each stack's rework count.
export function strategiesView(look: Look, readings: ReadingRow[]) {
  return {
    stacks: look.layerings.map((lr) => ({
      stack: look.label.get(lr.id),
      layering_id: lr.id,
      reworks: stagesIn(look, lr.id).reduce((n, s) => n + s.versions.length - 1, 0),
      combinations: readings.filter((r) => r.kind === "combination" && r.layering_id === lr.id).map((r) => ({ id: r.id, ...parse<Record<string, unknown>>(r.parts, {}) })),
    })),
    ask: Q.STRATEGY_Q,
  };
}

// Plain text for slice 05: each stack with its readings, then the strategies, each with the pieces and notes that show it.
export function readText(look: Look, lookId: string, readings: ReadingRow[]): string {
  const q = (x: { at?: string; line?: string } | null | undefined) => (x?.line ? `${x.at ? `${x.at}: ` : ""}"${x.line}"` : "");
  const out: string[] = [`Stack look ${lookId}: ${look.layerings.length} ${look.layerings.length === 1 ? "stack" : "stacks"}.`, ...limits(look), ""];
  for (const lr of look.layerings) {
    const v = stackView(look, lr.id);
    out.push(`${v.label} (${lr.id}): ${v.styles.map((s) => s.name).join(", then ")}`);
    for (const s of v.stages) out.push(`  the ${s.layer}, ${s.style}: ${s.versions.length} ${s.versions.length === 1 ? "version" : "versions"}, latest ${s.latest.try_id}`);
    for (const n of v.plan_notes) out.push(`  ${n.kind} (${n.id}): ${n.text}`);
    for (const r of readings.filter((x) => x.layering_id === lr.id)) {
      const p = parse<Record<string, any>>(r.parts, {});
      if (r.kind === "combination") {
        out.push(`  combination (${r.id}): ${p.strategy}`);
        for (const role of p.roles ?? []) out.push(`    ${role.style} ${role.role}${role.at_seq != null ? ` at the ${layerName(role.at_seq)}` : ""}: ${q(role.line)}`);
      } else out.push(`  ${r.kind} (${r.id}): ${r.parts}`);
    }
    out.push("");
  }
  const strategies = readings.filter((r) => r.kind === "strategy");
  if (strategies.length) {
    out.push("Strategies across the stacks:");
    for (const r of strategies) {
      const p = parse<Record<string, any[]>>(r.parts, {});
      for (const key of ["recurs", "shifts", "differs"]) for (const s of p[key] ?? []) {
        out.push(`  ${key}: ${s.strategy} (${(s.layering_ids as string[]).map((id) => look.label.get(id) ?? id).join(", ")})${s.why ? `. ${s.why}` : ""}`);
        for (const x of s.quotes ?? []) out.push(`    ${q(x)}`);
      }
    }
    out.push("");
  }
  for (const r of readings.filter((x) => x.layering_id === null && x.kind !== "strategy")) out.push(`${r.kind} (${r.id}): ${r.parts}`);
  return out.join("\n").trimEnd() + "\n";
}

export { stageKey, belowAsOf };
