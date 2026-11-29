// Counting a named pattern the same way every time. The agent sets the rule and the denominator; the code counts.
import { sentencesOf, wordsOf } from "../feedback/text.ts";
import { hasLayered, latestVersions, notesOn, type Corpus, type NoteRef } from "./corpus.ts";

export interface Instance { piece: string; quote: string }
export type Denominator = "default" | "every" | string[];

export function denominatorLabels(c: Corpus, d: Denominator): string[] {
  if (d === "every") return c.pieces.map((p) => p.label);
  if (d === "default") return latestVersions(c);
  return c.pieces.map((p) => p.label).filter((l) => d.includes(l));
}

// Each instance names a piece label and quotes it word for word.
export function checkInstances(c: Corpus, instances: Instance[]): { piece: string; quote: string; why: string }[] {
  const bad = [];
  for (const i of instances) {
    const p = c.pieces.find((x) => x.label === i.piece);
    if (!p) bad.push({ ...i, why: "no piece with that label in this lookback" });
    else if (!c.byTry.get(p.try_id)!.text.includes(i.quote)) bad.push({ ...i, why: "these words are not in that piece as written" });
  }
  return bad;
}

export function countPattern(c: Corpus, instances: Instance[], d: Denominator) {
  const per: Record<string, number> = {};
  for (const i of instances) per[i.piece] = (per[i.piece] ?? 0) + 1;
  const denom = denominatorLabels(c, d);
  const appearsIn = denom.filter((l) => per[l]);
  return {
    per_piece: per,
    corpus_total: instances.length,
    pieces_with_it: Object.keys(per).length,
    denominator: { rule: Array.isArray(d) ? "a subset you named" : d === "every" ? "every try in the corpus" : hasLayered(c) ? "the latest version of each retry chain, and of each layer in a layered piece" : "the latest version of each retry chain", pieces: denom, size: denom.length },
    appearance_rate: denom.length ? Math.round((appearsIn.length / denom.length) * 1000) / 1000 : 0,
    appears_in_denominator: appearsIn,
    reading: `${appearsIn.length} of ${denom.length} pieces in the denominator show it at least once; ${instances.length} instances in all. A piece with several instances counts once in the rate.`,
  };
}

// Rank patterns by appearance rate, ties sharing a rank, and flag close rates.
export function rankPatterns(rows: { id: string; name: string; rate: number; size: number }[]) {
  const sorted = [...rows].sort((a, b) => b.rate - a.rate);
  let rank = 0;
  let prev: number | null = null;
  return sorted.map((r, i) => {
    if (r.rate !== prev) rank = i + 1;
    prev = r.rate;
    const close = sorted.filter((o) => o.id !== r.id && Math.abs(o.rate - r.rate) <= 0.05).map((o) => o.name);
    return { ...r, rank, tied: sorted.filter((o) => o.rate === r.rate).length > 1, close_to: close };
  });
}

// The pattern across pieces in order: first appearance, gaps, returns, and the pieces where it breaks.
export function timeline(c: Corpus, per: Record<string, number>, denom: string[]) {
  const rows = c.pieces.map((p) => ({ label: p.label, style: p.style.value, has_it: !!per[p.label], in_denominator: denom.includes(p.label), notes: notesOn(c, p) }));
  const first = rows.find((r) => r.has_it)?.label ?? null;
  const gaps: string[][] = [];
  const returns: string[] = [];
  let seen = false;
  let gap: string[] = [];
  for (const r of rows) {
    if (r.has_it) {
      if (seen && gap.length) {
        gaps.push(gap);
        returns.push(r.label);
      }
      seen = true;
      gap = [];
    } else if (seen) gap.push(r.label);
  }
  const breaks = seen ? rows.filter((r) => r.in_denominator && !r.has_it && first && c.pieces.findIndex((p) => p.label === r.label) > c.pieces.findIndex((p) => p.label === first)).map((r) => r.label) : [];
  const firstPiece = first ? c.pieces.find((p) => p.label === first) : undefined;
  const firstIdx = firstPiece ? c.pieces.findIndex((p) => p.label === first) : -1;
  const prevPiece = firstIdx > 0 ? c.pieces[firstIdx - 1] : undefined;
  const style_shift = firstPiece ? {
    at: first,
    style: firstPiece.style.value,
    previous_label: prevPiece?.label ?? null,
    previous_style: prevPiece?.style.value ?? null,
    reads: !prevPiece
      ? `The repeat begins at ${first}${firstPiece.style.value ? `, in ${firstPiece.style.value}` : ""}, the first piece in this lookback.`
      : firstPiece.style.value && prevPiece.style.value && firstPiece.style.value !== prevPiece.style.value
        ? `The repeat begins at ${first}, in ${firstPiece.style.value}, after ${prevPiece.label} in ${prevPiece.style.value}.`
        : `The repeat begins at ${first}${firstPiece.style.value ? `, in ${firstPiece.style.value}` : ""}, after ${prevPiece.label}${prevPiece.style.value ? `, also in ${prevPiece.style.value}` : ""}.`,
  } : null;
  const friction_point = firstPiece ? { label: first, style: firstPiece.style.value, style_shift, notes: notesOn(c, firstPiece) } : null;
  return { pieces: rows, first_appearance: first, friction_point, gaps, returns, breaks_after_first: breaks };
}

