// The draft check: plain lines on what the draft holds and where it may mislead. It describes; each call stays the agent's.
import { sentencesOf, wordsOf } from "../feedback/text.ts";
import { stem } from "../lookback/near.ts";
import { readLook, type Content, type SumReading, type World } from "./content.ts";
import { render, wordCount, type Format, type VersionRec } from "./render.ts";
import { findIn, overlaps, sharedRun } from "./match.ts";
import { shorthandIn } from "./shorthand.ts";
import { lookAsks, lookStale, moveChanged, settleSummaryLook } from "./looks.ts";
import * as Q from "./invites.ts";

export const TRIM_FROM_WORDS = 600;

// I.A.1: the length a reader meets is the file as it would be saved, in its own format,
// with the What changed history of every saved version, not the draft alone.
export interface Split {
  // What cutting each part from the draft would take off the file, in words; for moves and avoid items, each one too.
  parts: { part: string; words: number }[];
  items: { part: string; id: string; words: number }[];
  // What changed and the file's frame (front matter, headings, labels, version line): the agent cannot cut these in a draft.
  not_cuttable: number;
  biggest: string[];
}
const PARTS: { key: keyof Content; name: string }[] = [
  { key: "summary", name: "summary" },
  { key: "use_when", name: "when to use it" },
  { key: "steer_clear_when", name: "when to steer clear" },
  { key: "moves", name: "moves" },
  { key: "avoid", name: "steer away from" },
  { key: "pitfall_patterns", name: "pitfalls that pull together" },
  { key: "lookalikes", name: "lookalikes" },
  { key: "ambiguous", name: "ambiguous passages" },
];
// hist: every version up to and including the one the file would show, oldest first.
export function lengthSplit(skill: { name: string; format: string }, hist: VersionRec[]): { words: number; split: Split } {
  const fmt = skill.format as Format;
  const cur = hist[hist.length - 1];
  const words = wordCount(render(skill, hist, fmt));
  const without = (content: Content) => Math.max(0, words - wordCount(render(skill, [...hist.slice(0, -1), { ...cur, content }], fmt)));
  const c = cur.content;
  const parts = PARTS.map((p) => ({ part: p.name, words: (Array.isArray(c[p.key]) ? (c[p.key] as unknown[]).length : !!c[p.key]) ? without({ ...c, [p.key]: Array.isArray(c[p.key]) ? [] : "" }) : 0 })).filter((p) => p.words > 0);
  const items = [
    ...c.moves.map((m) => ({ part: "moves", id: m.id, words: without({ ...c, moves: c.moves.filter((x) => x.id !== m.id) }) })),
    ...c.avoid.map((a) => ({ part: "steer away from", id: a.id, words: without({ ...c, avoid: c.avoid.filter((x) => x.id !== a.id) }) })),
  ];
  const not_cuttable = Math.max(0, words - parts.reduce((n, p) => n + p.words, 0));
  const biggest = [...parts].sort((a, b) => b.words - a.words).slice(0, 3).map((p) => {
    const top = items.filter((i) => i.part === p.part).sort((a, b) => b.words - a.words)[0];
    return `${p.part} (${p.words} words${top ? `, most in ${top.id}, ${top.words}` : ""})`;
  });
  return { words, split: { parts, items, not_cuttable, biggest } };
}

export function fileCount(skill: { name: string; format: string }, h: VersionRec[], draft: Content, today: string): { words: number; counted: string; split: Split } {
  const next: VersionRec = { version: (h[h.length - 1]?.version ?? 0) + 1, revised_on: today, content: draft, changes: [], left_out: [], left_intact: null };
  const { words, split } = lengthSplit(skill, [...h, next]);
  const counted = `the file as it would be saved (${skill.format}): this draft as version ${next.version}${h.length ? `, with What changed for versions 1 to ${h.length}` : ""}. What you send in "changes" at save adds to it, and the save asks again if the file would pass ${TRIM_FROM_WORDS} words.`;
  return { words, counted, split };
}

// The save's own length check, on the file it would write, changes included (CANDY's 516-to-780 case).
// Past TRIM_FROM_WORDS, nothing saves until the draft is cut below it or the save carries "trim": what stays and what a reader needs it for.
export type TrimAtSave = { cut: { part: string; why: string }[]; kept: { part: string; needs: string }[] };
export function saveLengthGate(skill: { name: string; format: string }, hist: VersionRec[], raw: unknown):
  { ok: true; words: number; trim: TrimAtSave | null } | { ok: false; words: number; split: Split; ask: string; missed: string[] } {
  const { words, split } = lengthSplit(skill, hist);
  if (words <= TRIM_FROM_WORDS) return { ok: true, words, trim: null };
  const missed: string[] = [];
  const t = (raw ?? null) as Record<string, unknown> | null;
  const arr = (v: unknown) => (Array.isArray(v) ? v.map((x) => (x ?? {}) as Record<string, unknown>) : []);
  const txt = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  if (t) {
    const kept = arr(t.kept).map((e, i) => ({ part: txt(e.part), needs: txt(e.needs), i }));
    const cut = arr(t.cut).map((e, i) => ({ part: txt(e.part), why: txt(e.why), i }));
    if (!kept.length) missed.push('"trim.kept" names one or more parts that stay, each with "part" and "needs" (what a reader needs it for).');
    for (const k of kept) if (!k.part || !k.needs) missed.push(`trim.kept[${k.i}]: takes "part" and "needs".`);
    for (const k of cut) if (!k.part || !k.why) missed.push(`trim.cut[${k.i}]: takes "part" and "why".`);
    if (!missed.length) return { ok: true, words, trim: { cut: cut.map(({ part, why }) => ({ part, why })), kept: kept.map(({ part, needs }) => ({ part, needs })) } };
  }
  return { ok: false, words, split, ask: Q.trimAskSplit(words, words - split.not_cuttable, split.not_cuttable, split.biggest), missed };
}

