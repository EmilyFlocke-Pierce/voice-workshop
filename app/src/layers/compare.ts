// Slice 03: what each layer did, described in plain words. Pure functions over plain text, so test:layers runs them without D1.
// The view describes and never ranks: it names bands, words, and sentences, and leaves the reading to the agent.
import { diffTries, type Diff } from "../feedback/diff.ts";
import { sentencesOf } from "../feedback/text.ts";
import { judgingWord } from "../feedback/words.ts";
import { removedRuns } from "../lookback/dropped.ts";
import { MEASURES, type Measure, type Targets } from "../styles/catalog.ts";
import { thirdsOf } from "../styles/measures.ts";

export interface LayerStyle { id: string; name: string; targets: Targets | null }
export interface LayerText { seq: number; style: LayerStyle; text: string; try_id: string }

const THIRDS = ["opening", "middle", "end"] as const;
type Third = (typeof THIRDS)[number];
const ORDINAL = ["base", "second style", "third style"];
export const layerName = (seq: number) => ORDINAL[seq] ?? `layer ${seq}`;

// A style shows in a third when the third sits in the style's band on at least 60 percent of the measures the style sets.
export const SHOWS_AT = 0.6;

const setMeasures = (t: Targets | null) => (t ? MEASURES.filter((m) => t[m] !== "any") : []);

export function fitOf(bands: Record<Measure, string>, t: Targets | null) {
  const set = setMeasures(t);
  const matched = set.filter((m) => bands[m] === t![m]);
  return { set: set.length, matched, score: set.length ? matched.length / set.length : 0 };
}

const listOf = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

// For one layer's text: per third, which of the styles in play show there, and the flags where the measures cannot place a style.
export function thirdsReading(text: string, styles: { seq: number; style: LayerStyle }[]) {
  const map = thirdsOf(text);
  return map.thirds.map((t) => {
    const fits = styles.map((s) => ({ seq: s.seq, style: s.style.id, name: s.style.name, ...fitOf(t.bands, s.style.targets) }));
    const shows = fits.filter((f) => f.set > 0 && f.score >= SHOWS_AT);
    const top = Math.max(0, ...shows.map((f) => f.score));
    const tied = shows.filter((f) => f.score === top);
    let flag: string | null = null;
    if (t.sentences && styles.some((s) => s.style.targets)) {
      if (!shows.length) flag = `hard to tell apart here: no style's bands sit in this third (${MEASURES.map((m) => `${m} ${t.bands[m]}`).join(", ")})`;
      else if (tied.length > 1) flag = `hard to tell apart here: ${listOf(tied.map((f) => `the ${layerName(f.seq)}`))} tie, each matching ${tied[0].matched.length} of its set measures`;
    }
    return { third: t.third as Third, sentences: t.sentences, first_sentence: t.first_sentence, bands: t.bands, fits, shows: shows.map((f) => layerName(f.seq)), flag };
  });
}

// Where two styles set the same band on a measure, the measures cannot tell them apart there.
export function sameBands(a: LayerStyle, b: LayerStyle): Measure[] {
  if (!a.targets || !b.targets) return [];
  return MEASURES.filter((m) => a.targets![m] !== "any" && a.targets![m] === b.targets![m]);
}

// Measures that move between neighboring styles' targets, for the plan: the transition with the most moves is the steepest.
export function transitions(styles: LayerStyle[]) {
  const out = [];
  for (let i = 1; i < styles.length; i++) {
    const a = styles[i - 1];
    const b = styles[i];
    const moves = a.targets && b.targets ? MEASURES.filter((m) => a.targets![m] !== "any" && b.targets![m] !== "any" && a.targets![m] !== b.targets![m]).map((m) => ({ measure: m, from: a.targets![m], to: b.targets![m] })) : [];
    out.push({ from: a.name, to: b.name, moves, line: a.targets && b.targets ? `${a.name} to ${b.name}: ${moves.length ? `${moves.length} ${moves.length === 1 ? "measure moves" : "measures move"} (${moves.map((x) => `${x.measure} ${x.from} to ${x.to}`).join(", ")})` : "no set measure moves"}` : `${a.name} to ${b.name}: an own style has no targets, so the measures leave this transition to you` });
  }
  const most = Math.max(0, ...out.map((t) => t.moves.length));
  return out.map((t) => ({ ...t, steepest: most > 0 && t.moves.length === most }));
}

