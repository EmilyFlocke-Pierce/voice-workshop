// The readings an agent writes on its voice skill, one kind per act a matrix row names.
// Each is in the agent's words; quotes are checked word for word; found holds what the workshop compared.
import { str } from "../http.ts";
import type { Content, Ref, World } from "./content.ts";
import { Checker } from "./content.ts";
import type { VersionRec } from "./render.ts";
import { versionLine } from "./render.ts";
import { diffContent } from "./save.ts";
import * as Q from "./invites.ts";
import { driftView } from "./drift.ts";
import { CLEAR_PAIR_WORDS, habitSide, moveSide, realWords } from "./check.ts";
import { overlaps, sharedRun } from "./match.ts";

export const KINDS = ["trim", "fit", "standalone", "home", "folder", "check", "summary", "notice", "baseline", "compare", "flag", "verify"] as const;
export type Kind = (typeof KINDS)[number];
export const DRIFT_KINDS: Kind[] = ["baseline", "compare", "flag"];

export interface Hash { version: number; format: string; as: string; sha: string; session_id: string | null }
export interface DriftRow { id: string; version: number; try_ids: string[] }
export interface RCtx {
  w: World; h: VersionRec[]; filename: string; folder: string | null; session_id: string;
  versionSessions: Map<number, string | null>; versionTimes: Map<number, string>;
  hashes: Hash[]; drift: DriftRow | null;
  // The agent's other voice skills and the folder each one holds on file (II.A.1 and II.A.2 read them).
  others?: { filename: string; folder: string | null }[];
}
export type Reading = { ok: true; kind: Kind; version: number | null; drift_id: string | null; parts: Record<string, unknown>; quotes: Ref[]; found: Record<string, unknown> } | { ok: false; message: string; missed?: string[] };

const arr = (v: unknown): Record<string, unknown>[] => (Array.isArray(v) ? v.map((x) => (x ?? {}) as Record<string, unknown>) : []);
const strs = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && !!x.trim()) : []);

