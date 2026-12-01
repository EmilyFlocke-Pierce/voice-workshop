// Locator 2 own cases for slice 09 domain III at e14b3a3.
// Imports app/src read-only. Writes nothing under app/.
import { buildLook, evolutionView, limits, notesView, strategiesView, stylesView } from "../../app/src/stacks/look.ts";
import { checkReading } from "../../app/src/stacks/readings.ts";
import * as Q from "../../app/src/stacks/invites.ts";

const FIELD = "field-note--pointillist";
const TOAST = "wedding-toast--baroque";
const POE = "voicemail--edgar-allan-poe";
const HEM = "field-note--ernest-hemingway";
const BASE = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air. Someone has left a thermos by the gate.";
const TOAST1 = "Friends, we gather on this pier at six, where the rain beads upon the rail. Two boats ride low in the water. The nets lie in a heap, and the rope is therefore considerably wet. Salt hangs in the air. Let us raise a glass to the gate where someone has left a thermos.";
const TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. Salt hangs in the air. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const TOAST3 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const POE3 = "Friends, do you hear the rain on the pier at six? Two boats ride low in the water. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Do you remember who left the thermos by the gate? Call me back before the tide turns.";
const HEM1 = "Rain fell on the pier at six and a gull stood on the rail. Two boats rode low in the water. The nets lay in a wet heap and the bait shop was still closed. Salt hung in the air. Someone had left a thermos by the gate, and nobody came for it.";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
function tryRow(id, parent, text, n, notes = {}) {
  return { id, parent_id: parent, session_id: "s1", text, intent: null, scope_note: null, change_note: null, diagnosis: null, rough_edges: null, landed: null, style_tag: null, prompt_form: null, prompt_style: null, prompt_author: null, exercise_id: null, created_at: at(n), ...notes };
}
const layering = (id, base, order, n, extra = {}) => ({ id, base_style_id: base, own_styles: "{}", foundation: null, aim: null, plan_order: JSON.stringify(order), order_note: null, count: order.length + 1, count_note: null, ranking: null, status: "open", created_at: at(n), ...extra });
const layer = (layering_id, seq, version, style_id, try_id, n) => ({ layering_id, seq, version, style_id, try_id, created_at: at(n) });

function rows() {
  return {
    tries: [
      tryRow("t0", null, BASE, 1),
      tryRow("t1", "t0", TOAST1, 2),
      tryRow("t1b", "t1", TOAST2, 3, { change_note: "kept the owners in" }),
      tryRow("t1c", "t1b", TOAST3, 4, { change_note: 'brought back "The bait shop is still closed."' }),
      tryRow("t2", "t1b", POE3, 5),
      tryRow("u0", null, BASE, 8),
      tryRow("u1", "u0", TOAST3, 9),
      tryRow("w0", null, BASE, 10),
      tryRow("w1", "w0", HEM1, 11),
      tryRow("loose", null, "A single piece about the tide coming in over the flats.", 12),
    ],
    layerings: [
      layering("L1", FIELD, [TOAST, POE], 0),
      layering("L2", FIELD, [TOAST], 8),
      layering("L3", FIELD, [HEM], 10),
    ],
    layers: [
      layer("L1", 0, 1, FIELD, "t0", 1), layer("L1", 1, 1, TOAST, "t1", 2), layer("L1", 1, 2, TOAST, "t1b", 3), layer("L1", 2, 1, POE, "t2", 5),
      layer("L2", 0, 1, FIELD, "u0", 8), layer("L2", 1, 1, TOAST, "u1", 9),
      layer("L3", 0, 1, FIELD, "w0", 10), layer("L3", 1, 1, HEM, "w1", 11),
    ],
    lnotes: [
      { id: "n1", layering_id: "L1", seq: 1, try_id: "t1b", kind: "after_layer", parts: JSON.stringify({ changed: "long sentences", kept: { text: "the boats", trace: [{ seq: 0, line: "Two boats ride low in the water." }] }, why: "toasts run long" }), quotes: "[]", created_at: at(4) },
    ],
    frictions: [],
    revisions: [],
  };
}

const dump = (label, value) => {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  console.log(`\n===== ${label} =====\n${text}`);
};

const all = buildLook(rows(), null);
const one = buildLook(rows(), ["L1"]);
const sty = stylesView(all);
const evo = evolutionView(all, "L1");
const nv = notesView(all, "L1");

dump("G0 stylesView stacks", sty.stacks);
dump("G0 placements", sty.placements);
dump("G0 sets", sty.sets);
dump("G0 positions", sty.positions);
dump("G0 lines", sty.lines);
dump("G0 limits 3 stacks", limits(all));
dump("G0 limits 1 stack", limits(one));
dump("G0 FEW_LINE in 3-stack limits?", limits(all).some((l) => l.includes("three or more")));