// Substance, not length. A word counts when it is not a placeholder and holds two or more letters (or is "a" or "I").
export const PLACEHOLDERS = new Set(["stuff", "things", "thing", "x", "xx", "xxx", "tbd", "todo", "etc", "misc", "na", "n/a", "whatever", "something", "somewhere", "foo", "bar", "lorem", "ipsum", "placeholder", "blah"]);
export const realWords = (s: string) => wordsOf(s).filter((w) => !PLACEHOLDERS.has(w) && (w.length > 1 || w === "a" || w === "i"));
// A pair of fields (kind of work and its cue, or work and why) reads as clear when together they hold four or more real words and neither field is empty of them.
// A single line (a steer) reads as clear with two or more real words.
export const CLEAR_PAIR_WORDS = 4;
export const CLEAR_LINE_WORDS = 2;
function pairUnclear(a: string, b: string, names: [string, string]): string | null {
  const x = realWords(a).length;
  const y = realWords(b).length;
  if (!x) return `"${names[0]}" holds no real words${a.trim() ? ` ("${a.trim()}")` : ""}.`;
  if (!y) return `"${names[1]}" holds no real words${b.trim() ? ` ("${b.trim()}")` : ""}.`;
  if (x + y < CLEAR_PAIR_WORDS) return `"${names[0]}" and "${names[1]}" hold ${x + y} real words together; a reader needs at least ${CLEAR_PAIR_WORDS} to know when this applies.`;
  return null;
}
function lineUnclear(t: string, name: string): string | null {
  const n = realWords(t).length;
  return n < CLEAR_LINE_WORDS ? `"${name}" holds ${n} real word${n === 1 ? "" : "s"}${t.trim() ? ` ("${t.trim()}")` : ""}; a reader needs at least ${CLEAR_LINE_WORDS}.` : null;
}

// I.C.1: the pitfall interprets what the agent said; a pitfall made only of the said words restates it.
function pitfallCopies(said: string, pitfall: string): string | null {
  const p = realWords(pitfall);
  const sw = new Set(realWords(said));
  return p.length >= CLEAR_LINE_WORDS && p.every((w) => sw.has(w)) ? '"effect.as_pitfall" only repeats what you said; name the pitfall it makes in your writing.' : null;
}

// Every line the agent wrote into the file, with where it sits. Quotes from pieces and the claim's own words (effect.said) are left out.
export function agentLines(c: Content): { where: string; text: string }[] {
  return [
    { where: "summary", text: c.summary },
    ...c.use_when.flatMap((u, i) => [{ where: `use_when[${i}].work`, text: u.work }, { where: `use_when[${i}].cue`, text: u.cue }]),
    ...c.steer_clear_when.flatMap((u, i) => [{ where: `steer_clear_when[${i}].work`, text: u.work }, { where: `steer_clear_when[${i}].why`, text: u.why }]),
    ...c.moves.flatMap((m) => [{ where: `moves.${m.id}.sentence`, text: m.sentence }, ...m.examples.flatMap((e, i) => [{ where: `moves.${m.id}.examples[${i}].points_to`, text: e.points_to }, ...(e.qualifier ? [{ where: `moves.${m.id}.examples[${i}].qualifier`, text: e.qualifier }] : [])])]),
    ...c.avoid.flatMap((x) => [{ where: `avoid.${x.id}.habit`, text: x.habit }, { where: `avoid.${x.id}.as_pitfall`, text: x.effect.as_pitfall }, { where: `avoid.${x.id}.steer`, text: x.steer }]),
    ...c.pitfall_patterns.flatMap((p, i) => [{ where: `pitfall_patterns[${i}].how_they_pull`, text: p.how_they_pull }, { where: `pitfall_patterns[${i}].steer`, text: p.steer }]),
    ...c.lookalikes.map((l, i) => ({ where: `lookalikes[${i}].boundary`, text: l.boundary })),
    ...c.ambiguous.flatMap((a, i) => [{ where: `ambiguous[${i}].traced_to`, text: a.traced_to }, { where: `ambiguous[${i}].boundary`, text: a.boundary }]),
  ].filter((l) => !!l.text && !!l.text.trim());
}

// Each part a reader needs, read for substance: present, missing, or unclear (with the entries that read thin).
export function partsRead(c: Content, habitsClaimed: boolean) {
  const useThin = c.use_when.flatMap((u, i) => { const r = pairUnclear(u.work, u.cue, ["work", "cue"]); return r ? [{ part: "when_to_use", entry: `use_when[${i}]`, why: r }] : []; });
  const clearThin = c.steer_clear_when.flatMap((u, i) => { const r = pairUnclear(u.work, u.why, ["work", "why"]); return r ? [{ part: "when_to_steer_clear", entry: `steer_clear_when[${i}]`, why: r }] : []; });
  // I.C.1 and I.C.2: each avoid item is read with the same real-words rule: its name, what the agent said, the pitfall, the steer, and a passage that shows it.
  const steerThin = c.avoid.flatMap((x) => {
    const out: { part: string; entry: string; why: string }[] = [];
    const add = (r: string | null) => { if (r) out.push({ part: "steer_away_from", entry: `avoid.${x.id}`, why: r }); };
    add(lineUnclear(x.habit, "habit"));
    add(lineUnclear(x.effect.said, "effect.said"));
    add(lineUnclear(x.effect.as_pitfall, "effect.as_pitfall"));
    add(pitfallCopies(x.effect.said, x.effect.as_pitfall));
    add(lineUnclear(x.steer, "steer"));
    if (!x.shows_as.length) add('"shows_as" holds no passage; a reader needs to see how the habit appears in your writing.');
    return out;
  });
  const restThin = [
    ...c.pitfall_patterns.flatMap((p, i) => [lineUnclear(p.how_they_pull, "how_they_pull"), lineUnclear(p.steer, "steer")].filter((r): r is string => !!r).map((why) => ({ part: "pitfall_patterns", entry: `pitfall_patterns[${i}]`, why }))),
    ...c.lookalikes.flatMap((l, i) => { const r = lineUnclear(l.boundary, "boundary"); return r ? [{ part: "lookalikes", entry: `lookalikes[${i}]`, why: r }] : []; }),
    ...c.ambiguous.flatMap((a, i) => [lineUnclear(a.boundary, "boundary"), ...a.features.map((f, j) => lineUnclear(f, `features[${j}]`))].filter((r): r is string => !!r).map((why) => ({ part: "ambiguous", entry: `ambiguous[${i}]`, why }))),
  ];
  const pointsThin = c.moves.flatMap((m) => m.examples.flatMap((e, i) => { const r = lineUnclear(e.points_to, "points_to"); return r ? [{ part: "moves_with_examples", entry: `moves.${m.id}.examples[${i}]`, why: r }] : []; }));
  const st = (has: boolean, thin: unknown[], none = "missing") => (!has ? none : thin.length ? "unclear" : "present");
  const standalone = {
    when_to_use: st(c.use_when.length > 0, useThin),
    moves_with_examples: !c.moves.length ? "missing" : !c.moves.every((m) => m.examples.length) ? "a move has no example" : pointsThin.length ? "unclear" : "present",
    steer_away_from: st(c.avoid.length > 0, steerThin, habitsClaimed ? "missing" : "no old habit is claimed yet"),
    when_to_steer_clear: st(c.steer_clear_when.length > 0, clearThin),
  };
  return { standalone, unclear: [...useThin, ...pointsThin, ...steerThin, ...clearThin, ...restThin] };
}

