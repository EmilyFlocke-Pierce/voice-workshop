// The save: the draft becomes the next version of the same file. Version 1 asks about chosen repeats left out;
// later versions list every change, rest each one on two or more pieces, and keep what was not listed.
import { str } from "../http.ts";
import type { Content, Looked, Ref, World } from "./content.ts";
import { Checker, oneLine, pieceName, readLook } from "./content.ts";
import type { Change, LeftOut, VersionRec } from "./render.ts";
import { audit, exampleFlags, habitAudit, habitSide, holdsSave, moveReads, moveSide, qualifierReads, type KeptMove } from "./check.ts";
import { realWords, CLEAR_LINE_WORDS, CLEAR_PAIR_WORDS } from "./check.ts";
import { overlaps, sharedRun } from "./match.ts";
import { lookAsks, sansLooked, settleSummaryLook, type LookAsk } from "./looks.ts";
import * as Q from "./invites.ts";

type Item = { id: string };
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
// II.C.2: the writer's summary trace is set by the save, not the draft, so a saved version carries it and a draft never does. Comparisons leave it out.
const plain = (c: Content): Content => ({ ...c, summary_trace: undefined });

export function diffContent(a: Content, b: Content) {
  // III.B.2: a writer's "looked" answer on an example is not a change to the move.
  const bare = (i: Item) => ("examples" in i ? sansLooked(i as never) : i);
  const side = <T extends Item>(x: T[], y: T[]) => {
    const ax = new Map(x.map((i) => [i.id, i]));
    const by = new Map(y.map((i) => [i.id, i]));
    return {
      kept: y.filter((i) => ax.has(i.id) && same(bare(ax.get(i.id)!), bare(i))).map((i) => i.id),
      changed: y.filter((i) => ax.has(i.id) && !same(bare(ax.get(i.id)!), bare(i))).map((i) => i.id),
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

// III.C.2 and III.C.3: asks that ride with the save and hold nothing. A source the workshop names (older, on file, other side) or a count to look at; a change beside what it touches.
export interface SourceLook { target: string; source?: { try_id: string; quote: string; piece: string }; reasons?: string[]; ask: string }
// III.C.2: a cited passage set beside the sentence it is cited for. III.C.3: the writer's line naming an avoid item, beside that item's passage in the change.
export interface PassageLook { target: string; part: "move" | "avoid"; removed?: boolean; text: string; source: { try_id: string; quote: string; piece: string }; answer: string | null; ask: string }
export interface TouchLookAsk { target: string; avoid_id: string; habit: string; named_in: string; line: string; passage: { quote: string; piece: string; as: string }; answer: string | null; ask: string }
// Round four: every look for one change gathered into one block (the volume gray), so six sources read as one look. Each question keeps its own kind, so an answer
// can still be given per item (a source's "looked", a touch_looks entry, "across_looked", "why_looked", "stays_looked").
export interface ChangeLook { target: string; part: "move" | "avoid"; action: string; removed: boolean; sentence: string | null; passages: { try_id: string; quote: string; piece: string; noted?: string[]; reads_as?: string; answer: string | null }[]; touches: { avoid_id: string; habit: string }[]; questions: { kind: string; ask: string }[]; ask: string }
export interface RationaleLook { target: string; why?: string; across_line?: string; sources: { quote: string; piece: string }[]; touches: { avoid_id: string; habit: string }[]; asks: string[] }

export type SaveResult =
  | { ok: true; rec: Omit<VersionRec, "revised_on"> | null; watch: { drift_id: string; change: Change }[]; kept_now: KeptMove[]; looks?: LookAsk[]; source_looks?: SourceLook[]; rationale?: RationaleLook[]; passage_looks?: PassageLook[]; touch_looks?: TouchLookAsk[]; change_looks?: ChangeLook[] }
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
  const flagged = exampleFlags(draft, w, prev).filter((e) => !qualifierReads(e.qualifier) && e.flags.some(holdsSave));
  return flagged.length ? { ok: false, status: 409, message: "Nothing was saved.", ask: Q.flaggedAsk(flagged.map((e) => `${e.move_id} example ${e.example}`)) } : null;
}
// I.B.2: a move that is not a plain sentence, or two that may say the same thing, hold the save until rewritten or kept with a reason.
function shapeGate(draft: Content, kept: KeptMove[]): SaveResult | null {
  const ask = moveReads(draft, kept).ask;
  return ask ? { ok: false, status: 409, message: "Nothing was saved.", ask } : null;
}

// prevAt: when the version being revised was saved (its created_at). Without it, the version's date stands in.
export function planSave(h: VersionRec[], draft: Content, body: Record<string, unknown>, w: World, recurringOn: (driftId: string, target: string) => boolean, driftExists: (driftId: string) => boolean, keptBefore: KeptMove[] = [], prevAt?: string): SaveResult {
  const c = new Checker();
  if (!draft.moves.length) return { ok: false, status: 400, message: "The draft holds no move yet. Write each chosen repeat as a move with an example: PUT /voice-skills/:id/draft." };
  const bare = draft.moves.filter((m) => !m.examples.length).map((m) => m.id);
  if (bare.length) return { ok: false, status: 400, message: `Each move carries an example from your pieces. These have none: ${bare.join(", ")}.` };
  const prev = h[h.length - 1] ?? null;
  // II.C.2: the summary look is stored with the summary it was made beside, so a later version can tell whether it still stands (looks.ts).
  if (draft.summary_looked) draft = { ...draft, summary_looked: settleSummaryLook(draft, prev) };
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
  // III.B.2: the ask says an example can be looked at before or after the save, so a draft that only adds or changes looks lands as the next version.
  // Why a new version and not an edit in place: a saved version's sha256 names its exact bytes, and a copy is matched to it; editing it would break that.
  // The version carries no entry in "changes", like a summary-only version, and What changed lists the looks (render.ts). The draft has to differ from the saved version somewhere.
  const lookOnly = !d.changed.length && !d.added.length && !d.removed.length && !d.other_parts_changed.length && !same(plain(draft), plain(prev.content));
  if (lookOnly) return { ok: true, rec: { version: prev.version + 1, content: draft, changes: [], left_out: prev.left_out, left_intact: null }, watch: [], kept_now: [], looks: lookAsks(draft, w, prev) };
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
    // III.C.2: a source may carry "reads_as", the agent's answer on what it shows for this change.
    const sources = (Array.isArray(e.sources) ? e.sources : []).map((s: unknown, j: number) => {
      const r = c.ref(w, s, `${at}.sources[${j}]`);
      const ra = str(((s ?? {}) as Record<string, unknown>).reads_as);
      // III.C.2: "looked" on a source is the writer's answer on whether the passage shows the move it is cited for. Kept as given. A save's body is not carried onto
      // a later sentence, so unlike the summary look it needs no "against".
      const lk = readLook(((s ?? {}) as Record<string, unknown>).looked);
      const looked = lk ? { answer: lk.answer, note: lk.note } : null;
      return r ? { ...r, ...(ra ? { reads_as: ra } : {}), ...(looked ? { looked } : {}) } : r;
    }).filter((s): s is NonNullable<typeof s> => !!s);
    c.need(sources.length > 0, `${at}: "sources" quotes the pieces that show the change.`);
    // III.C.3: "touch_looks" answers how the change touches an avoid item the workshop set beside the writer's own line. Kept as given.
    const touchLooks = (Array.isArray(e.touch_looks) ? e.touch_looks : []).flatMap((t: unknown) => {
      const r = (t ?? {}) as Record<string, unknown>;
      const lk = readLook(r);
      return typeof r.avoid_id === "string" && lk ? [{ avoid_id: r.avoid_id, answer: lk.answer, note: lk.note }] : [];
    });
    // Round four: answers on the other meetings a change can have. Kept as given when the meeting applies at this save (see the checks below); optional.
    const lookOf = (v: unknown) => { const lk = readLook(v); return lk ? { answer: lk.answer, note: lk.note } : undefined; };
    const [acrossLooked, whyLooked, staysLooked, lineLooked] = [lookOf(e.across_looked), lookOf(e.why_looked), lookOf(e.stays_looked), lookOf(e.line_looked)];
    const target = String(e.target ?? "");
    const part = draft.moves.some((m) => m.id === target) || prev.content.moves.some((m) => m.id === target) ? "move" : "avoid";
    return { target, part, action: action as Change["action"], why: action === "watch" ? str(e.why) ?? "" : c.text(e.why, at, '"why" says why the change was made.'), kind: (kind || "growth") as Change["kind"], sources, across: across as Change["across"], across_line: action === "watch" ? str(e.across_line) ?? "" : c.text(e.across_line, at, '"across_line" says how the pieces together show the change.'), drift_id: str(e.drift_id), ...(touchLooks.length ? { touch_looks: touchLooks } : {}), ...(acrossLooked ? { across_looked: acrossLooked } : {}), ...(whyLooked ? { why_looked: whyLooked } : {}), ...(staysLooked ? { stays_looked: staysLooked } : {}), ...(lineLooked ? { line_looked: lineLooked } : {}) };
  });
  if (c.missed.length) return { ok: false, status: 400, message: "Nothing was saved.", missed: c.missed };

  const want = (id: string, acts: string[]) => changes.find((x) => x.target === id && acts.includes(x.action));
  const { moves, avoid } = d.raw;
  const unlisted = [
    ...[...moves.changed, ...avoid.changed].filter((id) => !want(id, ["revise", "watch"])).map((id) => `${id} changed (revise)`),
    ...[...moves.added, ...avoid.added].filter((id) => !want(id, ["add", "watch"])).map((id) => `${id} is new (add)`),
    ...[...moves.removed, ...avoid.removed].filter((id) => !want(id, ["remove", "watch"])).map((id) => `${id} was removed (remove)`),
  ];
  const touched = new Set([...moves.changed, ...moves.added, ...moves.removed, ...avoid.changed, ...avoid.added, ...avoid.removed]);
  const stray = changes.filter((x) => !touched.has(x.target)).map((x) => `${x.target} reads the same as in version ${prev.version}`);
  if (unlisted.length || stray.length)
    return { ok: false, status: 400, message: `Nothing was saved. Each move or avoid item that differs from version ${prev.version} takes one entry in "changes", and only those. The rest stays as it was.`, missed: [...unlisted.map((u) => `Not in changes: ${u}.`), ...stray.map((s) => `In changes, but ${s}.`)] };

  const asks: { target: string; ask: string }[] = [];
  const source_looks: SourceLook[] = [];
  const passage_looks: PassageLook[] = [];
  const touch_looks: TouchLookAsk[] = [];
  for (const x of changes) {
    if (x.action === "watch") {
      if (!x.drift_id || !driftExists(x.drift_id)) asks.push({ target: x.target, ask: 'A watch is kept on a drift check: name its "drift_id".' });
      continue;
    }
    // III.B.1: a removal rests on two or more pieces too; a one-off removal gets the same ask, with the watch route.
    const pieces = new Set(x.sources.map((s) => s.try_id)).size;
    const drift = !!x.drift_id && recurringOn(x.drift_id, x.target);
    if (x.across === "recurring" && pieces < 2 && !drift) asks.push({ target: x.target, ask: `${x.target}: "recurring" needs sources from two or more pieces, or a recurring reading on this drift check. ${Q.ONE_PIECE_ASK}` });
    else if (x.across === "isolated" || (pieces < 2 && !drift)) asks.push({ target: x.target, ask: `${x.target}: ${Q.ONE_PIECE_ASK} To watch, send this entry with "action": "watch" and a "drift_id"; the file keeps ${x.target} as in version ${prev.version}.` });
  }
  // III.C.2: each source should show the change in a piece written since the version being revised. A quote already on file for the item,
  // from the other side (a habit's passage for a move, a move's passage for a habit), or from an older piece is named: asked about, and printed in the file.
  // Round four: every ask for one change is also collected here, by target, and gathered into one block after the checks (ChangeLook). The per-item arrays stay,
  // so an agent can answer one item without the others.
  const qs = new Map<string, { kind: string; ask: string }[]>();
  const ask = (target: string, kind: string, text: string) => qs.set(target, [...(qs.get(target) ?? []), { kind, ask: text }]);
  const textOf = (id: string) => w.tries.get(id)?.text;
  const older = (tid: string) => { const t = w.tries.get(tid); return !!t && (prevAt ? t.created_at < prevAt : t.created_at.slice(0, 10) < prev.revised_on); };
  const habitsAll = [...prev.content.avoid.flatMap((a) => habitSide(w, prev.content, a.id)), ...w.sources.habits.flatMap((x) => x.instances.map((i) => ({ try_id: i.try_id, quote: i.quote })))];
  const movesAll = prev.content.moves.flatMap((m) => moveSide(w, prev.content, m.id));
  const claimInst = (ids: string[]) => ids.flatMap((id) => (w.sources.byId.get(id)?.instances ?? []).map((i) => ({ try_id: i.try_id, quote: i.quote })));
  for (const x of changes.filter((y) => y.action !== "watch")) {
    const inPrev = x.part === "move" ? prev.content.moves.some((m) => m.id === x.target) : prev.content.avoid.some((a) => a.id === x.target);
    const item = x.part === "move" ? draft.moves.find((m) => m.id === x.target) : draft.avoid.find((a) => a.id === x.target);
    const own = inPrev ? (x.part === "move" ? moveSide(w, prev.content, x.target) : habitSide(w, prev.content, x.target)) : claimInst(item?.claim_ids ?? []);
    const other = x.part === "move" ? habitsAll : movesAll;
    // Every source is named for what the workshop knows of it, whether or not the writer answered: older than the version, already on file for the
    // item, or from the other side. The file prints that beside the source ("Noted"), and a source the writer has not read gets an ask. Nothing holds:
    // a source that is also the writer's own choice is still the writer's to make, and a refusal here taught writers to attach a "reads_as" for the check.
    for (const s of x.sources) {
      const reasons: string[] = [];
      if (older(s.try_id)) reasons.push(`from a piece written before version ${prev.version}`);
      if (own.some((q) => overlaps(s, q, textOf))) reasons.push(`already on file for ${x.target}`);
      if (other.some((q) => overlaps(s, q, textOf))) reasons.push(x.part === "move" ? "an old habit's passage" : "a move's passage");
      if (reasons.length) s.noted = reasons;
      if (reasons.length && !s.reads_as) { const t = Q.sourceAsk(x.target, s.quote, reasons, s.try_id, x.why); source_looks.push({ target: x.target, source: { try_id: s.try_id, quote: s.quote, piece: s.piece }, reasons, ask: t }); ask(x.target, "source", t); }
    }
    // III.C.2: each cited passage is also set beside the sentence it is cited for (the move as revised, or the avoid item's habit), and the writer is asked whether
    // the passage shows it. A removal has no sentence to set beside. The quote is checked word for word elsewhere; whether it shows the move is the writer's to look at,
    // so this is an ask: any answer is kept, none is needed, and nothing holds. The file prints the writer's answer beside the source.
    // Round four, removal: a removal's sentence is the one the item had in the last version (it is gone from the draft), and the passages cited for the removal are
    // set beside it, asking whether they show why it goes. The same ask, the same optional answer on each source; nothing holds.
    const removed = x.action === "remove";
    const target_text = removed ? (x.part === "move" ? prev.content.moves.find((m) => m.id === x.target)?.sentence : prev.content.avoid.find((a) => a.id === x.target)?.habit) : x.part === "move" ? draft.moves.find((m) => m.id === x.target)?.sentence : draft.avoid.find((a) => a.id === x.target)?.habit;
    const what = x.part === "move" ? "move" : "avoid item";
    if (target_text) {
      const open = x.sources.filter((s) => { const a = s.looked?.answer || null; return !(a === "shows" || (a === "not quite" && s.looked?.note)); });
      for (const s of open) {
        const a = s.looked?.answer || null;
        passage_looks.push({ target: x.target, part: x.part, ...(removed ? { removed: true } : {}), text: target_text, source: { try_id: s.try_id, quote: s.quote, piece: s.piece }, answer: a, ask: Q.passageAsk({ target: x.target, what, text: target_text, quote: s.quote, piece: s.piece, reads_as: s.reads_as, answer: a, hasNote: !!s.looked?.note, removed }) });
      }
      if (open.length) ask(x.target, "passages", Q.passagesQuestion({ what, removed, n: x.sources.length }));
    }
    // Round four, recurring beside its sources: the writer answered "not quite" on every cited passage and the change still saves as recurring. The writer's own two
    // statements are set beside each other and the writer is asked what carries the change across pieces. The code does not decide which statement is true: the change
    // still saves as recurring, the answer ("across_looked") is optional and printed under the across line as the writer's, and nothing holds.
    const allNot = x.across === "recurring" && x.sources.length > 0 && x.sources.every((s) => s.looked?.answer === "not quite");
    if (allNot && !(x.across_looked && (x.across_looked.answer || x.across_looked.note))) ask(x.target, "recurring", Q.recurringAsk({ target: x.target, across_line: x.across_line }));
    if (!allNot) delete x.across_looked;
    // Round four, a thin reason: when "why" holds fewer than CLEAR_LINE_WORDS real words (the same line the example points_to uses), the line is set beside the
    // sentence and the cited passages and the writer is asked to say it. The line is only the point at which the ask opens: no word floor, nothing holds, and the
    // writer's answer ("why_looked") or a longer "why" both close it.
    const thin = realWords(x.why).length < CLEAR_LINE_WORDS;
    if (thin && !(x.why_looked && (x.why_looked.answer || x.why_looked.note))) ask(x.target, "why", Q.whyAsk({ target: x.target, why: x.why, what, text: target_text ?? null, removed }));
    if (!thin) delete x.why_looked;
    // Round five, a thin across line: "across_line" is where the writer says how the pieces together show the change, and an "x" there saved with nothing beside it while a
    // thin "why" had a look. Same line, same shape: under CLEAR_LINE_WORDS real words opens an ask that sets the line beside the cited passages and the reason, in this change's
    // block. No word floor and no hold; the writer's answer ("line_looked") or a longer "across_line" closes it, and the file prints the answer under the across line.
    const thinLine = realWords(x.across_line).length < CLEAR_LINE_WORDS;
    if (thinLine && !(x.line_looked && (x.line_looked.answer || x.line_looked.note))) ask(x.target, "across_line", Q.acrossLineAsk({ target: x.target, line: x.across_line, why: x.why, across: x.across, pieces: new Set(x.sources.map((s) => s.try_id)).size }));
    if (!thinLine) delete x.line_looked;
    // III.C.2: a source answered with a "reads_as" still counts toward the two pieces above, and the code cannot tell whether the reading is true.
    // So the count is shown, not changed: how many of the change's pieces were written since the version, printed in the file when some were not.
    const of = new Set(x.sources.map((s) => s.try_id)).size;
    const since = new Set(x.sources.filter((s) => !older(s.try_id)).map((s) => s.try_id)).size;
    x.pieces = { since, of };
    if (x.across === "recurring" && of >= 2 && since < 2) { const t = Q.countAsk(x.target, of, since, prev.version); source_looks.push({ target: x.target, ask: t }); ask(x.target, "count", t); }
  }
  if (asks.length) return { ok: false, status: 409, message: "Nothing was saved.", asks };

  // III.B.2: each example on a revised or added move is from the change's pieces, shows no old habit, and is not carried over unchanged
  // onto a new sentence, unless a qualifier says what it shows. An example whose points_to says too little is rewritten.
  const exFlags = exampleFlags(draft, w, prev);
  const exItems: string[] = [];
  for (const x of changes.filter((y) => y.part === "move" && (y.action === "revise" || y.action === "add"))) {
    const m = draft.moves.find((y) => y.id === x.target);
    if (!m) continue;
    const pm = prev.content.moves.find((y) => y.id === m.id);
    const pieces = new Set(x.sources.map((y) => y.try_id));
    m.examples.forEach((e, i) => {
      const carried = !!pm?.examples.some((y) => y.try_id === e.try_id && y.quote === e.quote);
      const lines = (exFlags.find((f) => f.move_id === m.id && f.example === i)?.flags ?? []).filter((f) => f.startsWith("This passage also shows the habit") || f === Q.carriedAsk(prev.version));
      if (!carried && !pieces.has(e.try_id)) lines.push(Q.NOT_SOURCE_FLAG);
      if (lines.length && !qualifierReads(e.qualifier)) exItems.push(`${m.id} example ${i} "${e.quote}": ${lines.join(" ")}`);
      const n = realWords(e.points_to).length;
      if (n < CLEAR_LINE_WORDS) exItems.push(`${m.id} example ${i}: "points_to" holds ${n} real word${n === 1 ? "" : "s"}; say what in the passage shows the move.`);
    });
  }
  if (exItems.length) return { ok: false, status: 409, message: "Nothing was saved.", ask: Q.revisionExampleAsk(exItems) };

  // III.C.3: the rationale is shown, not scored. Each change is set beside its sources, the avoid items its example or sources carry a habit's passage for,
  // and what stays; an avoid item the change touches that left_intact does not name, or no kept item named at all, gets an ask. Nothing holds on how long
  // or how plain a reason is: the code cannot read whether a reason is true, and a floor taught writers to write for it. What still holds: an empty left_intact
  // (a required part of a revision) and, above, an empty why or across_line. The file prints what the change touches, so a later reader sees it.
  const listed = changes.filter((x) => x.action !== "watch");
  const left_intact = str(body.left_intact);
  const rationale: RationaleLook[] = [];
  if (listed.length) {
    if (!left_intact) return { ok: false, status: 400, message: 'Nothing was saved. "left_intact" says which moves and avoid items stay as they are, and which avoid items the change touches and how.', missed: [Q.LEFT_INTACT_ASK] };
    const li = left_intact;
    const stays = [
      ...d.raw.moves.kept.map((id) => ({ id, text: prev.content.moves.find((m) => m.id === id)!.sentence, claims: prev.content.moves.find((m) => m.id === id)!.claim_ids })),
      ...draft.avoid.map((a) => ({ id: a.id, text: a.habit, claims: a.claim_ids })),
    ];
    const names = (x: { id: string; text: string; claims: string[] }, line = li) =>
      new RegExp(`\\b${x.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(line) || x.claims.some((id) => { const p = w.sources.byId.get(id)?.pattern; return !!p && line.toLowerCase().includes(p.toLowerCase()); }) || !!sharedRun(line, x.text);
    const avoidNow = [...draft.avoid, ...prev.content.avoid.filter((a) => !draft.avoid.some((b) => b.id === a.id))];
    for (const x of listed) {
      const item = x.part === "move" ? draft.moves.find((m) => m.id === x.target) : undefined;
      const mine = [...(item?.examples ?? []).map((e) => ({ try_id: e.try_id, quote: e.quote, as: "example" })), ...x.sources.map((s) => ({ try_id: s.try_id, quote: s.quote, as: "source" }))];
      const touched = new Set<string>(x.part === "avoid" ? [x.target] : []);
      // III.C.3: the passage that makes the change touch an avoid item is kept, so the ask can set it beside the writer's own line naming that item.
      const via = new Map<string, { quote: string; piece: string; as: string }>();
      for (const a of avoidNow) {
        const hit = mine.find((q) => habitSide(w, draft.avoid.some((b) => b.id === a.id) ? draft : prev.content, a.id).some((h) => overlaps(q, h, textOf)));
        if (hit) { touched.add(a.id); via.set(a.id, { quote: hit.quote, piece: w.tries.get(hit.try_id) ? pieceName(w.tries.get(hit.try_id)!) : "", as: hit.as }); }
      }
      const touches = [...touched].map((id) => {
        const a = avoidNow.find((y) => y.id === id);
        const it = a ? { id: a.id, text: a.habit, claims: a.claim_ids } : null;
        const inLi = it ? names(it) : true;
        return { avoid_id: id, habit: a?.habit ?? id, namedIn: inLi ? "left_intact" : it && names(it, x.across_line) ? "across_line" : null };
      });
      if (touched.size) x.touches = [...touched];
      // III.C.3: where the writer's own line (left_intact or across_line) names an avoid item and a passage of that item is also in the change's example or
      // sources, the line and the passage are set side by side and the writer is asked how the change touches it. The writer's answer rides on the change and
      // prints under Touches as the writer's. An ask only: any words answer it, none are needed, and nothing holds. An item the writer's lines do not name keeps
      // the earlier ask below.
      const given = (x.touch_looks ?? []).filter((t) => touched.has(t.avoid_id));
      if (given.length) x.touch_looks = given; else delete x.touch_looks;
      for (const t of touches) {
        const v = via.get(t.avoid_id);
        if (!t.namedIn || !v) continue;
        const g = given.find((y) => y.avoid_id === t.avoid_id);
        if (g && (g.answer || g.note)) continue;
        const line = t.namedIn === "left_intact" ? li : x.across_line;
        const t2 = Q.touchLookAsk({ target: x.target, avoid_id: t.avoid_id, habit: t.habit, from: t.namedIn, line, quote: v.quote, piece: v.piece, as: v.as });
        touch_looks.push({ target: x.target, avoid_id: t.avoid_id, habit: t.habit, named_in: t.namedIn, line, passage: v, answer: null, ask: t2 });
        ask(x.target, "touch", t2);
      }
      const unnamed = touches.filter((t) => !t.namedIn).map((t) => Q.touchAsk(x.target, t.avoid_id, t.habit, li));
      unnamed.forEach((t) => ask(x.target, "touch", t));
      // Round four, a left_intact line that names a move this version revises (for example "land stays exactly as written" while land is revised): the line is set
      // beside the revision, as the move read in the last version and as it reads now, and the writer is asked whether the line still holds. The code only sees that the
      // line names the move (its id, a claim's pattern, or a run of its words, as above); whether it still holds is the writer's to look at. Optional, nothing holds,
      // the answer ("stays_looked") prints under the change as the writer's. A revised move the line does not name has no such ask.
      // Round five: the same line is also set beside a removal (a move or an avoid item named as staying while this version removes it) and beside a revised avoid item.
      // What the line is set beside is what this version did to the item: the sentence it had and the one it has now, or that it is gone. The writer's answer is the same
      // "stays_looked". Still an ask only, and the same matching as above decides whether the line names the item.
      const wasItem = x.action === "revise" || x.action === "remove" ? (x.part === "move" ? prev.content.moves.find((m) => m.id === x.target) : prev.content.avoid.find((a) => a.id === x.target)) : undefined;
      const wasText = wasItem ? ("sentence" in wasItem ? wasItem.sentence : wasItem.habit) : "";
      const nowItem = x.action === "revise" ? (x.part === "move" ? item : draft.avoid.find((a) => a.id === x.target)) : undefined;
      const nowText = nowItem ? ("sentence" in nowItem ? nowItem.sentence : nowItem.habit) : null;
      if (wasItem && (x.action === "remove" || nowItem) && names({ id: x.target, text: wasText, claims: wasItem.claim_ids })) {
        if (!(x.stays_looked && (x.stays_looked.answer || x.stays_looked.note))) ask(x.target, "stays", Q.staysRevisedAsk({ target: x.target, li, was: wasText, now: nowText, what: x.part === "move" ? "move" : "avoid item", action: x.action }));
      } else delete x.stays_looked;
      rationale.push({ target: x.target, why: x.why, across_line: x.across_line, sources: x.sources.map((s) => ({ quote: s.quote, piece: s.piece })), touches: touches.map(({ avoid_id, habit }) => ({ avoid_id, habit })), asks: unnamed });
    }
    if (stays.length && !stays.some((s) => names(s))) rationale.push({ target: "left_intact", sources: [], touches: [], asks: [Q.staysAsk(stays.map((s) => s.id), li)] });
  }
  // Round four, the volume gray: every ask for one change, in one block. The sentence the change is about, its cited passages listed together once, then one numbered
  // question for each thing that applies. Six sources read as one look. Which questions open is unchanged; only the meeting is gathered.
  const change_looks: ChangeLook[] = changes.filter((x) => x.action !== "watch" && qs.get(x.target)?.length).map((x) => {
    const removed = x.action === "remove";
    const sentence = removed ? (x.part === "move" ? prev.content.moves.find((m) => m.id === x.target)?.sentence : prev.content.avoid.find((a) => a.id === x.target)?.habit) ?? null : (x.part === "move" ? draft.moves.find((m) => m.id === x.target)?.sentence : draft.avoid.find((a) => a.id === x.target)?.habit) ?? null;
    const passages = x.sources.map((s) => ({ try_id: s.try_id, quote: s.quote, piece: s.piece, ...(s.noted?.length ? { noted: s.noted } : {}), ...(s.reads_as ? { reads_as: s.reads_as } : {}), answer: s.looked?.answer || null }));
    const questions = qs.get(x.target)!;
    return { target: x.target, part: x.part, action: x.action, removed, sentence, passages, touches: (x.touches ?? []).map((id) => ({ avoid_id: id, habit: [...draft.avoid, ...prev.content.avoid].find((a) => a.id === id)?.habit ?? id })), questions, ask: Q.changeLookAsk({ target: x.target, action: x.action, what: x.part === "move" ? "move" : "avoid item", removed, version: prev.version, text: sentence, passages, questions: questions.map((q) => q.ask) }) };
  });
  // A watched change stays out of the file: the part keeps its version-n form.
  const content: Content = JSON.parse(JSON.stringify(draft));
  for (const x of changes.filter((y) => y.action === "watch")) {
    const key = x.part === "move" ? "moves" : "avoid";
    const before = (prev.content[key] as Item[]).find((i) => i.id === x.target);
    const list = content[key] as Item[];
    const at = list.findIndex((i) => i.id === x.target);
    if (before && at >= 0) list[at] = before;
    else if (!before && at >= 0) list.splice(at, 1);
    // III.B.1: a watched removal keeps the item where it stood.
    else if (before && at < 0) list.splice(Math.min((prev.content[key] as Item[]).findIndex((i) => i.id === x.target), list.length), 0, before);
  }
  const watch = changes.filter((x) => x.action === "watch").map((x) => ({ drift_id: x.drift_id!, change: x }));
  if (same(plain(content), plain(prev.content))) return { ok: true, rec: null, watch, kept_now: [] };
  // III.B.2: the invitation rides with the saved version. It holds nothing; the change's own sources are the passages offered on "not quite".
  const looks = lookAsks(content, w, prev, new Map(changes.map((x) => [x.target, x.sources])));
  return { ok: true, rec: { version: prev.version + 1, content, changes, left_out: prev.left_out, left_intact }, watch, kept_now, looks, source_looks, rationale, passage_looks, touch_looks, change_looks };
}