const G1 = checkReading(all, {
  kind: "grouping",
  groups: [
    { configuration: "a field note at the base", layering_ids: ["L1", "L2", "L3"], quotes: [
      { layering_id: "L1", seq: 0, line: "Rain on the pier at six." },
      { layering_id: "L2", seq: 0, line: "Rain on the pier at six." },
      { layering_id: "L3", seq: 0, line: "Rain on the pier at six." },
    ] },
    { configuration: "the toast second", layering_ids: ["L1", "L2"], quotes: [
      { layering_id: "L1", seq: 1, line: "Let us raise a glass" },
      { layering_id: "L2", seq: 1, line: "Let us raise a glass" },
    ] },
  ],
  rare: [{ configuration: "Hemingway on top of a field note", layering_ids: ["L3"] }],
});
dump("G1 three stacks, two groups, one rare", { ok: G1.ok, groups: G1.ok ? G1.parts.groups.length : G1, rare: G1.ok ? G1.parts.rare.length : undefined });

const G2 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "a field note at the base", layering_ids: ["L1", "L2", "L3"], quotes: [
    { layering_id: "L1", seq: 0, line: "Rain on the pier at six." },
    { layering_id: "L2", seq: 0, line: "Rain on the pier at six." },
  ] }],
});
dump("G2 group missing a quote from L3", G2);

const G3 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "field note at the base", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }],
  rare: [{ configuration: "named rare with three pieces", layering_ids: ["L1", "L2", "L3"] }],
});
dump("G3 rare with three pieces", G3);

const G4 = checkReading(all, {
  kind: "grouping",
  groups: [],
  rare: [{ configuration: "Hemingway on top", layering_ids: ["L3"] }],
});
dump("G4 rare only, no groups", G4);

const G5 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "Hemingway on top, filed as a group", layering_ids: ["L3"], quotes: [{ layering_id: "L3", seq: 1, line: "and nobody came for it" }] }],
});
dump("G5 singleton filed as a group, not rare", { ok: G5.ok, message: G5.message });

const G6 = checkReading(one, {
  kind: "grouping",
  groups: [{ configuration: "field note at the base", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }],
});
dump("G6 grouping on a 1-stack look", { ok: G6.ok, message: G6.message });

const G7 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "field note at the base", layering_ids: ["L1", "L2"], quotes: [
    { layering_id: "L1", seq: 0, line: "Rain on the pier at six." },
    { layering_id: "L2", seq: 0, line: "A heron lands on the rail." },
  ] }],
});
dump("G7 quote not in L2", { ok: G7.ok, missed: G7.missed, message: G7.message });

const G8 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "x", layering_ids: ["L9"], quotes: [{ layering_id: "L9", seq: 0, line: "Rain on the pier at six." }] }],
});
dump("G8 unknown layering id", G8);

const G9 = checkReading(all, {
  kind: "grouping",
  groups: [{ configuration: "field note at the base", layering_ids: ["L1", "L2", "L3"], quotes: [
    { layering_id: "L1", seq: 0, line: "Rain on the pier at six." },
    { layering_id: "L2", seq: 0, line: "Rain on the pier at six." },
    { layering_id: "L3", seq: 0, line: "Rain on the pier at six." },
  ] }],
  rare: [{ configuration: "Hemingway", layering_ids: ["L3"] }],
});
dump("G9 rare with no quote (quotes not required on rare)", { ok: G9.ok, rare: G9.ok ? G9.parts.rare : G9 });

dump("E0 evolution styles", evo.styles.map((s) => ({ name: s.style, id: s.id, from: s.from, row_n: s.rows.length, lines: s.lines })));
dump("E0 evolution view includes layer notes?", JSON.stringify(evo).includes("lnote") || JSON.stringify(evo).includes("n1"));
dump("E0 notesView has n1", nv.notes.some((n) => n.id === "lnote:n1"));

const E1 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [
    { style: TOAST, pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }, { seq: 2, line: "Friends, do you hear the rain" }] },
    { style: FIELD, pattern: "persists", quotes: [{ seq: 2, line: "The bait shop is still closed." }] },
  ],
  one_off: [{ what: "the rope", line: { try_id: "t1", line: "the rope is therefore considerably wet" } }],
});
dump("E1 persist, fade, one_off", { ok: E1.ok, styles: E1.ok ? E1.parts.styles.map((s) => s.pattern) : E1, one_off: E1.ok ? E1.parts.one_off.length : undefined });

const E2 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
});
dump("E2 no one_off key", { ok: E2.ok, one_off: E2.ok ? E2.parts.one_off : E2 });

const E3 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: HEM, pattern: "persists", quotes: [{ seq: 0, line: "Rain on the pier at six." }] }],
});
dump("E3 style not in this stack", E3);

const E4 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "evolves", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
});
dump("E4 pattern not in persists/shifts/fades", E4);

const E5 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "fades", quotes: [] }],
});
dump("E5 no quotes", E5);

const E6 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [],
});
dump("E6 no styles", E6);

