// The file: the agent's parts rendered into one voice skill, in the format the agent chose.
// The same parts always render to the same bytes, so a copy's sha256 can be matched to a saved version.
import type { Content, Example, Looked, Ref, SumTrace } from "./content.ts";
import { lookStale } from "./looks.ts";

export const FORMATS = ["md", "txt", "json"] as const;
export type Format = (typeof FORMATS)[number];
export const EXT: Record<Format, string> = { md: ".md", txt: ".txt", json: ".json" };

// III.C.2 and III.C.3 (both optional, set by the save from what it saw, never by the writer): "noted" names why a source is not new evidence on its own
// (older than the version, already on file for the item, from the other side); "pieces" counts the change's pieces written since the version;
// "touches" names the avoid items the change's example or sources carry the habit's passage for. The file prints each so a later reader sees what the workshop saw.
export interface Change {
  target: string; part: "move" | "avoid"; action: "add" | "revise" | "remove" | "watch";
  why: string; kind: "growth" | "drift" | "old habit"; sources: (Ref & { reads_as?: string; noted?: string[]; looked?: Looked })[]; across: "recurring" | "isolated"; across_line: string; drift_id: string | null;
  pieces?: { since: number; of: number }; touches?: string[];
  // III.C.3: the writer's answer on how the change touches an avoid item its own line names. Set by the writer on the change; kept as given.
  touch_looks?: { avoid_id: string; answer: string; note: string }[];
  // Round four: the writer's answers on the other meetings a change can have, each optional and kept as given: whether it is still recurring when every cited passage
  // was answered "not quite" (across_looked), what the reason says when it is thin (why_looked), and whether a left_intact line that names this move still holds when this
  // version revises it (stays_looked).
  across_looked?: { answer: string; note: string }; line_looked?: { answer: string; note: string }; why_looked?: { answer: string; note: string }; stays_looked?: { answer: string; note: string };
}
export interface LeftOut { claim_id: string; pattern: string; why: string }
export interface VersionRec { version: number; revised_on: string; content: Content; changes: Change[]; left_out: LeftOut[]; left_intact: string | null }

export const versionLine = (v: { version: number; revised_on: string }) => `Version ${v.version}, revised ${v.revised_on}.`;

const q = (r: Ref) => `"${r.quote}" (${r.piece})`;

// III.B.2: the writer's look at an example, printed where a later reader sees it. It says whose look it is (the writer's), and, when the look was
// made against an earlier sentence than the one printed, which one. An example with no look prints as before: the file does not say "not looked at",
// because looking is optional and an absent line claims nothing either way (QUIRKS keeps this named).
const lookLine = (moveSentence: string, e: Example) =>
  e.looked ? ` Looked at against the move, by the writer${e.looked.against && e.looked.against !== moveSentence ? `, when the move read "${e.looked.against}"` : ""}: ${e.looked.answer || "no answer"}.${e.looked.note ? ` ${e.looked.note}` : ""}` : "";

// II.C.2: the writer's look at the summary against the revised moves, printed under the summary as the writer's. When it was made beside an earlier
// summary than the one printed, the line says which. A summary with no look prints as before.
// When the summary or any move it was looked at beside reads otherwise now, the line says what it read when the writer looked, so the file never claims a look at
// moves the writer did not see.
const summaryLookLine = (c: Content): string | null => {
  const l = c.summary_looked;
  if (!l) return null;
  const st = lookStale(c, l);
  const when = [...(st.summary ? [`the summary read "${l.against}"`] : []), ...st.moves.map((m) => `${m.move_id} read "${m.was}"${m.now === null ? " (since removed)" : ""}`)];
  return `Looked at against the revised moves, by the writer${when.length ? `, when ${when.join(" and ")}` : ""}: ${l.answer || "no answer"}.${l.note ? ` ${l.note}` : ""}`;
};
const sayLook = (l: { answer: string; note: string }) => `${l.answer || "no answer"}.${l.note ? ` ${l.note}` : ""}`;

// II.C.2: the writer's trace of the summary prints under it, so a later reader sees which phrase the writer tied to which move, habit, or use.
// The workshop does not read whether a phrase shows its move; this line is the writer's reading, printed as given.
const traceLine = (c: Content): string | null => {
  const t = c.summary_trace;
  if (!t?.traces.length) return null;
  const part = (x: SumTrace) => [x.move_ids.length ? `names the move ${x.move_ids.join(" and ")}` : "", x.avoid_ids.length ? `steers from ${x.avoid_ids.join(" and ")}` : "", x.use ? "says when to use the voice" : ""].filter(Boolean).join(" and ") || "is traced to nothing yet";
  return `The writer's reading of this summary: ${t.traces.map((x) => `"${x.phrase}" ${part(x)}${x.looked ? ` (looked at beside ${x.move_ids.length || x.avoid_ids.length ? "them" : "it"}, by the writer: ${x.looked.answer || "no answer"}.${x.looked.note ? ` ${x.looked.note}` : ""})` : ""}`).join("; ")}.${t.unchosen.length ? ` Wording the writer left unchosen on purpose: ${t.unchosen.map((u) => `"${u.phrase}" (${u.why})`).join("; ")}.` : ""}`;
};

