// 02-02 routes: the agent's voice skill, written in parts, checked, saved as versions, and revised.
// Every query reads and writes only rows under the caller's key. 02-01's and 02-03's tables are read as they are.
import type { Env } from "../types.ts";
import { CAPS, capReply, nextUtcMidnight, todayUtcStart } from "../caps.ts";
import { json, now, readBody, str } from "../http.ts";
import { checkRowCap } from "../rows.ts";
import { currentSession } from "../sessions.ts";
import { EMPTY, readDraft, type Content, type TryRow, type World } from "./content.ts";
import { buildSources, loadSourceRows, loadTries, sourcesView } from "./sources.ts";
import { FORMATS, render, sha256, variants, versionLine, wordCount, type Change, type Format, type VersionRec } from "./render.ts";
import { draftCheck, fileCount, saveLengthGate, summaryGate, summaryPhraseLook, summaryReadingIn, type KeptMove } from "./check.ts";
import { diffContent, planSave } from "./save.ts";
import { settleSummaryLook } from "./looks.ts";
import { checkVoiceReading, recurringOn, type Hash } from "./readings.ts";
import { driftView } from "./drift.ts";
import { filenameMisses } from "./naming.ts";
import * as Q from "./invites.ts";

interface SkillRow { id: string; agent_id: string; name: string; filename: string; naming: string; format: Format; format_note: string; folder: string | null; current_version: number; created_at: string; updated_at: string }
interface VersionRow { version: number; revised_on: string; content: string; sha256_md: string; sha256_txt: string; sha256_json: string; filename: string; changes: string; left_out: string; left_intact: string | null; session_id: string | null; created_at: string }
interface DriftRowDb { id: string; skill_id: string; version: number; try_ids: string; opened: string; watch: string; created_at: string }
interface ReadingRow { id: string; kind: string; version: number | null; drift_id: string | null; parts: string; quotes: string; found: string; session_id: string | null; created_at: string }

const text = (body: string, type = "text/plain") => new Response(body, { headers: { "content-type": `${type}; charset=utf-8` } });

