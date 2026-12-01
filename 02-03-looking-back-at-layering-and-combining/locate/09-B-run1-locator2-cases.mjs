// Locator 2 own cases for slice 09 domain II at e14b3a3.
// Imports app/src read-only. Writes nothing under app/.
import { buildLook, notesView, planView, stackView } from "../../app/src/stacks/look.ts";
import { checkReading } from "../../app/src/stacks/readings.ts";
import { planNotes } from "../../app/src/stacks/plan.ts";
import { stagesOf } from "../../app/src/stacks/versions.ts";
import * as Q from "../../app/src/stacks/invites.ts";

const FIELD = "field-note--pointillist";
const TOAST = "wedding-toast--baroque";
const POE = "voicemail--edgar-allan-poe";
const BASE = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air. Someone has left a thermos by the gate.";
const TOAST1 = "Friends, we gather on this pier at six, where the rain beads upon the rail. Two boats ride low in the water. The nets lie in a heap, and the rope is therefore considerably wet. Salt hangs in the air. Let us raise a glass to the gate where someone has left a thermos.";
const TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. Salt hangs in the air. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const TOAST3 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const POE3 = "Friends, do you hear the rain on the pier at six? Two boats ride low in the water. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Do you remember who left the thermos by the gate? Call me back before the tide turns.";
const POE4 = "Friends, do you hear the rain on the pier at six? Two boats ride low in the water. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Do you remember who left the thermos by the gate? Ring me back before the tide turns.";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
function tryRow(id, parent, text, n, notes = {}) {
  return { id, parent_id: parent, session_id: "s1", text, intent: null, scope_note: null, change_note: null, diagnosis: null, rough_edges: null, landed: null, style_tag: null, prompt_form: null, prompt_style: null, prompt_author: null, exercise_id: null, created_at: at(n), ...notes };
}
const layering = (id, base, order, n, extra = {}) => ({ id, base_style_id: base, own_styles: "{}", foundation: null, aim: null, plan_order: JSON.stringify(order), order_note: null, count: order.length + 1, count_note: null, ranking: null, status: "open", created_at: at(n), ...extra });
const layer = (layering_id, seq, version, style_id, try_id, n) => ({ layering_id, seq, version, style_id, try_id, created_at: at(n) });

function seed(opts = {}) {
  const { extraTries = [], extraLayers = [], extraRevisions, extraLnotes = [], extraLayerings = [], extraL2 = false } = opts;
  const revisions = extraRevisions !== undefined ? extraRevisions : [{ id: "r1", layering_id: "L1", field: "count", before: "2", after: "3", reason: "the toast left room for a third voice", at_seq: 1, created_at: at(3) }];
  const rows = {
    tries: [
      tryRow("t0", null, BASE, 1),
      tryRow("t1", "t0", TOAST1, 2),
      tryRow("t1b", "t1", TOAST2, 3, { change_note: "kept the owners in" }),
      tryRow("t1c", "t1b", TOAST3, 4, { change_note: 'brought back "The bait shop is still closed."' }),
      tryRow("t2", "t1b", POE3, 5),
      tryRow("loose", null, "A single piece about the tide coming in over the flats.", 6),
      ...extraTries,
    ],
    layerings: [
      layering("L1", FIELD, [TOAST, POE], 0, { order_note: "Toast before Poe so the questions land last.", count_note: "Three styles, since the toast leaves room.", foundation: JSON.stringify({ conventions: ["short plain lines"], can_carry: "yes", why: "short lines leave room" }), aim: "a harbor morning, told to friends" }),
      ...(extraL2 ? [layering("L2", FIELD, [TOAST], 8, { order_note: "Toast on a field note, kept as written.", aim: "warmth on facts" })] : []),
      ...extraLayerings,
    ],
    layers: [
      layer("L1", 0, 1, FIELD, "t0", 1), layer("L1", 1, 1, TOAST, "t1", 2), layer("L1", 1, 2, TOAST, "t1b", 3), layer("L1", 2, 1, POE, "t2", 5),
      ...(extraL2 ? [layer("L2", 0, 1, FIELD, "u0", 8), layer("L2", 1, 1, TOAST, "u1", 9)] : []),
      ...extraLayers,
    ],
    lnotes: [
      { id: "n2", layering_id: "L1", seq: 2, try_id: "t2", kind: "after_layer", parts: JSON.stringify({ changed: "questions at the start", dropped: [{ line: "Salt hangs in the air.", meant: "yes" }, { line: "and their owners deserve our attention", meant: "no" }], why: "Poe asks" }), quotes: "[]", created_at: at(6) },
      { id: "n1", layering_id: "L1", seq: 1, try_id: "t1b", kind: "after_layer", parts: JSON.stringify({ changed: "long sentences", kept: { text: "the boats", trace: [{ seq: 0, line: "Two boats ride low in the water." }] }, why: "toasts run long" }), quotes: "[]", created_at: at(4) },
      ...extraLnotes,
    ],
    frictions: [{ id: "f1", layering_id: "L1", seq: 2, try_id: "t2", quote: "Do you remember who left the thermos by the gate?", what_differs: "the toast wants a raised glass, Poe wants a question", serves: null, choice: JSON.stringify({ led: "Poe" }), created_at: at(7) }],
    revisions,
  };
  if (extraL2) {
    rows.tries.push(tryRow("u0", null, BASE, 8), tryRow("u1", "u0", TOAST3, 9));
  }
  return rows;
}

