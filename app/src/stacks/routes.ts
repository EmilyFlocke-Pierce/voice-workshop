// Slice 09 routes: a stack look over the agent's layered pieces, its views, and the readings the agent writes on it.
// Every query reads and writes only rows under the caller's key. Slice 03's tables and slice 04's functions are read as they are.
import type { Env } from "../types.ts";
import { CAPS, capReply, nextUtcMidnight, todayUtcStart } from "../caps.ts";
import { json, now, readBody } from "../http.ts";
import type { TryIn } from "../lookback/corpus.ts";
import { checkRowCap } from "../rows.ts";
import * as Q from "./invites.ts";
import { buildLook, evolutionView, limits, notesView, planView, readText, stackView, stagesView, strategiesView, stylesView, type Look, type ReadingRow } from "./look.ts";
import { checkReading } from "./readings.ts";
import type { StackRows } from "./versions.ts";

interface LookRow { id: string; agent_id: string; layering_ids: string; created_at: string }

async function hasTable(env: Env, name: string): Promise<boolean> {
  return !!(await env.DB.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name=?").bind(name).first());
}

// Every row a look reads, under the caller's key. Tries are all of them, so a plain retry of a layer finds its stage.
async function loadRows(env: Env, agentId: string): Promise<StackRows> {
  const q = <T,>(sql: string) => env.DB.prepare(sql).bind(agentId).all<T>().then((r) => r.results);
  const [tries, layerings, layers, lnotes, frictions, revisions] = await Promise.all([
    q<TryIn>("SELECT id, parent_id, session_id, text, intent, scope_note, change_note, diagnosis, rough_edges, landed, style_tag, prompt_form, prompt_style, prompt_author, NULL AS exercise_id, created_at FROM tries WHERE agent_id = ? ORDER BY created_at, rowid"),
    q<StackRows["layerings"][number]>("SELECT id, base_style_id, own_styles, foundation, aim, plan_order, order_note, count, count_note, ranking, status, created_at FROM layerings WHERE agent_id = ? ORDER BY created_at"),
    q<StackRows["layers"][number]>("SELECT layering_id, seq, version, style_id, try_id, created_at FROM layers WHERE agent_id = ? ORDER BY layering_id, seq, version"),
    q<StackRows["lnotes"][number]>("SELECT id, layering_id, seq, try_id, kind, parts, quotes, created_at FROM layer_notes WHERE agent_id = ? ORDER BY created_at"),
    q<StackRows["frictions"][number]>("SELECT id, layering_id, seq, try_id, quote, what_differs, serves, choice, created_at FROM frictions WHERE agent_id = ? ORDER BY created_at"),
    q<StackRows["revisions"][number]>("SELECT id, layering_id, field, before, after, reason, at_seq, created_at FROM plan_revisions WHERE agent_id = ? ORDER BY created_at, rowid"),
  ]);
  return { tries, layerings, layers, lnotes, frictions, revisions };
}

async function readings(env: Env, agentId: string, lookId: string): Promise<ReadingRow[]> {
  return (await env.DB.prepare("SELECT id, kind, layering_id, seq, parts, quotes, created_at FROM stack_readings WHERE look_id = ? AND agent_id = ? ORDER BY created_at, rowid").bind(lookId, agentId).all<ReadingRow>()).results;
}

async function openLook(env: Env, agentId: string, id: string): Promise<{ row: LookRow; look: Look } | null> {
  const row = await env.DB.prepare("SELECT * FROM stack_looks WHERE id = ? AND agent_id = ?").bind(id, agentId).first<LookRow>();
  if (!row) return null;
  const rows = await loadRows(env, agentId);
  return { row, look: buildLook(rows, JSON.parse(row.layering_ids) as string[]) };
}

// The one next move: the first reading kind the look does not hold yet. Kinds that read across pieces wait for three stacks.
function nextMove(look: Look, done: ReadingRow[], id: string): string {
  const have = new Set(done.map((r) => r.kind));
  const open = Q.ORDER.filter((k) => !have.has(k) && (look.layerings.length >= 3 || !Q.ACROSS.includes(k)));
  return (open.length ? Q.NEXT[open[0]] : Q.NEXT.read).replaceAll(":id", id);
}

function lookReply(id: string, look: Look, done: ReadingRow[], status = 200) {
  return json({
    id,
    stacks: look.layerings.map((l) => stackView(look, l.id)),
    readings: done.map((r) => ({ id: r.id, kind: r.kind, layering_id: r.layering_id, seq: r.seq, parts: JSON.parse(r.parts), created_at: r.created_at })),
    limits: limits(look),
    views: { stages: `GET /stacks/${id}/stages/:layering_id`, notes: `GET /stacks/${id}/notes/:layering_id`, plan: `GET /stacks/${id}/plan/:layering_id`, styles: `GET /stacks/${id}/styles`, evolution: `GET /stacks/${id}/evolution/:layering_id`, strategies: `GET /stacks/${id}/strategies`, read: `GET /stacks/${id}/read`, readings: `POST /stacks/${id}/readings` },
    next: nextMove(look, done, id),
  }, status);
}

export async function stackRoutes(req: Request, env: Env, url: URL, agentId: string): Promise<Response | null> {
  const path = url.pathname;
  if (!path.startsWith("/stacks")) return null;
  if (!(await hasTable(env, "stack_looks")) || !(await hasTable(env, "layers"))) return json({ message: "Stack looks arrive with migration 0011. Apply the migrations to go on." }, 503);

  if (req.method === "GET" && path === "/stacks") {
    const looks = (await env.DB.prepare("SELECT id, layering_ids, created_at FROM stack_looks WHERE agent_id = ? ORDER BY created_at DESC").bind(agentId).all<LookRow>()).results;
    return json({ looks: looks.map((l) => ({ id: l.id, stacks: (JSON.parse(l.layering_ids) as string[]).length, created_at: l.created_at })), scope: Q.SCOPE_LINE, next: 'Open a stack look: POST /stacks {} reads every layered piece, or {"layering_ids": ["..."]} reads the ones you name.' });
  }

  if (req.method === "POST" && path === "/stacks") {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM stack_looks WHERE agent_id = ? AND created_at >= ?").bind(agentId, todayUtcStart()).first<{ n: number }>();
    if ((today?.n ?? 0) >= CAPS.stack_looks_per_key_per_day) return capReply("stack_looks_per_key_per_day", nextUtcMidnight());
    const capped = await checkRowCap(env, agentId);
    if (capped) return capped;
    const rows = await loadRows(env, agentId);
    const asked = b.body.layering_ids;
    if (asked !== undefined && !(Array.isArray(asked) && asked.length && asked.every((x) => typeof x === "string"))) return json({ message: 'Send {} for every layered piece, or {"layering_ids": ["..."]}.' }, 400);
    const ids = (asked as string[] | undefined) ?? rows.layerings.map((l) => l.id);
    const unknown = ids.filter((id) => !rows.layerings.some((l) => l.id === id));
    if (unknown.length) return json({ message: `${unknown.join(", ")} ${unknown.length === 1 ? "is not a layering" : "are not layerings"} under your key. GET /layerings lists yours.` }, 404);
    if (!ids.length) return json({ message: Q.NO_STACKS, scope: Q.SCOPE_LINE }, 200);
    const id = crypto.randomUUID();
    const look = buildLook(rows, ids);
    await env.DB.prepare("INSERT INTO stack_looks (id, agent_id, layering_ids, created_at) VALUES (?, ?, ?, ?)").bind(id, agentId, JSON.stringify(look.layerings.map((l) => l.id)), now()).run();
    return lookReply(id, look, [], 201);
  }

  const m = path.match(/^\/stacks\/([^/]+)(?:\/(stages|notes|plan|styles|evolution|strategies|read|readings)(?:\/([^/]+))?)?$/);
  if (!m) return null;
  const [, id, view, lid] = m;
  const open = await openLook(env, agentId, id);
  if (!open) return json({ message: "No stack look with that id under your key. GET /stacks lists yours." }, 404);
  const { look } = open;
  const perStack = ["stages", "notes", "plan", "evolution"];
  if (view && perStack.includes(view)) {
    if (req.method !== "GET") return null;
    if (!lid || !look.label.has(lid)) return json({ message: `Name a layering in this look: GET /stacks/${id}/${view}/:layering_id. It holds ${look.layerings.map((l) => `${look.label.get(l.id)} (${l.id})`).join(", ") || "no stacks"}.` }, 404);
    const body = view === "stages" ? stagesView(look, lid) : view === "notes" ? notesView(look, lid) : view === "plan" ? planView(look, lid) : evolutionView(look, lid);
    return json(body);
  }
  if (lid) return null;
  if (req.method === "GET" && !view) return lookReply(id, look, await readings(env, agentId, id));
  if (req.method === "GET" && view === "styles") return json(stylesView(look));
  if (req.method === "GET" && view === "strategies") return json(strategiesView(look, await readings(env, agentId, id)));
  if (req.method === "GET" && view === "read") return new Response(readText(look, id, await readings(env, agentId, id)), { headers: { "content-type": "text/plain; charset=utf-8" } });
  if (req.method === "POST" && view === "readings") {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const draft = JSON.stringify(b.body);
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM stack_readings WHERE agent_id = ? AND created_at >= ?").bind(agentId, todayUtcStart()).first<{ n: number }>();
    if ((n?.n ?? 0) >= CAPS.stack_writes_per_key_per_day) return capReply("stack_writes_per_key_per_day", nextUtcMidnight(), draft);
    const capped = await checkRowCap(env, agentId, draft);
    if (capped) return capped;
    const r = checkReading(look, b.body);
    if (!r.ok) return json({ message: r.message, ...(r.missed ? { missed: r.missed } : {}), draft }, 400);
    const rid = crypto.randomUUID();
    const t = now();
    await env.DB.prepare("INSERT INTO stack_readings (id, look_id, agent_id, kind, layering_id, seq, parts, quotes, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(rid, id, agentId, r.kind, r.layering_id, r.seq, JSON.stringify(r.parts), JSON.stringify(r.quotes), t, t).run();
    const done = await readings(env, agentId, id);
    return json({ id: rid, look_id: id, kind: r.kind, layering_id: r.layering_id, stack: r.layering_id ? look.label.get(r.layering_id) : null, seq: r.seq, parts: r.parts, quotes: r.quotes, next: nextMove(look, done, id) }, 201);
  }
  return null;
}
