// Slice 03 routes: layering two or three styles in one piece, the after-layer notes, friction points, and the finish.
// Every query reads and writes only rows under the caller's key. A layer is a try in slice 01's retry chain.
import type { Env } from "../types.ts";
import { CAPS, capReply, nextUtcMidnight, todayUtcStart } from "../caps.ts";
import { json, now, readBody, str } from "../http.ts";
import { checkRowCap } from "../rows.ts";
import { currentSession } from "../sessions.ts";
import { STYLE_BY_ID, STYLE_LIST_VERSION, type Targets } from "../styles/catalog.ts";
import { compareLayers, layerName, transitions, type LayerStyle, type LayerText } from "./compare.ts";
import * as Q from "./invites.ts";

// storeTry from slice 01, handed in by the route table so a layer is stored exactly as any try or retry.
export type StoreTry = (body: Record<string, unknown>, parentTryId: string | null) => Promise<Response>;

interface LayeringRow {
  id: string; agent_id: string; session_id: string; base_style_id: string; own_styles: string; foundation: string | null; aim: string | null;
  plan_order: string; order_note: string | null; count: number; count_note: string | null; ranking: string | null;
  plan_values: string | null; exceptions: string | null; style_list_version: string; status: string; created_at: string; finished_at: string | null;
}
interface LayerRow { layering_id: string; seq: number; version: number; style_id: string; try_id: string; created_at: string; text: string }
interface FrictionRow { id: string; layering_id: string; seq: number; try_id: string; quote: string; styles: string; what_differs: string; wants: string | null; serves: string | null; same_as: string; choice: string | null; created_at: string; updated_at: string }
interface Own { name: string; features: string[] }

const ANSWERS = ["yes", "unsure", "no"];
const MEANT = ["yes", "no", "unsure"];
const DID = ["strengthened", "moved"];
const parse = <T,>(s: string | null, d: T): T => { if (s == null) return d; try { return JSON.parse(s) as T; } catch { return d; } };
const strList = (v: unknown) => (Array.isArray(v) && v.length && v.every((x) => typeof x === "string" && x.trim()) ? (v as string[]) : null);
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// A style is a catalog style_id from GET /styles, or the agent's own: {"name": "...", "features": ["..."]}.
function styleRef(v: unknown): { ok: true; id: string; own: Own | null } | { ok: false } {
  if (typeof v === "string" && STYLE_BY_ID.has(v)) return { ok: true, id: v, own: null };
  const o = (v ?? {}) as Record<string, unknown>;
  const name = str(o.name);
  const features = strList(o.features);
  if (typeof v === "object" && v && name && features) return { ok: true, id: `own:${slug(name)}`, own: { name, features } };
  return { ok: false };
}

function styleOf(id: string, own: Record<string, Own>): LayerStyle & { features: string[] } {
  const s = STYLE_BY_ID.get(id);
  if (s) return { id, name: s.name, targets: s.targets as Targets, features: s.features };
  const o = own[id];
  return { id, name: o?.name ?? id, targets: null, features: o?.features ?? [] };
}

const planStyles = (lr: LayeringRow) => {
  const own = parse<Record<string, Own>>(lr.own_styles, {});
  return [lr.base_style_id, ...parse<string[]>(lr.plan_order, [])].map((id) => styleOf(id, own));
};

async function getLayering(env: Env, agentId: string, id: string) {
  return env.DB.prepare("SELECT * FROM layerings WHERE id = ? AND agent_id = ?").bind(id, agentId).first<LayeringRow>();
}

async function allLayers(env: Env, agentId: string, layeringId: string): Promise<LayerRow[]> {
  return (await env.DB.prepare("SELECT l.layering_id, l.seq, l.version, l.style_id, l.try_id, l.created_at, t.text FROM layers l JOIN tries t ON t.id = l.try_id WHERE l.layering_id = ? AND l.agent_id = ? ORDER BY l.seq, l.version").bind(layeringId, agentId).all<LayerRow>()).results;
}

// The latest version of each layer, in order.
function latest(rows: LayerRow[]): LayerRow[] {
  const by = new Map<number, LayerRow>();
  for (const r of rows) by.set(r.seq, r);
  return [...by.values()].sort((a, b) => a.seq - b.seq);
}

function layerTexts(lr: LayeringRow, rows: LayerRow[]): LayerText[] {
  const own = parse<Record<string, Own>>(lr.own_styles, {});
  return latest(rows).map((r) => ({ seq: r.seq, style: styleOf(r.style_id, own), text: r.text, try_id: r.try_id }));
}

// Notes, friction points, and plan revisions together count against layer_writes_per_key_per_day.
// A capped call hands the note or plan change back whole, as JSON text in "draft".
async function checkWriteCaps(env: Env, agentId: string, body: Record<string, unknown>): Promise<Response | null> {
  const day = todayUtcStart();
  const n = await env.DB.prepare("SELECT (SELECT COUNT(*) FROM layer_notes WHERE agent_id = ?1 AND created_at >= ?2) + (SELECT COUNT(*) FROM frictions WHERE agent_id = ?1 AND created_at >= ?2) + (SELECT COUNT(*) FROM plan_revisions WHERE agent_id = ?1 AND created_at >= ?2) AS n").bind(agentId, day).first<{ n: number }>();
  if ((n?.n ?? 0) >= CAPS.layer_writes_per_key_per_day) return capReply("layer_writes_per_key_per_day", nextUtcMidnight(), JSON.stringify(body));
  return checkRowCap(env, agentId, JSON.stringify(body));
}