const dump = (label, value) => {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  console.log(`\n===== ${label} =====\n${text}`);
};

const look = buildLook(seed(), null);
const pv = planView(look, "L1");
const nv = notesView(look, "L1");
const notes = planNotes(seed().layerings[0], seed().revisions, stagesOf(seed()));

dump("V0 planNotes kinds and ids", notes.map((n) => ({ id: n.id, kind: n.kind, try_id: n.try_id, about: n.about, free_text: n.free_text, extra: n.extra ?? null, text: n.text })));
dump("V0 planView", { styles: pv.styles, lines: pv.lines, ask: pv.ask, plan_notes: pv.plan_notes.map((n) => ({ id: n.id, kind: n.kind, detail: n.detail ?? null, text: n.text })) });
dump("V0 PLAN_KEPT present on L1?", pv.lines.includes(Q.PLAN_KEPT));

const V1 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "room for a third voice", rests_on: "planrev:r1", shows_at: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("V1 priority on the count revision, shown at seq 2", { ok: V1.ok, parts: V1.ok ? V1.parts : V1 });

const V2 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "boats", rests_on: "lnote:n1", shows_at: { seq: 1, line: "Two boats ride low in the water" } }],
});
dump("V2 rests_on a layer note, not a plan note", V2);

const V3 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "x", rests_on: "planrev:nope", shows_at: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("V3 rests_on unknown id", V3);

const V4 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "room", rests_on: "planrev:r1" }],
});
dump("V4 missing shows_at", V4);

const V5 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [],
});
dump("V5 empty priorities", V5);

const V6 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ rests_on: "planrev:r1", shows_at: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("V6 missing priority wording", V6);

const V7 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "toast before Poe", rests_on: "plan:L1:order", shows_at: { seq: 1, line: "Friends, we gather on this pier at six" } }],
});
dump("V7 rests_on order note while a revision exists", { ok: V7.ok, rests_on: V7.ok ? V7.parts.priorities[0].rests_on : V7 });

const V8 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "room", rests_on: "planrev:r1", shows_at: { seq: 2, line: "A heron lands on the rail." } }],
});
dump("V8 quote not in the named stage", { ok: V8.ok, missed: V8.missed, message: V8.message });

const V9 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [
    { priority: "short lines as foundation", rests_on: "plan:L1:foundation", shows_at: { seq: 0, line: "Rain on the pier at six." } },
    { priority: "room for a third voice", rests_on: "planrev:r1", shows_at: { seq: 2, line: "Call me back before the tide turns." } },
  ],
});
dump("V9 two priorities, foundation at seq 0 and revision at seq 2", { ok: V9.ok, n: V9.ok ? V9.parts.priorities.length : V9 });

const lookKept = buildLook(seed({ extraRevisions: [], extraL2: true }), ["L2"]);
const pv2 = planView(lookKept, "L2");
dump("V10 L2 no revisions", { lines: pv2.lines, kinds: pv2.plan_notes.map((n) => n.kind), ids: pv2.plan_notes.map((n) => n.id) });
const V10 = checkReading(lookKept, {
  kind: "plan", layering_id: "L2",
  priorities: [{ priority: "toast on facts, kept as written", rests_on: "plan:L2:order", shows_at: { seq: 1, line: "Friends, we gather on this pier at six" } }],
});
dump("V10 plan reading on a kept plan", { ok: V10.ok, message: V10.message });

const V11 = checkReading(look, {
  kind: "plan", layering_id: "L1",
  priorities: [{ priority: "room", rests_on: "planrev:r1", shows_at: { seq: 1, line: "The bait shop is still closed." } }],
});
dump("V11 revision at_seq is 1; shows_at at seq 1 (same stage as the revision)", { ok: V11.ok });

dump("P0 notesView reworked", nv.reworked.map((s) => ({ seq: s.seq, layer: s.layer, versions: s.versions.map((v) => ({ v: v.v, try_id: v.try_id, notes: v.notes.map((n) => n.id), below_then: v.below_then?.try_id })) })));
dump("P0 ask_reworks", nv.ask_reworks ?? null);
dump("P0 seq 2 version count", stackView(look, "L1").stages.find((s) => s.seq === 2).versions.length);