// Passages and notes beside each piece, grouped by style, plus a short read of whether the wording holds or changes with the style.
export function acrossStyles(c: Corpus, instances: Instance[], per: Record<string, number>) {
  const notes_beside_it_by_style: Record<string, { label: string; has_it: boolean; passages: string[]; notes: NoteRef[] }[]> = {};
  for (const piece of c.pieces) {
    const style = piece.style.value ?? "(no style)";
    const passages = instances.filter((i) => i.piece === piece.label).map((i) => i.quote);
    (notes_beside_it_by_style[style] ??= []).push({ label: piece.label, has_it: !!per[piece.label], passages, notes: notesOn(c, piece) });
  }
  const styles = Object.entries(notes_beside_it_by_style).filter(([, rows]) => rows.some((r) => r.has_it)).map(([s]) => s);
  const wordings_by_style = Object.fromEntries(styles.map((s) => [s, [...new Set(notes_beside_it_by_style[s].flatMap((r) => r.passages))]]));
  const wordingKeys = styles.map((s) => [...wordings_by_style[s]].sort().join("|"));
  const sameWording = wordingKeys.length > 1 && wordingKeys.every((w) => w === wordingKeys[0]);
  const reads = styles.length <= 1
    ? (styles.length === 1 ? `This move appears in one style (${styles[0]}).` : "This move does not appear in a named style.")
    : sameWording
      ? `This move appears in ${styles.length} styles (${styles.join(", ")}), with the same wording.`
      : `This move appears in ${styles.length} styles (${styles.join(", ")}). The wording changes with the style.`;
  return { notes_beside_it_by_style, across_styles: { styles, wordings_by_style, reads } };
}

// One number for every piece in order. A zero shows as 0.
export const COMPARE_MEASURES = ["sentence_words", "sentence_count", "closing_words", "opening_repeat", "question_share"] as const;
export type CompareMeasure = (typeof COMPARE_MEASURES)[number];

export function measureOf(text: string, m: CompareMeasure): number {
  const ss = sentencesOf(text);
  const n = ss.length;
  const r = (x: number) => Math.round(x * 100) / 100;
  if (!n) return 0;
  if (m === "sentence_count") return n;
  if (m === "sentence_words") return r(wordsOf(text).length / n);
  if (m === "closing_words") return ss[n - 1].words.length;
  if (m === "question_share") return r(ss.filter((s) => /\?["'\u201d\u2019)\]]*$/.test(s.text)).length / n);
  const firsts = ss.map((s) => s.words[0]);
  return r(firsts.filter((f, i) => firsts.some((g, j) => j !== i && g === f)).length / n);
}

export type CompareShift = "first" | "holds" | "rises" | "falls";

export interface ComparePiece {
  label: string;
  value: number;
  shift: CompareShift;
  delta: number | null;
  style: string | null;
  style_from: string | null;
  session_id: string;
  notes: { id: string; kind: string; text: string; about: "try" | "exercise"; carried_from_parent?: boolean }[];
}

// One measure across every piece in order, with how the value holds or shifts, and the reflection notes that belong to each piece.
export function compareAlong(c: Corpus, measure: CompareMeasure): { measure: CompareMeasure; pieces: ComparePiece[]; along_the_sequence: string } {
  const rows = c.pieces.map((p) => {
    const notes = notesOn(c, p);
    return {
      label: p.label,
      value: measureOf(c.byTry.get(p.try_id)!.text, measure),
      style: p.style.value,
      style_from: p.style.source,
      session_id: p.session_id,
      notes,
    };
  });
  const pieces: ComparePiece[] = rows.map((row, i) => {
    if (i === 0) return { ...row, shift: "first", delta: null };
    const delta = Math.round((row.value - rows[i - 1].value) * 100) / 100;
    const shift: CompareShift = delta === 0 ? "holds" : delta > 0 ? "rises" : "falls";
    return { ...row, shift, delta };
  });
  const step = (p: ComparePiece) =>
    p.shift === "first" ? `${p.label} starts at ${p.value}` :
    p.shift === "holds" ? `${p.label} holds at ${p.value}` :
    p.shift === "rises" ? `${p.label} rises to ${p.value}` :
    `${p.label} falls to ${p.value}`;
  const along_the_sequence = pieces.length ? `Along ${measure}: ${pieces.map(step).join("; ")}.` : `No pieces to compare on ${measure}.`;
  return { measure, pieces, along_the_sequence };
}
