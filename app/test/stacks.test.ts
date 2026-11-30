// Checks for slice 09: the three fixes (a rework is a newer version of its stage, plan notes join the reflections,
// a layer note that quotes the layer below is placed), a corpus with no layerings, the readings' quote check, and timing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { audit, buildCorpus, chainRoot, versionGroup, type Rows, type TryIn } from "../src/lookback/corpus.ts";
import { judgingWord } from "../src/feedback/words.ts";
import { CAPS } from "../src/caps.ts";
import { stackVersionGroup, stagesOf, layerIndex, type StackRows } from "../src/stacks/versions.ts";
import { planNotes } from "../src/stacks/plan.ts";
import { stackAudit } from "../src/stacks/audit.ts";
import { buildLook, evolutionView, limits, notesView, planView, readText, stackView, stagesView, strategiesView, stylesView } from "../src/stacks/look.ts";
import { checkReading } from "../src/stacks/readings.ts";
import * as Q from "../src/stacks/invites.ts";

const FIELD = "field-note--pointillist";
const TOAST = "wedding-toast--baroque";
const POE = "voicemail--edgar-allan-poe";
const BASE = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air. Someone has left a thermos by the gate.";
const TOAST1 = "Friends, we gather on this pier at six, where the rain beads upon the rail. Two boats ride low in the water. The nets lie in a heap, and the rope is therefore considerably wet. Salt hangs in the air. Let us raise a glass to the gate where someone has left a thermos.";
const TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. Salt hangs in the air. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const TOAST3 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail. Two boats ride low in the water, and their owners deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Let us raise a glass, therefore, to the gate where someone has left a thermos.";
const POE3 = "Friends, do you hear the rain on the pier at six? Two boats ride low in the water. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Do you remember who left the thermos by the gate? Call me back before the tide turns.";

const at = (n: number) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
function tryRow(id: string, parent: string | null, text: string, n: number, notes: Partial<TryIn> = {}): TryIn {
  return { id, parent_id: parent, session_id: "s1", text, intent: null, scope_note: null, change_note: null, diagnosis: null, rough_edges: null, landed: null, style_tag: null, prompt_form: null, prompt_style: null, prompt_author: null, exercise_id: null, created_at: at(n), ...notes };
}
const layering = (id: string, base: string, order: string[], n: number, extra: Partial<StackRows["layerings"][number]> = {}) => ({ id, base_style_id: base, own_styles: "{}", foundation: null, aim: null, plan_order: JSON.stringify(order), order_note: null, count: order.length + 1, count_note: null, ranking: null, status: "open", created_at: at(n), ...extra });
const layer = (layering_id: string, seq: number, version: number, style_id: string, try_id: string, n: number) => ({ layering_id, seq, version, style_id, try_id, created_at: at(n) });

// One layered piece: the toast layer reworked once through 03 (a layers row) and once as a plain retry (no layers row).
function seed(): StackRows {
  return {
    tries: [
      tryRow("t0", null, BASE, 1),
      tryRow("t1", "t0", TOAST1, 2),
      tryRow("t1b", "t1", TOAST2, 3, { change_note: "kept the owners in" }),
      tryRow("t1c", "t1b", TOAST3, 4, { change_note: "brought back \"The bait shop is still closed.\"" }),
      tryRow("t2", "t1b", POE3, 5),
      tryRow("loose", null, "A single piece about the tide coming in over the flats.", 6),
    ],
    layerings: [layering("L1", FIELD, [TOAST, POE], 0, { order_note: "Toast before Poe so the questions land last.", count_note: "Three styles, since the toast leaves room.", foundation: JSON.stringify({ conventions: ["short plain lines"], can_carry: "yes", why: "short lines leave room" }), aim: "a harbor morning, told to friends" })],
    layers: [layer("L1", 0, 1, FIELD, "t0", 1), layer("L1", 1, 1, TOAST, "t1", 2), layer("L1", 1, 2, TOAST, "t1b", 3), layer("L1", 2, 1, POE, "t2", 5)],
    lnotes: [
      { id: "n2", layering_id: "L1", seq: 2, try_id: "t2", kind: "after_layer", parts: JSON.stringify({ changed: "questions at the start", dropped: [{ line: "Salt hangs in the air.", meant: "yes" }, { line: "and their owners deserve our attention", meant: "no" }], why: "Poe asks" }), quotes: "[]", created_at: at(6) },
      { id: "n1", layering_id: "L1", seq: 1, try_id: "t1b", kind: "after_layer", parts: JSON.stringify({ changed: "long sentences", kept: { text: "the boats", trace: [{ seq: 0, line: "Two boats ride low in the water." }] }, why: "toasts run long" }), quotes: "[]", created_at: at(4) },
    ],
    frictions: [{ id: "f1", layering_id: "L1", seq: 2, try_id: "t2", quote: "Do you remember who left the thermos by the gate?", what_differs: "the toast wants a raised glass, Poe wants a question", serves: null, choice: JSON.stringify({ led: "Poe" }), created_at: at(7) }],
    revisions: [{ id: "r1", layering_id: "L1", field: "count", before: "2", after: "3", reason: "the toast left room for a third voice", at_seq: 1, created_at: at(3) }],
  };
}

