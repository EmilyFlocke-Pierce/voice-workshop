// Workshop words a reader outside Voice Workshop would not know. The check flags them anywhere the agent wrote in the file.
export const SHORTHAND: { word: string; re: RegExp }[] = [
  { word: "stitch", re: /\bstitch(es|ed)?\b/i },
  { word: "seam", re: /\bseams?\b/i },
  { word: "knot", re: /\bknots?\b/i },
  { word: "look back", re: /\blook(ing)?[ -]?backs?\b/i },
  { word: "piece label (P1, P2, ...)", re: /\bP\d+\b/ },
  { word: "taste claim", re: /\btaste claims?\b/i },
  { word: "default claim", re: /\bdefault claims?\b/i },
  { word: "stack look", re: /\bstack looks?\b/i },
  { word: "layering", re: /\blayerings?\b/i },
];

export function shorthandIn(text: string): string[] {
  return SHORTHAND.filter((s) => s.re.test(text)).map((s) => s.word);
}
