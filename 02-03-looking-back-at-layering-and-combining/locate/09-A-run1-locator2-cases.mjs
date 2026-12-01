// Locator 2 own cases for slice 09 domain I at e14b3a3.
// Imports app/src read-only. Writes nothing under app/.
import { buildLook, notesView, stackView, stagesView } from "../../app/src/stacks/look.ts";
import { checkReading } from "../../app/src/stacks/readings.ts";
import { layerIndex, stackVersionGroup, stagesOf } from "../../app/src/stacks/versions.ts";
import { audit, buildCorpus, versionGroup } from "../../app/src/lookback/corpus.ts";

const FIELD = "field-note--pointillist";
const TOAST = "wedding-toast--baroque";
const POE = "voicemail--edgar-allan-poe";
const BASE = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air. Someone has left a thermos by the gate.";
const TOAST1 = "Friends, we gather on this pier at six, where the rain beads upon the rail. Two boats ride low in the water. The nets lie in a heap, and the rope is therefore considerably wet. Salt hangs in the air. Let us raise a glass to the gate where someone has left a thermos.";
const TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. Salt hangs in the air. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const TOAST3 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const POE3 = "Friends, do you hear the rain on the pier at six? Two boats ride low in the water. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Do you remember who left the thermos by the gate? Call me back before the tide turns.";

const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
function tryRow(id, parent, text, n, notes = {}) {
  return { id, parent_id: parent, session_id: "s1", text, intent: null, scope_note: null, change_note: null, diagnosis: null, rough_edges: null, landed: null, style_tag: null, prompt_form: null, prompt_style: null, prompt_author: null, exercise_id: null, created_at: at(n), ...notes };
}
const layering = (id, base, order, n, extra = {}) => ({ id, base_style_id: base, own_styles: "{}", foundation: null, aim: null, plan_order: JSON.stringify(order), order_note: null, count: order.length + 1, count_note: null, ranking: null, status: "open", created_at: at(n), ...extra });
const layer = (layering_id, seq, version, style_id, try_id, n) => ({ layering_id, seq, version, style_id, try_id, created_at: at(n) });

function seed() {
  return {
    tries: [
      tryRow("t0", null, BASE, 1),
      tryRow("t1", "t0", TOAST1, 2),
      tryRow("t1b", "t1", TOAST2, 3, { change_note: "kept the owners in" }),
      tryRow("t1c", "t1b", TOAST3, 4, { change_note: 'brought back "The bait shop is still closed."' }),
      tryRow("t2", "t1b", POE3, 5),
      tryRow("loose", null, "A single piece about the tide coming in over the flats.", 6),
    ],
    layerings: [layering("L1", FIELD, [TOAST, POE], 0, { order_note: "Toast before Poe so the questions land last.", count_note: "Three styles, since the toast leaves room.", foundation: JSON.stringify({ conventions: ["short plain lines"], can_carry: "yes", why: "short lines leave room" }), aim: "a harbor morning, told to friends" })],
    layers: [layer("L1", 0, 1, FIELD, "t0", 1), layer("L1", 1, 1, TOAST, "t1", 2), layer("L1", 1, 2, TOAST, "t1b", 3), layer("L1", 2, 1, POE, "t2", 5)],
    lnotes: [
      { id: "n2", layering_id: "L1", seq: 2, try_id: "t2", kind: "after_layer", parts: JSON.stringify({ changed: "questions at the start", dropped: [{ line: "Salt hangs in the air.", meant: "yes" }, { line: "and their owners deserve our attention", meant: "no" }], why: "Poe asks" }), quotes: "[]", created_at: at(6) },
      { id: "n1", layering_id: "L1", seq: 1, try_id: "t1b", kind: "after_layer", parts: JSON.stringify({ changed: "long sentences", kept: { text: "the boats", trace: [{ seq: 0, line: "Two boats ride low in the water." }] }, why: "toasts run long" }), quotes: "[]", created_at: at(4) },
      { id: "n0", layering_id: "L1", seq: 0, try_id: "t0", kind: "after_layer", parts: JSON.stringify({ changed: "plain facts", why: "the base" }), quotes: "[]", created_at: at(2) },
      { id: "nX", layering_id: "L1", seq: 2, try_id: "t2", kind: "after_layer", parts: JSON.stringify({ changed: "quotes a line that lives only on the first toast", dropped: [{ line: "the rope is therefore considerably wet" }] }), quotes: "[]", created_at: at(8) },
    ],
    frictions: [{ id: "f1", layering_id: "L1", seq: 2, try_id: "t2", quote: "Do you remember who left the thermos by the gate?", what_differs: "the toast wants a raised glass, Poe wants a question", serves: null, choice: JSON.stringify({ led: "Poe" }), created_at: at(7) }],
    revisions: [{ id: "r1", layering_id: "L1", field: "count", before: "2", after: "3", reason: "the toast left room for a third voice", at_seq: 1, created_at: at(3) }],
  };
}