// A version whose looks changed, on a move its changes do not list (a look-only version, or a look beside other changes), names them in What changed.
function looksChanged(h: VersionRec[], i: number): string[] {
  const prev = h[i - 1];
  const listed = new Set(h[i].changes.filter((x) => x.action !== "watch").map((x) => x.target));
  return h[i].content.moves.filter((m) => !listed.has(m.id)).flatMap((m) => m.examples.flatMap((e, j) => {
    const was = prev?.content.moves.find((x) => x.id === m.id)?.examples.find((x) => x.try_id === e.try_id && x.quote === e.quote)?.looked;
    return e.looked && JSON.stringify(was) !== JSON.stringify(e.looked) ? [`${m.id} example ${j} (${e.looked.answer || "no answer"})`] : [];
  }));
}

function changeLines(h: VersionRec[]): string[] {
  const out: string[] = [];
  for (const [i, v] of h.entries()) {
    if (v.version === 1) {
      out.push(`- Version 1, ${v.revised_on}: first saved.${v.left_out.length ? ` Left out on purpose: ${v.left_out.map((l) => `${l.pattern} (${l.why})`).join("; ")}.` : ""}`);
      continue;
    }
    out.push(`- Version ${v.version}, ${v.revised_on}:`);
    for (const c of v.changes.filter((x) => x.action !== "watch")) {
      out.push(`  - ${c.action} ${c.part} ${c.target} (${c.kind}): ${c.why}`);
      if (c.why_looked) out.push(`    Looked at the reason against the move and its passages, by the writer: ${sayLook(c.why_looked)}`);
      out.push(`    Across the pieces (${c.across}): ${c.across_line}${c.pieces && c.pieces.since < c.pieces.of ? ` (${c.pieces.since} of ${c.pieces.of} pieces written since the version before.)` : ""}`);
      if (c.line_looked) out.push(`    Looked at the across line against the passages, by the writer: ${sayLook(c.line_looked)}`);
      if (c.across_looked) out.push(`    Looked at the recurring claim against the passages, by the writer: ${sayLook(c.across_looked)}`);
      for (const s of c.sources) out.push(`    Source: ${q(s)}${s.noted?.length ? `. Noted: ${s.noted.join("; ")}` : ""}${s.reads_as ? `. Read as: ${s.reads_as}` : ""}${s.looked ? `. Looked at against the move, by the writer: ${s.looked.answer || "no answer"}.${s.looked.note ? ` ${s.looked.note}` : ""}` : ""}`);
      for (const t of c.touch_looks ?? []) { const a = v.content.avoid.find((x) => x.id === t.avoid_id); out.push(`    How this change touches ${a ? `the avoid item ${a.habit.replace(/[.!?]+$/, "")} [${t.avoid_id}]` : t.avoid_id}, by the writer: ${t.answer || "no answer"}.${t.note ? ` ${t.note}` : ""}`); }
      if (c.stays_looked) out.push(`    Looked at the left_intact line against this ${c.action === "remove" ? "removal" : "revision"}, by the writer: ${sayLook(c.stays_looked)}`);
      if (c.touches?.length) out.push(`    Touches: ${c.touches.map((id) => { const a = v.content.avoid.find((x) => x.id === id); return a ? `the avoid item ${a.habit.replace(/[.!?]+$/, "")} [${id}]` : id; }).join("; ")}.`);
    }
    const looks = looksChanged(h, i);
    if (looks.length) out.push(`  - Looked at against the move, by the writer: ${looks.join("; ")}.`);
    const sl = v.content.summary_looked;
    if (sl && JSON.stringify(h[i - 1]?.content.summary_looked) !== JSON.stringify(sl)) out.push(`  - Looked at the summary against the revised moves, by the writer: ${sl.answer || "no answer"}.`);
    if (v.left_intact) out.push(`  - Left intact: ${v.left_intact}`);
  }
  return out;
}

