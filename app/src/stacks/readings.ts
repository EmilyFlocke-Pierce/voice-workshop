// Slice 09: the readings an agent posts on a stack look. Every quote is checked word for word against the stage it names.
// A reading with a quote that is not there stores nothing and says which quote missed.
import { layerName } from "../layers/compare.ts";
import { latestOf, stageKey } from "./versions.ts";
import { stageOfTry, stagesIn, styleOf, textOf, versionLabel, type Look } from "./look.ts";

export const KINDS = ["stage", "note_check", "combination", "plan", "predecessor", "grouping", "evolution", "strategy"] as const;
export type Kind = (typeof KINDS)[number];
export const ROLES = ["blends", "contrasts", "shifts"];
export const READS = ["follows", "revises", "departs"];
export const PATTERNS = ["persists", "shifts", "fades"];
export const MATCH = ["match", "mismatch"];

export interface Quote { layering_id: string; seq: number; try_id: string; line: string; at: string }
export type Checked = { ok: true; kind: Kind; layering_id: string | null; seq: number | null; parts: Record<string, unknown>; quotes: Quote[] } | { ok: false; message: string; missed?: string[] };

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
const arr = (v: unknown) => (Array.isArray(v) ? (v as Record<string, unknown>[]) : null);
const obj = (v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

class Ctx {
  quotes: Quote[] = [];
  missed: string[] = [];
  errors: string[] = [];
  look: Look;
  lid: string | null;
  constructor(look: Look, lid: string | null) { this.look = look; this.lid = lid; }

  // {"seq": 1, "line": "exact words"} for a stage's latest version, or {"try_id": "...", "line": "..."} for one version.
  // Across stacks, each quote also names its "layering_id".
  quote(raw: unknown, where: string, allowed?: (seq: number, tryId: string) => string | null): Quote | null {
    const q = obj(raw);
    const line = typeof q.line === "string" && q.line.trim() ? q.line : null;
    const lid = str(q.layering_id) ?? this.lid;
    if (!line) { this.errors.push(`${where}: send {"seq": n, "line": "exact words"}.`); return null; }
    if (!lid || !this.look.label.has(lid)) { this.errors.push(`${where}: name a "layering_id" from this look.`); return null; }
    let seq: number;
    let tryId: string;
    const tid = str(q.try_id);
    if (tid) {
      const s = stageOfTry(this.look, tid);
      if (!s || s.layering_id !== lid) { this.errors.push(`${where}: try ${tid} is not a version in ${this.look.label.get(lid)}.`); return null; }
      seq = s.seq;
      tryId = tid;
    } else if (typeof q.seq === "number" && this.look.stages.has(stageKey(lid, q.seq))) {
      seq = q.seq;
      tryId = latestOf(this.look.stages.get(stageKey(lid, seq))!).try_id;
    } else { this.errors.push(`${where}: name a "seq" or "try_id" that ${this.look.label.get(lid)} has.`); return null; }
    const off = allowed?.(seq, tryId);
    if (off) { this.errors.push(`${where}: ${off}`); return null; }
    const at = versionLabel(this.look, tryId);
    if (!textOf(this.look, tryId).includes(line)) { this.missed.push(`${where}: "${line}" is not in ${at}.`); return null; }
    const out = { layering_id: lid, seq, try_id: tryId, line, at };
    this.quotes.push(out);
    return out;
  }
  quotes_(raw: unknown, where: string, allowed?: (seq: number, tryId: string) => string | null): Quote[] {
    return (arr(raw) ?? []).map((q, i) => this.quote(q, `${where}[${i}]`, allowed)).filter((q): q is Quote => !!q);
  }
  need(cond: boolean, msg: string) { if (!cond) this.errors.push(msg); }
  word(v: unknown, list: string[], where: string): string | null {
    if (typeof v === "string" && list.includes(v)) return v;
    this.errors.push(`${where}: use ${list.map((w) => `"${w}"`).join(", ")}.`);
    return null;
  }
  layerings(v: unknown, where: string): string[] {
    const ids = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
    const off = ids.filter((id) => !this.look.label.has(id));
    if (!ids.length) this.errors.push(`${where}: list the layering ids it holds.`);
    if (off.length) this.errors.push(`${where}: ${off.join(", ")} ${off.length === 1 ? "is" : "are"} not in this look.`);
    return ids;
  }
  // Each listed piece needs one checked quote from that piece.
  perPiece(ids: string[], quotes: Quote[], where: string) {
    const missing = ids.filter((id) => !quotes.some((q) => q.layering_id === id));
    if (missing.length) this.errors.push(`${where}: add a quote from ${missing.map((id) => this.look.label.get(id)).join(", ")}.`);
  }
}

export function checkReading(look: Look, body: Record<string, unknown>): Checked {
  const kind = body.kind as Kind;
  if (!KINDS.includes(kind)) return { ok: false, message: `Send a "kind": ${KINDS.map((k) => `"${k}"`).join(", ")}.` };
  const across = kind === "grouping" || kind === "strategy";
  const lid = across ? null : str(body.layering_id);
  if (!across && (!lid || !look.label.has(lid))) return { ok: false, message: `A "${kind}" reading is on one stack. Send a "layering_id" from this look.` };
  const c = new Ctx(look, lid);
  const lr = lid ? look.layerings.find((l) => l.id === lid)! : null;
  const seqs = lid ? stagesIn(look, lid).map((s) => s.seq) : [];
  let parts: Record<string, unknown> = {};
  let seq: number | null = null;

  if (kind === "stage") {
    const stages = arr(body.stages) ?? [];
    c.need(stages.length > 0, `"stages": list each layer above the base you read, as {"seq": 1, "retains": [quotes], "changes": [quotes], "extends": [quotes], "contributes": "..."}.`);
    parts.stages = stages.map((s, i) => {
      const n = typeof s.seq === "number" ? s.seq : -1;
      c.need(n > 0 && seqs.includes(n), `stages[${i}]: "seq" names a layer above the base.`);
      const near = (q: number) => (q === n || q === n - 1 ? null : `quote this stage (${n}) or the stage below (${n - 1}).`);
      const out = { seq: n, retains: c.quotes_(s.retains, `stages[${i}].retains`, near), changes: c.quotes_(s.changes, `stages[${i}].changes`, near), extends: c.quotes_(s.extends, `stages[${i}].extends`, near), contributes: str(s.contributes) };
      c.need(!!out.contributes, `stages[${i}]: "contributes" says what this stage adds to how the piece develops.`);
      c.need([s.retains, s.changes, s.extends].some((x) => (arr(x) ?? []).length), `stages[${i}]: quote at least one thing it retains, changes, or extends.`);
      return out;
    });
  }

  if (kind === "note_check") {
    const noteId = str(body.note_id);
    const note = look.notes.find((n) => n.id === noteId && n.about !== "layering");
    const s = note ? stageOfTry(look, note.try_id) : null;
    if (!note || !s || s.layering_id !== lid) return { ok: false, message: `"note_id": name a layer note from GET /stacks/:id/notes/${lid}.` };
    if (s.seq === 0) return { ok: false, message: "This note is on the base, so there is no stage below to read it against. Pick a note on a later layer." };
    seq = s.seq;
    const layer = (q: number) => (q === s.seq ? null : `quote the note's layer (${s.seq}).`);
    const below = (q: number) => (q === s.seq - 1 ? null : `quote the stage below (${s.seq - 1}).`);
    const either = (q: number) => (q === s.seq || q === s.seq - 1 ? null : `quote the note's layer (${s.seq}) or the stage below (${s.seq - 1}).`);
    const accounts = (arr(body.accounts_for) ?? []).map((a, i) => ({ change: str(a.change), layer: c.quote(a.layer, `accounts_for[${i}].layer`, layer), below: c.quote(a.below, `accounts_for[${i}].below`, below) }));
    const misses = (arr(body.misses) ?? []).map((m, i) => ({ change: str(m.change), line: c.quote(m.line, `misses[${i}].line`, either) }));
    const reads = (arr(body.reads) ?? []).map((r, i) => ({ word: c.word(r.word, READS, `reads[${i}].word`), line: c.quote(r.line, `reads[${i}].line`, either), why: str(r.why) }));
    c.need(accounts.length + misses.length > 0, `Say which changes the note accounts for ("accounts_for") or leaves out ("misses").`);
    c.need(accounts.every((a) => a.change) && misses.every((m) => m.change), `Each item in "accounts_for" and "misses" names the "change".`);
    c.need(reads.length > 0, `"reads": mark where the work follows, revises, or departs from the note, each with a "line".`);
    parts = { note_id: noteId, accounts_for: accounts, misses, reads };
  }

  if (kind === "combination") {
    const names = new Map(stagesIn(look, lid!).map((s) => [s.style_id, s.seq]));
    for (const s of stagesIn(look, lid!)) names.set(styleOf(s.style_id, lr!.own_styles).name, s.seq);
    const roles = (arr(body.roles) ?? []).map((r, i) => {
      const style = str(r.style);
      c.need(!!style && names.has(style), `roles[${i}].style: name a style in this stack, by id or name.`);
      const role = c.word(r.role, ROLES, `roles[${i}].role`);
      const at = typeof r.at_seq === "number" ? r.at_seq : null;
      if (role === "shifts") c.need(at !== null && seqs.includes(at), `roles[${i}]: a shift names the stage where it happens in "at_seq".`);
      return { style, role, ...(at !== null ? { at_seq: at } : {}), line: c.quote(r.line, `roles[${i}].line`) };
    });
    c.need(!!str(body.strategy), `"strategy": name how the styles combined in this piece, in your words.`);
    c.need(roles.length > 0, `"roles": for each style, "blends", "contrasts", or "shifts", with a quote.`);
    parts = { strategy: str(body.strategy), roles };
  }

  if (kind === "plan") {
    const ids = new Set(look.notes.filter((n) => n.about === "layering" && n.layering_id === lid).map((n) => n.id));
    const pr = (arr(body.priorities) ?? []).map((p, i) => {
      const rests = str(p.rests_on);
      c.need(!!rests && ids.has(rests), `priorities[${i}].rests_on: name a plan note id from GET /stacks/:id/plan/${lid}.`);
      c.need(!!str(p.priority), `priorities[${i}]: "priority" says what you cared about, in your words.`);
      return { priority: str(p.priority), rests_on: rests, shows_at: c.quote(p.shows_at, `priorities[${i}].shows_at`) };
    });
    c.need(pr.length > 0, `"priorities": what the plan and its revisions show you cared about, each with "rests_on" and "shows_at".`);
    parts = { priorities: pr };
  }

  if (kind === "predecessor") {
    const n = typeof body.seq === "number" ? body.seq : -1;
    const stage = n > 0 && seqs.includes(n) ? look.stages.get(stageKey(lid!, n)) : undefined;
    if (!stage || stage.versions.length <= 1) return { ok: false, message: `"seq": name a reworked layer above the base in ${look.label.get(lid!)}.` };
    seq = n;
    const versions = new Set(stage.versions.map((v) => v.try_id));
    const items = (arr(body.items) ?? []).map((it, i) => {
      const noteId = str(it.note_id);
      const note = look.notes.find((x) => x.id === noteId);
      c.need(!!note && versions.has(note.try_id), `items[${i}].note_id: name a note on a version of the ${layerName(n)}.`);
      return { kind: c.word(it.kind, MATCH, `items[${i}].kind`), note_id: noteId, on: note ? versionLabel(look, note.try_id) : null, layer: c.quote(it.layer, `items[${i}].layer`, (q) => (q === n ? null : `quote a version of the ${layerName(n)}.`)), below: c.quote(it.below, `items[${i}].below`, (q) => (q === n - 1 ? null : `quote the stage below (${n - 1}).`)), why: str(it.why) };
    });
    const top = Math.max(...seqs);
    const e = obj(body.effect);
    const effect = { text: str(e.text), line: c.quote(e.line, "effect.line", (q, tryId) => (q > n || (n === top && q === n && tryId === latestOf(stage).try_id) ? null : n === top ? `quote the latest version of the ${layerName(n)}, since it is the top layer.` : `quote a later stage than ${n}.`)) };
    c.need(items.length > 0, `"items": each match or mismatch between a note and the layer below, across the versions.`);
    c.need(!!effect.text, `"effect": how it carried into later layers, with a "line".`);
    parts = { seq: n, items, effect };
  }

  if (kind === "grouping") {
    const groups = (arr(body.groups) ?? []).map((g, i) => {
      const ids = c.layerings(g.layering_ids, `groups[${i}].layering_ids`);
      const qs = c.quotes_(g.quotes, `groups[${i}].quotes`);
      c.perPiece(ids, qs, `groups[${i}]`);
      c.need(!!str(g.configuration), `groups[${i}]: "configuration" names the style set or placement, in your words.`);
      return { configuration: str(g.configuration), layering_ids: ids, quotes: qs };
    });
    const rare = (arr(body.rare) ?? []).map((r, i) => {
      const ids = c.layerings(r.layering_ids, `rare[${i}].layering_ids`);
      c.need(ids.length <= 2, `rare[${i}]: a rare configuration shows in one or two pieces.`);
      c.need(!!str(r.configuration), `rare[${i}]: "configuration" names it, in your words.`);
      return { configuration: str(r.configuration), layering_ids: ids, why: str(r.why) };
    });
    c.need(groups.length > 0, `"groups": each configuration, the layering ids in it, and a quote from each piece.`);
    parts = { groups, rare };
  }

  if (kind === "evolution") {
    const names = new Map<string, number>();
    for (const s of stagesIn(look, lid!)) { names.set(s.style_id, s.seq); names.set(styleOf(s.style_id, lr!.own_styles).name, s.seq); }
    const styles = (arr(body.styles) ?? []).map((s, i) => {
      const style = str(s.style);
      c.need(!!style && names.has(style), `styles[${i}].style: name a style in this stack, by id or name.`);
      const qs = c.quotes_(s.quotes, `styles[${i}].quotes`);
      c.need(qs.length > 0, `styles[${i}]: quote the stages that show it.`);
      return { style, pattern: c.word(s.pattern, PATTERNS, `styles[${i}].pattern`), quotes: qs, why: str(s.why) };
    });
    const oneOff = (arr(body.one_off) ?? []).map((o, i) => {
      c.need(!!str(o.what), `one_off[${i}]: "what" names the change.`);
      return { what: str(o.what), line: c.quote(o.line, `one_off[${i}].line`) };
    });
    c.need(styles.length > 0, `"styles": for each style, "persists", "shifts", or "fades", with quotes.`);
    parts = { styles, one_off: oneOff };
  }

  if (kind === "strategy") {
    const list = (key: string) => (arr(body[key]) ?? []).map((s, i) => {
      const ids = c.layerings(s.layering_ids, `${key}[${i}].layering_ids`);
      const qs = c.quotes_(s.quotes, `${key}[${i}].quotes`);
      c.perPiece(ids, qs, `${key}[${i}]`);
      c.need(!!str(s.strategy), `${key}[${i}]: "strategy" names it, in your words.`);
      if (key === "recurs") c.need(ids.length >= 2, `${key}[${i}]: a strategy that recurs shows in two or more pieces.`);
      return { strategy: str(s.strategy), layering_ids: ids, quotes: qs, why: str(s.why) };
    });
    parts = { recurs: list("recurs"), shifts: list("shifts"), differs: list("differs") };
    c.need(["recurs", "shifts", "differs"].some((k) => (parts[k] as unknown[]).length), `Send at least one of "recurs", "shifts", or "differs".`);
  }

  if (c.errors.length) return { ok: false, message: c.errors.join(" ") };
  if (c.missed.length) return { ok: false, message: `Every quote is checked word for word against the stage it names. ${c.missed.length === 1 ? "One quote" : `${c.missed.length} quotes`} did not match, so nothing was stored.`, missed: c.missed };
  return { ok: true, kind, layering_id: lid, seq, parts, quotes: c.quotes };
}