// The same rows as 04 reads them, for the side-by-side checks.
function as04(r: StackRows): Rows {
  return {
    tries: r.tries, marks: [], stitches: [], xnotes: null, exercises: null, placements: [],
    layers: r.layers.map((l) => ({ try_id: l.try_id, layering_id: l.layering_id, seq: l.seq, style_id: l.style_id })),
    lnotes: r.lnotes.map((n) => ({ id: n.id, source: "layer_note" as const, try_id: n.try_id, kind: n.kind, text: Object.entries(JSON.parse(n.parts)).map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`).join("; ") })),
  };
}

test("fix 1: a plain retry of a layer is a newer version of that stage", () => {
  const r = seed();
  const stages = stagesOf(r);
  const toast = stages.get("layer:L1:1")!;
  assert.deepEqual(toast.versions.map((v) => [v.try_id, v.source, v.v]), [["t1", "layer", 1], ["t1b", "layer", 2], ["t1c", "retry", 3]]);
  const byTry = new Map(r.tries.map((t) => [t.id, t]));
  assert.equal(stackVersionGroup(byTry, layerIndex(r.layers), "t1c"), "layer:L1:1");
  assert.equal(stages.size, 3);
});

test("fix 1 beside 04: 04's look back still counts the plain retry as its own piece, by design (t409)", () => {
  const r = seed();
  const c = buildCorpus(as04(r), r.tries.map((t) => t.id));
  const p = c.pieces.find((x) => x.try_id === "t1c")!;
  assert.equal(p.layer, null);
  assert.equal(versionGroup(p), "t0");
});

test("fix 2: plan notes sit on the latest top layer as reflections, out of the misplaced check", () => {
  const r = seed();
  const notes = planNotes(r.layerings[0], r.revisions, stagesOf(r));
  assert.deepEqual(notes.map((n) => n.kind), ["plan order", "plan count", "plan foundation", "plan aim", "plan revision"]);
  assert.ok(notes.every((n) => n.try_id === "t2" && n.about === "layering" && n.free_text === null));
  assert.match(notes[4].text, /count changed from 2 to 3 at the second style: the toast left room/);
  const look = buildLook(r, null);
  assert.ok(look.notes.some((n) => n.id === "planrev:r1"));
  assert.ok(!look.audit.some((a) => a.note_id.startsWith("plan")));
});

test("fix 3: a layer note that quotes the layer below comes back placed; 04's audit calls the same span misplaced", () => {
  const r = seed();
  const look = buildLook(r, null);
  const items = look.audit.filter((a) => a.note_id === "lnote:n2");
  const owners = items.find((a) => a.span === "and their owners deserve our attention")!;
  assert.equal(owners.result, "placed");
  assert.deepEqual(owners.expected, ["t2", "t1c", "t1b"], "the layer below as it stood then, and the version t2 was built on");
  const c = buildCorpus(as04(r), r.tries.map((t) => t.id));
  const old = audit(c).find((a) => a.note_id === "lnote:n2" && a.span === "and their owners deserve our attention");
  assert.equal(old?.type, "misplaced");
});

test("fix 3: a span that also shows in another version comes back ambiguous, and a friction quote of its own layer is placed", () => {
  const look = buildLook(seed(), null);
  const salt = look.audit.find((a) => a.note_id === "lnote:n2" && a.span === "Salt hangs in the air.")!;
  assert.equal(salt.result, "ambiguous");
  assert.deepEqual(salt.also_in, ["t0", "t1"]);
  const f = look.audit.find((a) => a.note_id === "friction:f1")!;
  assert.equal(f.result, "placed");
});

test("a corpus with no layerings groups as 04 does and the look holds no stacks", () => {
  const r: StackRows = { tries: [tryRow("a", null, BASE, 1), tryRow("b", "a", TOAST1, 2), tryRow("c", null, POE3, 3)], layerings: [], layers: [], lnotes: [], frictions: [], revisions: [] };
  const byTry = new Map(r.tries.map((t) => [t.id, t]));
  for (const t of r.tries) assert.equal(stackVersionGroup(byTry, new Map(), t.id), chainRoot(byTry, t.id));
  const c = buildCorpus(as04(r), r.tries.map((t) => t.id));
  for (const p of c.pieces) assert.equal(stackVersionGroup(byTry, new Map(), p.try_id), versionGroup(p));
  const look = buildLook(r, null);
  assert.equal(look.layerings.length, 0);
  assert.equal(look.outside, 3);
  assert.equal(stackAudit(r, look.notes, look.stages).length, 0);
});

test("the stack view shows reworks as versions, and limits name what is left out", () => {
  const look = buildLook(seed(), null);
  const v = stackView(look, "L1");
  assert.deepEqual(v.stages.map((s) => s.versions.length), [1, 3, 1]);
  assert.equal(v.stages[1].latest.try_id, "t1c");
  const l = limits(look);
  assert.ok(l.includes(Q.REWORK_LINE));
  assert.ok(l.some((x) => /1 try is in no layered piece/.test(x)));
  assert.ok(l.some((x) => /holds 1 stack/.test(x)));
});

test("the notes view lists each version of a reworked stage with the stage below as it stood then", () => {
  const look = buildLook(seed(), null);
  const nv = notesView(look, "L1");
  const toast = nv.reworked.find((s) => s.seq === 1)!;
  assert.equal(toast.versions.length, 3);
  assert.equal(toast.versions[0].below_then!.try_id, "t0");
  assert.ok(nv.notes.some((n) => n.id === "lnote:n2" && n.below?.try_id === "t1c"));
});

test("a reading with a quote that is not in the named stage stores nothing and names the quote", () => {
  const look = buildLook(seed(), null);
  const r = checkReading(look, { kind: "stage", layering_id: "L1", stages: [{ seq: 1, retains: [{ seq: 0, line: "A gull flies off." }], contributes: "length" }] });
  assert.equal(r.ok, false);
  assert.ok(!r.ok && r.missed?.[0].includes("A gull flies off."));
});

test("each reading kind takes checked quotes", () => {
  const look = buildLook(seed(), null);
  const ok = (b: Record<string, unknown>) => { const r = checkReading(look, b); assert.ok(r.ok, JSON.stringify(r)); return r; };
  ok({ kind: "stage", layering_id: "L1", stages: [{ seq: 1, retains: [{ seq: 0, line: "Two boats ride low in the water." }], extends: [{ seq: 1, line: "gathered and intertwined" }], contributes: "the toast turns facts into an address" }] });
  ok({ kind: "note_check", layering_id: "L1", note_id: "lnote:n2", accounts_for: [{ change: "questions", layer: { seq: 2, line: "do you hear the rain" }, below: { seq: 1, line: "Friends, we gather" } }], reads: [{ word: "follows", line: { seq: 2, line: "Call me back before the tide turns." } }] });
  ok({ kind: "combination", layering_id: "L1", strategy: "the base carries facts, the top carries tone", roles: [{ style: FIELD, role: "blends", line: { seq: 2, line: "The bait shop is still closed." } }, { style: POE, role: "shifts", at_seq: 2, line: { seq: 2, line: "do you hear the rain" } }] });
  ok({ kind: "plan", layering_id: "L1", priorities: [{ priority: "room for a third voice", rests_on: "planrev:r1", shows_at: { seq: 2, line: "Call me back before the tide turns." } }] });
  ok({ kind: "predecessor", layering_id: "L1", seq: 1, items: [{ kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }], effect: { text: "the boats stay to the top", line: { seq: 2, line: "Two boats ride low in the water." } } });
  ok({ kind: "evolution", layering_id: "L1", styles: [{ style: TOAST, pattern: "fades", quotes: [{ seq: 2, line: "Friends, do you hear" }] }], one_off: [{ what: "the rope", line: { try_id: "t1", line: "the rope is therefore considerably wet" } }] });
  ok({ kind: "grouping", groups: [{ configuration: "field note at the base", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }] });
  const bad = checkReading(look, { kind: "strategy", recurs: [{ strategy: "facts low", layering_ids: ["L1"], quotes: [{ layering_id: "L1", seq: 0, line: "Rain on the pier at six." }] }] });
  assert.ok(!bad.ok && /two or more pieces/.test(bad.message));
});

test("a predecessor reading on a one-version layer is refused and nothing stores", () => {
  const look = buildLook(seed(), null);
  const top = look.stages.get("layer:L1:2")!;
  assert.equal(top.versions.length, 1);
  const refused = checkReading(look, { kind: "predecessor", layering_id: "L1", seq: 2, items: [{ kind: "mismatch", note_id: "lnote:n2", layer: { seq: 2, line: "Two boats ride low in the water." }, below: { seq: 1, line: "Two boats ride low in the water" } }], effect: { text: "the boats stay to the top", line: { seq: 2, line: "Two boats ride low in the water." } } });
  assert.equal(refused.ok, false);
  assert.ok(!refused.ok && /reworked layer/.test(refused.message));
  const stored = checkReading(look, { kind: "predecessor", layering_id: "L1", seq: 1, items: [{ kind: "match", note_id: "lnote:n1", layer: { try_id: "t1b", line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }], effect: { text: "the boats stay to the top", line: { seq: 2, line: "Two boats ride low in the water." } } });
  assert.ok(stored.ok);
});

test("every line the stack look writes passes slice 01's word check", () => {
  const look = buildLook(seed(), null);
  const lines = [
    ...Object.values(Q).flatMap((v) => (typeof v === "string" ? [v] : Array.isArray(v) ? [] : Object.values(v))),
    ...limits(look), ...stylesView(look).lines, ...evolutionView(look, "L1").styles.flatMap((s) => s.lines), ...planView(look, "L1").lines,
    ...stagesView(look, "L1").stages.flatMap((s) => s.lines),
  ];
  for (const l of lines) assert.equal(judgingWord({ feature: l, where: "", pattern: "", quotes: [] }), null, l);
});

test("read gives plain text for slice 05 with each stack and its readings", () => {
  const look = buildLook(seed(), null);
  const t = readText(look, "look1", [{ id: "x", kind: "combination", layering_id: "L1", seq: null, parts: JSON.stringify({ strategy: "facts low, tone high" }), quotes: "[]", created_at: at(9) }]);
  assert.match(t, /S1 \(L1\)/);
  assert.match(t, /facts low, tone high/);
  assert.equal(strategiesView(look, []).stacks[0].reworks, 2);
});

// 20 three-layer stacks at the 8000-character cap, each layer reworked once, with notes: the look and every view.
test(`a look over 20 three-layer stacks at the 8000-character cap stays under stack_cpu_ms (${CAPS.stack_cpu_ms} ms)`, () => {
  const long = (s: string) => { let t = ""; while (t.length + s.length + 1 <= CAPS.draft_chars) t += (t ? " " : "") + s; return t; };
  const r: StackRows = { tries: [], layerings: [], layers: [], lnotes: [], frictions: [], revisions: [] };
  let n = 0;
  for (let i = 0; i < 20; i++) {
    const L = `L${i}`;
    r.layerings.push(layering(L, FIELD, [TOAST, POE], n++, { order_note: "toast then Poe" }));
    const texts = [long(BASE), long(TOAST2), long(TOAST3), long(POE3), long(POE3.replace("Call me back", "Ring me back"))];
    const ids = texts.map((_, k) => `${L}t${k}`);
    r.tries.push(tryRow(ids[0], null, texts[0], n++), tryRow(ids[1], ids[0], texts[1], n++), tryRow(ids[2], ids[1], texts[2], n++), tryRow(ids[3], ids[2], texts[3], n++), tryRow(ids[4], ids[3], texts[4], n++));
    r.layers.push(layer(L, 0, 1, FIELD, ids[0], 0), layer(L, 1, 1, TOAST, ids[1], 0), layer(L, 1, 2, TOAST, ids[2], 0), layer(L, 2, 1, POE, ids[3], 0));
    r.lnotes.push({ id: `${L}n`, layering_id: L, seq: 2, try_id: ids[3], kind: "after_layer", parts: JSON.stringify({ dropped: [{ line: "and their owners deserve our attention" }] }), quotes: "[]", created_at: at(0) });
  }
  const started = performance.now();
  const look = buildLook(r, null);
  for (const l of look.layerings) { stackView(look, l.id); stagesView(look, l.id); notesView(look, l.id); planView(look, l.id); evolutionView(look, l.id); }
  stylesView(look);
  readText(look, "x", []);
  const ms = performance.now() - started;
  console.log(`stack look over 20 stacks at the cap: ${ms.toFixed(0)} ms`);
  assert.ok(ms < CAPS.stack_cpu_ms, `${ms} ms`);
});
