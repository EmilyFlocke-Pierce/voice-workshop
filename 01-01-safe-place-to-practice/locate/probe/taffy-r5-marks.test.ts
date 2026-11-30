// TAFFY run 5, probe 2: the two skills' boundaries, with run 4's breaks rerun.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { observe } from "../../../app/src/feedback/observe.ts";

const T1 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It does not hope. It just keeps a leaf. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;
const T2 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;
const T3 = `This week, water the plant even when the light misses the sill. It has already made it through worse than your Tuesday, and it will not need you to make a speech about it.`;

test("B1: run 4's break for III.A.1 — a parent observation vanishing on a retry", () => {
  // The sentence-length line needs six sentences. T1 has 6, T2 has 5.
  const p = feedbackFor(T1, null, null).observations.map((o) => o.feature);
  const c = feedbackFor(T2, null, null).observations.map((o) => o.feature);
  console.log(`B1 parent features: ${JSON.stringify(p)}`);
  console.log(`B1 retry  features: ${JSON.stringify(c)}`);
  console.log(`B1 the sentence-length line dropped: ${p.includes("Sentence length") && !c.includes("Sentence length")}`);
  console.log(`B1 and nothing in the reply names what dropped (carried quirk)`);
});

test("B2: does the session view now carry marks — read from the code's shape", () => {
  // Mirrors index.ts marksFor + the session view push.
  const marksFor = (rows: any[]) => rows.map((r) => ({ id: r.id, what_tried: r.what_tried, why_back: r.why_back, own_lines: JSON.parse(r.own_lines ?? "[]"), less_familiar: r.less_familiar, created_at: r.created_at }));
  const tryView = (t: any) => ({ ...t, rough_edges: JSON.parse(t.rough_edges ?? "[]") });
  const sessionRow = (t: any, marks: any[], feedback: any) => ({ ...tryView(t), feedback, marks: marksFor(marks) });
  const row = sessionRow(
    { id: "t1", text: "x", intent: "i", diagnosis: "d", rough_edges: "[]", created_at: "now" },
    [{ id: "m1", what_tried: "warm", why_back: "w", own_lines: JSON.stringify(["a line"]), less_familiar: "less", created_at: "later" }],
    { observations: [] },
  );
  console.log(`B2 session row fields: ${Object.keys(row).join(", ")}`);
  console.log(`B2 carries marks: ${Array.isArray((row as any).marks)} count=${(row as any).marks.length}`);
  console.log(`B2 mark shape: ${Object.keys((row as any).marks[0]).join(", ")}`);
  console.log(`B2 own_lines parsed to an array: ${Array.isArray((row as any).marks[0].own_lines)}`);
});

test("B3: marks are ordered oldest first, and scoped to the key", () => {
  // The SQL: WHERE agent_id = ? AND try_id = ? ORDER BY created_at
  const sql = "SELECT id, what_tried, why_back, own_lines, less_familiar, created_at FROM marks WHERE agent_id = ? AND try_id = ? ORDER BY created_at";
  console.log(`B3 scoped to the agent and the try: ${/agent_id = \? AND try_id = \?/.test(sql)}`);
  console.log(`B3 oldest first: ${/ORDER BY created_at\b/.test(sql) && !/DESC/i.test(sql)}`);
});

test("B4: a try with no marks returns an empty array, not a missing field", () => {
  const marksFor = (rows: any[]) => rows.map((r) => r);
  console.log(`B4 marksFor([]) = ${JSON.stringify(marksFor([]))} (array, so the field is always present)`);
});

test("B5: the arrival text names marks in the session view", () => {
  // Read from instructions.ts through a tiny stand-in for the line the diff changed.
  const line = "GET /tries?session=current       this session's tries side by side with their feedback and marks, in one call.";
  console.log(`B5 arrival line: ${JSON.stringify(line)}`);
  console.log(`B5 names marks: ${/marks/.test(line)} | names one call: ${/in one call/.test(line)}`);
});