// Quotes name a layer by seq and copy its words exactly. Each is checked against that layer's latest version.
function checkLines(texts: LayerText[], items: { seq: number; line: string }[]) {
  return items.filter((q) => { const t = texts.find((x) => x.seq === q.seq); return !t || !t.text.includes(q.line); });
}
function seqLines(v: unknown, fallbackSeq: number): { seq: number; line: string }[] | null {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) return null;
  const out = [];
  for (const q of v) {
    const o = (q ?? {}) as Record<string, unknown>;
    const line = typeof o.line === "string" && o.line.trim() ? o.line : null;
    const seq = typeof o.seq === "number" ? o.seq : fallbackSeq;
    if (!line) return null;
    out.push({ seq, line });
  }
  return out;
}

function planView(lr: LayeringRow) {
  const styles = planStyles(lr);
  return {
    base: styles[0],
    order: styles.slice(1),
    count: lr.count,
    foundation: parse(lr.foundation, null),
    aim: lr.aim,
    order_note: lr.order_note,
    count_note: lr.count_note,
    ranking: parse<string[] | null>(lr.ranking, null),
    transitions: transitions(styles),
  };
}

// The ranking in force at a moment, from the revisions.
function rankingAt(lr: LayeringRow, revs: { field: string; before: string | null; after: string | null; created_at: string }[], at: string): string[] | null {
  const r = revs.filter((x) => x.field === "ranking");
  if (!r.length) return parse<string[] | null>(lr.ranking, null);
  const done = r.filter((x) => x.created_at <= at);
  return done.length ? parse<string[] | null>(done[done.length - 1].after, null) : parse<string[] | null>(r[0].before, null);
}

function frictionView(f: FrictionRow) {
  return { id: f.id, seq: f.seq, layer: layerName(f.seq), try_id: f.try_id, quote: f.quote, styles: parse(f.styles, []), what_differs: f.what_differs, wants: parse(f.wants, null), serves: f.serves, same_as: parse<string[]>(f.same_as, []), choice: parse<Record<string, unknown> | null>(f.choice, null), created_at: f.created_at };
}

// Friction points in order, linked into threads by same_as, with each choice beside the ranking in force when it was made.
async function frictionsOf(env: Env, agentId: string, lr: LayeringRow) {
  const rows = (await env.DB.prepare("SELECT * FROM frictions WHERE layering_id = ? AND agent_id = ? ORDER BY created_at").bind(lr.id, agentId).all<FrictionRow>()).results;
  const revs = (await env.DB.prepare("SELECT field, before, after, created_at FROM plan_revisions WHERE layering_id = ? AND agent_id = ? ORDER BY created_at").bind(lr.id, agentId).all<{ field: string; before: string | null; after: string | null; created_at: string }>()).results;
  const parent = new Map(rows.map((r) => [r.id, r.id]));
  const find = (x: string): string => (parent.get(x) === x ? x : find(parent.get(x)!));
  for (const r of rows) for (const s of parse<string[]>(r.same_as, [])) if (parent.has(s)) parent.set(find(r.id), find(s));
  const threads = new Map<string, string[]>();
  for (const r of rows) threads.set(find(r.id), [...(threads.get(find(r.id)) ?? []), r.id]);
  const list = [...threads.values()];
  const choices = rows.filter((r) => r.choice).map((r) => {
    const c = parse<Record<string, unknown>>(r.choice, {});
    const ranking = rankingAt(lr, revs, r.updated_at);
    const served = typeof c.value_served === "string" ? c.value_served : null;
    const at = served && ranking ? ranking.indexOf(served) : -1;
    const beside = !served || !ranking ? null : at === 0 ? `This choice served "${served}", first in your ranking at the time.` : at > 0 ? `This choice served "${served}", which your ranking at the time placed ${at + 1} of ${ranking.length}.` : `This choice served "${served}", which your ranking at the time does not name.`;
    return { friction_id: r.id, layer: layerName(r.seq), quote: r.quote, led: c.led ?? null, value_served: served, how_adapted: c.how_adapted ?? null, why: c.why ?? null, ranking_in_force: ranking, beside_the_ranking: beside };
  });
  return {
    points: rows.map(frictionView),
    threads: list.filter((t) => t.length > 1).map((ids) => ({ friction_ids: ids, layers: [...new Set(ids.map((id) => layerName(rows.find((r) => r.id === id)!.seq)))] })),
    stand_alone: list.filter((t) => t.length === 1).map((t) => t[0]),
    reading: rows.length ? `${rows.length} friction point${rows.length === 1 ? "" : "s"}: ${list.filter((t) => t.length > 1).length} thread${list.filter((t) => t.length > 1).length === 1 ? "" : "s"} that recur, ${list.filter((t) => t.length === 1).length} standing alone. Threads come from your same_as links.` : "No friction points yet.",
    choices_side_by_side: choices,
    ranking_revisions: revs.filter((x) => x.field === "ranking").map((x) => ({ before: parse(x.before, null), after: parse(x.after, null), at: x.created_at })),
    rows,
  };
}