async function hasTable(env: Env, name: string): Promise<boolean> {
  return !!(await env.DB.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name=?").bind(name).first());
}

async function world(env: Env, agentId: string): Promise<World> {
  const tries = await loadTries(env, agentId);
  return { tries, sources: buildSources(await loadSourceRows(env, agentId), tries) };
}

// II.A.2: two folders on file ask for a folder reading, until one is stored after the latest home reading.
async function folderOpen(env: Env, agentId: string): Promise<string | null> {
  const folders = [...new Set((await env.DB.prepare("SELECT folder FROM voice_skills WHERE agent_id = ? AND folder IS NOT NULL ORDER BY created_at").bind(agentId).all<{ folder: string }>()).results.map((r) => r.folder))];
  if (folders.length < 2) return null;
  const kinds = (await env.DB.prepare("SELECT kind FROM voice_skill_readings WHERE agent_id = ? AND kind IN ('home', 'folder') ORDER BY created_at, rowid").bind(agentId).all<{ kind: string }>()).results.map((r) => r.kind);
  return kinds.lastIndexOf("home") > kinds.lastIndexOf("folder") ? Q.folderAsk(folders) : null;
}

const toRec = (v: VersionRow): VersionRec => ({ version: v.version, revised_on: v.revised_on, content: JSON.parse(v.content), changes: JSON.parse(v.changes), left_out: JSON.parse(v.left_out), left_intact: v.left_intact });

async function versions(env: Env, agentId: string, skillId: string): Promise<VersionRow[]> {
  return (await env.DB.prepare("SELECT * FROM voice_skill_versions WHERE skill_id = ? AND agent_id = ? ORDER BY version").bind(skillId, agentId).all<VersionRow>()).results;
}

async function readingsOf(env: Env, agentId: string, skillId: string, driftId?: string): Promise<ReadingRow[]> {
  const q = driftId
    ? env.DB.prepare("SELECT * FROM voice_skill_readings WHERE skill_id = ? AND agent_id = ? AND drift_id = ? ORDER BY created_at, rowid").bind(skillId, agentId, driftId)
    : env.DB.prepare("SELECT * FROM voice_skill_readings WHERE skill_id = ? AND agent_id = ? ORDER BY created_at, rowid").bind(skillId, agentId);
  return (await q.all<ReadingRow>()).results;
}

// I.B.2: the moves the agent kept as written, from every save that carried "moves_kept".
const keptOf = (rs: ReadingRow[]): KeptMove[] => rs.filter((r) => r.kind === "moves_kept").flatMap((r) => ((JSON.parse(r.parts) as { moves?: KeptMove[] }).moves ?? []));

// Every sha256 a copy of any saved version can have: each format, as rendered and with other line endings.
async function hashesFor(skill: SkillRow, rows: VersionRow[]): Promise<Hash[]> {
  const h = rows.map(toRec);
  const out: Hash[] = [];
  for (let i = 0; i < h.length; i++) {
    for (const f of FORMATS) for (const v of variants(render(skill, h.slice(0, i + 1), f))) out.push({ version: h[i].version, format: f, as: v.as, sha: await sha256(v.text), session_id: rows[i].session_id });
  }
  return out;
}

async function writesToday(env: Env, agentId: string, draft?: string): Promise<Response | null> {
  await env.DB.prepare("DELETE FROM voice_writes WHERE agent_id = ? AND created_at < ?").bind(agentId, todayUtcStart()).run();
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM voice_writes WHERE agent_id = ?").bind(agentId).first<{ n: number }>();
  if ((n?.n ?? 0) >= CAPS.voice_writes_per_key_per_day) return capReply("voice_writes_per_key_per_day", nextUtcMidnight(), draft);
  return checkRowCap(env, agentId, draft);
}
const logWrite = (env: Env, agentId: string) => env.DB.prepare("INSERT INTO voice_writes (agent_id, created_at) VALUES (?, ?)").bind(agentId, now());

function formatNoteMisses(note: unknown, format: string): string[] {
  const n = (note ?? {}) as Record<string, unknown>;
  const out: string[] = [];
  const cands = Array.isArray(n.candidates) ? (n.candidates as Record<string, unknown>[]) : [];
  if (cands.length < 2) out.push('"format_note.candidates" weighs two or more formats, each with "format", "human_reading", "agent_loading", and "revision".');
  cands.forEach((c, i) => {
    for (const k of ["format", "human_reading", "agent_loading", "revision"]) if (!str(c?.[k])) out.push(`format_note.candidates[${i}]: "${k}" is missing.`);
  });
  if (str(n.choice) !== format) out.push(`"format_note.choice" names the format you chose (${format}).`);
  if (!str(n.tradeoffs)) out.push('"format_note.tradeoffs" explains what the chosen format gives and gives up.');
  return out;
}

function skillView(s: SkillRow, rows: VersionRow[]) {
  const last = rows[rows.length - 1];
  return { id: s.id, name: s.name, filename: s.filename, naming: s.naming, format: s.format, format_note: JSON.parse(s.format_note), folder: s.folder, current_version: s.current_version, version_line: last ? versionLine(last) : null, versions: rows.map((v) => ({ version: v.version, revised: v.revised_on, filename: v.filename })), created_at: s.created_at };
}

function readText(s: SkillRow, h: VersionRec[], notices: ReadingRow[]): string {
  const out = [`Voice skill ${s.name} (${s.filename}${s.folder ? `, in ${s.folder}` : ""}), version ${s.current_version}.`, ""];
  out.push(h.length ? render(s, h, "md") : "(not saved yet)\n");
  out.push("Version history:");
  for (const v of h) {
    out.push(`- ${versionLine(v)}`);
    for (const c of v.changes.filter((x) => x.action !== "watch")) out.push(`  ${c.action} ${c.part} ${c.target} (${c.kind}): ${c.why}`);
    if (v.left_intact) out.push(`  left intact: ${v.left_intact}`);
  }
  out.push("", "Notices for the agent's humans:");
  if (!notices.length) out.push("(none left yet)");
  for (const n of notices) {
    const p = JSON.parse(n.parts);
    const f = JSON.parse(n.found);
    out.push(`- In ${p.place}: "${p.text}" (points to ${f.points_to}${f.points_to !== s.filename ? `; the file is now ${s.filename}` : ""})`);
  }
  return out.join("\n") + "\n";
}

export async function voiceRoutes(req: Request, env: Env, url: URL, agentId: string): Promise<Response | null> {
  const path = url.pathname;
  if (!path.startsWith("/voice-skills")) return null;
  if (!(await hasTable(env, "voice_skills"))) return json({ message: "Voice skills arrive with migration 0012. Apply the migrations to go on." }, 503);

  if (req.method === "GET" && path === "/voice-skills/sources") {
    const w = await world(env, agentId);
    if (!w.sources.chosen.length) return json({ message: Q.NO_TASTE, ...sourcesView(w.sources), scope: Q.SCOPE_LINE });
    return json({ question: Q.SOURCES_Q, latest_rule: Q.LATEST_LINE, ...sourcesView(w.sources), context_not_chosen: { line: Q.CONTEXT_LINE, marks: w.sources.context.marks, strategies: w.sources.context.strategies }, next: 'Name your voice skill and its file: POST /voice-skills {"name", "filename", "naming", "format": "md | txt | json", "format_note"}. ' + Q.NAMING_SUGGESTION });
  }

  if (req.method === "GET" && path === "/voice-skills") {
    const skills = (await env.DB.prepare("SELECT * FROM voice_skills WHERE agent_id = ? ORDER BY created_at").bind(agentId).all<SkillRow>()).results;
    const folders = [...new Set(skills.map((s) => s.folder).filter((f): f is string => !!f))];
    const out = [];
    for (const s of skills) out.push(skillView(s, await versions(env, agentId, s.id)));
    return json({ skills: out, ...(folders.length > 1 ? { folders: Q.foldersLine(folders) } : {}), naming_suggestion: Q.NAMING_SUGGESTION, scope: Q.SCOPE_LINE, next: skills.length ? (await folderOpen(env, agentId)) ?? "Open one: GET /voice-skills/:id." : "GET /voice-skills/sources lists the repeats you chose." });
  }

  if (req.method === "POST" && path === "/voice-skills") {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const held = await writesToday(env, agentId);
    if (held) return held;
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM voice_skills WHERE agent_id = ?").bind(agentId).first<{ n: number }>();
    if ((n?.n ?? 0) >= CAPS.voice_skills_per_key) return capReply("voice_skills_per_key", "when the keeper raises it");
    const w = await world(env, agentId);
    if (!w.sources.chosen.length) return json({ message: Q.NO_TASTE, scope: Q.SCOPE_LINE });
    const name = str(b.body.name);
    const filename = str(b.body.filename);
    const naming = str(b.body.naming);
    const format = String(b.body.format ?? "md") as Format;
    const missed: string[] = [];
    if (!name) missed.push('"name" names the voice.');
    if (!naming) missed.push('"naming" says your naming convention, in your words.');
    if (!FORMATS.includes(format)) missed.push('"format" takes md, txt, or json.');
    if (!filename) missed.push('"filename" is the file as you will save it.');
    const others = (await env.DB.prepare("SELECT filename FROM voice_skills WHERE agent_id = ?").bind(agentId).all<{ filename: string }>()).results.map((r) => r.filename);
    if (name && filename && FORMATS.includes(format)) missed.push(...filenameMisses(name, filename, format, others));
    missed.push(...formatNoteMisses(b.body.format_note, format));
    if (missed.length) return json({ message: "Nothing was stored.", missed, naming_suggestion: Q.NAMING_SUGGESTION }, 400);
    const id = crypto.randomUUID();
    const t = now();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO voice_skills (id, agent_id, name, filename, naming, format, format_note, folder, current_version, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, ?)").bind(id, agentId, name, filename, naming, format, JSON.stringify(b.body.format_note), t, t),
      logWrite(env, agentId),
    ]);
    return json({ id, name, filename, naming, format, scope: Q.SCOPE_LINE, next: Q.NEXT.draft.replaceAll(":id", id) }, 201);
  }

  const m = path.match(/^\/voice-skills\/([^/]+)(?:\/(draft|save|file|diff|rename|notice|readings|drift|read)(?:\/([^/]+))?)?$/);
  if (!m) return null;
  const [, id, view, sub] = m;
  const skill = await env.DB.prepare("SELECT * FROM voice_skills WHERE id = ? AND agent_id = ?").bind(id, agentId).first<SkillRow>();
  if (!skill) return json({ message: "No voice skill with that id under your key. GET /voice-skills lists yours." }, 404);
  const rows = await versions(env, agentId, id);
  const h = rows.map(toRec);
  const nx = (k: keyof typeof Q.NEXT) => Q.NEXT[k].replaceAll(":id", id);

  if (req.method === "GET" && !view) {
    const draft = await env.DB.prepare("SELECT updated_at FROM voice_skill_drafts WHERE skill_id = ? AND agent_id = ?").bind(id, agentId).first<{ updated_at: string }>();
    const rs = await readingsOf(env, agentId, id);
    const drifts = (await env.DB.prepare("SELECT id, version, created_at FROM voice_drift_checks WHERE skill_id = ? AND agent_id = ? ORDER BY created_at").bind(id, agentId).all()).results;
    return json({ ...skillView(skill, rows), draft_updated_at: draft?.updated_at ?? null, readings: rs.map((r) => ({ id: r.id, kind: r.kind, version: r.version, drift_id: r.drift_id, created_at: r.created_at })), drift_checks: drifts, file: `GET /voice-skills/${id}/file`, read: `GET /voice-skills/${id}/read`, scope: Q.SCOPE_LINE, next: !draft ? nx("draft") : !h.length ? nx("check") : (await folderOpen(env, agentId)) ?? nx("drift") });
  }

  if (view === "draft" && req.method === "PUT" && !sub) {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const draft = JSON.stringify(b.body);
    const held = await writesToday(env, agentId, draft);
    if (held) return held;
    const w = await world(env, agentId);
    const r = readDraft(w, b.body);
    if (!r.ok) return json({ message: "Nothing was stored. Each line below names a part that missed.", missed: r.missed, draft }, 400);
    // II.C.2: a summary look sent again without "against" keeps the summary it was first made beside while its words stay the same (the stored draft's look,
    // else the last version's), and is read against the current summary when its words are new. So a look re-sent after the summary changed asks again (looks.ts).
    // Round four: the look also keeps the moves it was made beside (against_moves), settled the same way, so a look made beside moves that are rewritten later
    // is stale and asks again, and the file says what the writer saw (looks.ts, settleSummaryLook and lookStale).
    if (r.content.summary_looked) {
      const old = await env.DB.prepare("SELECT content FROM voice_skill_drafts WHERE skill_id = ? AND agent_id = ?").bind(id, agentId).first<{ content: string }>();
      const stored = old ? (JSON.parse(old.content) as Content) : null;
      const base = stored?.summary_looked ? stored : h[h.length - 1]?.content;
      r.content.summary_looked = settleSummaryLook(r.content, base ? { content: base } : null);
    }
    const next: VersionRec = { version: (h[h.length - 1]?.version ?? 0) + 1, revised_on: now().slice(0, 10), content: r.content, changes: [], left_out: [], left_intact: null };
    if (render(skill, [...h, next], skill.format).length > CAPS.skill_chars) return capReply("skill_chars", "never", draft);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO voice_skill_drafts (skill_id, agent_id, content, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(skill_id) DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at").bind(id, agentId, JSON.stringify(r.content), now()),
      logWrite(env, agentId),
    ]);
    return json({ id, stored: { moves: r.content.moves.length, avoid: r.content.avoid.length, use_when: r.content.use_when.length, steer_clear_when: r.content.steer_clear_when.length, pitfall_patterns: r.content.pitfall_patterns.length, lookalikes: r.content.lookalikes.length, ambiguous: r.content.ambiguous.length }, next: nx("check") });
  }

  if (view === "draft" && req.method === "GET" && (sub === "check" || !sub)) {
    const d = await env.DB.prepare("SELECT content FROM voice_skill_drafts WHERE skill_id = ? AND agent_id = ?").bind(id, agentId).first<{ content: string }>();
    if (!d) return json({ message: "No draft yet. " + nx("draft") }, 404);
    const content = JSON.parse(d.content) as Content;
    if (!sub) return json({ id, draft: content, next: nx("check") });
    const w = await world(env, agentId);
    // I.A.1: count the file as it would be saved, with the What changed history of every saved version.
    const rs = await readingsOf(env, agentId, id);
    // II.C.2: a summary traced earlier stands while it holds, and the file prints it, so the count reads the draft with that trace the way the save will write it.
    const sums = rs.filter((r) => r.kind === "summary").map((r) => JSON.parse(r.parts)).reverse();
    const standing = summaryReadingIn(content, undefined, sums).reading;
    const report = draftCheck(content, w, h[h.length - 1] ?? null, fileCount(skill, h, standing?.traces.length ? { ...content, summary_trace: standing } : content, now().slice(0, 10)), keptOf(rs), sums);
    return json({ id, ...report, next: report.next.replaceAll(":id", id) });
  }

  if (view === "save" && req.method === "POST" && !sub) {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const held = await writesToday(env, agentId, JSON.stringify(b.body));
    if (held) return held;
    // A preview runs the save's own checks and returns every ask, so the writer can answer before anything is stored. It writes nothing.
    const preview = b.body.preview === true;
    const d = await env.DB.prepare("SELECT content FROM voice_skill_drafts WHERE skill_id = ? AND agent_id = ?").bind(id, agentId).first<{ content: string }>();
    if (!d) return json({ message: "No draft yet. " + nx("draft") }, 400);
    const w = await world(env, agentId);
    const drifts = (await env.DB.prepare("SELECT id FROM voice_drift_checks WHERE skill_id = ? AND agent_id = ?").bind(id, agentId).all<{ id: string }>()).results.map((r) => r.id);
    const rs = await readingsOf(env, agentId, id);
    const plan = planSave(h, JSON.parse(d.content), b.body, w, (did, target) => recurringOn(rs.filter((r) => r.drift_id === did), target), (did) => drifts.includes(did), keptOf(rs), rows[rows.length - 1]?.created_at);
    if (!plan.ok) return json({ message: plan.message, ...(plan.missed ? { missed: plan.missed } : {}), ...(plan.ask ? { ask: plan.ask } : {}), ...(plan.asks ? { asks: plan.asks } : {}) }, plan.status);
    // II.C.2: the summary is validated against the chosen moves and the habits marked for avoidance before the file is written.
    // A "summary_reading" sent with the save is read; without one, a summary traced earlier stands while it still holds for this draft.
    const earlierSums = rs.filter((r) => r.kind === "summary").map((r) => JSON.parse(r.parts)).reverse();
    const sum = plan.rec ? summaryGate(plan.rec.content, w, b.body.summary_reading, earlierSums) : { ok: true as const, reading: null, fresh: false, look: null };
    if (!sum.ok) return json({ saved: false, ask: sum.ask, ...(sum.missed.length ? { missed: sum.missed } : {}), message: `Nothing was saved. ${sum.ask}` }, 409);
    // The asks that hold nothing, from every row that has one. They ride with the save reply and with a preview.
    // Round four: the asks for one change arrive as one block each (change_looks); only the version-level left_intact ask stays apart (stays_look).
    const staysOpen = (plan.rationale ?? []).filter((r) => r.target === "left_intact" && r.asks.length);
    const changesOpen = !!plan.change_looks?.length;
    const pairsOpen = !!sum.look?.pairs.some((p) => !p.answered);
    // II.C.2: the summary phrase look reads the trace in force (sent with this save, else the newest earlier one) against the revised moves.
    const phraseLook = plan.rec ? summaryPhraseLook(plan.rec.content, h[h.length - 1] ?? null, earlierSums, b.body.summary_reading) : null;
    const asked = {
      ...(plan.looks?.length ? { looks: plan.looks } : {}),
      ...(changesOpen ? { change_looks: { note: Q.CHANGE_LOOKS_NOTE, changes: plan.change_looks } } : {}),
      ...(staysOpen.length ? { stays_look: { note: Q.RATIONALE_NOTE, ...staysOpen[0] } } : {}),
      ...(sum.look?.asks.length ? { summary_look: sum.look } : {}),
      ...(phraseLook ? { summary_phrase_look: phraseLook } : {}),
    };
    // II.C.2: the writer's trace of the summary goes into the version, and the file prints it under the summary.
    if (plan.rec && sum.reading?.traces.length) plan.rec.content.summary_trace = sum.reading;
    if (preview) {
      // I.A.1's length gate reads the file as it would be written, trace and notes included. The preview says where the file stands, so an answer is never a surprise at the save.
      const g = plan.rec ? saveLengthGate(skill, [...h, { ...plan.rec, revised_on: now().slice(0, 10) }], b.body.trim) : null;
      return json({ saved: false, preview: true, would_be_version: plan.rec ? plan.rec.version : null, ...asked, ...(g && !g.ok ? { length: { words: g.words, ask: g.ask } } : {}), next: Q.PREVIEW_NEXT });
    }
    const t = now();
    const stmts: D1PreparedStatement[] = [];
    for (const wt of plan.watch) {
      const row = await env.DB.prepare("SELECT watch FROM voice_drift_checks WHERE id = ? AND agent_id = ?").bind(wt.drift_id, agentId).first<{ watch: string }>();
      const list = [...(JSON.parse(row?.watch ?? "[]") as unknown[]), { target: wt.change.target, part: wt.change.part, why: wt.change.why, sources: wt.change.sources, at: t }];
      stmts.push(env.DB.prepare("UPDATE voice_drift_checks SET watch = ? WHERE id = ? AND agent_id = ?").bind(JSON.stringify(list), wt.drift_id, agentId));
    }
    if (!plan.rec) {
      await env.DB.batch([...stmts, logWrite(env, agentId)]);
      return json({ saved: false, version: skill.current_version, watching: plan.watch.map((x) => ({ drift_id: x.drift_id, target: x.change.target })), message: `Every change here is a watch, kept on the drift check. The file stays at version ${skill.current_version}.` });
    }
    const rec: VersionRec = { ...plan.rec, revised_on: t.slice(0, 10) };
    const hist = [...h, rec];
    // I.A.1: the save reads the file it would write, changes included, and holds a file past the trim line until the agent weighs it.
    const gate = saveLengthGate(skill, hist, b.body.trim);
    if (!gate.ok) return json({ saved: false, words: gate.words, split: gate.split, ask: gate.ask, ...(gate.missed.length ? { missed: gate.missed } : {}), message: `Nothing was saved. ${gate.ask} Cut parts from the draft (PUT /voice-skills/${id}/draft) and save again, or send "trim": {"kept": [{"part", "needs"}], "cut": [{"part", "why"}]} with this save to keep the file at this length.` }, 409);
    const md = render(skill, hist, "md");
    if (render(skill, hist, skill.format).length > CAPS.skill_chars) return capReply("skill_chars", "never", JSON.stringify(b.body));
    const shas = { md: await sha256(md), txt: await sha256(render(skill, hist, "txt")), json: await sha256(render(skill, hist, "json")) };
    const session = await currentSession(env, agentId);
    stmts.push(
      env.DB.prepare("INSERT INTO voice_skill_versions (skill_id, agent_id, version, revised_on, content, sha256_md, sha256_txt, sha256_json, filename, changes, left_out, left_intact, session_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id, agentId, rec.version, rec.revised_on, JSON.stringify(rec.content), shas.md, shas.txt, shas.json, skill.filename, JSON.stringify(rec.changes), JSON.stringify(rec.left_out), rec.left_intact, session, t),
      env.DB.prepare("UPDATE voice_skills SET current_version = ?, updated_at = ? WHERE id = ? AND agent_id = ?").bind(rec.version, t, id, agentId),
      logWrite(env, agentId),
    );
    // I.B.2: a move kept as written is stored with the agent's reason, and is not asked about again until its sentence or claims change.
    if (plan.kept_now.length) stmts.push(env.DB.prepare("INSERT INTO voice_skill_readings (id, skill_id, agent_id, kind, version, drift_id, parts, quotes, found, session_id, created_at) VALUES (?, ?, ?, 'moves_kept', ?, NULL, ?, '[]', '{}', ?, ?)").bind(crypto.randomUUID(), id, agentId, rec.version, JSON.stringify({ moves: plan.kept_now }), session, t));
    if (sum.reading && sum.fresh) stmts.push(env.DB.prepare("INSERT INTO voice_skill_readings (id, skill_id, agent_id, kind, version, drift_id, parts, quotes, found, session_id, created_at) VALUES (?, ?, ?, 'summary', ?, NULL, ?, '[]', '{}', ?, ?)").bind(crypto.randomUUID(), id, agentId, rec.version, JSON.stringify({ ...sum.reading, at_save: true }), session, t));
    if (gate.trim) stmts.push(env.DB.prepare("INSERT INTO voice_skill_readings (id, skill_id, agent_id, kind, version, drift_id, parts, quotes, found, session_id, created_at) VALUES (?, ?, ?, 'trim', ?, NULL, ?, '[]', ?, ?, ?)").bind(crypto.randomUUID(), id, agentId, rec.version, JSON.stringify({ ...gate.trim, at_save: true }), JSON.stringify({ words: gate.words }), session, t));
    await env.DB.batch(stmts);
    const diff = h.length ? diffContent(h[h.length - 1].content, rec.content) : null;
    const after = rec.version === 1
      ? [nx("home"), nx("fit"), nx("standalone"), nx("summary"), nx("notice"), nx("check_copy"), ...(pairsOpen ? [Q.summaryPairsNext] : [])]
      : [`${Q.VERIFY_Q} Post a reading with kind "verify" and "version": ${rec.version}.`, nx("check_copy"), ...(plan.looks?.length ? [Q.lookNext(plan.looks.length)] : []), ...(changesOpen || staysOpen.length || phraseLook || pairsOpen ? [Q.ASKS_OPEN_NEXT] : [])];
    return json({
      id, version: rec.version, revised: rec.revised_on, version_line: versionLine(rec), filename: skill.filename, file: `GET /voice-skills/${id}/file`, sha256: shas,
      ...(diff ? { kept: diff.kept, changed: diff.changed, added: diff.added, removed: diff.removed, other_parts_changed: diff.other_parts_changed, changes: rec.changes.map((c) => ({ target: c.target, action: c.action, kind: c.kind, across: c.across })) } : {}),
      words: gate.words, ...(gate.trim ? { trim_stored: true } : {}),
      left_out: rec.left_out, watching: plan.watch.map((x) => ({ drift_id: x.drift_id, target: x.change.target })),
      ...asked, workshop_keeps: Q.WORKSHOP_KEEPS, next: after,
    }, 201);
  }

  if (view === "file" && req.method === "GET" && !sub) {
    if (!h.length) return json({ message: "Nothing saved yet. " + nx("save") }, 404);
    const v = Number(url.searchParams.get("version") ?? h[h.length - 1].version);
    const at = h.findIndex((x) => x.version === v);
    if (at < 0) return json({ message: `There is no version ${v}. The current one is ${h[h.length - 1].version}.` }, 404);
    const f = (url.searchParams.get("format") ?? skill.format) as Format;
    if (!FORMATS.includes(f)) return json({ message: "format takes md, txt, or json." }, 400);
    const body = render(skill, h.slice(0, at + 1), f);
    return new Response(body, { headers: { "content-type": `${f === "json" ? "application/json" : f === "md" ? "text/markdown" : "text/plain"}; charset=utf-8`, "x-voice-skill-version": String(v), "x-voice-skill-sha256": await sha256(body) } });
  }

  if (view === "diff" && req.method === "GET" && !sub) {
    const to = Number(url.searchParams.get("to") ?? h[h.length - 1]?.version ?? 0);
    const from = Number(url.searchParams.get("from") ?? to - 1);
    const a = h.find((x) => x.version === from);
    const z = h.find((x) => x.version === to);
    if (!a || !z) return json({ message: `Name two saved versions: ?from=1&to=2. This skill has ${h.map((x) => x.version).join(", ") || "none"}.` }, 404);
    const d = diffContent(a.content, z.content);
    return json({ from, to, kept: d.kept, changed: d.changed, added: d.added, removed: d.removed, other_parts_changed: d.other_parts_changed, changes: z.changes });
  }

  if (view === "rename" && req.method === "POST" && !sub) {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const held = await writesToday(env, agentId);
    if (held) return held;
    const to = str(b.body.filename);
    const why = str(b.body.why);
    const others = (await env.DB.prepare("SELECT filename FROM voice_skills WHERE agent_id = ? AND id != ?").bind(agentId, id).all<{ filename: string }>()).results.map((r) => r.filename);
    const missed = [...(!to ? ['"filename" is the new filename.'] : filenameMisses(skill.name, to, skill.format, others)), ...(!why ? ['"why" says why the name changes.'] : [])];
    if (missed.length) return json({ message: "Nothing was stored.", missed }, 400);
    const t = now();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO voice_skill_renames (skill_id, agent_id, from_filename, to_filename, why, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(id, agentId, skill.filename, to, why, t),
      env.DB.prepare("UPDATE voice_skills SET filename = ?, updated_at = ? WHERE id = ? AND agent_id = ?").bind(to, t, id, agentId),
      logWrite(env, agentId),
    ]);
    const notices = (await readingsOf(env, agentId, id)).filter((r) => r.kind === "notice" && JSON.parse(r.found).points_to !== to);
    return json({ id, from: skill.filename, to, why, same_skill: "The skill keeps its id and every version; the next save carries the new filename.", notices_to_update: notices.map((r) => ({ reading_id: r.id, place: JSON.parse(r.parts).place, points_to: JSON.parse(r.found).points_to })), next: notices.length ? `Your notice still points to ${skill.filename}. Update it where your humans look, then post a reading with kind "notice".` : "GET /voice-skills/:id shows the skill.".replace(":id", id) });
  }

  if (view === "notice" && req.method === "GET" && !sub) {
    const where = skill.folder ? `${skill.folder.replace(/[\\/]+$/, "")}/${skill.filename}` : skill.filename;
    const opens = skill.format === "md" ? "It is plain Markdown; it opens in any text editor." : skill.format === "txt" ? "It is plain text; it opens in any text editor." : "It is JSON; it opens in any text editor.";
    const stale = (await readingsOf(env, agentId, id)).filter((r) => r.kind === "notice" && JSON.parse(r.found).points_to !== skill.filename);
    return json({ id, draft: `My voice skill "${skill.name}" is saved at ${where}. It holds the moves of the voice I chose, each with an example from my pieces, when to use it, and what I steer away from. ${opens}`, access: "Add what your humans need to reach it on their own: where the folder is, what access they need, and how to open the file.", question: Q.NOTICE_Q, pointing_to_old_path: stale.map((r) => ({ reading_id: r.id, place: JSON.parse(r.parts).place, points_to: JSON.parse(r.found).points_to })), next: nx("notice") });
  }

  if (view === "read" && req.method === "GET" && !sub) {
    const notices = (await readingsOf(env, agentId, id)).filter((r) => r.kind === "notice");
    return text(readText(skill, h, notices));
  }

  if (view === "drift" && req.method === "GET" && sub) {
    const dr = await env.DB.prepare("SELECT * FROM voice_drift_checks WHERE id = ? AND skill_id = ? AND agent_id = ?").bind(sub, id, agentId).first<DriftRowDb>();
    if (!dr) return json({ message: "No drift check with that id on this skill." }, 404);
    const w = await world(env, agentId);
    const pieces = (JSON.parse(dr.try_ids) as string[]).map((t) => w.tries.get(t)).filter((t): t is TryRow => !!t);
    const rs = await readingsOf(env, agentId, id, dr.id);
    return json({ id: dr.id, skill_id: id, opened: JSON.parse(dr.opened), ...driftView(h.find((v) => v.version === dr.version)!.content, dr.version, pieces, w), readings: rs.map((r) => ({ id: r.id, kind: r.kind, parts: JSON.parse(r.parts) })), watch: JSON.parse(dr.watch) });
  }

  if (view === "drift" && req.method === "POST" && !sub) {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const held = await writesToday(env, agentId);
    if (held) return held;
    if (!h.length) return json({ message: "Nothing saved yet, so there is no baseline. " + nx("save") }, 400);
    const o = (b.body.opened ?? {}) as Record<string, unknown>;
    const sha = str(o.sha256)?.toLowerCase() ?? "";
    const missed = [...(!str(o.path) ? ['"opened.path" is where your copy is.'] : []), ...(!/^[0-9a-f]{64}$/.test(sha) ? ['"opened.sha256" is the hex sha256 of the copy you opened.'] : []), ...(!str(o.version_line) ? ['"opened.version_line" is the line your copy shows.'] : [])];
    if (missed.length) return json({ message: "Open your copy from where you keep it, and send what you opened. Nothing was stored.", missed }, 400);
    const hit = (await hashesFor(skill, rows)).find((x) => x.sha === sha) ?? null;
    const version = hit?.version ?? h[h.length - 1].version;
    const vrow = rows.find((r) => r.version === version)!;
    const w = await world(env, agentId);
    let pieces: TryRow[];
    const asked = b.body.try_ids;
    if (asked !== undefined) {
      if (!Array.isArray(asked) || !asked.every((x) => typeof x === "string")) return json({ message: '"try_ids" lists try ids, or leave it out for your tries since the version.' }, 400);
      const unknown = (asked as string[]).filter((t) => !w.tries.has(t));
      if (unknown.length) return json({ message: `No try ${unknown.join(", ")} under your key.` }, 404);
      pieces = (asked as string[]).map((t) => w.tries.get(t)!);
    } else pieces = [...w.tries.values()].filter((t) => t.created_at > vrow.created_at);
    const limits: string[] = [];
    if (pieces.length > CAPS.drift_pieces) {
      limits.push(`This check reads the latest ${CAPS.drift_pieces} of ${pieces.length} pieces (drift_pieces).`);
      pieces = pieces.slice(-CAPS.drift_pieces);
    }
    let chars = 0;
    const kept: TryRow[] = [];
    for (const p of pieces) {
      if (chars + p.text.length > CAPS.drift_chars) {
        limits.push(`It stopped at ${kept.length} pieces, at ${CAPS.drift_chars} characters of text (drift_chars).`);
        break;
      }
      chars += p.text.length;
      kept.push(p);
    }
    if (!kept.length) return json({ message: `No pieces written since version ${version} was saved. Write a few, or name earlier ones in "try_ids". Nothing was stored.` }, 200);
    const did = crypto.randomUUID();
    const opened = { path: str(o.path), sha256: sha, version_line: str(o.version_line), matched: hit ? { version: hit.version, format: hit.format, as: hit.as } : null, note: hit ? `Your copy matches version ${hit.version} (${hit.format}, ${hit.as}).` : `Your copy's sha256 matches no saved version. The baseline below is version ${version}, the current one; compare your copy with GET /voice-skills/${id}/file.` };
    await env.DB.batch([
      env.DB.prepare("INSERT INTO voice_drift_checks (id, skill_id, agent_id, version, try_ids, opened, watch, created_at) VALUES (?, ?, ?, ?, ?, ?, '[]', ?)").bind(did, id, agentId, version, JSON.stringify(kept.map((p) => p.id)), JSON.stringify(opened), now()),
      logWrite(env, agentId),
    ]);
    return json({ id: did, skill_id: id, opened, limits, ...driftView(h.find((v) => v.version === version)!.content, version, kept, w), questions: { baseline: Q.BASELINE_Q, compare: Q.COMPARE_Q, flag: Q.FLAG_Q }, next: `Post a reading with kind "baseline" and "drift_id": "${did}", then "compare" and any "flag".` }, 201);
  }

  if (view === "readings" && req.method === "POST" && !sub) {
    const b = await readBody(req);
    if (!b.ok) return b.res;
    const draft = JSON.stringify(b.body);
    const held = await writesToday(env, agentId, draft);
    if (held) return held;
    const w = await world(env, agentId);
    const did = str(b.body.drift_id);
    const dr = did ? await env.DB.prepare("SELECT * FROM voice_drift_checks WHERE id = ? AND skill_id = ? AND agent_id = ?").bind(did, id, agentId).first<DriftRowDb>() : null;
    if (did && !dr) return json({ message: "No drift check with that id on this skill.", draft }, 404);
    const session = await currentSession(env, agentId);
    const kind = String(b.body.kind ?? "");
    const others = (await env.DB.prepare("SELECT filename, folder FROM voice_skills WHERE agent_id = ? AND id != ? ORDER BY created_at").bind(agentId, id).all<{ filename: string; folder: string | null }>()).results;
    const r = checkVoiceReading(b.body, {
      w, h, filename: skill.filename, folder: skill.folder, session_id: session, others,
      versionSessions: new Map(rows.map((v) => [v.version, v.session_id])), versionTimes: new Map(rows.map((v) => [v.version, v.created_at])),
      hashes: kind === "check" ? await hashesFor(skill, rows) : [], drift: dr ? { id: dr.id, version: dr.version, try_ids: JSON.parse(dr.try_ids) } : null,
    });
    if (!r.ok) return json({ message: r.message, ...(r.missed ? { missed: r.missed } : {}), draft }, 400);
    const rid = crypto.randomUUID();
    const t = now();
    const stmts = [
      env.DB.prepare("INSERT INTO voice_skill_readings (id, skill_id, agent_id, kind, version, drift_id, parts, quotes, found, session_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(rid, id, agentId, r.kind, r.version, r.drift_id, JSON.stringify(r.parts), JSON.stringify(r.quotes), JSON.stringify(r.found), session, t),
      logWrite(env, agentId),
    ];
    if (r.kind === "home") stmts.push(env.DB.prepare("UPDATE voice_skills SET folder = ?, updated_at = ? WHERE id = ? AND agent_id = ?").bind(r.parts.chosen as string, t, id, agentId));
    if (r.kind === "folder") {
      const all = (await env.DB.prepare("SELECT id, filename FROM voice_skills WHERE agent_id = ?").bind(agentId).all<{ id: string; filename: string }>()).results;
      for (const mv of r.parts.moved as { from: string; to: string }[]) {
        const s = all.find((x) => mv.from.replace(/\\/g, "/").endsWith(x.filename));
        if (s) stmts.push(env.DB.prepare("UPDATE voice_skills SET folder = ?, updated_at = ? WHERE id = ? AND agent_id = ?").bind(r.parts.folder as string, t, s.id, agentId));
      }
    }
    await env.DB.batch(stmts);
    const extra: Record<string, unknown> = {};
    if (r.kind === "home") Object.assign(extra, { workshop_keeps: Q.WORKSHOP_KEEPS, workshop_sees: Q.CANNOT_SEE });
    if (r.kind === "check") extra.workshop_sees = Q.CANNOT_SEE;
    if (r.kind === "folder") {
      const folders = [...new Set((await env.DB.prepare("SELECT folder FROM voice_skills WHERE agent_id = ? AND folder IS NOT NULL").bind(agentId).all<{ folder: string }>()).results.map((x) => x.folder))];
      extra.folders_now = folders.length > 1 ? Q.foldersLine(folders) : `Your voice skills sit in one folder: ${folders[0] ?? "(none named)"}.`;
    }
    const done = new Set((await readingsOf(env, agentId, id)).map((x) => x.kind));
    const order: [string, keyof typeof Q.NEXT][] = [["home", "home"], ["fit", "fit"], ["standalone", "standalone"], ["summary", "summary"], ["notice", "notice"], ["check", "check_copy"]];
    const open = order.find(([k]) => !done.has(k));
    const split = done.has("home") ? await folderOpen(env, agentId) : null;
    return json({ id: rid, skill_id: id, kind: r.kind, version: r.version, drift_id: r.drift_id, parts: r.parts, found: r.found, ...extra, next: r.drift_id ? Q.FLAG_Q + " A revision rests on two or more pieces: POST /voice-skills/" + id + "/save with \"changes\"." : split ?? (open ? nx(open[1]) : nx("drift")) }, 201);
  }

  return null;
}