// Workshop shorthand anywhere the agent wrote, with where it sits.
export function shorthandAll(c: Content): { where: string; words: string[] }[] {
  return agentLines(c).flatMap((l) => { const words = shorthandIn(l.text); return words.length ? [{ where: l.where, words }] : []; });
}

// I.C.1: the old habits the agent named (standing default claims) against the avoid items, the way audit reads chosen repeats against moves.
export function habitAudit(c: Content, w: World) {
  const cited = new Set(c.avoid.flatMap((x) => x.claim_ids));
  return {
    named: w.sources.habits.map((x) => ({ claim_id: x.id, pattern: x.pattern })),
    included: w.sources.habits.filter((x) => cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern, in_avoid: c.avoid.filter((a) => a.claim_ids.includes(x.id)).map((a) => a.id) })),
    missing: w.sources.habits.filter((x) => !cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern })),
  };
}

type Q2 = { try_id: string | null; quote: string };
const instOf = (w: World, ids: string[]): Q2[] => ids.flatMap((id) => (w.sources.byId.get(id)?.instances ?? []).map((i) => ({ try_id: i.try_id, quote: i.quote })));
// The move's side: its examples and its claims' instances. The habit's side: its shows_as and its claims' instances.
export const moveSide = (w: World, c: Content, id: string): Q2[] => { const m = c.moves.find((x) => x.id === id); return m ? [...m.examples, ...instOf(w, m.claim_ids)] : []; };
export const habitSide = (w: World, c: Content, id: string, withShows = true): Q2[] => { const a = c.avoid.find((x) => x.id === id); return a ? [...(withShows ? a.shows_as : []), ...instOf(w, a.claim_ids)] : []; };
// Word for word: one quote holds the other, in the same piece when both pieces are known.
const wordForWord = (a: Q2, b: Q2) => (!a.try_id || !b.try_id || a.try_id === b.try_id) && (a.quote.includes(b.quote) || b.quote.includes(a.quote));

export function audit(c: Content, w: World) {
  const chosen = w.sources.chosen;
  const cited = new Set(c.moves.flatMap((m) => m.claim_ids));
  const untraceable = c.moves.flatMap((m) => {
    const off = m.claim_ids.filter((id) => !chosen.some((x) => x.id === id));
    return !m.claim_ids.length ? [{ move_id: m.id, why: "names no claim" }] : off.length ? [{ move_id: m.id, why: `${off.join(", ")} ${off.length === 1 ? "is" : "are"} no longer a standing taste claim` }] : [];
  });
  return {
    chosen: chosen.map((x) => ({ claim_id: x.id, pattern: x.pattern })),
    included: chosen.filter((x) => cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern, in_moves: c.moves.filter((m) => m.claim_ids.includes(x.id)).map((m) => m.id) })),
    missing: chosen.filter((x) => !cited.has(x.id)).map((x) => ({ claim_id: x.id, pattern: x.pattern })),
    untraceable,
  };
}

// I.B.2: a move says what the writing does. A list of short pieces where fewer than half hold a subject, helper, or acting word names labels only.
// Words that are also common nouns in craft talk (end, close, rest, set, cut, turn, hold, use) stay out of the list, so "short close" reads as a label.
const STATES_ACT = new Set(("i my me we our you your it its they he she is are was were be been am do does did can could will would let lets may might has have had " +
  "open opens closes keep keeps put puts start starts stop stops write writes say says stay stays leave leaves give gives skip skips land lands choose chooses come comes go goes " +
  "make makes take takes follow follows finish finishes carry carries settle settles lean leans add adds reach reaches").split(" "));
