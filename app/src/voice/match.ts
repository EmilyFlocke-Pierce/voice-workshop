// Wording matches between quotes and pieces: exact, or near (02-01's stem and isNear rule: same length, at most one word differs).
// These say where wording matches. What a match means is the agent's call.
import { stem, tokens } from "../lookback/near.ts";

export interface Hit { quote: string; found: string; how: "exact" | "near"; start: number; end: number }

// Near matching needs three or more words, so a short quote does not match everywhere.
export const NEAR_MIN_WORDS = 3;

export function findIn(text: string, quote: string): Hit[] {
  const hits: Hit[] = [];
  let at = text.indexOf(quote);
  while (at >= 0) {
    hits.push({ quote, found: quote, how: "exact", start: at, end: at + quote.length });
    at = text.indexOf(quote, at + 1);
  }
  const q = tokens(quote).map((t) => stem(t.w));
  if (q.length < NEAR_MIN_WORDS) return hits;
  const p = tokens(text);
  const ps = p.map((t) => stem(t.w));
  for (let i = 0; i + q.length <= ps.length; i++) {
    let diff = 0;
    for (let j = 0; j < q.length && diff <= 1; j++) if (ps[i + j] !== q[j]) diff++;
    if (diff > 1) continue;
    const start = p[i].start;
    const end = p[i + q.length - 1].end;
    if (hits.some((h) => h.start <= start && h.end >= end)) continue;
    hits.push({ quote, found: text.slice(start, end), how: "near", start, end });
  }
  return hits;
}

// Two quotes overlap when one holds the other, they are near, or they cover the same characters of the same try.
export function overlaps(a: { try_id: string | null; quote: string }, b: { try_id: string | null; quote: string }, textOf: (id: string) => string | undefined): boolean {
  if (a.quote.includes(b.quote) || b.quote.includes(a.quote)) return true;
  if (findIn(a.quote, b.quote).length || findIn(b.quote, a.quote).length) return true;
  if (a.try_id && a.try_id === b.try_id) {
    const t = textOf(a.try_id);
    if (!t) return false;
    const x = t.indexOf(a.quote);
    const y = t.indexOf(b.quote);
    if (x >= 0 && y >= 0) return x < y + b.quote.length && y < x + a.quote.length;
  }
  return false;
}

// Word runs of three or more stems that two texts share.
export function sharedRun(a: string, b: string, n = 3): string | null {
  const x = tokens(a);
  const ys = new Set<string>();
  const y = tokens(b).map((t) => stem(t.w));
  for (let i = 0; i + n <= y.length; i++) ys.add(y.slice(i, i + n).join(" "));
  const xs = x.map((t) => stem(t.w));
  for (let i = 0; i + n <= xs.length; i++) if (ys.has(xs.slice(i, i + n).join(" "))) return a.slice(x[i].start, x[i + n - 1].end);
  return null;
}
