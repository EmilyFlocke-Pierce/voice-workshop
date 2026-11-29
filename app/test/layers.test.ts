// Checks for slice 03's compare functions on a seeded three-style piece and a two-style piece.
import { test } from "node:test";
import assert from "node:assert/strict";
import { compareLayers, fitOf, layerName, sameBands, SHOWS_AT, thirdsReading, transitions } from "../src/layers/compare.ts";
import { JUDGING } from "../src/feedback/words.ts";
import { STYLE_BY_ID } from "../src/styles/catalog.ts";
import { CAPS } from "../src/caps.ts";

const st = (id: string) => { const s = STYLE_BY_ID.get(id)!; return { id, name: s.name, targets: s.targets }; };
const FIELD = st("field-note--pointillist");
const TOAST = st("wedding-toast--baroque");
const POE = st("voicemail--edgar-allan-poe");

export const BASE = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air. Someone has left a thermos by the gate.";
export const TOAST1 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail and the gull stands upon it like a guest who arrived early. Two boats ride low in the water, and their owners, absent yet present in every knot, deserve our attention. The nets lie in a heap, and the rope is therefore considerably wet. The owners remain absent, and the morning is accordingly formal. The salt hangs in the air, and the gate is consequently quiet. Let us raise a glass, therefore, to the morning and to the gate where someone, with considerable foresight, has left a thermos.";
export const TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail and the gull stands upon it like a guest who arrived early. Two boats ride low in the water, and their owners, absent yet present in every knot, deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are, and as the morning, patient and formal, insists they remain. The bait shop is still closed. Salt hangs in the air. Let us raise a glass, therefore, to the morning and to the gate where someone, with considerable foresight, has left a thermos.";
export const POE3 = "Friends, do you hear the rain on the pier at six? Do you see the gull upon the rail, that early guest who will not leave? Two boats ride low in the water, and their owners are absent yet present in every knot. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Salt hangs in the air. Do you remember who left the thermos by the gate? Call me back before the tide turns.";

const three = () => compareLayers([
  { seq: 0, style: FIELD, text: BASE, try_id: "t0" },
  { seq: 1, style: TOAST, text: TOAST2, try_id: "t1" },
  { seq: 2, style: POE, text: POE3, try_id: "t2" },
]);

test("layer names run base, second style, third style", () => {
  assert.deepEqual([0, 1, 2].map(layerName), ["base", "second style", "third style"]);
});

test("transitions name the measures that move and mark the steepest step", () => {
  const t = transitions([FIELD, TOAST, POE]);
  assert.equal(t.length, 2);
  assert.match(t[0].line, /sentence_words short to long/);
  assert.match(t[1].line, /questions none to many/);
  assert.ok(t.some((x) => x.steepest));
});

test("fitOf counts only the measures a style sets", () => {
  const f = fitOf({ sentence_words: "short", clauses: "simple", openings: "varied", register: "plain", questions: "none" }, FIELD.targets);
  assert.equal(f.score, 1);
  assert.ok(SHOWS_AT > 0.5 && SHOWS_AT <= 1);
});

test("a third where no style's bands sit is flagged as hard to tell apart", () => {
  const r = thirdsReading(TOAST1, [{ seq: 0, style: FIELD }, { seq: 1, style: TOAST }]);
  const mid = r.find((x) => x.third === "middle")!;
  assert.deepEqual(mid.shows, []);
  assert.match(mid.flag!, /^hard to tell apart here/);
  const after = thirdsReading(TOAST2, [{ seq: 0, style: FIELD }, { seq: 1, style: TOAST }]);
  assert.ok(after.every((x) => !x.flag));
});

test("sameBands names the measures two styles set alike", () => {
  assert.deepEqual(sameBands(TOAST, POE), ["register"]);
});

test("a three-style compare gives each layer a spread line, removed runs, and base survivors", () => {
  const c = three();
  assert.equal(c.layers.length, 3);
  const [l0, l1, l2] = c.layers;
  assert.match(l0.lines[0], /the base's bands show/);
  assert.match(l1.lines[0], /^spread: /);
  assert.match(l2.lines[0], /the third style's bands show in the opening/);
  assert.ok(l1.removed_runs.includes("A gull stands on"));
  assert.ok(l2.removed_runs.includes("deserve our attention"));
  assert.ok(l2.against_base, "the top layer is set beside the base too");
  assert.deepEqual(c.base_survivors, ["The bait shop is still closed.", "Salt hangs in the air."]);
});

test("every compare line passes slice 01's word check", () => {
  const c = three();
  const lines = c.layers.flatMap((l) => [...l.lines, ...l.by_third.map((t) => t.flag ?? "")]);
  for (const line of lines) for (const w of JUDGING) assert.ok(!new RegExp(`\\b${w}\\b`).test(line.toLowerCase()), `"${w}" in: ${line}`);
  assert.ok(c.layers.every((l) => l.held_back_by_word_check === 0));
});

test(`a three-layer compare on an 8,000-character piece stays under compare_cpu_ms (${CAPS.compare_cpu_ms} ms)`, () => {
  const grow = (t: string) => { let s = t; while (s.length < 8000) s += " " + t; return s.slice(0, 8000); };
  const started = performance.now();
  compareLayers([
    { seq: 0, style: FIELD, text: grow(BASE), try_id: "a" },
    { seq: 1, style: TOAST, text: grow(TOAST2), try_id: "b" },
    { seq: 2, style: POE, text: grow(POE3), try_id: "c" },
  ]);
  assert.ok(performance.now() - started < CAPS.compare_cpu_ms);
});