function body(c: Content, h: VersionRec[], heading: (s: string) => string): string[] {
  const cur = h[h.length - 1];
  const moveName = new Map(c.moves.map((m) => [m.id, m.sentence]));
  const avoidName = new Map(c.avoid.map((a) => [a.id, a.habit.replace(/[.!?]+$/, "")]));
  const out = [versionLine(cur), ""];
  if (c.summary) out.push(c.summary, "");
  const trace = traceLine(c);
  if (trace) out.push(trace, "");
  const summaryLook = summaryLookLine(c);
  if (summaryLook) out.push(summaryLook, "");
  out.push(heading("When to use it"), ...(c.use_when.length ? c.use_when.map((u) => `- ${u.work}. Cue: ${u.cue}`) : ["- (not written yet)"]), "");
  out.push(heading("When to steer clear"), ...(c.steer_clear_when.length ? c.steer_clear_when.map((u) => `- ${u.work}. Why: ${u.why}`) : ["- (not written yet)"]), "");
  out.push(heading("Moves"));
  for (const m of c.moves) {
    out.push(`- ${m.sentence} [${m.id}]`);
    for (const e of m.examples) out.push(`  - Example: ${q(e)}. ${e.points_to}${e.qualifier ? ` Note: ${e.qualifier}` : ""}${lookLine(m.sentence, e)}`);
  }
  out.push("", heading("Steer away from"));
  for (const a of c.avoid) {
    out.push(`- ${a.habit} [${a.id}]`, `  - What I said it does: "${a.effect.said}"`, `  - The pitfall: ${a.effect.as_pitfall}`);
    for (const s of a.shows_as) out.push(`  - Shows as: ${q(s)}`);
    out.push(`  - Steer clear: ${a.steer}`);
  }
  for (const p of c.pitfall_patterns) out.push(`- Together, ${p.avoid_ids.map((id) => avoidName.get(id) ?? id).join(" + ")}: ${p.how_they_pull} Steer clear: ${p.steer}`);
  if (c.lookalikes.length || c.ambiguous.length) {
    out.push("", heading("Lookalikes"));
    for (const l of c.lookalikes) out.push(`- ${moveName.get(l.move_id) ?? l.move_id} / ${avoidName.get(l.avoid_id) ?? l.avoid_id}: ${l.boundary}`, `  - The move: ${q(l.move_quote)}`, `  - The habit: ${q(l.habit_quote)}`);
    for (const a of c.ambiguous) out.push(`- ${q(a.passage)}: ${a.features.join("; ")}. It is ${moveName.get(a.traced_to) ? `the move "${moveName.get(a.traced_to)}"` : `the habit "${avoidName.get(a.traced_to) ?? a.traced_to}"`}. ${a.boundary}`);
  }
  out.push("", heading("What changed"), ...changeLines(h));
  return out;
}

const yaml = (s: string) => JSON.stringify(s.replace(/\s+/g, " ").trim());

// h: every version up to the one rendered, oldest first.
export function render(skill: { name: string }, h: VersionRec[], format: Format): string {
  const cur = h[h.length - 1];
  const c = cur.content;
  if (format === "json") {
    return JSON.stringify({ name: skill.name, version: cur.version, revised: cur.revised_on, version_line: versionLine(cur), ...c, history: h.map((v) => ({ version: v.version, revised: v.revised_on, changes: v.changes.filter((x) => x.action !== "watch"), left_out: v.left_out, left_intact: v.left_intact })) }, null, 2) + "\n";
  }
  if (format === "txt") return [`${skill.name.toUpperCase()}`, "", ...body(c, h, (s) => s.toUpperCase())].join("\n") + "\n";
  const description = c.summary || `The voice ${skill.name}.`;
  return ["---", `name: ${yaml(skill.name)}`, `description: ${yaml(description)}`, `version: ${cur.version}`, `revised: ${cur.revised_on}`, "---", "", `# ${skill.name}`, "", ...body(c, h, (s) => `## ${s}`)].join("\n") + "\n";
}

export async function sha256(text: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// The variants a copy can arrive in: as rendered, with CRLF line endings, and without the trailing newline.
export function variants(text: string): { as: string; text: string }[] {
  const crlf = text.replace(/\n/g, "\r\n");
  return [
    { as: "as rendered", text },
    { as: "CRLF line endings", text: crlf },
    { as: "no trailing newline", text: text.replace(/\n$/, "") },
    { as: "CRLF line endings, no trailing newline", text: crlf.replace(/\r\n$/, "") },
  ];
}

export function wordCount(text: string): number {
  return (text.match(/[A-Za-z\u00c0-\u024f0-9]+(?:['\u2019][A-Za-z]+)?/g) ?? []).length;
}
