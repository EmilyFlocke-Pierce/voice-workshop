// The save: the draft becomes the next version of the same file. Version 1 asks about chosen repeats left out;
// later versions list every change, rest each one on two or more pieces, and keep what was not listed.
import { str } from "../http.ts";
import type { Content, World } from "./content.ts";
import { Checker } from "./content.ts";
import type { Change, LeftOut, VersionRec } from "./render.ts";
import { audit, exampleFlags, habitAudit, holdsSave, moveReads, type KeptMove } from "./check.ts";
import { realWords, CLEAR_PAIR_WORDS } from "./check.ts";
import * as Q from "./invites.ts";

type Item = { id: string };
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function diffContent(a: Content, b: Content) {
  const side = <T extends Item>(x: T[], y: T[]) => {
    const ax = new Map(x.map((i) => [i.id, i]));
    const by = new Map(y.map((i) => [i.id, i]));
    return {
      kept: y.filter((i) => ax.has(i.id) && same(ax.get(i.id), i)).map((i) => i.id),
      changed: y.filter((i) => ax.has(i.id) && !same(ax.get(i.id), i)).map((i) => i.id),
      added: y.filter((i) => !ax.has(i.id)).map((i) => i.id),
      removed: x.filter((i) => !by.has(i.id)).map((i) => i.id),
    };
  };
  const moves = side(a.moves, b.moves);
  const avoid = side(a.avoid, b.avoid);
  const other = (["summary", "use_when", "steer_clear_when", "pitfall_patterns", "lookalikes", "ambiguous"] as const).filter((k) => !same(a[k], b[k]));
  const otherKept = (["summary", "use_when", "steer_clear_when", "pitfall_patterns", "lookalikes", "ambiguous"] as const).filter((k) => same(a[k], b[k]));
  return {
    kept: [...moves.kept.map((id) => `move ${id}`), ...avoid.kept.map((id) => `avoid ${id}`), ...otherKept],
    changed: [...moves.changed.map((id) => `move ${id}`), ...avoid.changed.map((id) => `avoid ${id}`)],
    added: [...moves.added.map((id) => `move ${id}`), ...avoid.added.map((id) => `avoid ${id}`)],
    removed: [...moves.removed.map((id) => `move ${id}`), ...avoid.removed.map((id) => `avoid ${id}`)],
    other_parts_changed: [...other],
    raw: { moves, avoid },
  };
}

export type SaveResult =
  | { ok: true; rec: Omit<VersionRec, "revised_on"> | null; watch: { drift_id: string; change: Change }[]; kept_now: KeptMove[] }
  | { ok: false; status: number; message: string; missed?: string[]; ask?: string; asks?: { target: string; ask: string }[] };

// I.B.2: a move that stands as written, with the agent's reason, sent with the save as "moves_kept".
function readKept(body: Record<string, unknown>, draft: Content, c: Checker): KeptMove[] {
  const raw = Array.isArray(body.moves_kept) ? body.moves_kept : [];
  return raw.flatMap((x: unknown, i: number) => {
    const e = (x ?? {}) as Record<string, unknown>;
    const m = draft.moves.find((y) => y.id === e.move_id);
    if (!c.need(!!m, `moves_kept[${i}]: "move_id" names a move in your draft.`)) return [];
    const why = typeof e.why === "string" ? e.why.trim() : "";
    if (!c.need(realWords(why).length >= CLEAR_PAIR_WORDS, `moves_kept[${i}]: "why" says in your words why ${m!.id} stands as written (${CLEAR_PAIR_WORDS} or more real words).`)) return [];
    return [{ move_id: m!.id, sentence: m!.sentence, claim_ids: m!.claim_ids, why }];
  });
}

// I.B.3: in version 1, an unqualified example that is not from the pattern's instances holds the save, as it holds next.
// A revision's examples come from new pieces by design, so there the flag holds next only and the change entry carries the reason.
function exampleGate(draft: Content, w: World, prev: VersionRec | null): SaveResult | null {
  const flagged = exampleFlags(draft, w, prev).filter((e) => !e.qualifier && e.flags.some(holdsSave));
  return flagged.length ? { ok: false, status: 409, message: "Nothing was saved.", ask: Q.flaggedAsk(flagged.map((e) => `${e.move_id} example ${e.example}`)) } : null;
}
// I.B.2: a move that is not a plain sentence, or two that may say the same thing, hold the save until rewritten or kept with a reason.
function shapeGate(draft: Content, kept: KeptMove[]): SaveResult | null {
  const ask = moveReads(draft, kept).ask;
  return ask ? { ok: false, status: 409, message: "Nothing was saved.", ask } : null;
}