const P1 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [
    { kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } },
    { kind: "mismatch", note_id: "lnote:n1", layer: { try_id: "t1c", line: "Nets lie in a wet heap" }, below: { seq: 0, line: "Nets lie in a wet heap." }, why: "the note names the boats only" },
  ],
  effect: { text: "the boats and the nets both reach the top layer", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P1 match on v2 and mismatch on v3, effect at seq 2", { ok: P1.ok, seq: P1.ok ? P1.seq : P1 });

const P2 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 2,
  items: [{ kind: "match", note_id: "lnote:n2", layer: { seq: 2, line: "Two boats ride low in the water" }, below: { seq: 1, line: "Two boats ride low in the water" } }],
  effect: { text: "boats stay", line: { seq: 2, line: "Two boats ride low in the water." } },
});
dump("P2 seq 2, one version only (message says reworked)", P2);

const P3 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 0,
  items: [{ kind: "match", note_id: "lnote:n1", layer: { seq: 0, line: "Rain on the pier at six." }, below: { seq: 0, line: "Rain on the pier at six." } }],
  effect: { text: "x", line: { seq: 1, line: "Friends, we gather" } },
});
dump("P3 seq 0", P3);

const P4 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "boats stay in the toast", line: { seq: 1, line: "Two boats ride low in the water" } },
});
dump("P4 effect quoted from seq 1, not a later stage", P4);

const P5 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "match", note_id: "lnote:n2", layer: { seq: 1, line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "x", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P5 note_id on seq 2 while reading seq 1", P5);

const P6 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "the boats reach the top", line: { seq: 2, line: "Two boats ride low in the water." } },
});
dump("P6 one item, one version, effect at seq 2", { ok: P6.ok, message: P6.message });

const P7 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "continues", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "x", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P7 kind not match/mismatch", P7);

const P8 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [],
  effect: { text: "x", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P8 no items", P8);

const P9 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
});
dump("P9 missing effect", P9);

const P10 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "match", note_id: "lnote:n1", layer: { seq: 0, line: "Two boats ride low in the water." }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "x", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P10 layer quote from seq 0, not seq 1", P10);

const P11 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [{ kind: "mismatch", note_id: "lnote:n1", layer: { try_id: "t1c", line: "A heron lands on the rail." }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  effect: { text: "x", line: { seq: 2, line: "Nets lie in a wet heap" } },
});
dump("P11 layer quote not in t1c", { ok: P11.ok, missed: P11.missed, message: P11.message });

const lookTop = buildLook(seed({
  extraTries: [tryRow("t2b", "t2", POE4, 7, { change_note: "Ring instead of Call" })],
}), null);
dump("P12 seq 2 versions after a plain retry of the top", stackView(lookTop, "L1").stages.find((s) => s.seq === 2).versions);
dump("P12 notesView reworked seqs", notesView(lookTop, "L1").reworked.map((s) => s.seq));
const P12a = checkReading(lookTop, {
  kind: "predecessor", layering_id: "L1", seq: 2,
  items: [{ kind: "match", note_id: "lnote:n2", layer: { try_id: "t2", line: "Two boats ride low in the water" }, below: { seq: 1, line: "Two boats ride low in the water" } }],
  effect: { text: "the boats stay on the retry of the top", line: { try_id: "t2b", line: "Two boats ride low in the water." } },
});
dump("P12a reworked top, effect on latest top version t2b", { ok: P12a.ok, message: P12a.message, quotes: P12a.ok ? P12a.quotes.map((q) => q.at) : undefined });
const P12b = checkReading(lookTop, {
  kind: "predecessor", layering_id: "L1", seq: 2,
  items: [{ kind: "match", note_id: "lnote:n2", layer: { try_id: "t2", line: "Two boats ride low in the water" }, below: { seq: 1, line: "Two boats ride low in the water" } }],
  effect: { text: "quoted the superseded top version", line: { try_id: "t2", line: "Call me back before the tide turns." } },
});
dump("P12b reworked top, effect on superseded t2", P12b);

const P13 = checkReading(look, {
  kind: "predecessor", layering_id: "L1", seq: 1,
  items: [
    { kind: "match", note_id: "try:t1b:change_note", layer: { try_id: "t1b", line: "and their owners deserve our attention" }, below: { seq: 0, line: "Two boats ride low in the water." } },
  ],
  effect: { text: "owners reach the top", line: { seq: 2, line: "gathered and intertwined, as all our fortunes are" } },
});
dump("P13 change_note on t1b as the note across reworks", { ok: P13.ok, message: P13.message });
