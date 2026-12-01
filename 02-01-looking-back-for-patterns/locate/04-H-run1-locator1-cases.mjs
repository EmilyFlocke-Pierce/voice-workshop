// Locator 1, locate 04-H run 1: own cases on both sides of each boundary.
// Imports the pure modules from app/src/lookback read-only; writes nothing under app/.
// Run from the voice-workshop folder: node 04-looking-back-for-patterns/locate/04-H-run1-locator1-cases.mjs
import { buildCorpus, audit, latestVersions } from "../../app/src/lookback/corpus.ts";
import { countPattern, timeline } from "../../app/src/lookback/patterns.ts";

const t = (id, parent, at, text, extra = {}) => ({ id, parent_id: parent, session_id: "s1", text, intent: null, scope_note: null, change_note: parent ? "added a layer" : null, diagnosis: null, rough_edges: null, landed: null, style_tag: null, prompt_form: null, prompt_style: null, prompt_author: null, exercise_id: null, created_at: at, ...extra });
const base = { marks: [], stitches: [], xnotes: null, exercises: null, placements: [] };
// The same flattening loadLayers uses in app/src/lookback/routes.ts line 34 (not exported, copied verbatim).
const flat = (o) => Object.entries(o).filter(([, v]) => v != null && v !== "").map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`).join("; ");
const show = (name, v) => console.log(`\n## ${name}\n` + JSON.stringify(v, null, 1));

// One layering L: base v1, base v2 (rework), layer 1, layer 2. Plus a plain chain p0 -> p1.
const BASE1 = "The pier was wet. A gull stood on the rail. Salt hangs in the air.";
const BASE2 = "The pier was wet. A gull stood on the rail. Someone has left a thermos by the gate.";
const TOAST = "Friends, the pier was wet, and a gull stood on the rail, and salt hangs in the air for us.";
const POE = "Wet pier. Do you hear the gull? Once upon the rail it stood, and nevermore.";
const tries = [
  t("b0", null, "2026-11-29T01:00:00Z", BASE1, { style_tag: "field note" }),
  t("b0r", "b0", "2026-11-29T01:01:00Z", BASE2, { change_note: "reworked the base" }),
  t("l1", "b0r", "2026-11-29T01:02:00Z", TOAST),
  t("l2", "l1", "2026-11-29T01:03:00Z", POE),
  t("p0", null, "2026-11-29T02:00:00Z", "A plain try about the bus stop."),
  t("p1", "p0", "2026-11-29T02:01:00Z", "A plain retry about the bus stop at night."),
];
const layers = [
  { try_id: "b0", layering_id: "L", seq: 0, style_id: "field-note--pointillist" },
  { try_id: "b0r", layering_id: "L", seq: 0, style_id: "field-note--pointillist" },
  { try_id: "l1", layering_id: "L", seq: 1, style_id: "wedding-toast--baroque" },
  { try_id: "l2", layering_id: "L", seq: 2, style_id: "voicemail--edgar-allan-poe" },
];
// Notes shaped as POST /layerings/:id/notes stores parts (app/src/layers/routes.ts lines 416-446).
const keptPlain = { changed: "the toast joined the short facts", kept: "the gull", why: "warmth" };
const dropList = { changed: "the voicemail asked the question", dropped: [{ line: "and salt hangs in the air for us", meant: "yes" }], why: "the questions carry it" };
const keptTrace = { changed: "the toast joined the short facts", kept: { text: "the gull line", trace: [{ seq: 0, line: "A gull stood on the rail." }] } };
const friction = { what_differs: "the toast wants a long sentence, the field note a short one", serves: "the plain fact", choice: { led: "field note", value_served: "the plain fact" } };
const lnotes = [
  { id: "n1", source: "layer_note", try_id: "l1", kind: "after_layer", text: flat(keptPlain), extra: keptPlain },
  { id: "n2", source: "layer_note", try_id: "l2", kind: "after_layer", text: flat(dropList), extra: dropList },
  { id: "n3", source: "layer_note", try_id: "l1", kind: "after_layer", text: flat(keptTrace), extra: keptTrace },
  { id: "f1", source: "friction", try_id: "l1", kind: "friction", text: flat(friction), extra: friction.choice },
];
const rows = { ...base, tries, layers, lnotes };
const all = tries.map((x) => x.id);
const c = buildCorpus(rows, all);
show("A. I.A.2 layered corpus: label, parent, layer, style", c.pieces.map((p) => ({ label: p.label, try: p.try_id, parent_label: p.parent_label, layer: p.layer, style: p.style, chain_root: p.chain_root_try_id })));
show("A. latestVersions (default denominator)", latestVersions(c));