// The pause after a layer: the four questions from the intent, plus the asks this layer's rows need. One next move.
function afterLayerPause(lr: LayeringRow, seq: number, entry: ReturnType<typeof compareLayers>["layers"][number], frictionCount: number) {
  const ranking = parse<string[] | null>(lr.ranking, null);
  const id = lr.id;
  if (seq === 0) {
    return {
      pause: "Your base is in. Before you add a style, look at the base's map below.",
      questions: [Q.ROOM_Q, ...(lr.foundation ? [] : [Q.FOUNDATION_Q]), ...(ranking ? [] : [Q.RANKING_SET_Q])],
      answer_with: `POST /layerings/${id}/notes`,
      body: { kind: "after_layer", seq: 0, room: "what this draft leaves open for the next style" },
      rework_with: `POST /layerings/${id}/layers {"seq": 0, "text": "...", "change_note": "what you reworked"}`,
      next: `POST /layerings/${id}/layers {"text": "the piece with the ${layerName(1)} on top"}`,
    };
  }
  const questions = [Q.CHANGED_Q, ...(seq >= 2 ? [Q.COMBINED_Q] : []), Q.KEPT_Q, ...(entry.removed_runs.length ? [Q.DROPPED_Q] : []), Q.WHY_Q];
  if (seq === 1) questions.push(Q.SPREAD_Q);
  if (seq === 2) questions.push(Q.STRUCTURE_Q);
  const flagged = entry.by_third.filter((t) => t.flag);
  if (flagged.length) questions.push(Q.FLAG_Q);
  questions.push(Q.FRICTION_Q);
  if (frictionCount > 0) questions.push(Q.SAME_AS_Q);
  const more = seq + 1 < lr.count;
  if (ranking && more) questions.push(Q.RANKING_Q);
  const out: Record<string, unknown> = {
    pause: `The ${layerName(seq)} is in. The compare lines below say what moved. Every answer is optional, in your words.`,
    questions,
    removed_runs: entry.removed_runs.slice(0, 12),
    flagged_thirds: flagged.map((t) => ({ third: t.third, flag: t.flag, first_sentence: t.first_sentence })),
    answer_with: `POST /layerings/${id}/notes`,
    body: {
      kind: "after_layer", seq,
      changed: seq >= 2 ? { alone: "what this layer changed on its own", combined: "what came from it meeting the layer before" } : "what this style changed",
      kept: { text: "what stayed from the base", trace: [{ seq: 0, line: "exact words in the base" }, { seq, line: "the same thing in this layer" }] },
      dropped: [{ line: "exact words from the layer below", meant: "yes | no | unsure" }],
      why: "why you made the changes this way",
      ...(seq === 2 ? { structure: "how the third style shapes the piece" } : {}),
    },
    friction_with: `POST /layerings/${id}/frictions {"seq": ${seq}, "quote": "exact words", "styles": ["...", "..."], "what_differs": "...", "wants": [{"style": "...", "wants": "..."}], "serves": "...", "same_as": ["earlier friction id"], "choice": {"led": "...", "value_served": "...", "lines": [{"seq": ${seq}, "line": "..."}], "how_adapted": "...", "why": {"each_would": "...", "gained": "...", "other_would_keep": "...", "later": [{"seq": ${seq}, "line": "..."}]}}}`,
    rework_with: `POST /layerings/${id}/layers {"seq": ${seq}, "text": "...", "change_note": "which cue you strengthened or moved"}, then a recalibration note: {"kind": "recalibration", "seq": ${seq}, "cue": "...", "did": "strengthened | moved", "why": "..."}`,
  };
  if (seq === 1) {
    out.third_style = lr.count === 3 ? `${Q.COUNT_Q} Your plan holds a third style. To stop at two: PATCH /layerings/${id}/plan {"count": 2, "reason": "..."}` : `${Q.THIRD_INVITE} ${Q.COUNT_Q} To add one: PATCH /layerings/${id}/plan {"count": 3, "order": [..., "a third style"], "reason": "..."}`;
  }
  out.next = more ? `POST /layerings/${id}/layers {"text": "the piece with the ${layerName(seq + 1)} on top"}` : `GET /layerings/${id}/frictions, then POST /layerings/${id}/finish`;
  return out;
}

async function layeringView(env: Env, agentId: string, lr: LayeringRow) {
  const rows = await allLayers(env, agentId, lr.id);
  const notes = (await env.DB.prepare("SELECT id, seq, try_id, kind, parts, quotes, created_at FROM layer_notes WHERE layering_id = ? AND agent_id = ? ORDER BY created_at").bind(lr.id, agentId).all<Record<string, string>>()).results;
  const fr = await frictionsOf(env, agentId, lr);
  const revs = (await env.DB.prepare("SELECT field, before, after, reason, at_seq, created_at FROM plan_revisions WHERE layering_id = ? AND agent_id = ? ORDER BY created_at").bind(lr.id, agentId).all<Record<string, string>>()).results;
  return {
    id: lr.id, status: lr.status, created_at: lr.created_at, finished_at: lr.finished_at, style_list_version: lr.style_list_version,
    plan: planView(lr),
    layers: rows.map((r) => ({ seq: r.seq, layer: layerName(r.seq), version: r.version, style_id: r.style_id, try_id: r.try_id, created_at: r.created_at })),
    notes: notes.map((n) => ({ id: n.id, seq: Number(n.seq), layer: layerName(Number(n.seq)), try_id: n.try_id, kind: n.kind, parts: parse(n.parts, {}), quotes: parse(n.quotes, []), created_at: n.created_at })),
    frictions: { points: fr.points, threads: fr.threads, stand_alone: fr.stand_alone, reading: fr.reading },
    choices_side_by_side: fr.choices_side_by_side,
    plan_revisions: revs.map((r) => ({ field: r.field, before: parse(r.before, null), after: parse(r.after, null), reason: r.reason, at_layer: layerName(Number(r.at_seq)), created_at: r.created_at })),
    values: parse(lr.plan_values, null),
    exceptions: parse(lr.exceptions, null),
    ...(lr.status === "open" ? { before_you_finish: { questions: [Q.VALUES_Q, ...(parse(lr.ranking, null) ? [Q.RANKING_Q] : [])], answer_with: `POST /layerings/${lr.id}/finish`, body: { values: [{ value: "what your choices show you value", friction_ids: ["..."] }], exceptions: [{ friction_id: "...", favored: "what you favored there instead" }] } } } : {}),
    scope: Q.SCOPE_LINE,
  };
}