export function checkVoiceReading(body: Record<string, unknown>, x: RCtx): Reading {
  const kind = String(body.kind ?? "") as Kind;
  if (!KINDS.includes(kind)) return { ok: false, message: `"kind" takes ${KINDS.join(", ")}.` };
  if (!x.h.length) return { ok: false, message: "Readings are on a saved version. Save the draft first: POST /voice-skills/:id/save." };
  const c = new Checker();
  const quotes: Ref[] = [];
  const ref = (r: unknown, at: string) => {
    const q = c.ref(x.w, r, at);
    if (q) quotes.push(q);
    return q;
  };
  const cur = x.h[x.h.length - 1];
  const vnum = typeof body.version === "number" ? body.version : cur.version;
  const ver = x.h.find((v) => v.version === vnum);
  if (!ver) return { ok: false, message: `There is no version ${vnum}. The current one is ${cur.version}.` };
  const content: Content = ver.content;
  const moveIds = new Set(content.moves.map((m) => m.id));
  const avoidIds = new Set(content.avoid.map((a) => a.id));
  let parts: Record<string, unknown> = {};
  let found: Record<string, unknown> = {};
  let drift_id: string | null = null;

  if (DRIFT_KINDS.includes(kind)) {
    if (!x.drift) return { ok: false, message: `A ${kind} reading is on a drift check: send its "drift_id" (POST /voice-skills/:id/drift opens one).` };
    drift_id = x.drift.id;
  }
  const inDrift = (r: Ref | null, at: string) => r && c.need(!!x.drift?.try_ids.includes(r.try_id), `${at}: try ${r.try_id} is not one of this drift check's pieces.`);
  const driftContent = x.drift ? x.h.find((v) => v.version === x.drift!.version)!.content : content;
  const dMoves = new Set(driftContent.moves.map((m) => m.id));
  const dAvoid = new Set(driftContent.avoid.map((a) => a.id));

  if (kind === "trim") {
    const cut = arr(body.cut).map((e, i) => ({ part: c.text(e.part, `cut[${i}]`, '"part" names what can go.'), why: c.text(e.why, `cut[${i}]`, '"why" says why a reader can do without it.') }));
    const kept = arr(body.kept).map((e, i) => ({ part: c.text(e.part, `kept[${i}]`, '"part" names what stays.'), needs: c.text(e.needs, `kept[${i}]`, '"needs" says what a reader needs it for.') }));
    c.need(cut.length > 0 && kept.length > 0, '"cut" and "kept" each take one or more parts: what can go and why, beside what stays and what a reader needs it for.');
    parts = { cut, kept };
  } else if (kind === "fit") {
    const fits = String(body.fits ?? "");
    c.need(["yes", "partly", "no"].includes(fits), '"fits" takes yes, partly, or no.');
    const mf = strs(body.moves_that_fit);
    const pp = strs(body.pitfalls_in_play);
    for (const id of mf) c.need(moveIds.has(id), `moves_that_fit: ${id} is not a move in version ${vnum}.`);
    for (const id of pp) c.need(avoidIds.has(id), `pitfalls_in_play: ${id} is not an avoid item in version ${vnum}.`);
    if (fits !== "no") c.need(mf.length > 0, '"moves_that_fit" names the saved moves this assignment calls for.');
    if (avoidIds.size) c.need(pp.length > 0, '"pitfalls_in_play" names the saved pitfalls that would pull at this assignment.');
    parts = { assignment: c.text(body.assignment, "fit", '"assignment" is the new piece of work, in a sentence or two.'), fits, moves_that_fit: mf, pitfalls_in_play: pp, why: c.text(body.why, "fit", '"why" explains when the voice fits here and when to steer clear.') };
  } else if (kind === "standalone") {
    c.need(body.file_only === true, '"file_only": true says you wrote the piece using only the file.');
    const tid = str(body.try_id);
    const t = tid ? x.w.tries.get(tid) : undefined;
    if (c.need(!!t, '"try_id" names the piece you wrote from the file, posted as a try.'))
      c.need(t!.created_at > x.versionTimes.get(vnum)!, `try ${tid} was written before version ${vnum} was saved. Write the piece after opening the file.`);
    const mu = strs(body.moves_used);
    const hs = strs(body.habits_steered);
    c.need(mu.length > 0, '"moves_used" names the moves the piece used.');
    for (const id of mu) c.need(moveIds.has(id), `moves_used: ${id} is not a move in version ${vnum}.`);
    for (const id of hs) c.need(avoidIds.has(id), `habits_steered: ${id} is not an avoid item in version ${vnum}.`);
    const gaps = arr(body.gaps).map((g, i) => ({ part: c.text(g.part, `gaps[${i}]`, '"part" names the part of the file.'), unclear: c.text(g.unclear, `gaps[${i}]`, '"unclear" says what left you guessing.'), needs: c.text(g.needs, `gaps[${i}]`, '"needs" says what would make it clear.') }));
    const none = str(body.no_gaps);
    c.need(gaps.length > 0 || !!none, '"gaps" lists where the file left you guessing, part by part; or "no_gaps" says how you checked each part.');
    parts = { file_only: true, try_id: tid, moves_used: mu, habits_steered: hs, gaps, no_gaps: none };
  } else if (kind === "home") {
    const cands = arr(body.candidates).map((e, i) => ({ path: c.text(e.path, `candidates[${i}]`, '"path" is a folder in your own world.'), lasts: String(e.lasts ?? ""), why: c.text(e.why, `candidates[${i}]`, '"why" says what you know about it.') }));
    cands.forEach((e, i) => c.need(["yes", "no", "unsure"].includes(e.lasts), `candidates[${i}]: "lasts" takes yes, no, or unsure.`));
    c.need(cands.length >= 2, '"candidates" lists two or more folders you weighed.');
    const chosen = str(body.chosen);
    c.need(!!chosen && cands.some((e) => e.path === chosen), '"chosen" is one of your candidates.');
    const ch = (body.checks ?? {}) as Record<string, unknown>;
    const checks = { lasts_across_sessions: c.text(ch.lasts_across_sessions, "checks", '"lasts_across_sessions" says how you know the folder is still there next session.'), agent_can_reach: c.text(ch.agent_can_reach, "checks", '"agent_can_reach" says how you reach it.'), voice_skills_together: c.text(ch.voice_skills_together, "checks", '"voice_skills_together" says whether other voice skills sit there.') };
    const conflicts = arr(body.conflicts).map((e, i) => ({ conflict: c.text(e.conflict, `conflicts[${i}]`, '"conflict" names it.'), settled: c.text(e.settled, `conflicts[${i}]`, '"settled" says how you resolved it before saving there.') }));
    const together = String(body.together ?? "");
    c.need(["yes", "no", "first"].includes(together), Q.TOGETHER_ASK);
    // II.A.1: a choice that lasts "no" or "unsure", that leaves the skills apart, or that sits away from a skill already on file commits only with a conflict named and settled.
    const others = x.others ?? [];
    const pick = cands.find((e) => e.path === chosen);
    const holds: string[] = [];
    if (pick && pick.lasts !== "yes") holds.push(`${chosen} is marked "${pick.lasts}" for still being there next session`);
    if (together === "no") holds.push("you say your other voice skills sit elsewhere");
    for (const o of others) if (o.folder && o.folder !== chosen) holds.push(`${o.filename} sits in ${o.folder}`);
    if (holds.length && !conflicts.length && !c.missed.length) c.need(false, Q.homeHoldAsk(holds));
    found = { other_skills: others.map((o) => ({ filename: o.filename, folder: o.folder })), settled_against: conflicts.length ? holds : [] };
    parts = { candidates: cands, chosen, together, checks, conflicts };
  } else if (kind === "folder") {
    const files = strs(body.files);
    const scattered = strs(body.scattered);
    const moved = arr(body.moved).map((e, i) => ({ from: c.text(e.from, `moved[${i}]`, '"from" is the old path.'), to: c.text(e.to, `moved[${i}]`, '"to" is the new path.') }));
    const problem = str(body.problem);
    c.need(files.length > 0, '"files" lists what sits in the folder.');
    if (scattered.length) c.need(moved.length > 0 || !!problem, 'Some voice skill files sit apart: "moved" lists each move, or "problem" names the path problem.');
    // II.A.2: with two folders on file, the reading names what sits apart or says why the folders stand.
    const onFile = [...new Set([x.folder, ...(x.others ?? []).map((o) => o.folder)].filter((f): f is string => !!f))];
    if (onFile.length > 1 && !scattered.length) c.need(!!problem, Q.splitStandsAsk(onFile));
    const folder = c.text(body.folder, "folder", '"folder" is the skills folder you looked at.');
    // II.A.2: a move names a voice skill on file and lands in the folder this reading looks at, so the folder ask clears only on a move that moved a file.
    const names = [x.filename, ...(x.others ?? []).map((o) => o.filename)];
    const slash = (p: string) => p.replace(/\\/g, "/");
    moved.forEach((m) => {
      if (!m.from || !m.to) return;
      const hit = names.find((n) => slash(m.from).endsWith(n));
      if (!hit) c.need(false, Q.moveMatchAsk(m.from, names));
      else if (folder) c.need(slash(m.to).startsWith(slash(folder).replace(/\/+$/, "") + "/"), Q.moveToAsk(m.to, folder));
    });
    found = { folders_on_file: onFile };
    parts = { folder, files, scattered, moved, problem };
  } else if (kind === "check") {
    const sha = str(body.sha256)?.toLowerCase() ?? "";
    c.need(/^[0-9a-f]{64}$/.test(sha), '"sha256" is the hex sha256 of the bytes you read in your copy.');
    const call = String(body.call ?? "");
    c.need(["lasts", "this session only", "unsure"].includes(call), '"call" takes lasts, this session only, or unsure.');
    const vline = c.text(body.version_line, "check", '"version_line" is the line your copy shows, as written.');
    const hit = x.hashes.find((hh) => hh.sha === sha) ?? null;
    const at = hit ? hit.version : null;
    const saved = at ? x.versionSessions.get(at) ?? null : null;
    const v = at ? x.h.find((y) => y.version === at)! : null;
    found = {
      matched: hit ? { version: hit.version, format: hit.format, as: hit.as } : null,
      session: !hit ? "no match" : saved === x.session_id ? "the same session as the save" : "a later session than the save",
      version_line: v ? (vline.trim() === versionLine(v) ? "matches the saved version" : `differs: the saved line is "${versionLine(v)}"`) : `no saved version to compare; the current line is "${versionLine(cur)}"`,
    };
    parts = { path: c.text(body.path, "check", '"path" is where your copy is.'), sha256: sha, version_line: vline, call, evidence: c.text(body.evidence, "check", '"evidence" says what you saw that supports your call.') };
  } else if (kind === "summary") {
    const traces = arr(body.traces).map((e, i) => {
      const phrase = c.text(e.phrase, `traces[${i}]`, '"phrase" quotes the summary.');
      c.need(!phrase || content.summary.includes(phrase), `traces[${i}]: "${phrase}" is not in the summary of version ${vnum} as written.`);
      const ids = strs(e.move_ids);
      const av = strs(e.avoid_ids);
      const use = e.use === true;
      c.need((ids.length > 0 || av.length > 0 || use) && ids.every((id) => moveIds.has(id)), `traces[${i}]: "move_ids" names the moves this phrase comes from.`);
      for (const id of av) c.need(avoidIds.has(id), `traces[${i}]: ${id} is not an avoid item in version ${vnum}.`);
      return { phrase, move_ids: ids, ...(av.length ? { avoid_ids: av } : {}), ...(use ? { use } : {}) };
    });
    c.need(traces.length > 0, '"traces" takes each phrase of the summary with the moves it comes from.');
    const unchosen = arr(body.unchosen).map((e, i) => ({ phrase: c.text(e.phrase, `unchosen[${i}]`, '"phrase" quotes the summary.'), why: c.text(e.why, `unchosen[${i}]`, '"why" says what it implies and what you will do.') }));
    parts = { traces, unchosen };
  } else if (kind === "notice") {
    const text = c.text(body.text, "notice", '"text" is the notice as you left it.');
    const base = x.filename.split("/").pop()!;
    const namesPath = text.includes(x.filename) || (!!x.folder && text.includes(x.folder) && text.includes(base));
    c.need(namesPath, `The notice names the path to the file: "${x.filename}"${x.folder ? ` in ${x.folder}` : ""}.`);
    const words = text.replace(x.filename, " ").split(/\s+/).filter(Boolean).length;
    c.need(words >= 6, "The notice says briefly what the skill holds, beside the path.");
    c.need(typeof body.opens === "boolean", '"opens" is true when you followed the link and the file opened, false when it did not.');
    found = { names_path: namesPath, points_to: x.filename };
    parts = { place: c.text(body.place, "notice", '"place" is where your humans already look for your work.'), link: c.text(body.link, "notice", '"link" is the path or link in the notice.'), text, opens: body.opens, checked_how: c.text(body.checked_how, "notice", '"checked_how" says how you checked it opens.') };
  } else if (kind === "baseline") {
    const ms = arr(body.moves).map((e, i) => ({ id: String(e.id ?? ""), line: c.text(e.line, `moves[${i}]`, '"line" is the move in your words.') }));
    const as = arr(body.avoid).map((e, i) => ({ id: String(e.id ?? ""), line: c.text(e.line, `avoid[${i}]`, '"line" is the habit in your words.') }));
    const once = (list: { id: string }[], ids: Set<string>, what: string) => {
      for (const id of ids) c.need(list.filter((e) => e.id === id).length === 1, `${what}: name ${id} once.`);
      for (const e of list) c.need(ids.has(e.id), `${what}: ${e.id} is not ${what === "moves" ? "a move" : "an avoid item"} in version ${x.drift?.version}; moves and habits go in separate lists.`);
    };
    once(ms, dMoves, "moves");
    once(as, dAvoid, "avoid");
    parts = { moves: ms, avoid: as };
  } else if (kind === "compare") {
    const pieceSet = (qs: Ref[]) => new Set(qs.map((q) => q.try_id)).size;
    const { marks, shownPieces } = driftReads(x, driftContent);
    const ms = arr(body.moves).map((e, i) => {
      const call = String(e.call ?? "");
      c.need(["persists", "absent", "altered"].includes(call), `moves[${i}]: "call" takes persists, absent, or altered.`);
      const rq = arr(e.quotes).map((q, j) => ({ ref: ref(q, `moves[${i}].quotes[${j}]`), shows: str(q.shows), at: `moves[${i}].quotes[${j}]` }));
      const qs = rq.map((q) => q.ref).filter((q): q is Ref => !!q);
      qs.forEach((q, j) => inDrift(q, `moves[${i}].quotes[${j}]`));
      if (call !== "absent") c.need(qs.length > 0, `moves[${i}]: quote the pieces where the move ${call === "persists" ? "persists" : "shows altered"}.`);
      const pattern = call === "persists" ? null : String(e.pattern ?? "");
      if (pattern !== null) c.need(["isolated", "recurring"].includes(pattern), `moves[${i}]: "pattern" takes isolated or recurring.`);
      const id = String(e.id ?? "");
      if (pattern === "recurring") {
        c.need(pieceSet(qs) >= 2, `moves[${i}]: recurring needs quotes from two or more pieces.`);
        const lines = pieceSet(qs) >= 2 ? shownPieces(rq, moveSide(x.w, driftContent, id), `the move ${id}`) : null;
        if (lines) c.need(false, `moves[${i}]: recurring rests on passages that show the move in two or more pieces. ${lines.join(" ")}`);
      }
      // III.A.2: an absent call where the drift marks the move's example wording is read against the mark.
      const marked = [...new Set(marks.filter((m) => m.kind === "move" && m.id === id).map((m) => m.try_id))];
      const why = str(e.why);
      if (call === "absent" && marked.length) c.need(realWords(why ?? "").length >= CLEAR_PAIR_WORDS, Q.moveMarkedAsk(id, marked.map((t) => `try ${t}`)));
      return { id, call, quotes: qs, pattern, ...(why ? { why } : {}) };
    });
    for (const id of dMoves) c.need(ms.filter((m) => m.id === id).length === 1, `moves: name ${id} once, with persists, absent, or altered.`);
    const as = arr(body.avoid).map((e, i) => {
      const rq = arr(e.appears).map((q, j) => ({ ref: ref(q, `avoid[${i}].appears[${j}]`), shows: str(q.shows), at: `avoid[${i}].appears[${j}]` }));
      const qs = rq.map((q) => q.ref).filter((q): q is Ref => !!q);
      qs.forEach((q, j) => inDrift(q, `avoid[${i}].appears[${j}]`));
      const id = String(e.id ?? "");
      c.need(dAvoid.has(id), `avoid[${i}]: ${e.id} is not an avoid item in version ${x.drift?.version}.`);
      const pattern = qs.length ? String(e.pattern ?? "") : null;
      if (pattern !== null) c.need(["isolated", "recurring"].includes(pattern), `avoid[${i}]: "pattern" takes isolated or recurring.`);
      if (pattern === "recurring") {
        c.need(pieceSet(qs) >= 2, `avoid[${i}]: recurring needs quotes from two or more pieces.`);
        const lines = pieceSet(qs) >= 2 ? shownPieces(rq, habitSide(x.w, driftContent, id), `the habit ${id}`) : null;
        if (lines) c.need(false, `avoid[${i}]: recurring rests on passages that show the habit in two or more pieces. ${lines.join(" ")}`);
      }
      // III.A.2: each piece where the drift marks this habit's wording is quoted in appears, or not_shown says what the wording shows instead.
      const notShown = str(e.not_shown);
      const open = [...new Set(marks.filter((m) => m.kind === "habit" && m.id === id).map((m) => m.try_id))].filter((t) => !qs.some((q) => q.try_id === t));
      if (open.length && dAvoid.has(id)) c.need(realWords(notShown ?? "").length >= CLEAR_PAIR_WORDS, Q.habitMarkedAsk(id, open.map((t) => `try ${t}`)));
      return { id, appears: qs, pattern, ...(notShown ? { not_shown: notShown } : {}) };
    });
    // III.A.2: the compare accounts for every habit the saved skill steers away from, the way it names every move.
    for (const id of dAvoid) c.need(as.filter((a) => a.id === id).length === 1, `avoid: name ${id} once: quote where it appears in "appears", or send "appears": [] when it does not appear.`);
    const pattern = String(body.pattern ?? "");
    c.need(["isolated", "recurring"].includes(pattern), '"pattern" takes isolated or recurring: your reading of the differences overall.');
    if (pattern === "recurring") c.need([...ms, ...as].some((e) => e.pattern === "recurring"), '"recurring" overall rests on at least one move or habit you read as recurring, with quotes from two or more pieces.');
    found = { marked: marks.map((m) => ({ kind: m.kind, id: m.id, try_id: m.try_id, found: m.found })) };
    parts = { moves: ms, avoid: as, pattern, why: str(body.why) };
  } else if (kind === "flag") {
    const passage = ref(body.passage, "passage");
    inDrift(passage, "passage");
    const rawMore = arr(body.passages);
    const rq = rawMore.map((q, j) => ({ ref: ref(q, `passages[${j}]`), shows: str(q.shows), at: `passages[${j}]` }));
    const more = rq.map((q) => q.ref).filter((q): q is Ref => !!q);
    more.forEach((q, j) => inDrift(q, `passages[${j}]`));
    const as = (body.as ?? {}) as Record<string, unknown>;
    const what = String(as.what ?? "");
    c.need(["missing move", "altered move", "returning habit"].includes(what), '"as" takes {"what": "missing move | altered move | returning habit", "id": "..."}.');
    const id = String(as.id ?? "");
    c.need(what === "returning habit" ? dAvoid.has(id) : dMoves.has(id), `as.id: ${id} is not ${what === "returning habit" ? "an avoid item" : "a move"} in version ${x.drift?.version}.`);
    const trend = String(body.trend ?? "");
    c.need(["one piece", "recurring"].includes(trend), '"trend" takes one piece or recurring.');
    const pieces = new Set([passage, ...more].filter(Boolean).map((q) => q!.try_id)).size;
    if (trend === "recurring" && pieces < 2) return { ok: false, message: `This flag rests on one piece, so it stays "one piece" for now. A recurring flag quotes passages from two or more pieces in "passages". Nothing was stored.` };
    // III.A.3: a recurring flag counts a piece only where a passage shows the flagged thing: it carries the habit's or the first passage's wording,
    // or "shows" says in the agent's words what in it shows the move or habit. One occurrence stays one piece.
    if (trend === "recurring" && !c.missed.length) {
      const { shownPieces } = driftReads(x, driftContent);
      const side = what === "returning habit" ? habitSide(x.w, driftContent, id) : [];
      const label = what === "returning habit" ? `the habit ${id}` : `the ${what} ${id}`;
      const lines = shownPieces([{ ref: passage, shows: str((body.passage as Record<string, unknown> | undefined)?.shows), at: "passage" }, ...rq], side, label, passage);
      if (lines) return { ok: false, message: `${lines.join(" ")} ${Q.ONE_PIECE_FLAG}` };
    }
    parts = { passage, passages: more, as: { what, id }, trend, why: str(body.why) };
  } else if (kind === "verify") {
    c.need(vnum > 1, "A verify reading reads a revision: version 2 or later.");
    const listed = ver.changes.filter((y) => y.action !== "watch");
    const landed = arr(body.landed).map((e, i) => ({ target: String(e.target ?? ""), landed: e.landed, note: str(e.note) }));
    for (const ch of listed) c.need(landed.some((l) => l.target === ch.target && typeof l.landed === "boolean"), `landed: say whether the change to ${ch.target} landed (true or false).`);
    c.need(typeof body.kept_read_as_before === "boolean", '"kept_read_as_before" is true when the kept parts read as before, false when one does not.');
    const prev = x.h.find((y) => y.version === vnum - 1);
    if (prev) {
      const d = diffContent(prev.content, ver.content);
      found = { kept: d.kept, changed: d.changed, added: d.added, removed: d.removed };
    }
    parts = { landed, kept_read_as_before: body.kept_read_as_before, note: str(body.note) };
  }
  if (c.missed.length) return { ok: false, message: "Nothing was stored.", missed: c.missed };
  return { ok: true, kind, version: vnum, drift_id, parts, quotes, found };
}

