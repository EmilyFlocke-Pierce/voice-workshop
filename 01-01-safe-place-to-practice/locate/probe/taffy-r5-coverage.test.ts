// TAFFY run 5, probe 4: where marks do and don't travel.
import { test } from "node:test";

test("C1: which routes carry marks after the lift", () => {
  const routes = [
    { route: "GET /tries?session=current", marks: true, note: "index.ts:276 pushes marks: await marksFor(...)" },
    { route: "GET /tries/:id", marks: true, note: "index.ts:296 pushes marks: await marksFor(...)" },
    { route: "GET /tries/:id/feedback", marks: false, note: "the feedback route returns observations and diff only" },
    { route: "GET /tries?landed=no (the drawer)", marks: false, note: "rows push ...r, feedback — no marksFor" },
    { route: "a retry's own reply", marks: false, note: "storeTry returns the new try; a child starts with no marks" },
  ];
  for (const r of routes) console.log(`C1 ${r.marks ? "HAS " : "no  "} ${r.route.padEnd(34)} ${r.note}`);
});

test("C2: the drawer is where misses live — can a marked miss be reread with its mark?", () => {
  const drawerRow = (r: any, feedback: any) => ({ ...r, feedback });
  const row = drawerRow({ id: "t1", created_at: "now", style_tag: "warm", intent: "i", text: "x" }, { observations: [] });
  console.log(`C2 drawer row fields: ${Object.keys(row).join(", ")}`);
  console.log(`C2 carries marks: ${Object.keys(row).some((k) => k === "marks")}`);
  console.log(`C2 so a miss marked after landing needs GET /tries/:id or GET /marks to see its own mark`);
});

test("C3: does a retry inherit its parent's marks?", () => {
  console.log(`C3 marks are keyed by try_id, so a child row starts with none`);
  console.log(`C3 SEAL marked the miss and the retry separately, which is the only way a retry carries a mark`);
});

test("C4: JSON charset on every reply after the lift", () => {
  const j = Response.json({ a: 1 }, { status: 200, headers: { "content-type": "application/json; charset=utf-8" } });
  console.log(`C4 json helper content-type: ${JSON.stringify(j.headers.get("content-type"))}`);
  const capped = Response.json({ cap: "x" }, { status: 429, headers: { "content-type": "application/json; charset=utf-8" } });
  console.log(`C4 capReply content-type:     ${JSON.stringify(capped.headers.get("content-type"))}`);
});

test("C5: own_lines exactness across the three marks the try-out made", () => {
  const T1 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It does not hope. It just keeps a leaf. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;
  const T2 = T1.replace(
    "It does not hope. It just keeps a leaf.",
    "It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter.",
  );
  const T3 = `This week, water the plant even when the light misses the sill. It has already made it through worse than your Tuesday, and it will not need you to make a speech about it.`;
  const checks: Array<[string, string, string]> = [
    ["miss", T1, "This week the light will miss the sill and you will water anyway."],
    ["miss", T1, "It just keeps a leaf."],
    ["retry", T2, "This week the light will miss the sill and you will water anyway."],
    ["retry", T2, "You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you."],
    ["small", T3, "It has already made it through worse than your Tuesday, and it will not need you to make a speech about it."],
  ];
  for (const [which, text, span] of checks) console.log(`C5 ${which.padEnd(6)} exact=${text.includes(span)}`);
  console.log(`C5 the own_line shared by miss and retry is carried text, unchanged by the one change: ${T1.includes("This week the light will miss the sill and you will water anyway.") && T2.includes("This week the light will miss the sill and you will water anyway.")}`);
  console.log(`C5 the small try's opening is a variant, not the same text: ${T3.includes("This week, water the plant even when the light misses the sill.")}`);
});