const E7 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
  one_off: [{ what: "the rope", line: { try_id: "t1", line: "the rope is therefore considerably wet" } }],
});
dump("E7 one style, the other two omitted", { ok: E7.ok });

const E8 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "fades", quotes: [{ seq: 1, line: "A heron lands on the rail." }] }],
});
dump("E8 quote not in the named stage", { ok: E8.ok, missed: E8.missed, message: E8.message });

const E9 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: "a wedding toast, baroque", pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
});
dump("E9 style by catalog display name", { ok: E9.ok, style: E9.ok ? E9.parts.styles[0].style : E9 });

const E10 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
  one_off: [{ line: { try_id: "t1", line: "the rope is therefore considerably wet" } }],
});
dump("E10 one_off missing what", E10);

const E11 = checkReading(all, {
  kind: "evolution", layering_id: "L1",
  styles: [{ style: TOAST, pattern: "shifts", quotes: [{ seq: 1, line: "Let us raise a glass" }] }],
  one_off: [{ what: "the rope", line: { try_id: "t1", line: "the rope is therefore considerably wet" } }],
});
dump("E11 pattern shifts", { ok: E11.ok, pattern: E11.ok ? E11.parts.styles[0].pattern : E11 });

const stratEmpty = strategiesView(all, []);
dump("S0 strategiesView with no combination readings", stratEmpty.stacks.map((s) => ({ stack: s.stack, reworks: s.reworks, combinations: s.combinations.length })));

const S1 = checkReading(all, {
  kind: "strategy",
  recurs: [{ strategy: "the base carries the facts and the top carries tone", layering_ids: ["L1", "L2"], quotes: [
    { layering_id: "L1", seq: 2, line: "The bait shop is still closed." },
    { layering_id: "L2", seq: 1, line: "The bait shop is still closed." },
  ] }],
  shifts: [{ strategy: "the voicemail takes the tone into a question", layering_ids: ["L1"], quotes: [
    { layering_id: "L1", seq: 2, line: "Call me back before the tide turns." },
  ] }],
  differs: [{ strategy: "two field notes, with no tone layer", layering_ids: ["L3"], quotes: [
    { layering_id: "L3", seq: 1, line: "and nobody came for it" },
  ] }],
});
dump("S1 recurs two, shifts one, differs one", { ok: S1.ok, keys: S1.ok ? { recurs: S1.parts.recurs.length, shifts: S1.parts.shifts.length, differs: S1.parts.differs.length } : S1 });

const S2 = checkReading(all, {
  kind: "strategy",
  recurs: [{ strategy: "facts low", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }],
});
dump("S2 recurs in one piece", S2);

const S3 = checkReading(one, {
  kind: "strategy",
  differs: [{ strategy: "one stack only", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 2, line: "Call me back before the tide turns." }] }],
});
dump("S3 differs-only on a 1-stack look", { ok: S3.ok, message: S3.message });

const S4 = checkReading(all, {
  kind: "strategy",
  recurs: [{ strategy: "facts low", layering_ids: ["L1", "L2"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }],
});
dump("S4 recurs missing a quote from L2", S4);

const S5 = checkReading(all, { kind: "strategy" });
dump("S5 none of recurs/shifts/differs", S5);

const S6 = checkReading(all, {
  kind: "strategy",
  recurs: [{ strategy: "facts low", layering_ids: ["L1", "L2"], quotes: [
    { layering_id: "L1", seq: 0, line: "A heron lands on the rail." },
    { layering_id: "L2", seq: 0, line: "Rain on the pier at six." },
  ] }],
});
dump("S6 quote not in L1", { ok: S6.ok, missed: S6.missed, message: S6.message });

const S7 = checkReading(all, {
  kind: "strategy",
  shifts: [{ strategy: "voicemail", layering_ids: ["L1", "L2"], quotes: [
    { layering_id: "L1", seq: 2, line: "Call me back before the tide turns." },
    { layering_id: "L2", seq: 1, line: "Let us raise a glass" },
  ] }],
});
dump("S7 shifts across two pieces (no 2-piece minimum except recurs)", { ok: S7.ok });

const S8 = checkReading(all, {
  kind: "strategy",
  differs: [{ strategy: "x", layering_ids: ["L9"], quotes: [{ layering_id: "L9", seq: 0, line: "Rain on the pier at six." }] }],
});
dump("S8 unknown layering", S8);

const combos = [
  { id: "c1", kind: "combination", layering_id: "L1", seq: null, parts: JSON.stringify({ strategy: "facts low, tone high" }), quotes: "[]", created_at: at(13) },
  { id: "c2", kind: "combination", layering_id: "L2", seq: null, parts: JSON.stringify({ strategy: "facts then warmth" }), quotes: "[]", created_at: at(14) },
];
dump("S9 strategiesView with two combination readings", strategiesView(all, combos).stacks.map((s) => ({ id: s.layering_id, reworks: s.reworks, n: s.combinations.length, strategy: s.combinations[0]?.strategy ?? null })));