// "the second style's bands show in the middle and end; the base's show in the opening and end"
export function spreadLine(reading: ReturnType<typeof thirdsReading>, seqs: number[]) {
  return seqs
    .map((seq) => {
      const where = reading.filter((r) => r.shows.includes(layerName(seq))).map((r) => r.third);
      return `the ${layerName(seq)}'s bands show ${where.length ? `in the ${listOf(where)}` : "in no third"}`;
    })
    .join("; ");
}

// Base sentences that stay word for word in every later layer.
export function survivors(layers: LayerText[]): string[] {
  if (!layers.length) return [];
  const later = layers.slice(1).map((l) => new Set(sentencesOf(l.text).map((s) => s.text)));
  return sentencesOf(layers[0].text).map((s) => s.text).filter((s) => later.every((set) => set.has(s)));
}

const diffView = (d: Diff) => ({ changes: d.changes, sentences_compared: d.sentences_compared, by_position: d.by_position });

// Every line the workshop writes here goes through slice 01's judging-word check. Quoted words pass through as written.
export function plainOnly(lines: string[]): { lines: string[]; held_back: number } {
  const kept = lines.filter((l) => !judgingWord({ feature: l, where: "", pattern: "", quotes: [] }));
  return { lines: kept, held_back: lines.length - kept.length };
}

// The compare view: each layer against the one below and against the base, by sentence, by word, and by third.
export function compareLayers(layers: LayerText[]) {
  const started = Date.now();
  const styles = layers.map((l) => ({ seq: l.seq, style: l.style }));
  const out = layers.map((l, i) => {
    const inPlay = styles.slice(0, i + 1);
    const reading = thirdsReading(l.text, inPlay);
    const below = i > 0 ? layers[i - 1] : null;
    const base = layers[0];
    const vsBelow = below ? diffTries(below.text, l.text) : null;
    const vsBase = i > 1 ? diffTries(base.text, l.text) : null;
    const removed = below ? removedRuns(below.text, l.text).filter((r) => r.trim()) : [];
    const lines = [
      ...(i > 0 ? [`spread: ${spreadLine(reading, inPlay.map((s) => s.seq))}`] : [`the base's bands show ${(() => { const w = reading.filter((r) => r.shows.includes("base")).map((r) => r.third); return w.length ? `in the ${listOf(w)}` : "in no third"; })()}`]),
      ...reading.filter((r) => r.flag).map((r) => `${r.third}: ${r.flag}`),
      ...inPlay.slice(0, -1).map((s) => ({ s, same: sameBands(s.style, l.style) })).filter((x) => x.same.length).map((x) => `the ${layerName(x.s.seq)} and the ${layerName(l.seq)} set the same band on ${listOf(x.same)}, so those measures cannot tell them apart`),
      ...(below ? [`${removed.length} run${removed.length === 1 ? "" : "s"} of words from the ${layerName(below.seq)} are not in this layer`] : []),
    ];
    const plain = plainOnly(lines);
    return {
      seq: l.seq,
      layer: layerName(l.seq),
      style: { id: l.style.id, name: l.style.name, targets: l.style.targets },
      try_id: l.try_id,
      by_third: reading,
      against_below: vsBelow ? { below_seq: below!.seq, ...diffView(vsBelow) } : null,
      against_base: vsBase ? diffView(vsBase) : null,
      removed_runs: removed,
      lines: plain.lines,
      held_back_by_word_check: plain.held_back,
    };
  });
  return { layers: out, base_survivors: survivors(layers), ms: Date.now() - started };
}