export function planSave(h: VersionRec[], draft: Content, body: Record<string, unknown>, w: World, recurringOn: (driftId: string, target: string) => boolean, driftExists: (driftId: string) => boolean, keptBefore: KeptMove[] = []): SaveResult {
  const c = new Checker();
  if (!draft.moves.length) return { ok: false, status: 400, message: "The draft holds no move yet. Write each chosen repeat as a move with an example: PUT /voice-skills/:id/draft." };
  const bare = draft.moves.filter((m) => !m.examples.length).map((m) => m.id);
  if (bare.length) return { ok: false, status: 400, message: `Each move carries an example from your pieces. These have none: ${bare.join(", ")}.` };
  const prev = h[h.length - 1] ?? null;
  const left_out: LeftOut[] = (Array.isArray(body.left_out) ? body.left_out : []).map((x: unknown, i: number) => {
    const e = (x ?? {}) as Record<string, unknown>;
    const cl = w.sources.chosen.find((ch) => ch.id === e.claim_id) ?? w.sources.habits.find((ch) => ch.id === e.claim_id);
    c.need(!!cl, `left_out[${i}]: "claim_id" names a repeat you called taste or an old habit you named (GET /voice-skills/sources).`);
    return { claim_id: String(e.claim_id ?? ""), pattern: cl?.pattern ?? "", why: c.text(e.why, `left_out[${i}]`, '"why" says why it stays out.') };
  });
  const kept_now = readKept(body, draft, c);
  if (c.missed.length) return { ok: false, status: 400, message: "Nothing was saved.", missed: c.missed };
  const kept = [...keptBefore, ...kept_now];

  if (!prev) {
    const missing = audit(draft, w).missing.filter((m) => !left_out.some((l) => l.claim_id === m.claim_id));
    if (missing.length) return { ok: false, status: 409, message: "Nothing was saved.", ask: Q.missingAsk(missing.map((m) => `${m.pattern} (${m.claim_id})`)) };
    const heldEx = exampleGate(draft, w, prev);
    if (heldEx) return heldEx;
    // I.C.1: every old habit the agent named goes in avoid, or left_out says why.
    const habitsOut = habitAudit(draft, w).missing.filter((m) => !left_out.some((l) => l.claim_id === m.claim_id));
    if (habitsOut.length) return { ok: false, status: 409, message: "Nothing was saved.", ask: Q.habitMissingAsk(habitsOut.map((m) => `${m.pattern} (${m.claim_id})`)) };
    const heldShape = shapeGate(draft, kept);
    if (heldShape) return heldShape;
    return { ok: true, rec: { version: 1, content: draft, changes: [], left_out, left_intact: null }, watch: [], kept_now };
  }

  const d = diffContent(prev.content, draft);
  if (!d.changed.length && !d.added.length && !d.removed.length && !d.other_parts_changed.length) return { ok: false, status: 400, message: `The draft is the same as version ${prev.version}, so there is nothing new to save.` };
  const heldLater = shapeGate(draft, kept);
  if (heldLater) return heldLater;
  const raw = Array.isArray(body.changes) ? body.changes : [];
  const changes: Change[] = raw.map((x: unknown, i: number) => {
    const e = (x ?? {}) as Record<string, unknown>;
    const at = `changes[${i}]`;
    const action = String(e.action ?? "");
    c.need(["add", "revise", "remove", "watch"].includes(action), `${at}: "action" takes add, revise, remove, or watch.`);
    const kind = String(e.kind ?? "");
    if (action !== "watch") c.need(["growth", "drift", "old habit"].includes(kind), `${at}: "kind" takes growth, drift, or old habit.`);
    const across = String(e.across ?? "");
    c.need(["recurring", "isolated"].includes(across), `${at}: "across" takes recurring (two or more pieces) or isolated.`);
    const sources = (Array.isArray(e.sources) ? e.sources : []).map((s: unknown, j: number) => c.ref(w, s, `${at}.sources[${j}]`)).filter((s): s is NonNullable<typeof s> => !!s);
    c.need(sources.length > 0, `${at}: "sources" quotes the pieces that show the change.`);
    const target = String(e.target ?? "");
    const part = draft.moves.some((m) => m.id === target) || prev.content.moves.some((m) => m.id === target) ? "move" : "avoid";
    return { target, part, action: action as Change["action"], why: action === "watch" ? str(e.why) ?? "" : c.text(e.why, at, '"why" says why the change was made.'), kind: (kind || "growth") as Change["kind"], sources, across: across as Change["across"], across_line: action === "watch" ? str(e.across_line) ?? "" : c.text(e.across_line, at, '"across_line" says how the pieces together show the change.'), drift_id: str(e.drift_id) };
  });
  if (c.missed.length) return { ok: false, status: 400, message: "Nothing was saved.", missed: c.missed };

  const want = (id: string, acts: string[]) => changes.find((x) => x.target === id && acts.includes(x.action));
  const { moves, avoid } = d.raw;
  const unlisted = [
    ...[...moves.changed, ...avoid.changed].filter((id) => !want(id, ["revise", "watch"])).map((id) => `${id} changed (revise)`),
    ...[...moves.added, ...avoid.added].filter((id) => !want(id, ["add", "watch"])).map((id) => `${id} is new (add)`),
    ...[...moves.removed, ...avoid.removed].filter((id) => !want(id, ["remove"])).map((id) => `${id} was removed (remove)`),
  ];
  const touched = new Set([...moves.changed, ...moves.added, ...moves.removed, ...avoid.changed, ...avoid.added, ...avoid.removed]);
  const stray = changes.filter((x) => !touched.has(x.target)).map((x) => `${x.target} reads the same as in version ${prev.version}`);
  if (unlisted.length || stray.length)
    return { ok: false, status: 400, message: `Nothing was saved. Each move or avoid item that differs from version ${prev.version} takes one entry in "changes", and only those. The rest stays as it was.`, missed: [...unlisted.map((u) => `Not in changes: ${u}.`), ...stray.map((s) => `In changes, but ${s}.`)] };

  const asks: { target: string; ask: string }[] = [];
  for (const x of changes) {
    if (x.action === "watch") {
      if (!x.drift_id || !driftExists(x.drift_id)) asks.push({ target: x.target, ask: 'A watch is kept on a drift check: name its "drift_id".' });
      continue;
    }
    if (x.action === "remove") continue;
    const pieces = new Set(x.sources.map((s) => s.try_id)).size;
    const drift = !!x.drift_id && recurringOn(x.drift_id, x.target);
    if (x.across === "recurring" && pieces < 2 && !drift) asks.push({ target: x.target, ask: `${x.target}: "recurring" needs sources from two or more pieces, or a recurring reading on this drift check. ${Q.ONE_PIECE_ASK}` });
    else if (x.across === "isolated" || (pieces < 2 && !drift)) asks.push({ target: x.target, ask: `${x.target}: ${Q.ONE_PIECE_ASK} To watch, send this entry with "action": "watch" and a "drift_id"; the move stays as in version ${prev.version}.` });
  }
  if (asks.length) return { ok: false, status: 409, message: "Nothing was saved.", asks };
  const listed = changes.filter((x) => x.action !== "watch");
  const left_intact = str(body.left_intact);
  if (listed.length && !left_intact) return { ok: false, status: 400, message: 'Nothing was saved. "left_intact" says why the other moves stay as they are, and which avoid items the change touches and how.' };

  // A watched change stays out of the file: the part keeps its version-n form.
  const content: Content = JSON.parse(JSON.stringify(draft));
  for (const x of changes.filter((y) => y.action === "watch")) {
    const key = x.part === "move" ? "moves" : "avoid";
    const before = (prev.content[key] as Item[]).find((i) => i.id === x.target);
    const list = content[key] as Item[];
    const at = list.findIndex((i) => i.id === x.target);
    if (before && at >= 0) list[at] = before;
    else if (!before && at >= 0) list.splice(at, 1);
  }
  const watch = changes.filter((x) => x.action === "watch").map((x) => ({ drift_id: x.drift_id!, change: x }));
  if (same(content, prev.content)) return { ok: true, rec: null, watch, kept_now: [] };
  return { ok: true, rec: { version: prev.version + 1, content, changes, left_out: prev.left_out, left_intact }, watch, kept_now };
}
