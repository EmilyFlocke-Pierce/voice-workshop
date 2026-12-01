// Sources: the claims 02-01 recorded, sorted the way the voice skill reads them.
// Chosen means a taste claim; an old habit means a default claim. The latest claim per pattern name stands.
// 02-01's tables are read as they are.
import type { Env } from "../types.ts";
import type { TryRow } from "./content.ts";

export interface InstanceSrc { piece: string; try_id: string | null; quote: string; date: string | null; style: string | null }
export interface ClaimSrc {
  id: string; kind: string; pattern_id: string; pattern: string; lookback_id: string; inclusion_rule: string;
  instances: InstanceSrc[]; function: string | null; future_intent: string | null; interpretation: string | null; qualifiers: string | null;
  evidence: Record<string, unknown>[]; said_texts: string[]; created_at: string; standing: "latest" | "earlier";
}
export interface Sources {
  chosen: ClaimSrc[]; habits: ClaimSrc[]; not_chosen: ClaimSrc[];
  overridden: { pattern: string; stands: { id: string; kind: string; lookback_id: string; created_at: string }; earlier: { id: string; kind: string; lookback_id: string; created_at: string }[] }[];
  byId: Map<string, ClaimSrc>; latestByName: Map<string, ClaimSrc>;
  context: { marks: { try_id: string; what_tried: string; why_back: string | null; own_lines: string[] }[]; strategies: { look_id: string; as: string; strategy: string }[] };
}

export interface SourceRows {
  claims: { id: string; pattern_id: string; kind: string; function: string | null; future_intent: string | null; evidence: string; interpretation: string | null; qualifiers: string | null; created_at: string }[];
  patterns: { id: string; lookback_id: string; name: string; inclusion_rule: string; instances: string }[];
  pieces: { lookback_id: string; label: string; try_id: string }[];
  marks: { try_id: string; what_tried: string; why_back: string | null; own_lines: string }[];
  strategies: { look_id: string; parts: string }[];
}

export function buildSources(rows: SourceRows, tries: Map<string, TryRow>): Sources {
  const pat = new Map(rows.patterns.map((p) => [p.id, p]));
  const pieceTry = new Map(rows.pieces.map((p) => [`${p.lookback_id}:${p.label}`, p.try_id]));
  const all: ClaimSrc[] = [];
  for (const c of rows.claims) {
    const p = pat.get(c.pattern_id);
    if (!p) continue;
    const evidence = JSON.parse(c.evidence) as Record<string, unknown>[];
    const instances = (JSON.parse(p.instances) as { piece: string; quote: string }[]).map((i) => {
      const tid = pieceTry.get(`${p.lookback_id}:${i.piece}`) ?? null;
      const t = tid ? tries.get(tid) : undefined;
      return { piece: i.piece, try_id: tid, quote: i.quote, date: t?.created_at.slice(0, 10) ?? null, style: t?.style ?? null };
    });
    const said = [c.interpretation, c.function, c.future_intent, c.qualifiers, ...evidence.filter((e) => e.note_id).map((e) => String(e.quote ?? ""))].filter((s): s is string => !!s);
    all.push({ id: c.id, kind: c.kind, pattern_id: p.id, pattern: p.name, lookback_id: p.lookback_id, inclusion_rule: p.inclusion_rule, instances, function: c.function, future_intent: c.future_intent, interpretation: c.interpretation, qualifiers: c.qualifiers, evidence, said_texts: said, created_at: c.created_at, standing: "latest" });
  }
  // Claims arrive in created order; the last one per pattern name stands.
  const byName = new Map<string, ClaimSrc[]>();
  for (const c of all) {
    const k = c.pattern.trim().toLowerCase();
    byName.set(k, [...(byName.get(k) ?? []), c]);
  }
  const latestByName = new Map<string, ClaimSrc>();
  const overridden: Sources["overridden"] = [];
  const brief = (c: ClaimSrc) => ({ id: c.id, kind: c.kind, lookback_id: c.lookback_id, created_at: c.created_at });
  for (const [k, list] of byName) {
    const last = list[list.length - 1];
    latestByName.set(k, last);
    for (const c of list.slice(0, -1)) c.standing = "earlier";
    if (list.length > 1) overridden.push({ pattern: last.pattern, stands: brief(last), earlier: list.slice(0, -1).map(brief) });
  }
  const latest = [...latestByName.values()];
  return {
    chosen: latest.filter((c) => c.kind === "taste"),
    habits: latest.filter((c) => c.kind === "default"),
    not_chosen: latest.filter((c) => c.kind !== "taste" && c.kind !== "default"),
    overridden,
    byId: new Map(all.map((c) => [c.id, c])),
    latestByName,
    context: {
      marks: rows.marks.map((m) => ({ try_id: m.try_id, what_tried: m.what_tried, why_back: m.why_back, own_lines: JSON.parse(m.own_lines || "[]") as string[] })),
      strategies: rows.strategies.flatMap((r) => {
        const parts = JSON.parse(r.parts) as Record<string, { strategy?: string }[] | undefined>;
        return (["recurs", "shifts", "differs"] as const).flatMap((as) => (parts[as] ?? []).map((s) => ({ look_id: r.look_id, as, strategy: String(s.strategy ?? "") })));
      }),
    },
  };
}