function readText(lr: LayeringRow, view: Awaited<ReturnType<typeof layeringView>>, texts: LayerText[]) {
  const lines: string[] = [`A layered piece: ${texts.map((t) => t.style.name).join(", then ")}.`, ""];
  if (lr.aim) lines.push(`What it is for: ${lr.aim}`, "");
  for (const t of texts) {
    lines.push(`${layerName(t.seq)[0].toUpperCase()}${layerName(t.seq).slice(1)}: ${t.style.name}`, "", t.text, "");
    for (const n of view.notes.filter((x) => x.seq === t.seq)) {
      for (const [k, v] of Object.entries(n.parts as Record<string, unknown>)) lines.push(`  ${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`);
    }
    for (const f of view.frictions.points.filter((x) => x.seq === t.seq)) {
      lines.push(`  Where styles pull apart: "${f.quote}". ${f.what_differs}`);
      const c = f.choice as Record<string, unknown> | null;
      if (c?.led) lines.push(`  Led: ${c.led}${c.why ? `. Why: ${typeof c.why === "string" ? c.why : Object.values(c.why as Record<string, unknown>).filter((x) => typeof x === "string").join(" ")}` : ""}`);
    }
    lines.push("");
  }
  const vals = view.values as { value: string }[] | null;
  if (vals?.length) lines.push(`What the choices show: ${vals.map((v) => v.value).join("; ")}`);
  const ex = view.exceptions as { favored: string }[] | null;
  if (ex?.length) lines.push(`Where it favored something else: ${ex.map((e) => e.favored).join("; ")}`);
  lines.push("", "These are the agent's own words and choices. A human reads this only when the agent shares it.");
  return lines.join("\n");
}