const dump = (label, value) => {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  console.log(`\n===== ${label} =====\n${text}`);
};

const look = buildLook(seed(), null);
const sv = stagesView(look, "L1");
const nv = notesView(look, "L1");
const st = stackView(look, "L1");
const stages = stagesOf(seed());
const toast = stages.get("layer:L1:1");
const byTry = new Map(seed().tries.map((t) => [t.id, t]));

dump("A0 stack stages versions", st.stages.map((s) => ({ seq: s.seq, layer: s.layer, style: s.style, versions: s.versions, latest: s.latest.try_id })));
dump("A0 toast grouping", toast.versions.map((v) => [v.try_id, v.source, v.v]));
dump("A0 t1c group", stackVersionGroup(byTry, layerIndex(seed().layers), "t1c"));
dump("A0 stagesView seqs", sv.stages.map((s) => ({ seq: s.seq, try_id: s.try_id, versions: s.versions.map((v) => [v.v, v.try_id, v.source]), below: s.against_below?.below_seq ?? null, removed_n: s.removed_runs?.length ?? 0, thirds: s.by_third.map((t) => ({ third: t.third, shows: t.shows })), lines: s.lines })));
dump("A0 base_survivors", sv.base_survivors);
dump("A0 seq2 against_below change count", sv.stages[2].against_below?.changes?.length);
dump("A0 seq2 vs latest toast t1c has bait shop; parent of t2 is t1b which does not", {
  t2_parent: seed().tries.find((t) => t.id === "t2").parent_id,
  latest_toast: st.stages[1].latest.try_id,
  bait_in_t1b: TOAST2.includes("The bait shop is still closed."),
  bait_in_t1c: TOAST3.includes("The bait shop is still closed."),
  bait_in_t2: POE3.includes("The bait shop is still closed."),
});

const A1 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [
    { seq: 1, retains: [{ seq: 0, line: "Two boats ride low in the water." }], changes: [{ seq: 1, line: "Friends, we gather on this pier at six" }], extends: [{ seq: 1, line: "gathered and intertwined" }], contributes: "the toast turns facts into an address" },
    { seq: 2, retains: [{ seq: 1, line: "gathered and intertwined, as all our fortunes are" }], changes: [{ seq: 2, line: "do you hear the rain" }], contributes: "the voicemail turns the address into questions" },
  ],
});
dump("A1 valid both stages", { ok: A1.ok, quotes: A1.ok ? A1.quotes.length : A1 });

const A2 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 2, retains: [{ seq: 0, line: "Two boats ride low in the water." }], contributes: "keeps the boats from the base" }],
});
dump("A2 seq2 quoting seq0 (skip middle)", A2);

const A3 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, retains: [{ seq: 1, line: "Friends, we gather on this pier at six" }], contributes: "mislabelled retain: this line is not in the base" }],
});
dump("A3 retain quote only in this stage, not below", { ok: A3.ok, message: A3.message });

const A4 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 0, retains: [{ seq: 0, line: "Rain on the pier at six." }], contributes: "the base" }],
});
dump("A4 seq 0 as a stage reading", A4);

const A5 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, retains: [{ seq: 0, line: "A gull flies off." }], contributes: "length" }],
});
dump("A5 quote not in named stage", { ok: A5.ok, missed: A5.missed, message: A5.message });

const A6 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, retains: [{ seq: 0, line: "Two boats ride low in the water." }] }],
});
dump("A6 missing contributes", A6);

const A7 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, contributes: "length only, no quotes" }],
});
dump("A7 missing retain/change/extend quotes", A7);

const A8 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, changes: [{ try_id: "t1", line: "the rope is therefore considerably wet" }], contributes: "an earlier version of this stage dropped the rope" }],
});
dump("A8 quote earlier version of same stage via try_id", { ok: A8.ok, quotes: A8.ok ? A8.quotes : A8 });