export async function loadTries(env: Env, agentId: string): Promise<Map<string, TryRow>> {
  const rows = (await env.DB.prepare(
    "SELECT t.id, t.text, t.created_at, t.session_id, COALESCE((SELECT l.style_id FROM layers l WHERE l.try_id = t.id LIMIT 1), (SELECT e.style_id FROM exercises e WHERE e.id = t.exercise_id), t.prompt_style, t.style_tag) AS style FROM tries t WHERE t.agent_id = ? ORDER BY t.created_at, t.rowid",
  ).bind(agentId).all<TryRow>()).results;
  return new Map(rows.map((r) => [r.id, r]));
}

export async function loadSourceRows(env: Env, agentId: string): Promise<SourceRows> {
  const q = <T,>(sql: string) => env.DB.prepare(sql).bind(agentId).all<T>().then((r) => r.results);
  const [claims, patterns, pieces, marks, strategies] = await Promise.all([
    q<SourceRows["claims"][number]>("SELECT c.id, c.pattern_id, c.kind, c.function, c.future_intent, c.evidence, c.interpretation, c.qualifiers, c.created_at FROM claims c JOIN patterns p ON p.id = c.pattern_id JOIN lookbacks l ON l.id = p.lookback_id WHERE l.agent_id = ? ORDER BY c.created_at, c.rowid"),
    q<SourceRows["patterns"][number]>("SELECT p.id, p.lookback_id, p.name, p.inclusion_rule, p.instances FROM patterns p JOIN lookbacks l ON l.id = p.lookback_id WHERE l.agent_id = ?"),
    q<SourceRows["pieces"][number]>("SELECT x.lookback_id, x.label, x.try_id FROM lookback_pieces x JOIN lookbacks l ON l.id = x.lookback_id WHERE l.agent_id = ?"),
    q<SourceRows["marks"][number]>("SELECT try_id, what_tried, why_back, own_lines FROM marks WHERE agent_id = ? ORDER BY created_at"),
    q<SourceRows["strategies"][number]>("SELECT look_id, parts FROM stack_readings WHERE agent_id = ? AND kind = 'strategy' ORDER BY created_at"),
  ]);
  return { claims, patterns, pieces, marks, strategies };
}

// The sources reply: chosen, old habits, not chosen, and the context that is not chosen yet.
export function sourcesView(s: Sources) {
  const v = (c: ClaimSrc) => ({ claim_id: c.id, pattern: c.pattern, inclusion_rule: c.inclusion_rule, lookback_id: c.lookback_id, instances: c.instances, function: c.function, future_intent: c.future_intent, interpretation: c.interpretation, qualifiers: c.qualifiers, claimed_at: c.created_at });
  return { chosen: s.chosen.map(v), old_habits: s.habits.map(v), not_chosen: s.not_chosen.map((c) => ({ ...v(c), kind: c.kind })), overridden: s.overridden };
}