// B. Two layerings with the same seq numbers stay apart.
const rowsB = { ...base, tries: [t("x0", null, "2026-11-29T03:00:00Z", "One."), t("x1", "x0", "2026-11-29T03:01:00Z", "One, two."), t("y0", null, "2026-11-29T03:02:00Z", "Three."), t("y1", "y0", "2026-11-29T03:03:00Z", "Three, four.")], layers: [{ try_id: "x0", layering_id: "X", seq: 0, style_id: null }, { try_id: "x1", layering_id: "X", seq: 1, style_id: null }, { try_id: "y0", layering_id: "Y", seq: 0, style_id: null }, { try_id: "y1", layering_id: "Y", seq: 1, style_id: null }], lnotes: [] };
show("B. two layerings, same seqs: latestVersions", latestVersions(buildCorpus(rowsB, ["x0", "x1", "y0", "y1"])));

// C. A plain retry (POST /tries/:id/retry) on the top layer: in the chain, no layer row.
const rowsC = { ...rows, tries: [...tries, t("l2p", "l2", "2026-11-29T01:04:00Z", "Wet pier. Do you hear the gull? Nevermore.", { change_note: "plain retry of the top layer" })] };
const cC = buildCorpus(rowsC, rowsC.tries.map((x) => x.id));
show("C. plain retry on top layer: latestVersions", latestVersions(cC));
show("C. audit types", audit(cC).map((i) => i.type + (i.label ? ":" + i.label : "")));

// D. A scope that leaves the base out (dates/sessions): parent_outside on the layer above.
const cD = buildCorpus(rows, ["l1", "l2"]);
show("D. scope without the base: pieces and audit", { pieces: cD.pieces.map((p) => [p.label, p.layer, p.parent_outside]), audit: audit(cD).filter((i) => i.type === "parent_outside") });

// E/F/G. I.A.3 audit on layer notes.
show("E. notes on each piece", c.pieces.map((p) => ({ label: p.label, notes: p.note_ids })));
show("F. audit: misplaced/ambiguous on layer notes", audit(c).filter((i) => i.type === "misplaced" || i.type === "ambiguous"));
show("G. friction note text as gathered", c.notes.get("friction:f1").text);
show("G. no_notes", audit(c).filter((i) => i.type === "no_notes").map((i) => i.label));

// H. I.B.2 timeline over the layered piece and the plain chain, phrase "hangs in the air".
const per = { P1: 1, P3: 1 };
const tl = timeline(c, per, latestVersions(c));
show("H. timeline", { first: tl.first_appearance, gaps: tl.gaps, returns: tl.returns, breaks_after_first: tl.breaks_after_first, rows: tl.pieces.map((r) => [r.label, r.style, r.has_it, r.in_denominator, Object.keys(r).includes("layer")]) });

// I. I.C.1 countPattern rule text: layered, no layers, layers table present but none in scope.
show("I. counts on layered corpus", countPattern(c, [{ piece: "P1", quote: "hangs in the air" }, { piece: "P3", quote: "hangs in the air" }], "default").denominator);
show("I. counts with no layers (rows.layers null)", countPattern(buildCorpus({ ...rows, layers: null, lnotes: null }, all), [], "default").denominator);
show("I. counts, layers present but none in scope", countPattern(buildCorpus(rows, ["p0", "p1"]), [], "default").denominator);