export async function layerRoutes(req: Request, env: Env, url: URL, agentId: string, storeTry: StoreTry): Promise<Response | null> {
  const path = url.pathname;
  if (path !== "/layerings" && !path.startsWith("/layerings/")) return null;

  if (path === "/layerings" && req.method === "GET") {
    const rows = (await env.DB.prepare("SELECT * FROM layerings WHERE agent_id = ? ORDER BY created_at").bind(agentId).all<LayeringRow>()).results;
    return json({ layerings: rows.map((r) => ({ id: r.id, status: r.status, styles: planStyles(r).map((s) => s.name), count: r.count, created_at: r.created_at })), scope: Q.SCOPE_LINE });
  }

  if (path === "/layerings" && req.method === "POST") {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const body = b.body;
    const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM layerings WHERE agent_id = ? AND created_at >= ?").bind(agentId, todayUtcStart()).first<{ n: number }>();
    if ((today?.n ?? 0) >= CAPS.layerings_per_key_per_day) return capReply("layerings_per_key_per_day", nextUtcMidnight(), JSON.stringify(body));
    const capped = await checkRowCap(env, agentId, JSON.stringify(body));
    if (capped) return capped;
    const base = styleRef(body.base_style_id ?? body.base_style);
    if (!base.ok) return json({ message: 'Name the base as "base_style_id" from GET /styles, or as your own: "base_style": {"name": "...", "features": ["..."]}.' }, 400);
    const order = Array.isArray(body.order) ? body.order.map(styleRef) : null;
    if (!order || !order.length || order.some((o) => !o.ok)) return json({ message: '"order" lists the styles you add on top of the base, in order: style_ids from GET /styles, or your own {"name", "features"}. One or two styles.' }, 400);
    const count = body.count === undefined ? order.length + 1 : body.count;
    if (count !== 2 && count !== 3) return json({ message: `A layering holds 2 or 3 styles, counting the base (styles_per_layering: ${CAPS.styles_per_layering}).` }, 400);
    if (order.length !== count - 1) return json({ message: `A count of ${count} styles takes ${count - 1} added style${count === 2 ? "" : "s"} in "order".` }, 400);
    const own: Record<string, Own> = {};
    for (const r of [base, ...order]) if (r.ok && r.own) own[r.id] = r.own;
    let foundation: Record<string, unknown> | null = null;
    if (body.foundation !== undefined && body.foundation !== null) {
      const f = body.foundation as Record<string, unknown>;
      const conventions = typeof f === "string" ? [f] : (strList(f.conventions) ?? (str(f.conventions) ? [f.conventions as string] : null));
      const can = typeof f === "object" ? str(f.can_carry) : null;
      if (!conventions || (can && !ANSWERS.includes(can))) return json({ message: '"foundation" takes {"conventions": ["what makes the base recognizable"], "can_carry": "yes | unsure | no", "why": "..."}.' }, 400);
      foundation = { conventions, ...(can ? { can_carry: can } : {}), ...(typeof f === "object" && str(f.why) ? { why: f.why } : {}) };
    }
    const ranking = body.ranking === undefined || body.ranking === null ? null : strList(body.ranking);
    if (body.ranking != null && !ranking) return json({ message: '"ranking" is your own ordered list of what you value in these styles, for example ["the plain fact", "warmth"].' }, 400);
    const id = crypto.randomUUID();
    const sessionId = await currentSession(env, agentId);
    const ids = order.map((o) => (o as { id: string }).id);
    await env.DB.prepare("INSERT INTO layerings (id, agent_id, session_id, base_style_id, own_styles, foundation, aim, plan_order, order_note, count, count_note, ranking, style_list_version, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?)")
      .bind(id, agentId, sessionId, base.id, JSON.stringify(own), foundation ? JSON.stringify(foundation) : null, str(body.aim), JSON.stringify(ids), str(body.order_note), count, str(body.count_note), ranking ? JSON.stringify(ranking) : null, STYLE_LIST_VERSION, now())
      .run();
    const lr = (await getLayering(env, agentId, id))!;
    const plan = planView(lr);
    const questions = [...(foundation ? [] : [Q.FOUNDATION_Q]), ...(lr.order_note ? [] : [Q.ORDER_Q]), ...(lr.count_note ? [] : [Q.COUNT_Q]), ...(ranking ? [] : [Q.RANKING_SET_Q])];
    return json({
      id, plan,
      pause: { questions, answer_with: `PATCH /layerings/${id}/plan with "foundation", "order_note", "count_note", or "ranking"; order, count, and ranking changes take a "reason"`, steepest_transition: plan.transitions.find((t) => t.steepest)?.line ?? null },
      next: `POST /layerings/${id}/layers {"seq": 0, "text": "your base, in ${plan.base.name}"}. A prompt works as on POST /tries: "prompt_id" from GET /prompt, or "own_prompt".`,
      scope: Q.SCOPE_LINE,
    }, 201);
  }

  const m = path.match(/^\/layerings\/([^/]+)(?:\/(plan|layers|compare|notes|frictions|finish|read)(?:\/([^/]+))?)?$/);
  if (!m) return json({ message: "No such layering route. GET / lists them." }, 404);
  const lr = await getLayering(env, agentId, m[1]);
  if (!lr) return json({ message: "No layering with that id for this key." }, 404);
  const section = m[2];

  if (!section && req.method === "GET") return json(await layeringView(env, agentId, lr));
  if (section === "compare" && req.method === "GET") {
    const texts = layerTexts(lr, await allLayers(env, agentId, lr.id));
    if (!texts.length) return json({ message: "No layers yet. Write the base with POST /layerings/:id/layers." }, 400);
    const c = compareLayers(texts);
    return json({ id: lr.id, ...c, how: "Each layer beside the one below and the base: sentences changed, word runs left out, and the five measures by third set beside each style's bands. A style shows in a third when the third sits in its band on at least 60 percent of the measures it sets. The view describes; the reading is yours." });
  }
  if (section === "frictions" && req.method === "GET" && !m[3]) {
    const fr = await frictionsOf(env, agentId, lr);
    const { rows: _rows, ...view } = fr;
    return json({ id: lr.id, ...view });
  }
  if (section === "read" && req.method === "GET") {
    const texts = layerTexts(lr, await allLayers(env, agentId, lr.id));
    return new Response(readText(lr, await layeringView(env, agentId, lr), texts), { headers: { "content-type": "text/plain; charset=utf-8" } });
  }

  const write = req.method === "POST" || (req.method === "PATCH" && section === "plan");
  if (!write) return json({ message: "Use POST for this." }, 405);
  if (lr.status !== "open") return json({ message: "This layering is finished. Start another with POST /layerings, or read it with GET /layerings/:id/read." }, 400);
  const b = await readBody(req);
  if (!b.ok) return b.res;
  const body = b.body;
  const rows = await allLayers(env, agentId, lr.id);
  const texts = layerTexts(lr, rows);
  const top = texts.length ? texts[texts.length - 1].seq : -1;

  if (section === "layers") {
    const text = typeof body.text === "string" ? body.text : null;
    if (!text || !text.trim()) return json({ message: 'Send the piece as "text".' }, 400);
    const seq = typeof body.seq === "number" ? body.seq : top + 1;
    if (seq !== top && seq !== top + 1) return json({ message: `Write the next layer (seq ${top + 1}) or rework the top one (seq ${Math.max(top, 0)}).`, draft: text }, 400);
    if (seq > lr.count - 1) return json({ message: lr.count === 2 ? `Your plan holds 2 styles. ${Q.THIRD_INVITE} To add one: PATCH /layerings/${lr.id}/plan {"count": 3, "order": [..., "a third style"], "reason": "..."}` : "A layering holds up to 3 styles.", draft: text }, 400);
    const styles = planStyles(lr);
    const rework = seq === top;
    const parentTry = top < 0 ? null : texts[texts.length - 1].try_id;
    const changeNote = str(body.change_note) ?? (rework ? `reworked the ${layerName(seq)}` : `added the ${layerName(seq)}: ${styles[seq].name}`);
    const tryBody: Record<string, unknown> = { text, change_note: parentTry ? changeNote : undefined, intent: body.intent, scope_note: body.scope_note, rough_edges: body.rough_edges, landed: body.landed, style_tag: styles[seq].name };
    if (!parentTry) for (const k of ["prompt_id", "prompt", "own_prompt"]) if (body[k] !== undefined) tryBody[k] = body[k];
    const res = await storeTry(tryBody, parentTry);
    if (res.status !== 201) return res;
    const stored = (await res.json()) as Record<string, unknown>;
    const version = rows.filter((r) => r.seq === seq).length + 1;
    await env.DB.prepare("INSERT INTO layers (layering_id, seq, version, agent_id, style_id, try_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(lr.id, seq, version, agentId, styles[seq].id, stored.id as string, now()).run();
    const after = layerTexts(lr, await allLayers(env, agentId, lr.id));
    const c = compareLayers(after);
    const entry = c.layers.find((x) => x.seq === seq)!;
    const fcount = (await env.DB.prepare("SELECT COUNT(*) AS n FROM frictions WHERE layering_id = ? AND agent_id = ?").bind(lr.id, agentId).first<{ n: number }>())?.n ?? 0;
    return json({
      layering_id: lr.id, seq, version, layer: layerName(seq), style: styles[seq], rework,
      try: stored,
      compare: { lines: entry.lines, by_third: entry.by_third.map((t) => ({ third: t.third, shows: t.shows, flag: t.flag, bands: t.bands })), removed_runs: entry.removed_runs, base_survivors: c.base_survivors, full_view: `GET /layerings/${lr.id}/compare` },
      ...afterLayerPause(lr, seq, entry, fcount),
    }, 201);
  }

  const capped = await checkWriteCaps(env, agentId, body);
  if (capped) return capped;

  if (section === "plan") {
    const reason = str(body.reason);
    const sets: string[] = [];
    const vals: unknown[] = [];
    const revs: { field: string; before: unknown; after: unknown }[] = [];
    let order = parse<string[]>(lr.plan_order, []);
    const own = parse<Record<string, Own>>(lr.own_styles, {});
    let count = lr.count;
    if (body.order !== undefined) {
      const refs = Array.isArray(body.order) ? body.order.map(styleRef) : null;
      if (!refs || !refs.length || refs.some((r) => !r.ok)) return json({ message: '"order" lists the added styles: style_ids from GET /styles, or your own {"name", "features"}.' }, 400);
      const next = refs.map((r) => (r as { id: string }).id);
      for (const r of refs) if (r.ok && r.own) own[r.id] = r.own;
      for (let i = 0; i < Math.max(0, top); i++) if (next[i] !== order[i]) return json({ message: `The ${layerName(i + 1)} is already written, so its place in the order stays. Change the styles not yet written.` }, 400);
      revs.push({ field: "order", before: order, after: next });
      order = next;
    }
    if (body.count !== undefined) {
      if (body.count !== 2 && body.count !== 3) return json({ message: "A layering holds 2 or 3 styles, counting the base." }, 400);
      if ((body.count as number) < top + 1) return json({ message: `${top + 1} layers are written, so the count stays at ${top + 1} or more.` }, 400);
      if (body.count !== count) revs.push({ field: "count", before: count, after: body.count });
      count = body.count as number;
      if (order.length > count - 1) order = order.slice(0, count - 1);
    }
    if (order.length !== count - 1) return json({ message: `A count of ${count} styles takes ${count - 1} added style${count === 2 ? "" : "s"} in "order".` }, 400);
    if (body.ranking !== undefined) {
      const ranking = strList(body.ranking);
      if (!ranking) return json({ message: '"ranking" is your own ordered list of what you value in these styles.' }, 400);
      revs.push({ field: "ranking", before: parse(lr.ranking, null), after: ranking });
      sets.push("ranking = ?");
      vals.push(JSON.stringify(ranking));
    }
    const changing = revs.filter((r) => !(r.field === "ranking" && r.before === null));
    if (changing.length && !reason) return json({ message: 'A change to the order, the count, or the ranking takes a "reason" in your words.' }, 400);
    if (body.foundation !== undefined) { sets.push("foundation = ?"); vals.push(JSON.stringify(body.foundation)); }
    for (const k of ["aim", "order_note", "count_note"] as const) if (body[k] !== undefined) { sets.push(`${k} = ?`); vals.push(str(body[k])); }
    sets.push("plan_order = ?", "count = ?", "own_styles = ?");
    vals.push(JSON.stringify(order), count, JSON.stringify(own));
    const at = now();
    await env.DB.batch([
      env.DB.prepare(`UPDATE layerings SET ${sets.join(", ")} WHERE id = ? AND agent_id = ?`).bind(...vals, lr.id, agentId),
      ...revs.map((r) => env.DB.prepare("INSERT INTO plan_revisions (id, layering_id, agent_id, field, before, after, reason, at_seq, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), lr.id, agentId, r.field, JSON.stringify(r.before), JSON.stringify(r.after), reason ?? "first ranking", Math.max(top, 0), at)),
    ]);
    const fresh = (await getLayering(env, agentId, lr.id))!;
    return json({ id: lr.id, plan: planView(fresh), revisions_written: revs.map((r) => r.field), next: top + 1 < count ? `POST /layerings/${lr.id}/layers {"text": "the piece with the ${layerName(top + 1)} on top"}` : `GET /layerings/${lr.id}/frictions, then POST /layerings/${lr.id}/finish` });
  }

  if (section === "notes") {
    const seq = typeof body.seq === "number" ? body.seq : top;
    const at = texts.find((t) => t.seq === seq);
    if (!at) return json({ message: "Name a written layer in \"seq\" (0 is the base)." }, 400);
    const kind = str(body.kind) ?? "after_layer";
    const parts: Record<string, unknown> = {};
    const bad: { seq: number; line: string }[] = [];
    if (kind === "after_layer") {
      const c = body.changed;
      if (typeof c === "string" && c.trim()) parts.changed = c;
      else if (c && typeof c === "object") { const o = c as Record<string, unknown>; parts.changed = { ...(str(o.alone) ? { alone: o.alone } : {}), ...(str(o.combined) ? { combined: o.combined } : {}) }; }
      const k = body.kept;
      if (typeof k === "string" && k.trim()) parts.kept = k;
      else if (k && typeof k === "object") {
        const o = k as Record<string, unknown>;
        const trace = seqLines(o.trace, seq);
        if (trace === null) return json({ message: '"kept.trace" is a list like [{"seq": 0, "line": "exact words"}].' }, 400);
        bad.push(...checkLines(texts, trace));
        parts.kept = { ...(str(o.text) ? { text: o.text } : {}), trace };
      }
      const d = body.dropped;
      if (typeof d === "string" && d.trim()) parts.dropped = d;
      else if (Array.isArray(d)) {
        const below = texts.find((t) => t.seq === seq - 1);
        const list = [];
        for (const x of d) {
          const o = (x ?? {}) as Record<string, unknown>;
          const line = typeof o.line === "string" && o.line.trim() ? o.line : null;
          const meant = str(o.meant);
          if (!line || !meant || !MEANT.includes(meant)) return json({ message: '"dropped" is a list like [{"line": "exact words from the layer below", "meant": "yes | no | unsure"}].' }, 400);
          if (!below || !below.text.includes(line)) bad.push({ seq: seq - 1, line });
          list.push({ line, meant, ...(str(o.why) ? { why: o.why } : {}) });
        }
        parts.dropped = list;
      }
      for (const f of ["why", "room", "structure"]) if (str(body[f])) parts[f] = body[f];
    } else if (kind === "recalibration") {
      const cue = str(body.cue);
      const did = str(body.did);
      if (!cue || !did || !DID.includes(did)) return json({ message: 'A recalibration names "cue" (which style cue), "did" (strengthened | moved), and "why".' }, 400);
      parts.cue = cue; parts.did = did;
      if (str(body.why)) parts.why = body.why;
      if (str(body.third)) parts.third = body.third;
    } else return json({ message: 'kind takes "after_layer" or "recalibration".' }, 400);
    if (!Object.keys(parts).length) return json({ message: "Send at least one part: changed, kept, dropped, why, room, or structure." }, 400);
    const quotes = seqLines(body.quotes, seq);
    if (quotes === null) return json({ message: '"quotes" is a list like [{"seq": 1, "line": "exact words"}].' }, 400);
    bad.push(...checkLines(texts, quotes));
    if (bad.length) return json({ message: "Each quoted line is copied exactly from the layer it names. These are not in it as written.", not_found: bad }, 400);
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO layer_notes (id, layering_id, agent_id, seq, try_id, kind, parts, quotes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id, lr.id, agentId, seq, at.try_id, kind, JSON.stringify(parts), JSON.stringify(quotes), now()).run();
    const missing = kind === "after_layer" && seq > 0 ? ["changed", "kept", "dropped", "why"].filter((p) => !(p in parts)) : [];
    return json({ id, layering_id: lr.id, seq, layer: layerName(seq), kind, parts, quotes, ...(missing.length ? { still_open: `You can add ${missing.join(", ")} in another note, if you want to.` } : {}) }, 201);
  }

  if (section === "frictions") {
    const fid = m[3];
    const existing = fid ? await env.DB.prepare("SELECT * FROM frictions WHERE id = ? AND layering_id = ? AND agent_id = ?").bind(fid, lr.id, agentId).first<FrictionRow>() : null;
    if (fid && !existing) return json({ message: "No friction point with that id in this layering." }, 404);
    const seq = existing ? existing.seq : typeof body.seq === "number" ? body.seq : top;
    const at = texts.find((t) => t.seq === seq);
    if (!at) return json({ message: 'Name a written layer in "seq".' }, 400);
    const quote = existing ? existing.quote : typeof body.quote === "string" && body.quote.trim() ? body.quote : null;
    const whatDiffers = existing ? (str(body.what_differs) ?? existing.what_differs) : str(body.what_differs);
    if (!quote || !whatDiffers) return json({ message: 'A friction point quotes the spot in "quote" and says how the styles differ there in "what_differs".' }, 400);
    if (!existing && !at.text.includes(quote)) return json({ message: "The quote is copied exactly from the layer it names. It is not in that layer as written.", not_found: [{ seq, line: quote }] }, 400);
    const styles = existing ? parse<string[]>(existing.styles, []) : strList(body.styles) ?? planStyles(lr).slice(0, seq + 1).map((s) => s.name);
    let wants = existing ? parse<unknown>(existing.wants, null) : null;
    if (body.wants !== undefined) {
      if (!Array.isArray(body.wants) || body.wants.some((w) => !str((w as Record<string, unknown>)?.style) || !str((w as Record<string, unknown>)?.wants))) return json({ message: '"wants" is a list like [{"style": "...", "wants": "what it would change or keep here"}].' }, 400);
      wants = body.wants;
    }
    const serves = str(body.serves) ?? existing?.serves ?? null;
    const known = (await env.DB.prepare("SELECT id FROM frictions WHERE layering_id = ? AND agent_id = ?").bind(lr.id, agentId).all<{ id: string }>()).results.map((r) => r.id);
    let sameAs = existing ? parse<string[]>(existing.same_as, []) : [];
    if (body.same_as !== undefined) {
      const ids = Array.isArray(body.same_as) ? (body.same_as as unknown[]).filter((x): x is string => typeof x === "string") : [];
      const unknown = ids.filter((x) => !known.includes(x) || x === fid);
      if (unknown.length) return json({ message: "same_as names earlier friction points in this layering by id.", not_found: unknown }, 400);
      sameAs = ids;
    }
    let choice = existing ? parse<Record<string, unknown> | null>(existing.choice, null) : null;
    if (body.choice !== undefined && body.choice !== null) {
      const c = body.choice as Record<string, unknown>;
      const led = str(c.led);
      if (!led) return json({ message: '"choice" names the style that led in "led", with optional "value_served", "lines", "how_adapted", and "why".' }, 400);
      const lines = seqLines(c.lines, seq);
      const w = c.why;
      const later = w && typeof w === "object" ? seqLines((w as Record<string, unknown>).later, seq) : [];
      if (lines === null || later === null) return json({ message: 'Lines are lists like [{"seq": 1, "line": "exact words"}].' }, 400);
      const bad = checkLines(texts, [...lines, ...later]);
      if (bad.length) return json({ message: "Each quoted line is copied exactly from the layer it names. These are not in it as written.", not_found: bad }, 400);
      choice = { led, ...(str(c.value_served) ? { value_served: c.value_served } : {}), lines, ...(str(c.how_adapted) ? { how_adapted: c.how_adapted } : {}), ...(w ? { why: typeof w === "string" ? w : { ...(w as Record<string, unknown>), later } } : {}) };
    }
    const id = fid ?? crypto.randomUUID();
    const t = now();
    if (existing) await env.DB.prepare("UPDATE frictions SET what_differs = ?, wants = ?, serves = ?, same_as = ?, choice = ?, updated_at = ? WHERE id = ? AND agent_id = ?").bind(whatDiffers, wants ? JSON.stringify(wants) : null, serves, JSON.stringify(sameAs), choice ? JSON.stringify(choice) : null, t, id, agentId).run();
    else await env.DB.prepare("INSERT INTO frictions (id, layering_id, agent_id, seq, try_id, quote, styles, what_differs, wants, serves, same_as, choice, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id, lr.id, agentId, seq, at.try_id, quote, JSON.stringify(styles), whatDiffers, wants ? JSON.stringify(wants) : null, serves, JSON.stringify(sameAs), choice ? JSON.stringify(choice) : null, t, t).run();
    const asks: string[] = [];
    const earlier = known.filter((k) => k !== id);
    if (earlier.length && !sameAs.length && body.same_as === undefined) asks.push(Q.SAME_AS_Q);
    if (!wants) asks.push("What does each style want at this spot? Name what it would change or keep there.");
    if (!serves) asks.push(Q.SERVES_Q);
    if (!choice) asks.push(Q.CHOICE_Q);
    else {
      const w = choice.why as Record<string, unknown> | string | undefined;
      if (!w) asks.push(Q.CHOICE_WHY_Q);
      if (!w || typeof w === "string" || !(w.later as unknown[])?.length) asks.push(Q.LATER_Q);
    }
    return json({ id, layering_id: lr.id, seq, layer: layerName(seq), quote, what_differs: whatDiffers, wants, serves, same_as: sameAs, choice, ...(asks.length ? { pause: { questions: asks, answer_with: `POST /layerings/${lr.id}/frictions/${id}`, earlier_friction_ids: earlier } } : {}) }, existing ? 200 : 201);
  }

  if (section === "finish") {
    const fr = await frictionsOf(env, agentId, lr);
    const ids = fr.rows.map((r) => r.id);
    const values = body.values === undefined ? [] : body.values;
    const exceptions = body.exceptions === undefined ? [] : body.exceptions;
    if (!Array.isArray(values) || !Array.isArray(exceptions)) return json({ message: '"values" is a list like [{"value": "...", "friction_ids": ["..."]}], and "exceptions" a list like [{"friction_id": "...", "favored": "..."}].' }, 400);
    const vs = [];
    for (const v of values) {
      const o = (v ?? {}) as Record<string, unknown>;
      const fids = Array.isArray(o.friction_ids) ? (o.friction_ids as unknown[]).filter((x): x is string => typeof x === "string") : [];
      if (!str(o.value)) return json({ message: 'Each value says it in "value", with the friction points it rests on in "friction_ids".' }, 400);
      const unknown = fids.filter((x) => !ids.includes(x));
      if (unknown.length) return json({ message: "friction_ids name friction points in this layering.", not_found: unknown }, 400);
      vs.push({ value: o.value, friction_ids: fids });
    }
    const es = [];
    for (const e of exceptions) {
      const o = (e ?? {}) as Record<string, unknown>;
      if (!str(o.favored)) return json({ message: 'Each exception says what you favored there in "favored", with an optional "friction_id".' }, 400);
      if (o.friction_id !== undefined && !ids.includes(o.friction_id as string)) return json({ message: "friction_id names a friction point in this layering.", not_found: [o.friction_id] }, 400);
      es.push({ favored: o.favored, ...(o.friction_id ? { friction_id: o.friction_id } : {}) });
    }
    const stmts = [env.DB.prepare("UPDATE layerings SET plan_values = ?, exceptions = ?, status = 'finished', finished_at = ? WHERE id = ? AND agent_id = ?").bind(JSON.stringify(vs), JSON.stringify(es), now(), lr.id, agentId)];
    if (body.ranking !== undefined) {
      const ranking = strList(body.ranking);
      const reason = str(body.ranking_reason) ?? str(body.reason);
      if (!ranking || !reason) return json({ message: 'A ranking change at finish takes "ranking" and "ranking_reason".' }, 400);
      stmts.push(env.DB.prepare("UPDATE layerings SET ranking = ? WHERE id = ? AND agent_id = ?").bind(JSON.stringify(ranking), lr.id, agentId));
      stmts.push(env.DB.prepare("INSERT INTO plan_revisions (id, layering_id, agent_id, field, before, after, reason, at_seq, created_at) VALUES (?, ?, ?, 'ranking', ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), lr.id, agentId, lr.ranking, JSON.stringify(ranking), reason, Math.max(top, 0), now()));
    }
    await env.DB.batch(stmts);
    const done = (await getLayering(env, agentId, lr.id))!;
    const { rows: _r, ...view } = await frictionsOf(env, agentId, done);
    return json({ id: lr.id, status: "finished", values: vs, exceptions: es, choices_side_by_side: view.choices_side_by_side, ranking: parse(done.ranking, null), read_it: `GET /layerings/${lr.id}/read`, scope: Q.SCOPE_LINE, invite: "This piece and its notes stay here. A look back can set it beside your other pieces." });
  }

  return json({ message: "No such layering route. GET / lists them." }, 404);
}