// Whether this drift check holds a recurring reading on a move or habit: a compare entry or a flag.
export function recurringOn(readings: { kind: string; parts: string }[], target: string): boolean {
  return readings.some((r) => {
    const p = JSON.parse(r.parts) as Record<string, unknown>;
    if (r.kind === "flag") return p.trend === "recurring" && (p.as as { id: string }).id === target;
    if (r.kind === "compare") return [...(p.moves as { id: string; pattern: string | null }[]), ...(p.avoid as { id: string; pattern: string | null }[])].some((e) => e.id === target && e.pattern === "recurring");
    return false;
  });
}

// III.A.2 and III.A.3: the drift's wording marks, and the pieces where a passage shows the move or habit.
function driftReads(x: RCtx, content: Content) {
  const textOf = (id: string) => x.w.tries.get(id)?.text;
  const pieces = (x.drift?.try_ids ?? []).map((id) => x.w.tries.get(id)).filter((t): t is NonNullable<typeof t> => !!t);
  const marks = driftView(content, x.drift?.version ?? 0, pieces, x.w).pieces.flatMap((p) => p.marks.map((m) => ({ kind: m.kind, id: m.id, found: m.found, try_id: p.try_id })));
  // Counts the pieces where a passage shows the thing; when fewer than two pieces hold one, returns a line for each passage that does not.
  const shownPieces = (rq: { ref: Ref | null; shows: string | null; at: string }[], side: { try_id: string | null; quote: string }[], what: string, first: Ref | null = null): string[] | null => {
    const shows = (q: { ref: Ref | null; shows: string | null }) =>
      !!q.ref && (realWords(q.shows ?? "").length >= CLEAR_PAIR_WORDS || side.some((s) => overlaps(q.ref!, s, textOf) || !!sharedRun(q.ref!.quote, s.quote)) || (!!first && q.ref !== first && (overlaps(q.ref, first, textOf) || !!sharedRun(q.ref.quote, first.quote))));
    const good = new Set(rq.filter(shows).map((q) => q.ref!.try_id));
    if (good.size >= 2) return null;
    return rq.filter((q) => q.ref && !shows(q)).map((q) => Q.notShownLine(q.at, q.ref!.quote, what));
  };
  return { marks, shownPieces };
}
