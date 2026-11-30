// TAFFY run 6, probe 5: is the stitch required or optional, and does it accept a hollow answer?
import { test } from "node:test";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../../../app/src/index.ts", import.meta.url), "utf8");

test("L1: is a stitch demanded before the next try?", () => {
  // Does POST /tries check for a stitch on the previous try?
  const storeTry = src.slice(src.indexOf("async function storeTry"), src.indexOf("async function agentRoutes"));
  console.log(`L1 storeTry mentions stitch: ${/stitch/i.test(storeTry)}`);
  console.log(`L1 the only stitch mention in storeTry: ${JSON.stringify((storeTry.match(/.*stitch.*/gi) ?? []))}`);
  console.log(`L1 so a try is stored whether or not the previous one was stitched: the pause is an invitation, not a gate`);
});

test("L2: is the stitch body checked for substance, or only for presence?", () => {
  const stitch = src.slice(src.indexOf('if (action === "stitch")'), src.indexOf('if (action === "mark")'));
  console.log(`L2 thread check: ${JSON.stringify((stitch.match(/const thread = .*/) ?? [])[0])}`);
  console.log(`L2 deltas check: ${JSON.stringify((stitch.match(/const deltas = .*/) ?? [])[0])}`);
  console.log(`L2 thread is required (str() means non-empty); deltas and quotes are not required`);
  console.log(`L2 so "x" as a thread would be accepted — the workshop does not judge whether it is a pattern`);
});

test("L3: quotes are checked exact, so a thread cannot cite invented words", () => {
  const stitch = src.slice(src.indexOf('if (action === "stitch")'), src.indexOf('if (action === "mark")'));
  console.log(`L3 exact check present: ${/src\.text\.includes\(line\)/.test(stitch)}`);
  console.log(`L3 a quote from another try is looked up by try_id: ${/await getTry\(env, agentId, tryId\)/.test(stitch)}`);
  console.log(`L3 a quote naming the stitched try itself uses t: ${/tryId === t\.id \? t :/.test(stitch)}`);
});

test("L4: one stitch per try — replace or refuse?", () => {
  const stitch = src.slice(src.indexOf('if (action === "stitch")'), src.indexOf('if (action === "mark")'));
  console.log(`L4 upsert present: ${/ON CONFLICT\(try_id\) DO UPDATE/.test(stitch)}`);
  console.log(`L4 reply says it replaced: ${/This stitch replaces the one you wrote on this try before/.test(stitch)}`);
});

test("L5: the knot question has no field of its own", () => {
  const stitch = src.slice(src.indexOf('if (action === "stitch")'), src.indexOf('if (action === "mark")'));
  console.log(`L5 knot_try_id is stored: ${/place\.knot/.test(stitch)}`);
  console.log(`L5 a body field for the knot answer: ${/body\.knot|knot_note|knot_answer/.test(stitch)}`);
  console.log(`L5 so the knot question is asked but its answer lands in thread or deltas — STRIX's own complaint`);
});