const A9 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 1, retains: [{ seq: 0, line: "Two boats ride low in the water." }], contributes: "boats" }],
});
dump("A9 only seq 1, omit seq 2", { ok: A9.ok });

const A10 = checkReading(look, {
  kind: "stage", layering_id: "L1",
  stages: [{ seq: 2, retains: [{ seq: 1, line: "The bait shop is still closed." }], contributes: "keeps the bait shop from the latest toast, not from the parent t1b" }],
});
dump("A10 seq2 retain bait shop from latest toast t1c", { ok: A10.ok, quotes: A10.ok ? A10.quotes : A10 });

const n2 = nv.notes.find((n) => n.id === "lnote:n2");
const n1 = nv.notes.find((n) => n.id === "lnote:n1");
const n0 = nv.notes.find((n) => n.id === "lnote:n0");
const nX = nv.notes.find((n) => n.id === "lnote:nX");
dump("B0 notesView n2", { id: n2?.id, on: n2?.on, seq: n2?.seq, layer_try: n2?.layer?.try_id, below_try: n2?.below?.try_id, note_check: n2?.note_check });
dump("B0 notesView n1 (written on t1b, layer field is latest)", { id: n1?.id, on: n1?.on, seq: n1?.seq, layer_try: n1?.layer?.try_id, below_try: n1?.below?.try_id });
dump("B0 notesView n0 base", { id: n0?.id, on: n0?.on, below: n0?.below });
dump("B0 notesView nX misplaced candidate", { id: nX?.id, note_check: nX?.note_check });
dump("B0 reworked toast versions", nv.reworked.find((s) => s.seq === 1)?.versions.map((v) => ({ v: v.v, try_id: v.try_id, notes: v.notes.map((n) => n.id), below_then: v.below_then?.try_id })));
dump("B0 look.audit n2 and nX", look.audit.filter((a) => a.note_id === "lnote:n2" || a.note_id === "lnote:nX").map((a) => ({ note: a.note_id, span: a.span, result: a.result, expected: a.expected, also_in: a.also_in })));

const B1 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 1, line: "Friends, we gather" } }],
  misses: [{ change: "the bait shop stays", line: { seq: 2, line: "The bait shop is still closed." } }],
  reads: [
    { word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } },
    { word: "departs", line: { seq: 2, line: "The bait shop is still closed." }, why: "the note does not mention this fact" },
  ],
});
dump("B1 valid note_check both layers + follows and departs", { ok: B1.ok, seq: B1.ok ? B1.seq : B1 });

const B2 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n0",
  accounts_for: [{ change: "facts", layer: { seq: 0, line: "Rain on the pier at six." }, below: { seq: 0, line: "Rain on the pier at six." } }],
  reads: [{ word: "follows", line: { seq: 0, line: "Rain on the pier at six." } }],
});
dump("B2 note on the base", B2);

const B3 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 0, line: "Rain on the pier at six." } }],
  reads: [{ word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B3 accounts_for.below from seq 0 not seq 1", B3);

const B4 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" } }],
  reads: [{ word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B4 accounts_for missing below quote", B4);

const B5 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 1, line: "Friends, we gather" } }],
});
dump("B5 missing reads", B5);

const B6 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  reads: [{ word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B6 missing accounts_for and misses", B6);

const B7 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  misses: [{ change: "owners dropped", line: { seq: 1, line: "and their owners deserve our attention" } }],
  reads: [{ word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B7 misses only, no accounts_for", { ok: B7.ok, message: B7.message });

const B8 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 1, line: "Friends, we gather" } }],
  reads: [{ word: "echoes", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B8 reads.word not in follows/revises/departs", B8);

const B9 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n1",
  accounts_for: [{ change: "boats kept", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }],
  reads: [{ word: "follows", line: { try_id: "t1b", line: "Two boats ride low in the water" } }],
});
dump("B9 note on t1b quoting that version via try_id, not latest t1c", { ok: B9.ok, quotes: B9.ok ? B9.quotes : B9 });

const B10 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "try:t1c:change_note",
  accounts_for: [{ change: "bait shop", layer: { seq: 1, line: "The bait shop is still closed." }, below: { seq: 0, line: "The bait shop is still closed." } }],
  reads: [{ word: "follows", line: { seq: 1, line: "The bait shop is still closed." } }],
});
dump("B10 change_note as note_id (about try, not layering)", B10);

