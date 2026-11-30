// TAFFY run 4, probe 2: the five rough spots the try-out named, checked against the code.
import { test } from "node:test";
import { feedbackFor } from "../../../app/src/feedback/index.ts";
import { observe } from "../../../app/src/feedback/observe.ts";
import { sentencesOf } from "../../../app/src/feedback/text.ts";

test("R1: charset on a JSON reply vs the plain-text arrival", async () => {
  const j = Response.json({ a: 1 });
  const t = new Response("hi", { headers: { "content-type": "text/plain; charset=utf-8" } });
  console.log(`R1 Response.json content-type: ${JSON.stringify(j.headers.get("content-type"))}`);
  console.log(`R1 GET / content-type:         ${JSON.stringify(t.headers.get("content-type"))}`);
  console.log(`R1 the JSON reply names utf-8: ${/charset=utf-8/i.test(j.headers.get("content-type") ?? "")}`);
});

test("R2: a parent observation vanishing when the retry changes sentence count", () => {
  // The sentence-length line needs six or more sentences (observe.ts).
  const short = "One. Two. Three. Four. Five.";
  const long = "One. Two. Three. Four. Five. Six.";
  console.log(`R2 5 sentences: ${JSON.stringify(observe(short).map((o) => o.feature))}`);
  console.log(`R2 6 sentences: ${JSON.stringify(observe(long).map((o) => o.feature))}`);
  // Try 2 of the cold try-out had 2 sentences, so no thirds.
  const t2 = "Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it; and nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.";
  console.log(`R2 try 2 sentences=${sentencesOf(t2).length} features=${JSON.stringify(feedbackFor(t2, null, null).observations.map((o) => o.feature))}`);
  console.log(`R2 the sentence-length line cannot appear with fewer than 6 sentences: ${!feedbackFor(t2, null, null).observations.some((o) => o.feature === "Sentence length")}`);
});

test("R3: what a session view carries, and what it leaves out", () => {
  // Mirrors index.ts:269 — tryView(t) plus feedback. tryView spreads the row and parses rough_edges.
  const row = { id: "t1", text: "x", intent: "i", diagnosis: "d", rough_edges: "[]", prompt_text: null, prompt_id: null, prompt_form: null, prompt_style: null, prompt_author: null, prompt_author_death_year: null, prompt_subject: null, created_at: "now" };
  const view = { ...row, rough_edges: JSON.parse(row.rough_edges) };
  const keys = Object.keys(view);
  console.log(`R3 session-view row fields: ${keys.join(", ")}`);
  console.log(`R3 carries marks: ${keys.some((k) => /mark|own_line|what_tried|why_back/.test(k))}`);
  console.log(`R3 the marks live only on GET /marks, which the agent called separately`);
});

test("R4: one diagnosis per try — last write wins, absent keeps", () => {
  // Mirrors index.ts:307 COALESCE(?, diagnosis).
  const coalesce = (given: string | null, existing: string | null) => given ?? existing;
  console.log(`R4 first write:  ${coalesce("long before-verdict", null)}`);
  console.log(`R4 second write: ${coalesce("short after-verdict", "long before-verdict")}  <- replaces`);
  console.log(`R4 absent write: ${coalesce(null, "short after-verdict")}  <- keeps`);
  console.log(`R4 so there is one slot, and the earlier reasoning is overwritten`);
});

test("R5: rough edges on a retry — does the code carry them", () => {
  // Mirrors index.ts:224: the child insert passes edges.value from the retry body only.
  const childEdges = (retryBody: { rough_edges?: unknown }) => (retryBody.rough_edges ? "carried" : "null");
  console.log(`R5 retry sending no rough_edges: ${childEdges({})}`);
  console.log(`R5 retry sending rough_edges:    ${childEdges({ rough_edges: [{ span: "x", reason: "y" }] })}`);
  console.log(`R5 the parent keeps its own; the child starts empty unless the agent retypes`);
});