export function labelList(s: string): string[] | null {
  const parts = s.split(/[,;\/\n\u2022]|\s+and\s+|\s+&\s+|\s\+\s/i).map((p) => p.replace(/^[\s"'\u201c(]+|[\s"'\u201d).!?]+$/g, "")).filter(Boolean);
  if (parts.length < 2) return null;
  if (parts.some((p) => wordsOf(p).length > 4 || wordsOf(p).length < 1)) return null;
  const acting = parts.filter((p) => wordsOf(p).some((w) => STATES_ACT.has(w))).length;
  return acting * 2 < parts.length ? parts : null;
}
export function sentenceShape(s: string): string[] {
  const out: string[] = [];
  if (!/[.!?]["'\u201d\u2019)]*$/.test(s.trim())) out.push("It does not end as a sentence.");
  if (wordsOf(s).length < 5) out.push("It holds fewer than five words.");
  const colon = /^[^.!?:]{1,40}:\s*\S/.test(s.trim()) && wordsOf(s.split(":")[0]).length <= 4;
  if (colon) out.push('It reads as a label ("Label: ..."); a move states what the writing does.');
  const labels = colon ? null : labelList(s);
  if (labels) out.push(Q.listShapeFlag(labels));
  const real = realWords(s).length;
  if (wordsOf(s).length >= 5 && real < 4) out.push(Q.thinShapeFlag(real));
  return out;
}

// A move the agent kept as written, sent with a save: the sentence and claims it stood on then. A kept move is not asked about again until its sentence or claims change.
export interface KeptMove { move_id: string; sentence: string; claim_ids: string[]; why: string }
const keptKey = (id: string, sentence: string, claims: string[]) => `${id}|${sentence}|${[...claims].sort().join(",")}`;
export function moveReads(c: Content, kept: KeptMove[] = []) {
  const keptKeys = new Set(kept.map((k) => keptKey(k.move_id, k.sentence, k.claim_ids)));
  const isKept = (m: Content["moves"][number]) => keptKeys.has(keptKey(m.id, m.sentence, m.claim_ids));
  const moves = c.moves.map((m) => ({
    id: m.id,
    shape: sentenceShape(m.sentence),
    overlaps: c.moves.filter((o) => o.id !== m.id && (o.claim_ids.some((id) => m.claim_ids.includes(id)) || shareMost(o.sentence, m.sentence))).map((o) => ({ with: o.id, line: Q.SAME_THING })),
    kept: isKept(m),
  }));
  const byId = new Map(c.moves.map((m) => [m.id, m]));
  const keptId = new Set(moves.filter((m) => m.kept).map((m) => m.id));
  const shapeOpen = moves.filter((m) => m.shape.length && !m.kept);
  // A pair is asked once, and a kept entry on either move answers it.
  const pairsOpen = moves.flatMap((m) => m.overlaps.filter((o) => o.with > m.id && !keptId.has(m.id) && !keptId.has(o.with)).map((o) => [m.id, o.with] as [string, string]));
  return { moves, shapeOpen, pairsOpen, ask: moveAsk(shapeOpen, pairsOpen, byId) };
}
function moveAsk(shapeOpen: { id: string; shape: string[] }[], pairsOpen: [string, string][], byId: Map<string, Content["moves"][number]>): string | null {
  if (shapeOpen.length) return Q.shapeAsk(shapeOpen.map((m) => `${m.id} "${byId.get(m.id)!.sentence}": ${m.shape.join(" ")}`));
  if (pairsOpen.length) return Q.overlapAsk(pairsOpen.map(([a, b]) => `${a} "${byId.get(a)!.sentence}" and ${b} "${byId.get(b)!.sentence}"`));
  return null;
}

const stems = (s: string) => new Set(wordsOf(s).map(stem));
function shareMost(a: string, b: string): boolean {
  const x = stems(a);
  const y = stems(b);
  const inter = [...x].filter((s) => y.has(s)).length;
  return inter / Math.max(1, Math.min(x.size, y.size)) >= 0.7;
}

// I.B.3: each example against the old habits' passages, the pattern's instances (the piece, then the wording in it), and the move's earlier sentence.
export function exampleFlags(c: Content, w: World, prev: VersionRec | null) {
  const textOf = (id: string) => w.tries.get(id)?.text;
  const habitQuotes = [
    ...w.sources.habits.flatMap((h) => h.instances.map((i) => ({ name: h.pattern, try_id: i.try_id, quote: i.quote }))),
    ...c.avoid.flatMap((x) => x.shows_as.map((s) => ({ name: x.habit, try_id: s.try_id, quote: s.quote }))),
  ];
  const prevMoves = new Map((prev?.content.moves ?? []).map((m) => [m.id, m]));
  return c.moves.flatMap((m) => m.examples.map((e, i) => {
    const flags: string[] = [];
    for (const h of habitQuotes) if (overlaps(e, h, textOf) && !flags.includes(Q.habitFlag(h.name))) flags.push(Q.habitFlag(h.name));
    const inst = m.claim_ids.flatMap((id) => w.sources.byId.get(id)?.instances ?? []);
    const pmNow = prevMoves.get(m.id);
    // III.B.2: in a revision, an example on a changed or new move from a piece written since the version being revised is new practice.
    // Its claim instances are older than it, so the instance flags do not apply; the save checks it against the change's sources.
    // Where this check stops, on purpose: for new practice it reads the piece (its date, and that it sits on a changed move), not whether the quote's own words show the move.
    // The other example checks match wording against the pattern's earlier instances. New practice is newer than all of them, so there is nothing to match.
    // What is left is reading for meaning. A word count or overlap here would be a gate an agent can game, so the agent's points_to carries that reading
    // (a thin one holds the save) and a reader judges it. Validate means recognize honestly (Decider note, Dec 2, 2026). QUIRKS keeps this gray named.
    const newPractice = !!prev && moveChanged(pmNow, m) && (w.tries.get(e.try_id)?.created_at.slice(0, 10) ?? "") >= prev.revised_on && !(pmNow?.examples.some((x) => x.try_id === e.try_id && x.quote === e.quote));
    if (!newPractice && !inst.some((x) => x.try_id === e.try_id)) flags.push(Q.OUTSIDE_FLAG);
    // The piece is an instance's piece; the example still carries that instance's wording, or it does not show the pattern there.
    else if (!newPractice && !inst.some((x) => (!x.try_id || x.try_id === e.try_id) && overlaps(e, { try_id: x.try_id, quote: x.quote }, textOf))) flags.push(Q.NOT_INSTANCE_FLAG);
    const pm = prevMoves.get(m.id);
    if (prev && pm && pm.sentence !== m.sentence && pm.examples.some((x) => x.try_id === e.try_id && x.quote === e.quote)) flags.push(Q.carriedAsk(prev.version));
    return { move_id: m.id, example: i, quote: e.quote, try_id: e.try_id, flags, qualifier: e.qualifier };
  }));
}
// A qualifier answers a flag when it says, in four or more real words, what the passage shows.
export const qualifierReads = (q: string | null | undefined) => !!q && realWords(q).length >= CLEAR_PAIR_WORDS;
// The flags that hold a save: the example is not from the pattern's instances. Replace it or qualify it.
export const holdsSave = (f: string) => f === Q.OUTSIDE_FLAG || f === Q.NOT_INSTANCE_FLAG;

export function draftCheck(c: Content, w: World, prev: VersionRec | null, count: number | { words: number; counted: string; split?: Split }, kept: KeptMove[] = [], sums: unknown[] = []) {
  const words: { words: number; counted: string; split?: Split } = typeof count === "number" ? { words: count, counted: "the draft as given" } : count;
  const textOf = (id: string) => w.tries.get(id)?.text;
  const a = audit(c, w);
  const { standalone, unclear } = partsRead(c, w.sources.habits.length > 0);
  const shorthand = shorthandAll(c);
  const { moves, ask: moveAskLine } = moveReads(c, kept);
  const habitQuotes = [
    ...w.sources.habits.flatMap((h) => h.instances.map((i) => ({ name: h.pattern, try_id: i.try_id, quote: i.quote }))),
    ...c.avoid.flatMap((x) => x.shows_as.map((s) => ({ name: x.habit, try_id: s.try_id, quote: s.quote }))),
  ];
  const examples = exampleFlags(c, w, prev);
  const hAudit = habitAudit(c, w);
  // I.C.2: pieces each habit shows in, from its passages and its claims' instances.
  const piecesOf = (x: (typeof c.avoid)[number]) => new Set(habitSide(w, c, x.id).map((q) => q.try_id).filter((t): t is string => !!t));
  const allMoveSide = c.moves.flatMap((m) => moveSide(w, c, m.id).map((q) => ({ ...q, move: m.id }))).concat(w.sources.chosen.flatMap((cl) => cl.instances.map((i) => ({ try_id: i.try_id, quote: i.quote, move: cl.pattern }))));
  const avoid = c.avoid.map((x) => {
    const mine = piecesOf(x);
    const own = habitSide(w, c, x.id, false);
    const shows_as = x.shows_as.map((r, i) => {
      const flags: string[] = [];
      const onHabit = own.some((h) => overlaps(r, h, textOf));
      const onMove = allMoveSide.find((m) => overlaps(r, m, textOf));
      if (!onHabit && onMove) flags.push(Q.moveInstanceFlag(onMove.move));
      else if (!onHabit) flags.push(Q.OUTSIDE_HABIT_FLAG);
      return { index: i, quote: r.quote, try_id: r.try_id, flags };
    });
    return {
      id: x.id,
      claims: x.claim_ids.map((id) => ({ claim_id: id, pattern: w.sources.byId.get(id)?.pattern ?? null, kind: w.sources.byId.get(id)?.kind ?? null })),
      shows_as,
      shares_pieces_with: c.avoid.filter((o) => o.id !== x.id && [...piecesOf(o)].some((t) => mine.has(t))).map((o) => o.id),
    };
  });
  const pitfall_candidates = avoid.flatMap((x) => x.shares_pieces_with.filter((o) => o > x.id).filter((o) => !c.pitfall_patterns.some((p) => p.avoid_ids.includes(x.id) && p.avoid_ids.includes(o))).map((o) => ({ avoid_ids: [x.id, o], line: Q.pitfallCandidateLine(x.id, o) })));
  // I.C.3: each lookalike quote sits on its own side; a swapped pair is named.
  const lookalike_sides = c.lookalikes.map((l, i) => {
    const ms = moveSide(w, c, l.move_id);
    const hs = habitSide(w, c, l.avoid_id);
    const mOnM = ms.some((q) => overlaps(l.move_quote, q, textOf));
    const mOnH = hs.some((q) => overlaps(l.move_quote, q, textOf));
    const hOnH = hs.some((q) => overlaps(l.habit_quote, q, textOf));
    const hOnM = ms.some((q) => overlaps(l.habit_quote, q, textOf));
    const swapped = !mOnM && mOnH && !hOnH && hOnM;
    const flags = swapped ? [Q.swapFlag(l.move_quote.quote, l.habit_quote.quote)] : [...(!mOnM ? [Q.sideFlag("move_quote", l.move_quote.quote, mOnH)] : []), ...(!hOnH ? [Q.sideFlag("habit_quote", l.habit_quote.quote, hOnM)] : [])];
    return { index: i, move_id: l.move_id, avoid_id: l.avoid_id, swapped, flags };
  });
  // I.C.3: an ambiguous passage that holds one side's instance word for word, and none of the other's, is named when traced the other way.
  const ambiguous_traces = c.ambiguous.map((a, i) => {
    const toMove = c.moves.some((m) => m.id === a.traced_to);
    const habitHit = c.avoid.map((x) => ({ x, q: habitSide(w, c, x.id).find((q) => wordForWord(a.passage, q)) })).find((h) => h.q);
    const moveHit = c.moves.map((m) => ({ m, q: moveSide(w, c, m.id).find((q) => wordForWord(a.passage, q)) })).find((h) => h.q);
    const flags: string[] = [];
    if (toMove && habitHit && !moveHit) flags.push(Q.ambiguousFlag(habitHit.q!.quote, `the habit ${habitHit.x.id}`, `the move ${a.traced_to}`));
    if (!toMove && moveHit && !habitHit) flags.push(Q.ambiguousFlag(moveHit.q!.quote, `the move ${moveHit.m.id}`, `the habit ${a.traced_to}`));
    return { index: i, traced_to: a.traced_to, flags };
  });
  const lookalike_candidates = c.moves.flatMap((m) => c.avoid.flatMap((x) => {
    const hq = [...x.shows_as, ...x.claim_ids.flatMap((id) => (w.sources.byId.get(id)?.instances ?? []).map((i) => ({ try_id: i.try_id ?? "", quote: i.quote })))];
    const shared = m.examples.flatMap((e) => hq.flatMap((h) => {
      const run = sharedRun(e.quote, h.quote);
      return e.try_id === h.try_id || run ? [{ try_id: e.try_id === h.try_id ? e.try_id : null, words: run }] : [];
    }));
    if (!shared.length) return [];
    const piece = shared.find((s) => s.try_id)?.try_id;
    return [{ move_id: m.id, avoid_id: x.id, shared, answered: c.lookalikes.some((l) => l.move_id === m.id && l.avoid_id === x.id), ask: Q.lookalikeAsk(piece ? `try ${piece}` : `the wording "${shared[0].words}"`) }];
  }));
  const summary = {
    shorthand: shorthandIn(c.summary),
    habit_wording: habitQuotes.filter((h) => c.summary && findIn(c.summary, h.quote).length).map((h) => `The summary holds "${h.quote}", wording from the habit ${h.name}.`),
    // II.C.2: the summary read for substance, and for wording from a repeat the agent did not choose.
    words: realWords(c.summary).length,
    unchosen_wording: summaryWording(c, w).filter((x) => x.kind === "unchosen").map((x) => Q.summaryWordingFlag(x.quote, x.from)),
  };
  // II.C.2: the summary beside what it traces. Its asks name gaps and hold nothing, so they come after the save line in next, never in place of it.
  const summary_look = summaryLook(c, w, summaryReadingIn(c, undefined, sums).reading);
  // II.C.2: a phrase traced to a move this revision removes or rewrites, set beside the moves now. An ask beside the save line; it holds nothing.
  const summary_phrase_look = summaryPhraseLook(c, prev, sums, undefined);
  const seen = new Map<string, { sentence: string; where: string[] }>();
  for (const l of agentLines(c)) for (const x of sentencesOf(l.text)) {
    const k = x.text.trim().toLowerCase().replace(/\s+/g, " ");
    if (!k) continue;
    const e = seen.get(k) ?? { sentence: x.text.trim(), where: [] };
    e.where.push(l.where);
    seen.set(k, e);
  }
  const repeated = [...seen.values()].filter((e) => e.where.length > 1).map((e) => ({ sentence: e.sentence, times: e.where.length, where: e.where }));
  const length = { words: words.words, counted: words.counted, ...(words.split ? { split: words.split } : {}), repeated, parts_a_reader_needs: ["moves with examples", "when to use it", "what to steer away from"] };

  const flagged = examples.filter((e) => e.flags.length && !qualifierReads(e.qualifier));
  // III.B.2: the invitation. It names open looks in the reply and never changes what holds the save.
  const looks = lookAsks(c, w, prev);
  let next: string;
  if (a.missing.length) next = Q.missingAsk(a.missing.map((m) => `${m.pattern} (${m.claim_id})`));
  else if (flagged.length) next = Q.flaggedAsk(flagged.map((e) => `${e.move_id} example ${e.example}`));
  else if (hAudit.missing.length) next = Q.habitMissingAsk(hAudit.missing.map((m) => `${m.pattern} (${m.claim_id})`));
  else if (avoid.some((x) => x.shows_as.some((r) => r.flags.length))) next = Q.showsAsAsk(avoid.flatMap((x) => x.shows_as.filter((r) => r.flags.length).map((r) => `avoid.${x.id} shows_as[${r.index}] "${r.quote}": ${r.flags.join(" ")}`)));
  else if (lookalike_sides.some((l) => l.flags.length)) next = Q.lookalikeSideAsk(lookalike_sides.filter((l) => l.flags.length).map((l) => `lookalikes[${l.index}]: ${l.flags.join(" ")}`));
  else if (ambiguous_traces.some((a) => a.flags.length)) next = ambiguous_traces.find((a) => a.flags.length)!.flags[0];
  // Each lookalike pair stays open until that pair is answered; one answered pair does not quiet the others.
  else if (lookalike_candidates.some((l) => !l.answered)) next = lookalike_candidates.find((l) => !l.answered)!.ask;
  // I.B.2: a move that is not a plain sentence, or two that may say the same thing, come after the habit and lookalike asks and before the rest of the file.
  else if (moveAskLine) next = moveAskLine;
  else if (shorthand.length) next = Q.shorthandAsk(shorthand.map((x) => `${x.words.join(", ")} in ${x.where}`));
  // Missing parts come before the trim ask: a file can be long from history the agent cannot cut, and the parts a reader needs come first.
  else if (Object.values(standalone).includes("missing")) next = `Write the missing parts: ${Object.entries(standalone).filter(([, v]) => v === "missing").map(([k]) => k.replace(/_/g, " ")).join(", ")}.`;
  else if (words.words > TRIM_FROM_WORDS) next = words.split ? Q.trimAskSplit(words.words, words.words - words.split.not_cuttable, words.split.not_cuttable, words.split.biggest) : Q.trimAsk(words.words);
  else if (unclear.length) next = Q.unclearAsk(unclear.map((u) => `${u.entry}: ${u.why}`));
  else next = ["Save the draft as the next version: POST /voice-skills/:id/save.", ...(looks.length ? [Q.lookNext(looks.length)] : []), ...(summary_look.asks.length ? [Q.summaryNext(summary_look.asks.length)] : []), ...(summary_phrase_look ? [Q.summaryPhraseNext] : [])].join(" ");
  return { standalone, unclear, shorthand, audit: a, habit_audit: hAudit, moves, examples, looks, summary_look, ...(summary_phrase_look ? { summary_phrase_look } : {}), avoid, pitfall_candidates, lookalike_candidates, lookalike_sides, ambiguous_traces, summary, length, next };
}

// II.C.2: the summary opens the file. It names the chosen moves and when to use the voice, and implies no repeat the agent did not choose.
// An invitation, not a gate, in the spirit of the III.B.2 invitation. The workshop sets the summary beside the moves, the habits it steers from, and
// when to use the voice, shows which phrase the writer traced to each, and asks about any gap. A gap holds nothing. Why: the code cannot tell whether
// a phrase shows its move (a one-letter phrase can be traced to every move and passes any word test), so a floor here only teaches writing for the
// check. Reading the trace is the writer's, and the file prints the trace under the summary so a later reader sees it too.
// What still holds: an empty summary, and a "summary_reading" that does not match the draft (a phrase not in the summary as written, an id not in
// the draft, an unchosen entry with no why). Those guard the record's integrity, not its meaning.
export const SUMMARY_WORDS = 6;
const txt = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const idList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && !!x.trim()) : []);
export function readSummaryReading(raw: unknown): SumReading {
  const r = (raw ?? {}) as Record<string, unknown>;
  const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => (x ?? {}) as Record<string, unknown>) : []);
  return {
    traces: list(r.traces).map((e) => { const lk = readLook(e.looked); return { phrase: txt(e.phrase), move_ids: idList(e.move_ids), avoid_ids: idList(e.avoid_ids), use: e.use === true, ...(lk ? { looked: { answer: lk.answer, note: lk.note } } : {}) }; }),
    unchosen: list(r.unchosen).map((e) => ({ phrase: txt(e.phrase), why: txt(e.why) })),
  };
}
// Wording in the summary from an old habit's passages, or from a repeat claimed as neither taste nor default.
export function summaryWording(c: Content, w: World): { quote: string; from: string; kind: "habit" | "unchosen" }[] {
  if (!c.summary) return [];
  const habit = [
    ...w.sources.habits.flatMap((h) => h.instances.map((i) => ({ quote: i.quote, from: `the habit ${h.pattern}` }))),
    ...c.avoid.flatMap((x) => x.shows_as.map((q) => ({ quote: q.quote, from: `the habit ${x.habit.replace(/[.!?]+$/, "")}` }))),
  ].map((x) => ({ ...x, kind: "habit" as const }));
  const unchosen = w.sources.not_chosen.flatMap((n) => n.instances.map((i) => ({ quote: i.quote, from: `${n.pattern}, a repeat you called ${n.kind}`, kind: "unchosen" as const })));
  const seen = new Set<string>();
  return [...habit, ...unchosen].filter((x) => findIn(c.summary, x.quote).length).filter((x) => (seen.has(x.quote + x.kind) ? false : (seen.add(x.quote + x.kind), true)));
}
// The reading in force for this draft: the one sent with the save (checked for integrity), else the newest earlier one that traced anything,
// cut to the phrases and ids this draft still has. An earlier trace that no longer fits shows its gaps as asks; it holds nothing.
export function summaryReadingIn(c: Content, raw: unknown, earlier: unknown[]): { reading: SumReading | null; fresh: boolean; held: string[] } {
  const s = c.summary;
  const moveIds = new Set(c.moves.map((m) => m.id));
  const avoidIds = new Set(c.avoid.map((a) => a.id));
  if (raw !== undefined && raw !== null) {
    const r = readSummaryReading(raw);
    const held: string[] = [];
    r.traces.forEach((t, i) => {
      if (!t.phrase || !s.includes(t.phrase)) held.push(`traces[${i}]: "${t.phrase}" is not in the summary as written.`);
      for (const id of t.move_ids) if (!moveIds.has(id)) held.push(`traces[${i}]: ${id} is not a move in this draft.`);
      for (const id of t.avoid_ids) if (!avoidIds.has(id)) held.push(`traces[${i}]: ${id} is not an avoid item in this draft.`);
    });
    r.unchosen.forEach((u, i) => {
      if (!u.phrase || !s.includes(u.phrase)) held.push(`unchosen[${i}]: "${u.phrase}" is not in the summary as written.`);
      if (!u.why) held.push(`unchosen[${i}]: "why" says what the phrase may imply and why it stays.`);
    });
    return { reading: r, fresh: true, held };
  }
  for (const e of earlier) {
    const r = readSummaryReading(e);
    if (!r.traces.length && !r.unchosen.length) continue;
    return {
      reading: {
        traces: r.traces.filter((t) => t.phrase && s.includes(t.phrase)).map((t) => ({ ...t, move_ids: t.move_ids.filter((id) => moveIds.has(id)), avoid_ids: t.avoid_ids.filter((id) => avoidIds.has(id)) })),
        unchosen: r.unchosen.filter((u) => u.phrase && s.includes(u.phrase)),
      },
      fresh: false, held: [],
    };
  }
  return { reading: null, fresh: false, held: [] };
}
export interface SummaryLook {
  words: number;
  moves: { move_id: string; sentence: string; phrases: string[] }[];
  avoid: { avoid_id: string; habit: string; phrases: string[] }[];
  use: string[];
  sentences: { sentence: string; traced_to: string[] }[];
  wording: { quote: string; from: string; steered: boolean; owned: boolean }[];
  // II.C.2, first meeting: each traced phrase that shares no word with the move (or habit) it is traced to, with whether the writer has answered on it.
  pairs: { phrase: string; what: "move" | "avoid item"; id: string; text: string; answered: boolean }[];
  asks: string[];
  note: string;
}
// A phrase and the sentence it is traced to share a content word (same stem; one-letter words and a few small words are not content). When they share none, the
// pair is set beside each other on that save ("A" traced to every move is the plain case): the code does not read what a phrase means, only that the writer's own
// phrase and the sentence it points at have no word in common, which is the moment a reader of the file would stop and ask.
const PAIR_SMALL = new Set(["the", "and", "for", "with", "that", "this", "from", "into", "then", "than", "are", "was", "but", "not", "its", "his", "her", "our", "you", "your", "they", "them", "there", "have", "has", "had", "when", "what", "which", "who", "how", "all", "any", "one", "out", "off", "too", "very", "just", "each", "only", "more", "most"]);
const stemsOf = (s: string) => contentStems(s);
const contentStems = (s: string) => new Set(wordsOf(s).filter((x) => x.length > 2 && !PAIR_SMALL.has(x)).map(stem));
const pairAnswered = (l?: { answer: string; note: string }) => !!l && (l.answer === "names it" || (l.answer === "not quite" && !!l.note));
// The summary beside what it traces. Always lists the pairs the writer made, so the writer can look at each; asks only where a part is not traced yet.
export function summaryLook(c: Content, w: World, r: SumReading | null): SummaryLook {
  const s = c.summary;
  const traces = (r?.traces ?? []).filter((t) => t.phrase && s.includes(t.phrase));
  const unchosen = (r?.unchosen ?? []).filter((u) => u.phrase && s.includes(u.phrase));
  const asks: string[] = [];
  const words = realWords(s).length;
  if (words > 0 && words < SUMMARY_WORDS) asks.push(Q.summaryThinAsk(words));
  const sh = shorthandIn(s);
  if (sh.length) asks.push(Q.summaryShorthandAsk(sh));
  const moves = c.moves.map((m) => ({ move_id: m.id, sentence: m.sentence, phrases: traces.filter((t) => t.move_ids.includes(m.id)).map((t) => t.phrase) }));
  for (const m of moves) if (!m.phrases.length) asks.push(Q.summaryMoveAsk(s, m.move_id, m.sentence));
  const avoid = c.avoid.map((a) => ({ avoid_id: a.id, habit: a.habit, phrases: traces.filter((t) => t.avoid_ids.includes(a.id)).map((t) => t.phrase) }));
  const pairs = traces.flatMap((t) => {
    const ps = stemsOf(t.phrase);
    // Moves only: a phrase traced to an avoid item usually quotes the habit's own wording ("There is a crack in the cup." for an item about "there is"), so a shared
    // word is not what ties them; the avoid trace keeps its own steering check (summaryWording).
    return t.move_ids.map((id) => ({ what: "move" as const, id, text: c.moves.find((m) => m.id === id)?.sentence ?? "" })).filter((p) => p.text && ![...contentStems(p.text)].some((x) => ps.has(x))).map((p) => ({ phrase: t.phrase, ...p, answered: pairAnswered(t.looked) }));
  });
  const openPairs = pairs.filter((p) => !p.answered);
  if (openPairs.length) asks.push(Q.summaryPairsAsk(openPairs));
  const use = traces.filter((t) => t.use).map((t) => t.phrase);
  if (!use.length) asks.push(Q.SUMMARY_USE_ASK);
  const phrases = [...traces.map((t) => t.phrase), ...unchosen.map((u) => u.phrase)];
  const sentences = sentencesOf(s).map((x) => x.text.trim()).filter(Boolean).map((sent) => {
    const hit = (p: string) => sent.includes(p) || p.includes(sent);
    const traced_to = [
      ...traces.filter((t) => hit(t.phrase)).flatMap((t) => [...t.move_ids, ...t.avoid_ids.map((id) => `avoid ${id}`), ...(t.use ? ["use"] : [])]),
      ...(unchosen.some((u) => hit(u.phrase)) ? ["unchosen"] : []),
    ];
    if (!phrases.some(hit)) asks.push(Q.summarySentenceAsk(sent));
    return { sentence: sent, traced_to: [...new Set(traced_to)] };
  });
  const wording = summaryWording(c, w).map((x) => {
    const steered = x.kind === "habit" && traces.some((t) => t.avoid_ids.length && (t.phrase.includes(x.quote) || findIn(t.phrase, x.quote).length));
    const owned = unchosen.some((u) => u.phrase.includes(x.quote) || findIn(u.phrase, x.quote).length);
    if (!steered && !owned) asks.push(Q.summaryWordingAsk(x.quote, x.from));
    return { quote: x.quote, from: x.from, steered, owned };
  });
  return { words, moves, avoid, use, sentences, wording, pairs, asks, note: Q.SUMMARY_NOTE };
}
export interface SummaryPhraseLook {
  summary: string;
  phrases: { phrase: string; moves: { move_id: string; status: "removed" | "changed"; was: string; now: string | null }[] }[];
  moves_now: { move_id: string; sentence: string }[];
  answer: string | null;
  carried: boolean;
  ask: string;
}
// II.C.2, the second invitation: a revision that removes or rewrites a move can leave a summary phrase tracing to a move that is gone or now reads otherwise
// (the writer removes "fact" and the summary still opens "the fact first"). The earlier trace is the writer's own record of which phrase stands for which move,
// so each such phrase is set beside the moves now and the writer is asked whether the summary still describes the voice. Written from the writer's seat: the
// file already says the phrase is traced to nothing, and the ask is what lets the writer look at its own words. Optional and it holds nothing; the answer
// ("summary_looked": {"answer": "still describes | not quite", "note"}) is stored with the summary it was made beside and printed under the summary as the
// writer's, and it asks again when the summary changes (looks.ts, settleSummaryLook). The code does not read whether a summary describes a voice, so there
// is no word test: only a trace from before the revision, a move that changed, and the writer's own words. Never asked on version 1 or when no trace exists.
export function summaryPhraseLook(c: Content, prev: VersionRec | null, earlier: unknown[], sent: unknown): SummaryPhraseLook | null {
  if (!prev || !c.summary) return null;
  const was = new Map(prev.content.moves.map((m) => [m.id, m.sentence]));
  const now = new Map(c.moves.map((m) => [m.id, m.sentence]));
  const gone = (id: string) => was.has(id) && !now.has(id);
  const rewritten = (id: string) => was.has(id) && now.has(id) && was.get(id) !== now.get(id);
  // The trace the writer sent with this save, else the newest earlier one that traced anything, read before it is cut to the moves that still exist.
  const reading = sent !== undefined && sent !== null ? readSummaryReading(sent) : readSummaryReading(earlier.find((e) => { const r = readSummaryReading(e); return r.traces.length || r.unchosen.length; }) ?? null);
  const phrases = reading.traces
    .filter((t) => t.phrase && c.summary.includes(t.phrase))
    .map((t) => ({ phrase: t.phrase, moves: t.move_ids.filter((id) => gone(id) || rewritten(id)).map((id) => ({ move_id: id, status: gone(id) ? ("removed" as const) : ("changed" as const), was: was.get(id)!, now: now.get(id) ?? null })) }))
    .filter((p) => p.moves.length);
  const look = settleSummaryLook(c, prev);
  // A look made beside moves that read otherwise now is stale (looks.ts, lookStale) even when no phrase traces to the moved line: the ask comes back with what the writer saw.
  const stale = look ? lookStale(c, look) : { summary: false, moves: [] };
  if (!phrases.length && !stale.moves.length) return null;
  const answer = look?.answer || null;
  const carried = !!look && (stale.summary || stale.moves.length > 0);
  const open = carried || !answer || (answer !== "still describes" && answer !== "not quite") || (answer === "not quite" && !look?.note);
  if (!open) return null;
  const moves_now = c.moves.map((m) => ({ move_id: m.id, sentence: m.sentence }));
  return { summary: c.summary, phrases, moves_now, answer, carried, ask: Q.summaryPhraseAsk({ phrases, moves_now, answer, hasNote: !!look?.note, carried, staleMoves: stale.moves.map((m) => ({ move_id: m.move_id, was: m.was })), summaryChanged: stale.summary, summary: c.summary }) };
}
export function summaryGate(c: Content, w: World, raw: unknown, earlier: unknown[]): { ok: true; reading: SumReading | null; fresh: boolean; look: SummaryLook } | { ok: false; ask: string; missed: string[] } {
  if (!realWords(c.summary).length) return { ok: false, ask: Q.summaryEmptyAsk, missed: [] };
  const { reading, fresh, held } = summaryReadingIn(c, raw, earlier);
  if (held.length) return { ok: false, ask: Q.summaryHeldAsk(held), missed: held };
  return { ok: true, reading, fresh, look: summaryLook(c, w, reading) };
}