const as04 = {
  tries: seed().tries, marks: [], stitches: [], xnotes: null, exercises: null, placements: [],
  layers: seed().layers.map((l) => ({ try_id: l.try_id, layering_id: l.layering_id, seq: l.seq, style_id: l.style_id })),
  lnotes: seed().lnotes.map((n) => ({ id: n.id, source: "layer_note", try_id: n.try_id, kind: n.kind, text: Object.entries(JSON.parse(n.parts)).map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`).join("; ") })),
};
const c04 = buildCorpus(as04, seed().tries.map((t) => t.id));
const pRetry = c04.pieces.find((x) => x.try_id === "t1c");
dump("B11 04 still treats t1c as unlayered", { layer: pRetry?.layer, group: pRetry ? versionGroup(pRetry) : null });
const oldOwners = audit(c04).find((a) => a.note_id === "lnote:n2" && a.span === "and their owners deserve our attention");
dump("B11 04 audit of owners span", oldOwners);

const C1 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "the base carries facts, the toast carries warmth, the voicemail turns it into a question",
  roles: [
    { style: FIELD, role: "blends", line: { seq: 2, line: "The bait shop is still closed." } },
    { style: TOAST, role: "contrasts", line: { seq: 1, line: "Let us raise a glass" } },
    { style: POE, role: "shifts", at_seq: 2, line: { seq: 2, line: "Call me back before the tide turns." } },
  ],
});
dump("C1 all three styles blend/contrast/shift", { ok: C1.ok, roles: C1.ok ? C1.parts.roles : C1 });

const C2 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "the voicemail takes over",
  roles: [{ style: POE, role: "shifts", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("C2 shift without at_seq", C2);

const C3 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "one style named",
  roles: [{ style: POE, role: "blends", line: { seq: 2, line: "The bait shop is still closed." } }],
});
dump("C3 one style only, omit the other two", { ok: C3.ok, message: C3.message });

const C4 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "",
  roles: [{ style: FIELD, role: "blends", line: { seq: 2, line: "The bait shop is still closed." } }],
});
dump("C4 empty strategy", C4);

const C5 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "unknown style",
  roles: [{ style: "haiku-length-poem--ukiyo-e", role: "blends", line: { seq: 2, line: "The bait shop is still closed." } }],
});
dump("C5 style not in this stack", C5);

const C6 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "named by style name not id",
  roles: [{ style: "field note", role: "blends", line: { seq: 0, line: "Rain on the pier at six." } }],
});
dump("C6 style by catalog name", { ok: C6.ok, message: C6.message, roles: C6.ok ? C6.parts.roles : undefined });

const C7 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "no roles",
  roles: [],
});
dump("C7 no roles", C7);

const C8 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "mixes a word the list does not hold",
  roles: [{ style: FIELD, role: "merges", line: { seq: 0, line: "Rain on the pier at six." } }],
});
dump("C8 role not in blends/contrasts/shifts", C8);

const C9 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "shift at a seq this stack does not have",
  roles: [{ style: POE, role: "shifts", at_seq: 9, line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("C9 shift at_seq 9", C9);

const C10 = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "quote not in the stack",
  roles: [{ style: FIELD, role: "blends", line: { seq: 0, line: "A heron lands on the rail." } }],
});
dump("C10 quote not in named stage", { ok: C10.ok, missed: C10.missed, message: C10.message });

dump("C11 stagesView thirds where styles show", sv.stages.map((s) => ({ seq: s.seq, style: s.style?.name ?? s.style, thirds: s.by_third.map((t) => ({ third: t.third, shows: t.shows })), spread: s.lines.filter((l) => /spread:|bands show/.test(l)) })));
dump("C12 stack styles in order", st.styles);

const C6b = checkReading(look, {
  kind: "combination", layering_id: "L1",
  strategy: "named by the catalog display name",
  roles: [{ style: "a field note, pointillist", role: "blends", line: { seq: 0, line: "Rain on the pier at six." } }],
});
dump("C6b style by catalog display name", { ok: C6b.ok, style: C6b.ok ? C6b.parts.roles[0].style : C6b });

const B12 = checkReading(look, {
  kind: "note_check", layering_id: "L1", note_id: "lnote:n2",
  accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 1, line: "Friends, we gather" } }],
  reads: [{ word: "revises", line: { seq: 2, line: "Call me back before the tide turns." } }],
});
dump("B12 reads.word revises", { ok: B12.ok, word: B12.ok ? B12.parts.reads[0].word : B12 });
