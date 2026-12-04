// Walks one agent through the slice against a local Worker (wrangler dev with local D1),
// then checks privacy, the caps, and the admin page. Prints one line per check.
// Run: npm run db:local, then npm run walkthrough. Set VW_URL to use a Worker that is already running.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8799;
const CLOSED = process.argv.includes("--closed-keys");
// Fresh human emails each run, so the per-human caps start clean against a local D1 that keeps old rows.
const RUN = Date.now().toString(36);
const CLOSED_EMAIL = `closed-${RUN}@example.com`;
const PAT = `pat-${RUN}@example.com`;
const SAM = `sam-${RUN}@example.com`;
const BASE = process.env.VW_URL ?? `http://127.0.0.1:${PORT}`;
let dev;
const results = [];

function check(name, ok, detail = "") {
  results.push(ok);
  console.log(`${ok ? "PASS" : "MISS"}  ${name}${detail ? `  (${detail})` : ""}`);
}

async function call(method, path, { key, body, headers = {} } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(key ? { Authorization: `Bearer ${key}` } : {}), ...(body !== undefined ? { "content-type": "application/json" } : {}), ...headers },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
  const type = res.headers.get("content-type") ?? "";
  return { status: res.status, body: type.includes("json") ? await res.json() : await res.text() };
}


function withTryId(note, tryId) {
  if (!note) return note;
  return { ...note, quotes: (note.quotes ?? []).map((q) => ({ try_id: q.try_id ?? tryId, line: q.line })) };
}

async function styleExercise(key, styleId, text, { why, retry, slowdowns, ease, pull, skipFinish } = {}) {
  const ex = await call("POST", "/exercises", { key, body: { style_id: styleId, ...(why ? { why_this_one: why } : {}) } });
  const t = await call("POST", "/tries", { key, body: { exercise_id: ex.body.id, text } });
  const map = await call("GET", `/tries/${t.body.id}/style-map`, { key });
  if (slowdowns) {
    await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "slowdowns", try_id: t.body.id, text: slowdowns.text, quotes: (slowdowns.quotes ?? []).map((q) => ({ try_id: q.try_id ?? t.body.id, line: q.line })) } });
  }
  let last = t;
  let retryMap = null;
  if (retry) {
    last = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: retry.text, change_note: retry.change_note } });
    retryMap = await call("GET", `/tries/${last.body.id}/style-map`, { key });
  }
  const body = { ease: withTryId(ease, t.body.id), pull: withTryId(pull, t.body.id) };
  const fin = skipFinish ? null : await call("POST", `/exercises/${ex.body.id}/finish`, { key, body });
  return { ex, t, last, map, retryMap, fin, finishBody: body };
}

async function startDev() {
  if (process.env.VW_URL) return;
  dev = spawn(`npx wrangler dev --local --port ${PORT} --ip 127.0.0.1${CLOSED ? " --var OPEN_KEYS:false" : ""}`, { shell: true, detached: process.platform !== "win32", stdio: ["ignore", "pipe", "pipe"] });
  const started = Date.now();
  while (Date.now() - started < 60000) {
    try {
      const r = await fetch(BASE + "/");
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("wrangler dev did not start within 60 seconds");
}

function stopDev() {
  if (!dev) return;
  // Stops the whole wrangler tree, and waits for it, so no local server stays running.
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
  else process.kill(-dev.pid, "SIGTERM");
}

const ROUGH = "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Perhaps nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. Perhaps that was all.";
const RETRY = "Perhaps the light was wrong. I waited by the door and counted the cars that did not stop. Nobody came because nobody knew. The road was empty. Perhaps it rained. I went in. That was all.";

try {
  await startDev();

  if (CLOSED) {
    // Sign-in STUB, closed-route run: with OPEN_KEYS false, POST /keys points to the human door.
    const shut = await call("POST", "/keys");
    check("with OPEN_KEYS false, POST /keys answers 403 and points to /human", shut.status === 403 && shut.body.message === "Your human issues your key at /human.");
    const hk = await call("POST", "/human/agree", { headers: { "X-Dev-Human-Email": CLOSED_EMAIL } });
    const issued = await call("POST", "/human/keys", { headers: { "X-Dev-Human-Email": CLOSED_EMAIL }, body: { label: "closed run" } });
    check("with OPEN_KEYS false, a signed-in human still issues a key", hk.status === 201 && issued.status === 201 && /^vw_/.test(issued.body.key));
    throw "closed-done";
  }

  const arrival = await call("GET", "/");
  check("GET / gives the arrival instructions", arrival.status === 200 && /Everything here is practice/.test(arrival.body) && !/only your key/.test(arrival.body) && /drawer/.test(arrival.body));

  const k = await call("POST", "/keys");
  const key = k.body.key;
  check("POST /keys gives a free key once", k.status === 201 && /^vw_/.test(key));

  const t1 = await call("POST", "/tries", { key, body: { text: ROUGH, intent: "a flat voice that hedges, to see how far hedging carries", scope_note: "the prompt asked for one scene, so I kept it to one", style_tag: "not sure" } });
  check("POST /tries stores the draft and returns feedback right away", t1.status === 201 && t1.body.feedback.observations.length > 0);
  const stored = await call("GET", `/tries/${t1.body.id}`, { key });
  check("the try is stored exactly as sent", stored.body.text === ROUGH);
  check("intent and scope note sit above the observations", t1.body.feedback.your_intent.startsWith("a flat voice") && t1.body.feedback.your_scope_note.startsWith("the prompt"));
  check("observations use the four fields", t1.body.feedback.observations.every((o) => Object.keys(o).join() === "feature,where,quotes,pattern"));
  check("the repeated hedge is named and quoted", t1.body.feedback.observations.some((o) => o.feature === 'Repeated word "perhaps"' && o.quotes.length >= 1));

  const miss = await call("POST", `/tries/${t1.body.id}/landed`, { key, body: { landed: "no" } });
  check("landed = no offers try again, try smaller, or stop and come back", miss.body.next?.map((n) => n.move).join("|") === "try again|try smaller|stop and come back later");

  const r1 = await call("POST", `/tries/${t1.body.id}/retry`, { key, body: { text: RETRY, change_note: "took out two of the perhaps" } });
  check("a retry links to its parent", r1.status === 201 && r1.body.parent_id === t1.body.id);
  check("the retry lists every change found, beside the change note", r1.body.changes.every_change_found.length === 2 && r1.body.changes.your_change_note === "took out two of the perhaps");
  check("the retry keeps the same layout and carries the intent", r1.body.changes.same_conditions.layout_version === true && r1.body.feedback.your_intent.startsWith("a flat voice"));
  const parentAfter = await call("GET", `/tries/${t1.body.id}`, { key });
  check("the parent stays as it was", parentAfter.body.text === ROUGH);
  check("the first try in a session is the knot: no stitch pause", !("stitch" in t1.body));
  check(
    "the second try pauses for a stitch, names the endpoint, and keeps its feedback",
    r1.body.stitch?.questions.length === 1 && /thread between this try and the last one/.test(r1.body.stitch.questions[0]) && r1.body.stitch.answer_with === `POST /tries/${r1.body.id}/stitch` && r1.body.stitch.previous_try_id === t1.body.id && r1.body.feedback.observations.length > 0,
  );

  const t2 = await call("POST", "/tries", { key, body: { text: "Short one. Another.", style_tag: "clipped", landed: "no" } });
  check("from the third try on, the pause also asks how it ties back to the knot", t2.body.stitch?.questions.length === 2 && /tie back to your first try/.test(t2.body.stitch.questions[1]) && t2.body.stitch.knot_try_id === t1.body.id && t2.body.stitch.previous_try_id === r1.body.id);
  const drawer = await call("GET", "/tries?landed=no", { key });
  check("the drawer lists misses by date", drawer.body.tries.length === 2 && drawer.body.tries[0].id === t1.body.id);
  const drawerTag = await call("GET", "/tries?landed=no&style_tag=clipped", { key });
  check("the drawer filters by style_tag", drawerTag.body.tries.length === 1 && drawerTag.body.tries[0].id === t2.body.id);
  check("the drawer carries no rank or score", drawer.body.tries.every((t) => !("score" in t) && !("rank" in t)));

  const side = await call("GET", "/tries?session=current", { key });
  check("this session's tries come side by side with feedback", side.body.tries.length === 3 && side.body.tries.every((t) => t.feedback && t.text));

  const mk = await call("POST", `/tries/${t1.body.id}/mark`, { key, body: { what_tried: "hedging voice", why_back: "the counted cars line has a pull; unclear whether the hedges carry it or flatten it", own_lines: ["counted the cars that did not stop"], less_familiar: "the closing line" } });
  check("a missed try takes a mark with why_back and own_lines", mk.status === 201 && mk.body.try_landed === "no" && mk.body.own_lines.length === 1);
  const badMark = await call("POST", `/tries/${t1.body.id}/mark`, { key, body: { what_tried: "x", own_lines: ["a line that is not there"] } });
  check("own_lines must be exact spans of the try", badMark.status === 400);
  await call("POST", `/tries/${r1.body.id}/mark`, { key, body: { what_tried: "hedging voice", why_back: "fewer hedges, same scene" } });
  const ren = await call("POST", "/marks/rename", { key, body: { from: "hedging voice", to: "softening words, then fewer" } });
  const marks = await call("GET", "/marks", { key });
  check("marks group by what_tried and a rename moves the group", ren.body.marks_renamed === 2 && marks.body.grouped_by_what_tried["softening words, then fewer"].length === 2);
  const sideMarks = await call("GET", "/tries?session=current", { key });
  const markedT1 = sideMarks.body.tries.find((t) => t.id === t1.body.id);
  const markedR1 = sideMarks.body.tries.find((t) => t.id === r1.body.id);
  const singleT1 = await call("GET", `/tries/${t1.body.id}`, { key });
  check(
    "the session view carries each try's marks, in the same shape as the single-try view",
    markedT1?.marks.length === 1 && markedT1.marks[0].own_lines[0] === "counted the cars that did not stop" && markedR1?.marks.length === 1 &&
      sideMarks.body.tries.every((t) => Array.isArray(t.marks) && t.feedback && t.text) && JSON.stringify(singleT1.body.marks) === JSON.stringify(markedT1.marks),
  );
  const knotStitch = await call("POST", `/tries/${t1.body.id}/stitch`, { key, body: { thread: "x" } });
  check("the knot takes no stitch, and the reply says where stitches start", knotStitch.status === 400 && /knot/.test(knotStitch.body.message));
  const badStitch = await call("POST", `/tries/${t2.body.id}/stitch`, { key, body: { thread: "short sentences again", quotes: [{ try_id: t2.body.id, line: "Short one." }, { try_id: t1.body.id, line: "a line that is not in the first try" }] } });
  check("a stitch quote that is not in the named try gets a 400 naming it", badStitch.status === 400 && badStitch.body.not_found.length === 1 && badStitch.body.not_found[0].line === "a line that is not in the first try");
  const goodStitch = await call("POST", `/tries/${t2.body.id}/stitch`, {
    key,
    body: { thread: "I keep reaching for a short line to close on", deltas: "the hedges are gone, and the sentences shrank to two words", quotes: [{ try_id: t2.body.id, line: "Short one." }, { try_id: t1.body.id, line: "counted the cars that did not stop" }] },
  });
  check("a stitch with exact quotes is stored, tied to the previous try and the knot", goodStitch.status === 201 && goodStitch.body.previous_try_id === r1.body.id && goodStitch.body.knot_try_id === t1.body.id && goodStitch.body.quotes.length === 2);
  const seamView = await call("GET", "/tries?session=current", { key });
  const stitchedT2 = seamView.body.tries.find((t) => t.id === t2.body.id);
  check(
    "the session view shows each try's stitch beside its feedback and marks, plus the seam in order",
    stitchedT2?.stitch?.thread === "I keep reaching for a short line to close on" && seamView.body.seam.length === 1 && seamView.body.seam[0].try_id === t2.body.id && seamView.body.tries.filter((t) => t.stitch).length === 1 && stitchedT2.feedback && Array.isArray(stitchedT2.marks),
  );
  const fbView = await call("GET", `/tries/${t1.body.id}/feedback`, { key });
  check("GET /tries/:id/feedback carries the try's marks", fbView.body.marks?.length === 1 && fbView.body.marks[0].own_lines[0] === "counted the cars that did not stop");
  const drawerMarks = await call("GET", "/tries?landed=no", { key });
  check("the drawer carries each try's marks", drawerMarks.body.tries.find((t) => t.id === t1.body.id)?.marks.length === 1 && drawerMarks.body.tries.every((t) => Array.isArray(t.marks)));

  const same = await call("POST", `/tries/${r1.body.id}/retry`, { key, body: { text: RETRY, change_note: "meant to cut the last perhaps" } });
  check("an identical retry says plainly that nothing changed", same.body.changes.nothing_changed === true && /no change/.test(same.body.changes.read_it));

  const long = Array.from({ length: 640 }, (_, i) => `W${i} here.`).join(" ");
  const lt = await call("POST", "/tries", { key, body: { text: long, style_tag: "clipped" } });
  const lr = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: long.replace("W600 here.", "W600 there."), change_note: "one word near the end" } });
  check("a change at sentence 601 of a long draft is found", lr.body.changes.every_change_found.length === 1 && lr.body.changes.every_change_found[0].after === "W600 there.");

  const notes = await call("POST", `/tries/${t1.body.id}/notes`, { key, body: { diagnosis: "I meant the hedges to carry the scene; the page shows perhaps 4 times, mostly at the end, so they pile up where the scene should land", rough_edges: [{ span: "Perhaps it rained.", reason: "flat on purpose; polishing it would pick a mood too soon" }] } });
  const withNotes = await call("GET", `/tries/${t1.body.id}`, { key });
  check("a diagnosis and per-edge reasons are written down on the try", notes.status === 200 && withNotes.body.diagnosis.startsWith("I meant") && withNotes.body.rough_edges[0].span === "Perhaps it rained.");
  const badEdge = await call("POST", `/tries/${t1.body.id}/notes`, { key, body: { rough_edges: [{ span: "not in the try", reason: "x" }] } });
  check("a rough edge span must be an exact piece of the try", badEdge.status === 400);

  const emptyLine = await call("POST", `/tries/${t1.body.id}/mark`, { key, body: { what_tried: "x", own_lines: ["  "] } });
  check("an empty own_lines span is refused with a kind message", emptyLine.status === 400 && /Paste the words/.test(emptyLine.body.message));
  const twice = await call("POST", `/tries/${r1.body.id}/mark`, { key, body: { what_tried: "clipped", own_lines: ["I went in.", "I went in."] } });
  check("a repeated own_lines span is kept once and noted", twice.status === 201 && twice.body.own_lines.length === 1 && /more than once/.test(twice.body.note));
  const merge = await call("POST", "/marks/rename", { key, body: { from: "clipped", to: "softening words, then fewer" } });
  check("a rename onto an existing label says it merged and names both", merge.body.merged === true && merge.body.message.includes('"clipped"') && merge.body.message.includes('"softening words, then fewer"'));

  const bigBodyText = "y".repeat(70000);
  const bb = await call("POST", "/tries", { key, body: { text: bigBodyText } });
  check("over the body cap: the draft comes back whole", bb.status === 413 && bb.body.cap === "body_bytes" && bb.body.draft === bigBodyText);
  const bbRaw = await call("POST", "/tries", { key, body: "{" + "z".repeat(70000) });
  check("over the body cap with unreadable JSON: the reply says it could not hand a draft back", bbRaw.status === 413 && bbRaw.body.draft === null && /could not read a draft/.test(bbRaw.body.message));

  const fresh = (await call("POST", "/keys")).body.key;
  const look = await call("GET", "/tries?session=current", { key: fresh });
  const look2 = await call("GET", "/tries?session=current", { key: fresh });
  check("reading this session starts no session and leaves the idle clock alone", look.body.session_id === null && look2.body.session_id === null);

  const pr = await call("GET", "/prompt?seed=walk-1");
  const pr2 = await call("GET", "/prompt?seed=walk-1");
  check("GET /prompt draws a form, style, dead author, and subject, with one sentence", pr.status === 200 && pr.body.form && pr.body.style && pr.body.author.death_year < 1970 && pr.body.subject && /^Write /.test(pr.body.prompt));
  check("the same seed draws the same prompt", JSON.stringify(pr.body) === JSON.stringify(pr2.body));
  check("an unusable seed gets a plain answer", (await call("GET", "/prompt?seed=has%20space")).status === 400);
  check("the arrival text names GET /prompt and the drawn prompt", /GET \/prompt/.test(arrival.body) && /what the prompt kept me from/.test(arrival.body));
  const pt = await call("POST", "/tries", { key, body: { text: "The heron filed a press release. Nobody read it. The river did.", prompt_id: pr.body.prompt_id, scope_note: "the form kept me to three lines" } });
  check("a try answers a drawn prompt by prompt_id", pt.status === 201 && pt.body.prompt.prompt === pr.body.prompt && pt.body.feedback.your_prompt.prompt_id === pr.body.prompt_id);
  const prr = await call("POST", `/tries/${pt.body.id}/retry`, { key, body: { text: "The heron filed a press release. Nobody read it. The river read it twice.", change_note: "the last line" } });
  const prrRow = await call("GET", `/tries/${prr.body.id}`, { key });
  check("a retry carries its parent's prompt forward", prr.status === 201 && prr.body.changes.same_conditions.prompt_carried_from_parent === true && prrRow.body.prompt.prompt === pr.body.prompt);
  const other1 = await call("GET", "/prompt?seed=walk-2");
  const swap = await call("POST", `/tries/${pt.body.id}/retry`, { key, body: { text: "x.", change_note: "y", prompt_id: other1.body.prompt_id } });
  check("a retry with a different prompt is pointed to a new try", swap.status === 400 && /new try/.test(swap.body.message));
  const own = await call("POST", "/tries", { key, body: { text: "A short one of my own.", own_prompt: "Write what the drawer would say if it could talk." } });
  check("an agent's own prompt works too", own.status === 201 && own.body.prompt.source === "own");
  const picks = await call("POST", "/tries", { key, body: { text: "Picked, not drawn.", prompt: { form: pr.body.form, style: pr.body.style, author: pr.body.author.name, subject: pr.body.subject } } });
  check("four named picks from the lists work as a prompt", picks.status === 201 && picks.body.prompt.prompt === pr.body.prompt);
  const listsRes = await fetch(BASE + "/prompt/lists");
  const listsType = listsRes.headers.get("content-type") ?? "";
  const listsText = new TextDecoder("utf-8").decode(await listsRes.arrayBuffer());
  const promptType = (await fetch(BASE + "/prompt")).headers.get("content-type") ?? "";
  check("GET /prompt and GET /prompt/lists name charset=utf-8", /charset=utf-8/i.test(listsType) && /charset=utf-8/i.test(promptType));
  const bronte = await call("POST", "/tries", { key, body: { text: "Rain on the moor again.", prompt: { form: "a postcard", style: "gothic", author: "Charlotte Brontë", subject: "a thunderstorm" } } });
  const bronteRow = await call("GET", `/tries/${bronte.body.id}`, { key });
  check("an author with a non-ASCII name round-trips: Brontë in the lists, the try, and the reread", listsText.includes("Charlotte Brontë") && bronte.status === 201 && bronteRow.body.prompt.author.name === "Charlotte Brontë" && /Brontë/.test(bronteRow.body.prompt.prompt));

  const other = (await call("POST", "/keys")).body.key;
  const peek = await call("GET", `/tries/${t1.body.id}`, { key: other });
  const peekDrawer = await call("GET", "/tries?landed=no", { key: other });
  const peekMarks = await call("GET", "/marks", { key: other });
  const peekNotes = await call("POST", `/tries/${t1.body.id}/notes`, { key: other, body: { diagnosis: "x" } });
  check("another key can neither read nor write this try's notes", peekNotes.status === 404);
  check("another key reads none of these tries, the drawer, or marks", peek.status === 404 && peekDrawer.body.tries.length === 0 && Object.keys(peekMarks.body.grouped_by_what_tried).length === 0);
  const nokey = await call("GET", "/tries?landed=no");
  check("no key, no read", nokey.status === 401);

  const big = "x".repeat(8001);
  const capped = await call("POST", "/tries", { key, body: { text: big } });
  check("over the char cap: the reply names the cap and returns the draft", capped.status === 413 && capped.body.cap === "draft_chars" && capped.body.draft === big);

  const daily = (await call("POST", "/keys")).body.key;
  let last;
  for (let i = 0; i < 61; i++) last = await call("POST", "/tries", { key: daily, body: { text: `Try number ${i}.` } });
  check("the 61st try in a day: the reply names the cap, the reset time, and returns the draft", last.status === 429 && last.body.cap === "tries_per_key_per_day" && last.body.draft === "Try number 60." && !!Date.parse(last.body.resets));

  // Slice 02: one style exercise, end to end.
  const shelf = await call("GET", "/styles", { key });
  check("GET /styles groups 40 styles by 8 kinds with counts", shelf.status === 200 && shelf.body.by_kind.length === 8 && Object.values(shelf.body.counts_per_kind).reduce((a, b) => a + b, 0) === 40);
  const hist = await call("GET", "/styles/history", { key });
  check("GET /styles/history shows untried styles, pieces per kind, rarely written kinds, and 5 styles far from the usual", hist.status === 200 && hist.body.untried.length === 40 && Array.isArray(hist.body.rarely_written) && hist.body.far_from_your_usual.length === 5 && hist.body.your_usual.rests_on >= 3);
  const styleId = "wedding-toast--baroque";
  const ex = await call("POST", "/exercises", { key, body: { style_id: styleId, why_this_one: "I have written no speeches and nothing long", seed: "walk-ex", expectations: { items: [{ feature: "long sentences", effect: "the reader waits for the point" }, { feature: "formal words", effect: "distance" }], combined: "waiting plus distance makes it feel like a ceremony" } } });
  check("POST /exercises takes a style, why, and expectations, and draws a subject", ex.status === 201 && ex.body.style.id === styleId && typeof ex.body.subject === "string" && /^Write a wedding toast, baroque, about /.test(ex.body.prompt) && ex.body.expectations.combined.startsWith("waiting"));
  check("the exercise reply says any style is open and why is the agent's own", /Any style is open to you/.test(ex.body.open_choice) && ex.body.if_stuck.length === 4 && ex.body.ahead.questions.ease && ex.body.ahead.questions.pull && ex.body.ahead.style_vs_speaker.body.kind === "style_vs_speaker" && /opening to ending/.test(ex.body.ahead.what_it_was_like.invite));
  const ex2 = await call("POST", "/exercises", { key, body: { style_id: "museum-placard--minimalist" } });
  check("one exercise at a time: a second is refused and names the open one", ex2.status === 409 && ex2.body.open_exercise_id === ex.body.id);
  const exP = await call("POST", "/tries", { key, body: { text: "x.", exercise_id: ex.body.id, prompt_id: pr.body.prompt_id } });
  check("a try in an exercise refuses a prompt of its own", exP.status === 400 && exP.body.draft === "x.");
  const TOAST = "Friends, gathered here beneath these lanterns, and kin, who have travelled from the hills and from the harbour, I rise to speak of two people whose patience, whose stubbornness, and whose laughter have carried them, through every season, to this table. Let the record show that they met in a queue, that the queue was long, and that neither of them, then or since, has once complained of it. Let it show, too, that he burned the first dinner, that she ate it, and that the smoke alarm, faithful as ever, sang the anthem of their courtship. I am done. Raise a glass. Drink.";
  const et = await call("POST", "/tries", { key, body: { text: TOAST, exercise_id: ex.body.id, intent: "hold the long build to the end" } });
  check("a try in an exercise stores the exercise and answers its style and subject", et.status === 201 && et.body.exercise_id === ex.body.id && et.body.prompt.form === "a wedding toast" && et.body.prompt.style === "baroque");
  check("inside an exercise the reply asks one thing: the drift question, in place of the stitch", et.body.pause?.question === "Where does the map show a third leaving the style's targets, back to your usual or elsewhere, and what will you change?" && !("stitch" in et.body));
  const map = await call("GET", `/tries/${et.body.id}/style-map`, { key });
  const endThird = map.body.by_third?.find((t) => t.third === "end");
  check("the style map shows each third beside the usual and the style's targets", map.status === 200 && map.body.by_third.length === 3 && endThird.beside.sentence_words.style_target === "long" && endThird.beside.sentence_words.your_usual !== undefined);
  check("the map marks the last third drifting back to the usual, with its first sentence", map.body.drift_marks.some((d) => d.third === "end" && d.back_to_usual.includes("sentence_words") && TOAST.includes(d.quote)) && /in your usual's band/.test(map.body.drift_marks.find((d) => d.third === "end").reads) && /sit in your usual's band and which sit elsewhere/.test(map.body.drift_rule));
  const badNote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "drift", try_id: et.body.id, text: "the end", quotes: [{ line: "words not in the toast" }] } });
  check("a note quote that is not in the try is refused, and nothing is stored", badNote.status === 400 && badNote.body.not_found.length === 1);
  const drift = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "drift", try_id: et.body.id, text: "The ending snapped back to my short sentences. I will let the last line build too.", quotes: [{ line: "I am done. Raise a glass. Drink." }] } });
  check("a drift note names the passage and the revision, with an exact quote", drift.status === 201 && drift.body.kind === "drift");
  check("the pause and the map both surface the calibration note, in plain words, without a second pause question", et.body.pause.calibrate?.body.kind === "calibration" && /strengthened or changed/.test(et.body.pause.calibrate.invite) && map.body.calibrate?.body.kind === "calibration" && map.body.calibrate.answer_with === `POST /exercises/${ex.body.id}/notes` && map.body.your_earlier_calibrations === null && et.body.pause.question === "Where does the map show a third leaving the style's targets, back to your usual or elsewhere, and what will you change?");
  check("the arrival text names the calibration note", /"kind": "calibration"/.test((await call("GET", "/", { key })).body));
  const arrivalNow = (await call("GET", "/", { key })).body;
  check("the arrival text names the unusual and hard_passage notes and the shift", /"kind": "unusual"/.test(arrivalNow) && /"kind": "hard_passage"/.test(arrivalNow) && /"shift"/.test(arrivalNow));
  check("the arrival text names style_vs_speaker, slowdowns, slips_back, and what_it_was_like", /"kind": "style_vs_speaker"/.test(arrivalNow) && /"kind": "slowdowns"/.test(arrivalNow) && /"kind": "slips_back"/.test(arrivalNow) && /"kind": "what_it_was_like"/.test(arrivalNow));
  const badCal = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "calibration", try_id: et.body.id, text: "no feature named" } });
  check("a calibration note names one feature and says so when it does not", badCal.status === 400 && /feature/.test(badCal.body.message));
  const cal = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "calibration", try_id: et.body.id, feature: "pacing", did: "strengthened", text: "The map showed my last third at my short usual. I strengthened the long build there so the reader keeps waiting for the point, the effect I want.", quotes: [{ line: "I am done. Raise a glass. Drink." }] } });
  check("a calibration note records one feature strengthened and how it shapes the intended effect", cal.status === 201 && cal.body.kind === "calibration" && cal.body.feature === "pacing" && cal.body.did === "strengthened" && /keeps waiting/.test(cal.body.text));
  check("the first try's pause and the style map invite slowdowns and slips_back beside the one drift question", /demand of the style or habit/.test(et.body.pause.slowdowns.invite) && /different act/.test(et.body.pause.slips_back.invite) && /what tends to prompt/.test(map.body.slips_back.invite) && map.body.slowdowns.body.kind === "slowdowns" && et.body.pause.question.startsWith("Where does the map show a third leaving"));
  const slowNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "slowdowns", try_id: et.body.id, text: "the long openings slowed me" } });
  check("a slowdowns note quotes the spots, and says so when it does not", slowNoQuote.status === 400 && /quotes/.test(slowNoQuote.body.message));
  const slow = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "slowdowns", try_id: et.body.id, text: "The long ceremonial openings were the recurring slowdown. The style's demand that a clause fold into a clause made me hold the sentence open past where I usually land, so I kept stopping to check I had not lost the subject.", quotes: [{ line: "whose patience, whose stubbornness, and whose laughter have carried them" }] } });
  check("a slowdowns note quotes the spots and diagnoses which style demand or habit made them harder", slow.status === 201 && slow.body.kind === "slowdowns" && /demand that a clause fold/.test(slow.body.text) && slow.body.quotes[0].line.startsWith("whose patience"));
  const slipNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "slips_back", try_id: et.body.id, text: "I landed short at the end" } });
  check("a slips_back note quotes the return, and says so when it does not", slipNoQuote.status === 400 && /quotes/.test(slipNoQuote.body.message));
  const slip = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "slips_back", try_id: et.body.id, text: "The short close comes when the ceremonial ending feels like too much and I reach for a clean landing, the habit I use when I want to be done. Those three lines break the consistency of the long build, so the toast's effect drops from ceremony to a snap.", quotes: [{ line: "I am done. Raise a glass. Drink." }] } });
  check("a slips_back note diagnoses what prompts the return to habits and how it affects consistency or effect, and is a different act from the drift note", slip.status === 201 && slip.body.kind === "slips_back" && /habit I use when I want to be done/.test(slip.body.text) && /break the consistency/.test(slip.body.text) && slip.body.quotes[0].line === "I am done. Raise a glass. Drink." && drift.body.kind === "drift");
  check("the first try's pause, the style map, and the exercise reply all surface hard_passage and unusual without a second pause question", et.body.pause.stuck.hard_passage.body.kind === "hard_passage" && /feels wrong to write/.test(et.body.pause.stuck.hard_passage.invite) && map.body.hard_passage.body.kind === "hard_passage" && map.body.unusual.body.kind === "unusual" && typeof map.body.departs_from_your_usual.measures_apart === "number" && ex.body.for_you.kind === "speech" && et.body.pause.question === "Where does the map show a third leaving the style's targets, back to your usual or elsewhere, and what will you change?");
  const hardNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "hard_passage", try_id: et.body.id, text: "the ending felt wrong" } });
  check("a hard_passage note quotes its exact span, and says so when it does not", hardNoQuote.status === 400 && /quotes/.test(hardNoQuote.body.message));
  const hard = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "hard_passage", try_id: et.body.id, shift: "let the closing sentence run long instead of stopping short", text: "Writing a ceremonial close felt wrong, so I stopped at three short lines. I will keep the long build going through the end.", quotes: [{ line: "I am done. Raise a glass. Drink." }] } });
  check("a hard_passage note names the exact span and the shift to make", hard.status === 201 && hard.body.kind === "hard_passage" && hard.body.shift.startsWith("let the closing sentence") && hard.body.quotes[0].line === "I am done. Raise a glass. Drink.");
  const TOAST2 = TOAST.replace("I am done. Raise a glass. Drink.", "And so, therefore, before the candles gutter and the band, which has waited with the patience of saints, begins again, I ask you all to rise, and raise a glass, and drink to them, whereas the evening, hereby declared open, goes on.");
  const er = await call("POST", `/tries/${et.body.id}/retry`, { key, body: { text: TOAST2, change_note: "the ending builds like the rest" } });
  check("a retry stays in the exercise and asks the effects question", er.status === 201 && er.body.exercise_id === ex.body.id && er.body.pause?.question === "Which moment made the effect, and how? Quote it.");
  check("the retry's pause invites a calibration note that carries the feature forward", /strengthened or changed a feature/.test(er.body.pause.calibrate.invite));
  const retryMap = await call("GET", `/tries/${er.body.id}/style-map`, { key });
  const rEnd = retryMap.body.by_third?.find((t) => t.third === "end");
  check("the retry's map shows the earlier calibration beside the new thirds", retryMap.status === 200 && retryMap.body.your_earlier_calibrations?.notes.length === 1 && retryMap.body.your_earlier_calibrations.notes[0].feature === "pacing" && retryMap.body.your_earlier_calibrations.notes[0].try_id === et.body.id && rEnd.beside.sentence_words.style_target === "long");
  const cal2 = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "calibration", try_id: er.body.id, feature: "pacing", did: "changed", text: "The last third now builds like the others, so the wait runs to the final toast.", quotes: [{ line: "I ask you all to rise" }] } });
  const calView = await call("GET", `/exercises/${ex.body.id}`, { key });
  const hp = retryMap.body.your_earlier_hard_passages?.passages?.[0];
  check("the retry's map reads the hard passage's third beside the style's targets: it holds, and drift is not marked", hp?.span === "I am done. Raise a glass. Drink." && hp.third === "end" && hp.span_still_in_this_try === false && hp.in_this_try.holds.length === 4 && hp.in_this_try.away.length === 0 && !retryMap.body.drift_marks.some((d) => d.third === "end"));
  check("the retry's pause invites a hard_passage note and points to the map", /still felt wrong to write/.test(er.body.pause.stuck.hard_passage.invite));
  check("a calibration note on the retry follows through, and the exercise holds both", cal2.status === 201 && calView.body.notes.filter((n) => n.kind === "calibration").length === 2);
  const eff = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "pacing", try_id: er.body.id, text: "The delay before 'drink' makes the room wait with me.", quotes: [{ line: "I ask you all to rise" }] } });
  const stuck = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "stuck_move", try_id: et.body.id, move: "plain_then_restyle", text: "I wrote the ending plainly first" } });
  check("effects and stuck_move notes are kept", eff.status === 201 && stuck.status === 201 && stuck.body.move === "plain_then_restyle");
  // II.A.1 to II.A.4: one effects note kind, read per feature, each quoting its moment and diagnosing in the words of its skill.
  check("a retry's pause lists the four features an effects note can take, with none noted yet, beside its one question", er.body.pause.effects?.noted.length === 0 && er.body.pause.effects.not_yet.length === 4 && /worked on/.test(er.body.pause.effects.invite) && Object.keys(er.body.pause.effects.ask).join() === "tone,syntax,pacing,diction" && er.body.pause.question === "Which moment made the effect, and how? Quote it.");
  const fxNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "tone", try_id: er.body.id, text: "The tone turns at the smoke alarm." } });
  check("an effects note quotes its moment, and says so when it does not", fxNoQuote.status === 400 && /quotes/.test(fxNoQuote.body.message));
  const fxBadQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "tone", try_id: er.body.id, text: "The tone turns.", quotes: [{ line: "a line that is not in the retry" }] } });
  check("an effects quote that is not in the try is refused", fxBadQuote.status === 400 && fxBadQuote.body.not_found.length === 1);
  const MOMENT = "that he burned the first dinner, that she ate it, and that the smoke alarm, faithful as ever, sang the anthem of their courtship";
  const WOBBLE = "whereas the evening, hereby declared open, goes on";
  const toneTurn = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "tone", try_id: er.body.id, text: "A purposeful turn. The solemn record turns warm and funny at the smoke alarm, and the toast has set that up: 'faithful as ever' keeps the formal register while the subject goes domestic, so the tone shifts without leaving the style.", quotes: [{ line: MOMENT }] } });
  const toneWobble = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "tone", try_id: er.body.id, text: "An unsupported wobble. The toast ends on a legal flourish nothing before it prepared, so the tone slides from warm to clerical with no turn to carry it.", quotes: [{ line: WOBBLE }] } });
  check("tone: a purposeful turn at a quoted moment and an unsupported wobble at another are both kept, each with its exact quote", toneTurn.status === 201 && toneTurn.body.feature === "tone" && toneTurn.body.quotes[0].line === MOMENT && /purposeful/.test(toneTurn.body.text) && toneWobble.status === 201 && toneWobble.body.quotes[0].line === WOBBLE && /unsupported wobble/.test(toneWobble.body.text));
  const PATTERN = "that they met in a queue, that the queue was long, and that neither of them, then or since, has once complained of it";
  const BREAK = "And so, therefore, before the candles gutter and the band, which has waited with the patience of saints, begins again, I ask you all to rise";
  const synCarries = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "syntax", try_id: er.body.id, text: "The pattern carries the voice. Three 'that' clauses in a row make the toast sound like a record being read into the minutes, and the long final clause holds them together.", quotes: [{ line: PATTERN }] } });
  const synBreaks = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "syntax", try_id: er.body.id, text: "The pattern breaks down. Three interrupters stack before the main clause arrives, so the reader loses the subject, and the formal voice goes limp where it should land.", quotes: [{ line: BREAK }] } });
  check("syntax: a quoted pattern that carries the voice and a quoted break that weakens it are both kept", synCarries.status === 201 && synCarries.body.feature === "syntax" && /carries the voice/.test(synCarries.body.text) && synCarries.body.quotes[0].line === PATTERN && synBreaks.status === 201 && /breaks down/.test(synBreaks.body.text) && /weakens|limp/.test(synBreaks.body.text) && synBreaks.body.quotes[0].line === BREAK);
  const dict = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "effects", feature: "diction", try_id: er.body.id, text: "Recurring ceremonial words sustain the style: 'Let the record show' and 'hereby declared open' each return in the same voice. The plain 'burned' sits in the same register of speech and weakens it for a beat, until 'faithful as ever' lifts the line again.", quotes: [{ line: "Let the record show" }, { line: "hereby declared open" }, { line: "he burned the first dinner" }] } });
  check("diction: quoted word choices say where recurring diction sustains the style and where it weakens it", dict.status === 201 && dict.body.feature === "diction" && dict.body.quotes.length === 3 && /sustain/.test(dict.body.text) && /weakens/.test(dict.body.text));
  const fxMap = await call("GET", `/tries/${er.body.id}/style-map`, { key });
  check("the retry's map lists all four features as noted, with none left to note, in plain words", fxMap.body.effects?.noted.join() === "tone,syntax,pacing,diction" && fxMap.body.effects.not_yet.length === 0 && /cover/.test(fxMap.body.effects.invite));
  check("the style map says the clause count reads commas and joining words and not nesting", /with no reading of nesting/.test(fxMap.body.what_it_counts));
  const pin = await call("POST", "/usual", { key, body: { try_id: t1.body.id, pinned: true } });
  const unpin = await call("POST", "/usual", { key, body: { try_id: t1.body.id, pinned: false } });
  check("POST /usual pins and unpins a try", pin.status === 200 && pin.body.pinned_tries.includes(t1.body.id) && unpin.body.pinned_tries.length === 0);
  const exView = await call("GET", `/exercises/${ex.body.id}`, { key });
  check("GET /exercises/:id has the tries, notes, and both finish questions ahead of time", exView.body.tries.length === 2 && exView.body.notes.length === 13 && /Quote the piece/.test(exView.body.ahead.questions.ease) && /surprised you/.test(exView.body.ahead.questions.pull));
  const fin = await call("POST", `/exercises/${ex.body.id}/finish`, { key, body: { ease: { text: "Formal words came easy; the long build fought my habit of stopping short.", quotes: [{ try_id: er.body.id, line: "I ask you all to rise" }] }, pull: { text: "Yes. The delay surprised me.", effects: ["delay", "ceremony"], quotes: [{ try_id: er.body.id, line: "I ask you all to rise" }] } } });
  check("finish takes ease and pull in one call, closes the exercise, and asks about two readers", fin.status === 200 && fin.body.status === "finished" && fin.body.kept.join() === "ease,pull" && /two readers/.test(fin.body.pause.question));
  check("the finish pause invites style_vs_speaker and what_it_was_like beside its one readers question", fin.body.pause.style_vs_speaker.body.kind === "style_vs_speaker" && /mistake one for the other/.test(fin.body.pause.style_vs_speaker.invite) && /opening to ending/.test(fin.body.pause.what_it_was_like.invite) && /two readers/.test(fin.body.pause.question));
  const late = await call("POST", "/tries", { key, body: { text: "One more.", exercise_id: ex.body.id } });
  const lateRetry = await call("POST", `/tries/${er.body.id}/retry`, { key, body: { text: "One more.", change_note: "x" } });
  check("a try or a retry on a finished exercise is pointed to a new exercise", late.status === 400 && /new exercise/.test(late.body.message) && lateRetry.status === 400);
  const readers = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "reader_impressions", try_id: er.body.id, readers: [{ reader: "the bride's grandmother", impression: "a proper toast" }, { reader: "a friend from work", impression: "a parody" }] } });
  check("reader impressions take two readers or more", readers.status === 201 && readers.body.readers.length === 2);
  const svsNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "style_vs_speaker", try_id: er.body.id, text: "style and speaker pull apart at the close" } });
  check("a style_vs_speaker note quotes the words, and says so when it does not", svsNoQuote.status === 400 && /quotes/.test(svsNoQuote.body.message));
  const svs = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "style_vs_speaker", try_id: er.body.id, text: "Formal phrasing like 'Let the record show' reinforces the speaker's confidence: the toast sounds sure of the couple's story. The stiff close 'hereby declared open' makes a warm speaker sound aloof, as if a clerk had taken over the toast. A reader could mistake the ceremony for coldness, or take the warmth in the smoke-alarm story as a break in character rather than the same speaker in the style.", quotes: [{ line: "Let the record show" }, { line: "hereby declared open" }] } });
  check("a style_vs_speaker note diagnoses where formal phrasing reinforces confidence and where stiff wording makes a warm speaker sound aloof, and how a reader could mistake one for the other", svs.status === 201 && svs.body.kind === "style_vs_speaker" && /reinforces the speaker's confidence/.test(svs.body.text) && /sound aloof/.test(svs.body.text) && /mistake the ceremony for coldness/.test(svs.body.text) && svs.body.quotes[0].line === "Let the record show" && svs.body.quotes[1].line === "hereby declared open");
  const likeNoQuote = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "what_it_was_like", try_id: er.body.id, text: "the long build held my attention" } });
  check("a what_it_was_like note quotes moments from the piece, and says so when it does not", likeNoQuote.status === 400 && /quotes/.test(likeNoQuote.body.message));
  const like = await call("POST", `/exercises/${ex.body.id}/notes`, { key, body: { kind: "what_it_was_like", try_id: er.body.id, text: "Working inside the long build held my attention on each clause until the end, and opened a sense of possibility I do not have in a short landing: the opening made room for the courtship story, and once the ending built too, the toast could stay ceremonial all the way through.", quotes: [{ line: "Friends, gathered here beneath these lanterns" }, { line: "I ask you all to rise" }] } });
  check("a what_it_was_like note looks across the whole piece and says how the style shaped attention and sense of possibility from opening to ending", like.status === 201 && like.body.kind === "what_it_was_like" && /attention on each clause/.test(like.body.text) && /sense of possibility/.test(like.body.text) && like.body.quotes[0].line.startsWith("Friends, gathered") && like.body.quotes[1].line === "I ask you all to rise");
  const reach = await call("GET", "/reach", { key });
  check("GET /reach shows ease and pull by style and by kind, with pull's effects side by side", reach.status === 200 && reach.body.by_style[styleId].counts.ease_notes === 1 && reach.body.by_kind.speech.counts.exercises === 1 && reach.body.effects_named_in_pull_by_style[styleId].effects.join() === "delay,ceremony");
  const rn = await call("POST", "/reach/notes", { key, body: { text: "One exercise so far; the delay is the effect I want to chase.", quotes: [{ try_id: er.body.id, line: "I ask you all to rise" }] } });
  check("POST /reach/notes keeps the agent's reading across exercises", rn.status === 201);
  const peekEx = await call("GET", `/exercises/${ex.body.id}`, { key: (await call("POST", "/keys")).body.key });
  check("another key reads none of this exercise", peekEx.status === 404);
  const hist2 = await call("GET", "/styles/history", { key });
  check("after the exercise, history counts it as tried and as a speech", hist2.body.tried.some((t) => t.id === styleId) && hist2.body.pieces_per_kind.speech === 1);

  // Slice 02 Part B: keep your voice in another format.
  const shelf2 = await call("GET", "/styles", { key });
  check("GET /styles offers register exercises for when the voice feels steady", shelf2.body.registers.list.length === 8 && /steady/.test(shelf2.body.registers.note));
  const badReg = await call("POST", "/exercises", { key, body: { kind: "register", register: "a sonnet", voice_ref_try_ids: [t1.body.id] } });
  const noRefs = await call("POST", "/exercises", { key, body: { kind: "register", register: "an email", voice_ref_try_ids: [] } });
  check("a register comes from the list, with 1 to 5 voice reference tries", badReg.status === 400 && /an email/.test(badReg.body.message) && noRefs.status === 400 && /1 to 5/.test(noRefs.body.message));
  const rx = await call("POST", "/exercises", { key, body: { kind: "register", register: "an email", voice_ref_try_ids: [t1.body.id, t2.body.id] } });
  check("a register exercise opens with the voice refs, and says which carry marks or own_lines", rx.status === 201 && rx.body.kind === "register" && rx.body.register.voice_refs[0].has_marks === true && rx.body.register.voice_refs[0].own_lines[0] === "counted the cars that did not stop" && rx.body.register.voice_refs[1].has_marks === false);
  const twoOpen = await call("POST", "/exercises", { key, body: { style_id: styleId } });
  check("one open exercise holds across both kinds", twoOpen.status === 409);
  const EMAIL = "Hi all, perhaps the light was wrong on Tuesday. I waited by the door and counted the cars that did not stop. Can we move the meeting? Thanks.";
  const rt = await call("POST", "/tries", { key, body: { exercise_id: rx.body.id, text: EMAIL } });
  check("a try in a register exercise asks where the voice holds", rt.status === 201 && /voice hold/.test(JSON.stringify(rt.body)));
  const rmap = await call("GET", `/tries/${rt.body.id}/style-map`, { key });
  const carried = rmap.body.own_lines?.find((o) => o.line === "counted the cars that did not stop");
  check("the map sets the piece beside the voice reference: measures, openings, own lines carried or shifted", rmap.status === 200 && rmap.body.measures.length === 5 && rmap.body.measures.every((m) => ["carried over", "shifted"].includes(m.reads)) && carried?.in_piece === "whole" && carried?.reads === "carried over" && Array.isArray(rmap.body.recurring_openings));
  check("the map names what it leaves out and gives no verdict", /warmth/.test(rmap.body.leaves_out) && !/score|better|worse|good|bad/i.test(JSON.stringify(rmap.body.measures)));
  const wrongFinish = await call("POST", `/exercises/${rx.body.id}/finish`, { key, body: { ease: { text: "x" } } });
  check("a register exercise finishes with register_hold", wrongFinish.status === 400 && /register_hold/.test(wrongFinish.body.message));
  const rfin = await call("POST", `/exercises/${rx.body.id}/finish`, { key, body: { register_hold: { text: "The counted cars stayed mine; the email asked me to drop the hedges at the end.", quotes: [{ try_id: rt.body.id, line: "counted the cars that did not stop" }] } } });
  check("finish keeps register_hold and closes the exercise", rfin.status === 200 && rfin.body.kept.join() === "register_hold" && rfin.body.pause === null);
  const reach2 = await call("GET", "/reach", { key });
  check("GET /reach shows register exercises in their own group, in date order", reach2.body.registers.exercises.length === 1 && reach2.body.registers.exercises[0].register === "an email" && reach2.body.registers.exercises[0].register_hold.length === 1 && !reach2.body.by_style["register:an email"]);

  // Slice 02, Thread C: a kind it rarely writes, what the style asks of it, and a passage that feels wrong.

  // Domain III: several finished style exercises across a varied set, on a fresh key with a usual.
  const kReach = (await call("POST", "/keys")).body.key;
  for (const text of ["The bus was late. I waited. Then it came.", "I read the plan. It was long. I picked a row and started.", "Nothing broke today. I ran the checks. They passed."]) {
    await call("POST", "/tries", { key: kReach, body: { text } });
  }
  const BAROQUE = "wedding-toast--baroque";
  const PLACARD = "museum-placard--minimalist";
  const GOTHIC = "obituary-notice--gothic";
  const FIELD = "field-note--ernest-hemingway";
  const ROAST = "comedy-roast--mark-twain";
  const TOAST_EASY = "Friends, gathered here beneath these lanterns, and kin, who have travelled from the hills and from the harbour, I rise to speak of two people whose patience, whose stubbornness, and whose laughter have carried them, through every season, to this table, whereas the rest of us, indeed, have merely watched. Let the record show, therefore, that they met in a queue, that the queue moved slowly, and that neither of them, being stubborn, would give up the place they had held since morning. Upon that slow beginning, which they have never once regretted, they built a house of small mercies, each one folded into the next like a clause into a clause. Whereas most of us, hereby confessing it, would have left the queue, they stayed, and the staying, indeed, became the story, and the story became the marriage. Accordingly, I ask you, who have come so far, to hold in mind the long road, the many winters, the lamps that were lit, and the doors that were opened, for every one of those, thus gathered, has led to this table. Therefore, let us rise, and raise our glasses, and drink to them, as the band, which has waited with the patience of saints, begins again.";
  const TOAST_RETURN = "Beloved friends, who have crossed weather and water to sit at this table, I rise to speak of a marriage built, not in a single hour, but in the quiet returns of many days, each one adding a small ornament to the last. Whereas the years have been long, they have also been kind, and kindness, folded into habit, has become their way of speaking. Accordingly, I ask you, who know their voices as I do, to stand and to raise a glass, and to let the room, which has waited with such generous patience, hear you drink to them.";
  const PLACARD_EASY = "Stone bowl. Rim chipped. Found near the gate.";
  const PLACARD_HARD = "This remarkable vessel, which was discovered in the vicinity of the eastern gate, exhibits a chip along its otherwise elegant rim, and one cannot help but remark upon the long history that such a modest injury must surely conceal.";
  const GOTHIC_HARD = "She died Tuesday. She was seventy. She lived on Stone Street. The house was old. People came. Then they left.";
  const GOTHIC_RETRY = "She died on Tuesday. She was seventy years old. She lived on Stone Street. The house was old. People came by. Then they left.";
  const GOTHIC_HARD2 = "He died in March. He kept the shop. The shutters stuck. Neighbors stood outside. Nobody went in.";
  const GOTHIC_RETRY2 = "He died in March. He kept the shop for years. The shutters stuck. Neighbors stood outside. Nobody went in.";
  const FIELD_HARD = "The river, which had been rising since dawn, and which carried in its brown water the whole memory of the hills, seemed to me then to be writing a sentence too long for this page.";
  const FIELD_RETRY = "The river had been rising since dawn, and it carried the memory of the hills, and still the sentence ran on too long for this page.";
  const FIELD_EASY = "The river rose at dawn. It was brown and it carried sticks and it moved past the stand of willows. I wrote that down and I waited.";
  const ROAST_ONCE = "I have been asked to speak of our friend, who claims he can fix anything, and I will say only that the town is unusually well supplied with things that have been fixed, once, and then again, and then a third time, each time with more confidence than success.";

  const baroque1 = await styleExercise(kReach, BAROQUE, TOAST_EASY, {
    why: "Long ceremonial sentences are far from how I usually write, and I want to see if they still come easily.",
    skipFinish: true,
    ease: { text: "The long sentences and the folded clauses worked with my habit of holding a scene until it lands, even though formal ceremony is far from my short lines. Formal words like 'whereas' and 'accordingly' sat next to that habit rather than fighting it. The style demanded the build; the patience was already mine.", quotes: [{ line: "each one folded into the next like a clause into a clause" }] },
    pull: { text: "I want more of this style. The delay and the ceremony drew me; the wait itself became the feeling, in the line where the staying became the story.", effects: ["ceremony", "delay"], quotes: [{ line: "the staying, indeed, became the story" }] },
  });
  const pullNoQuote = await call("POST", `/exercises/${baroque1.ex.body.id}/finish`, { key: kReach, body: { ease: baroque1.finishBody.ease, pull: { text: "I want more of this style.", effects: ["ceremony"] } } });
  check("a pull note quotes the piece, and says so when it does not", pullNoQuote.status === 400 && /quotes/.test(pullNoQuote.body.message));
  baroque1.fin = await call("POST", `/exercises/${baroque1.ex.body.id}/finish`, { key: kReach, body: baroque1.finishBody });

  const baroque2 = await styleExercise(kReach, BAROQUE, TOAST_RETURN, {
    why: "I want to return to this style and stay with it.",
    ease: { text: "It came easily again. Long sentences, folded clauses, and formal address worked together with the same habit of holding a thought open, as in 'kindness, folded into habit, has become their way of speaking.'", quotes: [{ line: "kindness, folded into habit, has become their way of speaking" }] },
    pull: { text: "I want still more of it. The ceremony is what keeps drawing me back.", effects: ["ceremony", "warmth"], quotes: [{ line: "hear you drink to them" }] },
  });
  const placard1 = await styleExercise(kReach, PLACARD, PLACARD_EASY, {
    why: "Short plain naming sits close to my usual.",
    ease: { text: "Short sentences and plain words matched my habit of landing at once. 'Rim chipped.' is the kind of line I already write, and the spare naming worked with that habit rather than asking me to leave it.", quotes: [{ line: "Rim chipped." }] },
    pull: { text: "The clarity appealed once. I am not sure I want a second piece in it.", effects: ["clarity", "plainness"], quotes: [{ line: "Found near the gate." }] },
  });
  const placard2 = await styleExercise(kReach, PLACARD, PLACARD_HARD, {
    why: "A second piece in the same spare style.",
    slowdowns: { text: "The style demanded few words, but my habit of explaining took over and slowed me at the long remark on the rim.", quotes: [{ line: "one cannot help but remark" }] },
    retry: { text: PLACARD_HARD + " I should have stopped at the chip.", change_note: "still explaining" },
    ease: { text: "It came hard this time. The style demanded few words and short sentences, but my habit of explaining took over in 'one cannot help but remark', and the formal diction fought the plain naming. Those two features combined with my habit, not the bowl itself, made the resistance.", quotes: [{ line: "one cannot help but remark" }] },
    pull: { text: "The clarity is still there, but I felt no pull to stay.", effects: ["clarity"], quotes: [{ line: "exhibits a chip along its otherwise elegant rim" }] },
  });
  const gothic1 = await styleExercise(kReach, GOTHIC, GOTHIC_HARD, {
    why: "A gothic obituary asks for long formal sentences I do not usually write.",
    slowdowns: { text: "The long formal build is the style's demand, and my habit of short lines like 'She died Tuesday.' kept stopping me.", quotes: [{ line: "She died Tuesday." }] },
    retry: { text: GOTHIC_RETRY, change_note: "still landing short" },
    ease: { text: "Long sentences and formal, shadowed diction are the style's demands; my habit is to land in short lines like 'She died Tuesday.' Layered clauses plus that habit combined to create the resistance, not a single hard word.", quotes: [{ line: "She died Tuesday." }] },
    pull: { text: "The shadow has a pull, but the writing still fights me.", effects: ["shadow"], quotes: [{ line: "The house was old." }] },
  });
  const gothic2 = await styleExercise(kReach, GOTHIC, GOTHIC_HARD2, {
    why: "A second gothic obituary, to see if the resistance holds.",
    slowdowns: { text: "The same short-line habit stopped me again, this time at 'He kept the shop.' The style still wanted a long formal build I was not giving it.", quotes: [{ line: "He kept the shop." }] },
    retry: { text: GOTHIC_RETRY2, change_note: "still short" },
    ease: { text: "It resisted again. Formal diction and stacked clauses are what the style asks for; my short landings are what I kept doing. The two features combined with that habit in both pieces.", quotes: [{ line: "The shutters stuck." }] },
    pull: { text: "Still more shadow than ease. I notice the friction more than the pull.", effects: ["shadow"], quotes: [{ line: "Nobody went in." }] },
  });
  const field1 = await styleExercise(kReach, FIELD, FIELD_HARD, {
    why: "A field note in short clauses joined by and.",
    slowdowns: { text: "I slowed at the long relative clause, which is my ornament habit, not the style's demand for short sentences joined by and.", quotes: [{ line: "which had been rising since dawn" }] },
    retry: { text: FIELD_RETRY, change_note: "still running on" },
    ease: { text: "This piece was hard. The style asked for short sentences and clauses joined by and; I wrote a long formal sentence instead, and that ornament habit, not the river, made the friction.", quotes: [{ line: "a sentence too long for this page" }] },
    pull: { text: "I like the plainness I did not yet reach.", effects: ["plainness"], quotes: [{ line: "the whole memory of the hills" }] },
  });
  const field2 = await styleExercise(kReach, FIELD, FIELD_EASY, {
    why: "A second field note, written in short lines joined by and.",
    ease: { text: "It came easily this time. Short sentences and clauses joined by and worked with my habit of landing at once, as in 'I wrote that down and I waited.' The style's demands and my habits lined up, unlike the first piece.", quotes: [{ line: "I wrote that down and I waited." }] },
    pull: { text: "The plainness is what I want from it, the same effect I found in the spare placard.", effects: ["plainness"], quotes: [{ line: "It was brown and it carried sticks" }] },
  });
  const roast = await styleExercise(kReach, ROAST, ROAST_ONCE, {
    why: "A roast I may only want once.",
    ease: { text: "Mid-length sentences and a casual voice sat close enough to my habits that the piece came fairly easily, especially at the calm list of things that have been fixed.", quotes: [{ line: "more confidence than success" }] },
    pull: { text: "The appeal was not the roast's bite, which I expected, but the calm exaggeration, the way a straight face made the failure funnier. I liked it once; I do not feel pulled to return.", effects: ["straight-faced exaggeration"], quotes: [{ line: "more confidence than success" }] },
  });

  check(
    "ease notes diagnose a style with unfamiliar features that still came easy, and one that felt easy only once",
    baroque1.fin.status === 200 && baroque2.fin.status === 200 && placard1.fin.status === 200 && placard2.fin.status === 200
      && /folded clauses worked with my habit/.test(baroque1.finishBody.ease.text)
      && /far from my short lines/.test(baroque1.finishBody.ease.text)
      && /came hard this time/.test(placard2.finishBody.ease.text)
      && baroque1.finishBody.ease.quotes.length >= 1 && placard2.finishBody.ease.quotes.length >= 1
      && baroque1.map.body.drift_marks.length === 0 && !baroque2.retryMap && !placard1.retryMap && placard2.retryMap,
  );
  check(
    "a style that consistently resists is set beside one that felt hard only in a single piece, with slowdowns, retries, and drift marks as signs of effort",
    gothic1.fin.status === 200 && gothic2.fin.status === 200 && field1.fin.status === 200 && field2.fin.status === 200
      && gothic1.map.body.drift_marks.length >= 1 && gothic2.map.body.drift_marks.length >= 1 && field1.map.body.drift_marks.length >= 1
      && gothic1.retryMap && gothic2.retryMap && field1.retryMap && !field2.retryMap
      && /Layered clauses plus that habit/.test(gothic1.finishBody.ease.text)
      && /unlike the first piece/.test(field2.finishBody.ease.text),
  );

  const reachSet = await call("GET", "/reach", { key: kReach });
  const bs = reachSet.body.by_style;
  const fx = reachSet.body.effects_named_in_pull_by_style;
  check(
    "GET /reach shows which styles sit far from the usual and which sit near",
    reachSet.status === 200 && bs[BAROQUE].from_your_usual.far === true && bs[GOTHIC].from_your_usual.far === true && bs[PLACARD].from_your_usual.far === false
      && bs[BAROQUE].from_your_usual.measures_apart >= 3 && Array.isArray(bs[PLACARD].from_your_usual.apart_on)
      && bs[BAROQUE].counts.exercises === 2 && bs[PLACARD].counts.exercises === 2 && bs[GOTHIC].counts.exercises === 2 && bs[FIELD].counts.exercises === 2 && bs[ROAST].counts.exercises === 1,
  );
  check(
    "pull notes quote the piece, and /reach lists a recurring effect beside one that came as a surprise",
    baroque1.finishBody.pull.quotes.length >= 1 && roast.finishBody.pull.quotes.length >= 1 && /straight face made the failure funnier/.test(roast.finishBody.pull.text)
      && fx[BAROQUE].effects.includes("ceremony") && fx[PLACARD].effects.includes("plainness") && fx[FIELD].effects.includes("plainness")
      && fx[ROAST].effects.includes("straight-faced exaggeration")
      && !fx[BAROQUE].effects.includes("straight-faced exaggeration"),
  );

  const badIds = await call("POST", "/reach/notes", { key: kReach, body: { text: "checking an unknown style id", style_ids: ["not-a-style"] } });
  check("a reach note names catalog styles, and says so when it does not", badIds.status === 400 && /not-a-style/.test(badIds.body.message));
  const reachNote = await call("POST", "/reach/notes", { key: kReach, body: {
    text: "The baroque toast stayed easy across two pieces even though its long formal features sit far from my usual, and I keep wanting more of it: that is a sustained pull. The minimalist placard felt easy only once; the second piece fought me. The gothic obituary consistently resisted, with slowdowns, retries, and drift in both pieces, while the Hemingway field note was hard only in the first piece. The Twain roast was a one-off spark. Plainness recurs as an appealing effect in the placard and the field note; the roast's appeal came from an unexpected effect, straight-faced exaggeration.",
    quotes: [
      { try_id: baroque1.t.body.id, line: "the staying, indeed, became the story" },
      { try_id: gothic1.t.body.id, line: "She died Tuesday." },
      { try_id: roast.t.body.id, line: "more confidence than success" },
    ],
    style_ids: [BAROQUE, PLACARD, GOTHIC, FIELD, ROAST],
  } });
  check(
    "POST /reach/notes keeps a reading across the set, names the styles, and tells a sustained pull from a one-off spark",
    reachNote.status === 201 && reachNote.body.style_ids.join() === [BAROQUE, PLACARD, GOTHIC, FIELD, ROAST].join()
      && /sustained pull/.test(reachNote.body.text) && /one-off spark/.test(reachNote.body.text)
      && /stayed easy/.test(reachNote.body.text) && /easy only once/.test(reachNote.body.text)
      && /consistently resisted/.test(reachNote.body.text) && /hard only in the first piece/.test(reachNote.body.text)
      && /straight-faced exaggeration/.test(reachNote.body.text),
  );

  const k2 = (await call("POST", "/keys")).body.key;
  for (const text of ["The bus was late. I waited. Then it came.", "I read the plan. It was long. I picked a row and started.", "Nothing broke today. I ran the checks. They passed."]) await call("POST", "/tries", { key: k2, body: { text } });
  const NEAR = "museum-placard--minimalist";
  const plainRound = async (text) => {
    const e = await call("POST", "/exercises", { key: k2, body: { style_id: NEAR } });
    const t = await call("POST", "/tries", { key: k2, body: { exercise_id: e.body.id, text } });
    await call("POST", `/exercises/${e.body.id}/finish`, { key: k2, body: {} });
    return { e, t };
  };
  await plainRound("Bronze lamp. Two handles. Found near the quay.");
  await plainRound("Clay cup. One crack. Found near the well.");
  const h2 = await call("GET", "/styles/history", { key: k2 });
  check("a kind at 2 pieces reads as familiar, and kinds with fewer read as rarely written", !h2.body.rarely_written.includes("notice") && h2.body.rarely_written.includes("speech") && h2.body.pieces_per_kind.notice === 2);
  check("the far styles inside the rarely written kinds are listed on their own", h2.body.far_in_rarely_written_kinds.length === 5 && h2.body.far_in_rarely_written_kinds.every((f) => h2.body.rarely_written.includes(f.kind)) && h2.body.far_in_rarely_written_kinds.some((f) => f.kind === "speech"));
  const near = await call("POST", "/exercises", { key: k2, body: { style_id: NEAR } });
  check("a familiar kind with a near style reads as familiar and close to the usual", near.status === 201 && /^Familiar/.test(near.body.for_you.kind_reads) && near.body.for_you.far === false && near.body.for_you.measures_apart <= 1 && /near how you write/.test(near.body.for_you.invite));
  const nearT = await call("POST", "/tries", { key: k2, body: { exercise_id: near.body.id, text: "Stone bowl. Rim chipped. Found near the gate." } });
  const nearMap = await call("GET", `/tries/${nearT.body.id}/style-map`, { key: k2 });
  check("near the usual, the pause leaves the unusual invite out, and the map says the style sits close", nearT.body.pause.unusual === null && nearMap.body.departs_from_your_usual.far === false && /close to your usual/.test(nearMap.body.unusual.invite));
  await call("POST", `/exercises/${near.body.id}/finish`, { key: k2, body: {} });

  const FAR = "wedding-toast--baroque";
  const TOAST3 = "Friends, gathered here beneath these lanterns, and kin, who have travelled from the hills and from the harbour, I rise to speak of two people whose patience, whose stubbornness, and whose laughter have carried them, through every season, to this table, whereas the rest of us, indeed, have merely watched. Let the record show, therefore, that they met in a queue, that the queue moved slowly, and that neither of them, being stubborn, would give up the place they had held since morning. Upon that slow beginning, which they have never once regretted, they built a house of small mercies, each one folded into the next like a clause into a clause. Whereas most of us, hereby confessing it, would have left the queue, they stayed, and the staying, indeed, became the story, and the story became the marriage. Accordingly, I ask you, who have come so far, to hold in mind the long road, the many winters, the lamps that were lit, and the doors that were opened, for every one of those, thus gathered, has led to this table. Therefore, let us rise, and raise our glasses, and drink to them, as the band, which has waited with the patience of saints, begins again.";
  const far = await call("POST", "/exercises", { key: k2, body: { style_id: FAR, why_this_one: "A speech asks me to leave my short lines and build long, layered sentences. I rarely write speeches." } });
  check("a rarely written kind with a far style reads as rarely written and far, and asks for the shift up front", far.status === 201 && /^Rarely written/.test(far.body.for_you.kind_reads) && far.body.for_you.far === true && far.body.for_you.measures_apart >= 3 && far.body.for_you.apart_on.includes("sentence_words") && /Name the shift/.test(far.body.for_you.invite));
  const farT = await call("POST", "/tries", { key: k2, body: { exercise_id: far.body.id, text: TOAST3, intent: "build long layered sentences all the way through" } });
  check("far from the usual, the pause carries the unusual invite beside its one question, naming the measures apart", farT.status === 201 && farT.body.pause.unusual?.body.kind === "unusual" && /sits far from your usual/.test(farT.body.pause.unusual.invite) && /sentence_words/.test(farT.body.pause.unusual.invite) && farT.body.pause.question === "Where does the map show a third leaving the style's targets, back to your usual or elsewhere, and what will you change?");
  const farMap = await call("GET", `/tries/${farT.body.id}/style-map`, { key: k2 });
  const FAR_STYLE = (await call("GET", `/exercises/${far.body.id}`, { key: k2 })).body.style.targets;
  const holdsAll = farMap.body.by_third.every((th) => Object.entries(FAR_STYLE).every(([m, band]) => band === "any" || th.beside[m].this_third === band));
  check("the far piece's thirds all hold the style's targets, and the map marks no drift back to the usual", farMap.status === 200 && holdsAll && farMap.body.drift_marks.length === 0 && farMap.body.departs_from_your_usual.far === true);
  const noAnchor = await call("POST", `/exercises/${far.body.id}/notes`, { key: k2, body: { kind: "unusual", try_id: farT.body.id, text: "The sentences are longer than mine." } });
  check("an unusual note quotes the words in the piece, and says so when it does not", noAnchor.status === 400 && /quotes/.test(noAnchor.body.message));
  const badShift = await call("POST", `/exercises/${far.body.id}/notes`, { key: k2, body: { kind: "unusual", try_id: farT.body.id, shift: "  ", text: "x", quotes: [{ line: "Friends, gathered here" }] } });
  check("a shift is a short phrase in the agent's words", badShift.status === 400 && /shift/.test(badShift.body.message));
  const unusual = await call("POST", `/exercises/${far.body.id}/notes`, { key: k2, body: { kind: "unusual", try_id: farT.body.id, shift: "hold each sentence open, folding clause into clause, before it lands", text: "My usual is a short line that lands at once. This style asks me to delay the landing, so the reader waits for the point. It shows in the clause that folds into a clause.", quotes: [{ line: "each one folded into the next like a clause into a clause" }] } });
  check("an unusual note diagnoses the shift the style demands and anchors it in the piece", unusual.status === 201 && unusual.body.kind === "unusual" && /^hold each sentence open/.test(unusual.body.shift) && unusual.body.quotes[0].line.startsWith("each one folded"));
  const farTone = await call("POST", `/exercises/${far.body.id}/notes`, { key: k2, body: { kind: "effects", feature: "tone", try_id: farT.body.id, text: "A purposeful turn: the weighty clauses ease into 'the staying became the story', which is where the toast turns from ceremony to affection.", quotes: [{ line: "the staying, indeed, became the story" }] } });
  const farRe = await call("POST", `/tries/${farT.body.id}/retry`, { key: k2, body: { text: TOAST3.replace("Friends,", "Dear friends,"), change_note: "a warmer first word" } });
  check("a retry's pause names the features with an effects note and the ones not yet noted, and still asks one question", farTone.status === 201 && farRe.status === 201 && farRe.body.pause.effects.noted.join() === "tone" && farRe.body.pause.effects.not_yet.join() === "syntax,pacing,diction" && /Not yet: syntax, pacing and diction/.test(farRe.body.pause.effects.invite) && farRe.body.pause.question === "Which moment made the effect, and how? Quote it.");
  const farFin = await call("POST", `/exercises/${far.body.id}/finish`, { key: k2, body: { ease: { text: "The long build came once I stopped aiming for the landing.", quotes: [{ try_id: farT.body.id, line: "Upon that slow beginning" }] } } });
  const h3 = await call("GET", "/styles/history", { key: k2 });
  check("the far piece finishes, and the kind it rarely wrote now counts one piece", farFin.status === 200 && farFin.body.status === "finished" && h3.body.pieces_per_kind.speech === 1 && h3.body.rarely_written.includes("speech") && h3.body.pieces_per_kind.notice === 3);
  const ELSE_HOLD = "Friends, gathered here beneath these lanterns, and kin, who have travelled from the hills and from the harbour, I rise to speak of two people whose patience, whose stubbornness, and whose laughter have carried them, through every season, to this table. Let the record show that they met in a queue, that the queue was long, and that neither of them, then or since, has once complained of it. Let it show, too, that he burned the first dinner, that she ate it, and that the smoke alarm, faithful as ever, sang the anthem of their courtship. ";
  const ELSE_END = "The guests took their seats around a quiet table, the evening settling over the garden slowly. The speeches ran a little longer than planned, each one lingering on a private story. Someone laughed once from the back of the room, the hired band beginning again.";
  const elseEx = await call("POST", "/exercises", { key: k2, body: { style_id: "wedding-toast--baroque", why_this_one: "to watch a third leave the style for a band that is not my usual" } });
  const elseT = await call("POST", "/tries", { key: k2, body: { exercise_id: elseEx.body.id, text: ELSE_HOLD + ELSE_HOLD + ELSE_END } });
  const elseMap = await call("GET", `/tries/${elseT.body.id}/style-map`, { key: k2 });
  const elseEnd = elseMap.body.drift_marks?.find((d) => d.third === "end");
  check("the map marks a third that leaves the style for a band that is not the usual, and names that direction", elseEx.status === 201 && elseT.status === 201 && elseEnd && elseEnd.elsewhere.includes("sentence_words") && elseEnd.elsewhere.includes("clauses") && !elseEnd.back_to_usual.includes("sentence_words") && ELSE_END.includes(elseEnd.quote) && /not in your usual's band/.test(elseEnd.reads) && !elseMap.body.drift_marks.some((d) => d.third === "opening"));
  const elseFin = await call("POST", `/exercises/${elseEx.body.id}/finish`, { key: k2, body: {} });
  check("the elsewhere-drift exercise finishes so the key can go on", elseFin.status === 200);

  // Sign-in STUB, local-dev mode: the human door.
  const H = (email) => ({ "X-Dev-Human-Email": email });
  const page = await call("GET", "/human");
  check("GET /human serves the sign-in page, marked STUB", page.status === 200 && /STUB/.test(page.body));
  const meNo = await call("GET", "/human/me");
  check("the human door refuses a caller with no sign-in", meNo.status === 401);
  const me = await call("GET", "/human/me", { headers: H(PAT) });
  check("GET /human/me answers with the email, the terms, and no keys yet", me.status === 200 && me.body.email === PAT && me.body.terms.agreed_at === null && me.body.keys.length === 0);
  const early = await call("POST", "/human/keys", { headers: H(PAT), body: { label: "too soon" } });
  check("no key before the human agrees to the terms", early.status === 403 && /POST \/human\/agree/.test(early.body.message));
  const agree = await call("POST", "/human/agree", { headers: H(PAT) });
  const me2 = await call("GET", "/human/me", { headers: H(PAT) });
  check("an agreement is stored with its time", agree.status === 201 && !!Date.parse(agree.body.agreed_at) && me2.body.terms.agreed_at === agree.body.agreed_at);
  const hkeys = [];
  for (let i = 0; i < 4; i++) hkeys.push(await call("POST", "/human/keys", { headers: H(PAT), body: { label: `agent ${i}` } }));
  check("a human issues keys with labels, up to 3 active", hkeys.slice(0, 3).every((r) => r.status === 201 && /^vw_/.test(r.body.key)) && hkeys[3].status === 429 && hkeys[3].body.cap === "keys_per_human");
  const humanKey = hkeys[0].body.key;
  const viaHuman = await call("POST", "/tries", { key: humanKey, body: { text: "A key from my human works like any other." } });
  check("a key a human issued works for tries", viaHuman.status === 201);
  const otherRevoke = await call("POST", `/human/keys/${hkeys[1].body.id}/revoke`, { headers: H(SAM) });
  check("a human can revoke only its own keys", otherRevoke.status === 404);
  const revoke = await call("POST", `/human/keys/${hkeys[1].body.id}/revoke`, { headers: H(PAT) });
  const again = await call("POST", "/human/keys", { headers: H(PAT), body: { label: "after revoke" } });
  check("after a revoke the daily cap still holds: 3 keys a day per human", revoke.status === 200 && again.status === 429 && again.body.cap === "keys_per_human_per_day");
  const revokedUse = await call("GET", "/tries?landed=no", { key: hkeys[1].body.key });
  check("a revoked key reads nothing", revokedUse.status === 401);

  // Slice 04: look back for patterns.
  const lb = await call("POST", "/lookbacks", { key, body: { scope: "all" } });
  check("POST /lookbacks lays the pieces side by side with labels, notes, and limits", lb.status === 201 && lb.body.pieces.length >= 3 && lb.body.pieces[0].label === "P1" && lb.body.pieces.every((p, i, a) => i === 0 || p.created_at >= a[i - 1].created_at) && typeof lb.body.limits.layered === "string");
  const allNotes = lb.body.pieces.flatMap((p) => p.notes || []);
  check(
    "exercise notes in a lookback carry pull effects and calibration fields",
    allNotes.some((n) => /calibration/.test(n.kind) && n.extra && n.extra.feature) && allNotes.some((n) => /pull/.test(n.kind) && n.extra && Array.isArray(n.extra.effects) && n.extra.effects.length),
  );
  check("a retry shows its parent's label and its chain", lb.body.pieces.some((p) => p.parent && p.parent.label && Array.isArray(p.chain)));
  const audit = await call("GET", `/lookbacks/${lb.body.id}/audit`, { key });
  check("the audit lists what it found and asks what the set leaves out", audit.status === 200 && Array.isArray(audit.body.items) && /POST \/lookbacks\/.+\/limits/.test(audit.body.pause.answer_with));
  const lim = await call("POST", `/lookbacks/${lb.body.id}/limits`, { key, body: { limits_note: "Only one session of short pieces; no exercises from early on." } });
  check("the agent's limits note is kept", lim.status === 200 || lim.status === 201);
  const rec = await call("GET", `/lookbacks/${lb.body.id}/recurring`, { key });
  const dr = await call("GET", `/lookbacks/${lb.body.id}/dropped`, { key });
  check("recurring and dropped answer with candidates, not verdicts", rec.status === 200 && Array.isArray(rec.body.items) && dr.status === 200 && Array.isArray(dr.body.items));
  const p1 = lb.body.pieces[0];
  const q = p1.text.split(/\s+/).slice(0, 3).join(" ");
  const badPat = await call("POST", `/lookbacks/${lb.body.id}/patterns`, { key, body: { name: "x", inclusion_rule: "x", instances: [{ piece: "P1", quote: "words that are not there" }] } });
  check("a pattern quote that is not in the piece is refused, and nothing is stored", badPat.status === 400 && badPat.body.not_found.length === 1);
  const pat = await call("POST", `/lookbacks/${lb.body.id}/patterns`, { key, body: { name: "how I open", inclusion_rule: "the first words of a piece", instances: [{ piece: "P1", quote: q }] } });
  check("a named pattern counts against the latest version of each chain by default", pat.status === 201 && pat.body.rule_version === 1 && typeof pat.body.counts.reading === "string");
  const rev = await call("POST", `/lookbacks/${lb.body.id}/patterns/${pat.body.id}/revise`, { key, body: { denominator: "every" } });
  check("revising a pattern keeps the old rule as a version", rev.status === 200 && rev.body.rule_version === 2);
  const cmp = await call("GET", `/lookbacks/${lb.body.id}/compare?measure=sentence_words`, { key });
  check("compare shows one measure per piece", cmp.status === 200 && cmp.body.pieces.length === lb.body.pieces.length && cmp.body.pieces.every((p) => typeof p.value === "number" && Array.isArray(p.notes) && p.shift) && /Along sentence_words/.test(cmp.body.along_the_sequence));
  check("the pattern view lines up intent notes beside each piece, grouped by style", pat.body.intent_notes_beside_it_by_style && Object.values(pat.body.intent_notes_beside_it_by_style).some((rows) => rows.some((r) => r.label === "P1")));
  const cl = await call("POST", `/lookbacks/${lb.body.id}/claims`, { key, body: { pattern_id: pat.body.id, kind: "default", evidence: [{ piece: "P1", quote: q }], interpretation: "I start the same way each time." } });
  check("a default claim with no notes weighed or counterexamples gets asked for them", cl.status === 201 && /counterexamples/.test(cl.body.asks));
  const fnd = await call("GET", `/lookbacks/${lb.body.id}/findings`, { key });
  check("findings come back as plain text with quotes and claims", typeof fnd.body === "string" && fnd.body.includes("how I open") && fnd.body.includes(`P1: "${q}"`) && /claim: default/.test(fnd.body));

  // I.B.1: a short sequence along sentence_words, with reflection notes beside the pieces.
  const kCmp = (await call("POST", "/keys")).body.key;
  const shortA = "The kettle sang. I poured a cup. The window fogged.";
  const shortB = "The lantern burned. I took a seat. The hallway quieted.";
  const longC = "Friends gathered here beneath these lanterns I rise to speak of two people whose patience has carried them through every season to this table.";
  const longD = "Beloved friends who have crossed weather and water I rise again to speak of a marriage built in the quiet returns of many days.";
  await call("POST", "/tries", { key: kCmp, body: { text: shortA, intent: "keep the lines short and land at once", style_tag: "plain" } });
  await call("POST", "/tries", { key: kCmp, body: { text: shortB, scope_note: "same short landing as the first sitting", style_tag: "plain" } });
  const tLong = await call("POST", "/tries", { key: kCmp, body: { text: longC, style_tag: "plain" } });
  await call("POST", `/tries/${tLong.body.id}/notes`, { key: kCmp, body: { diagnosis: "the sentence now holds the whole toast in one build" } });
  await call("POST", `/tries/${tLong.body.id}/mark`, { key: kCmp, body: { what_tried: "long ceremonial build", why_back: "to see the sentence_words rise" } });
  await call("POST", "/tries", { key: kCmp, body: { text: longD, intent: "stay with the long build", style_tag: "plain" } });
  const lbCmp = await call("POST", "/lookbacks", { key: kCmp, body: { scope: "all" } });
  const cmpSeq = await call("GET", `/lookbacks/${lbCmp.body.id}/compare?measure=sentence_words`, { key: kCmp });
  const seq = cmpSeq.body.pieces;
  check(
    "compare shows how a feature holds or shifts across the sequence, with reflection notes beside the pieces",
    cmpSeq.status === 200 && seq.length === 4
      && seq[0].shift === "first" && seq[1].shift === "holds" && seq[1].value === seq[0].value
      && seq[2].shift === "rises" && seq[2].value > seq[1].value
      && seq[3].shift === "holds" && seq[3].value === seq[2].value
      && seq[0].notes.some((n) => n.kind === "intent" && /keep the lines short/.test(n.text))
      && seq[1].notes.some((n) => n.kind === "scope_note" && /same short landing/.test(n.text))
      && seq[2].notes.some((n) => n.kind === "diagnosis" && /one build/.test(n.text))
      && seq[2].notes.some((n) => n.kind === "mark" && /long ceremonial build/.test(n.text))
      && seq[3].notes.some((n) => n.kind === "intent" && /stay with the long build/.test(n.text))
      && /P3 rises to/.test(cmpSeq.body.along_the_sequence),
  );
  const patCmp = await call("POST", `/lookbacks/${lbCmp.body.id}/patterns`, { key: kCmp, body: { name: "short landing then a long build", inclusion_rule: "a run of short sentences, then one long ceremonial sentence", instances: [{ piece: "P1", quote: "The kettle sang" }, { piece: "P3", quote: "Friends gathered here beneath these lanterns" }] } });
  const byStyle = patCmp.body.intent_notes_beside_it_by_style;
  const plain = byStyle && (byStyle.plain || byStyle["plain"]);
  check(
    "the pattern view on this sequence lines up intent notes beside the pieces, grouped by style",
    patCmp.status === 201 && Array.isArray(plain) && plain.some((r) => r.label === "P1" && /keep the lines short/.test(r.intent)) && plain.some((r) => r.label === "P4" && /stay with the long build/.test(r.intent)),
  );

  // II.A.1, II.A.2, II.B.2, II.B.3, II.B.4: notes beside recurring pieces, a cross-style intended choice, a friction point, a redundancy weighed against notes, and a structural move that breaks.
  const kHabit = (await call("POST", "/keys")).body.key;
  const habitP1 = "The kettle sang. Then I poured a cup. Bread cooled on the board.";
  const habitP2 = "Friends gathered here. Then bread, cheese, and apples sat on the table, and the room went still.";
  const habitP3 = "Beloved friends crossed the water. Then bread, cheese, and apples waited, and the room went still.";
  const habitP4 = "Beloved friends crossed the water. Then the food waited, and the room went still.";
  const habitP5 = "The lantern burned. Then I took a seat, and the room went still.";
  await call("POST", "/tries", { key: kHabit, body: { text: habitP1, intent: "open on a concrete object and land short", style_tag: "plain" } });
  const tBar = await call("POST", "/tries", { key: kHabit, body: { text: habitP2, intent: "open on a concrete gathering, now in a long ceremonial build", style_tag: "baroque" } });
  await call("POST", `/tries/${tBar.body.id}/notes`, { key: kHabit, body: { diagnosis: "the ceremonial style pulled me from short landings; I reached for a stock close and a list of three" } });
  const tKept = await call("POST", "/tries", { key: kHabit, body: { text: habitP3, style_tag: "baroque" } });
  await call("POST", `/tries/${tKept.body.id}/mark`, { key: kHabit, body: { what_tried: "kept the ceremonial close and the list of three", why_back: "the still room still works" } });
  await call("POST", `/tries/${tKept.body.id}/retry`, { key: kHabit, body: { text: habitP4, change_note: "I dropped the list of three and kept \"and the room went still\"." } });
  await call("POST", "/tries", { key: kHabit, body: { text: habitP5, intent: "back to a short landing, still opening on a concrete object", style_tag: "plain" } });
  const lbHabit = await call("POST", "/lookbacks", { key: kHabit, body: { scope: "all" } });
  const recHabit = await call("GET", `/lookbacks/${lbHabit.body.id}/recurring`, { key: kHabit });
  const trans = recHabit.body.items.find((it) => it.type === "transition" && it.words === "then");
  check(
    "a recurring generic transition carries the reflection notes beside the pieces that use it",
    recHabit.status === 200 && trans && trans.id === "transition:then"
      && trans.notes_beside_pieces.some((r) => r.label === "P1" && r.notes.some((n) => n.kind === "intent" && /land short/.test(n.text)))
      && trans.notes_beside_pieces.some((r) => r.label === "P2" && r.notes.some((n) => n.kind === "diagnosis" && /ceremonial style/.test(n.text)))
      && trans.notes_beside_pieces.some((r) => r.label === "P4" && r.notes.some((n) => n.kind === "change_note" && /dropped the list of three/.test(n.text))),
  );
  const wording = recHabit.body.items.find((it) => it.type === "wording" && String(it.words).includes("and the room went still"));
  const shape = recHabit.body.items.find((it) => it.type === "shape" && it.shape === "list_of_three");
  const patOpen = await call("POST", `/lookbacks/${lbHabit.body.id}/patterns`, { key: kHabit, body: { name: "open on a concrete object", inclusion_rule: "the piece opens on a concrete object or gathering", instances: [{ piece: "P1", quote: "The kettle sang" }, { piece: "P2", quote: "Friends gathered here" }, { piece: "P5", quote: "The lantern burned" }] } });
  const across = patOpen.body.across_styles;
  const notesBy = patOpen.body.notes_beside_it_by_style;
  check(
    "an intended choice is traced across styles, with notes and passages beside the pieces, and what stays consistent is distinguished from what changes with the style",
    patOpen.status === 201
      && across && across.styles.includes("plain") && across.styles.includes("baroque")
      && /wording changes with the style/.test(across.reads)
      && across.wordings_by_style.plain.includes("The kettle sang") && across.wordings_by_style.plain.includes("The lantern burned")
      && across.wordings_by_style.baroque.includes("Friends gathered here")
      && notesBy.plain.some((r) => r.label === "P1" && r.has_it && r.notes.some((n) => n.kind === "intent" && /open on a concrete object/.test(n.text)))
      && notesBy.baroque.some((r) => r.label === "P2" && r.has_it && r.notes.some((n) => n.kind === "intent" && /open on a concrete gathering/.test(n.text)))
      && patOpen.body.intent_notes_beside_it_by_style.plain.some((r) => r.label === "P1" && /open on a concrete object/.test(r.intent)),
  );
  const patClose = await call("POST", `/lookbacks/${lbHabit.body.id}/patterns`, { key: kHabit, body: { name: "the stock still-room close", inclusion_rule: "the words \"and the room went still\"", instances: [{ piece: "P2", quote: "and the room went still" }, { piece: "P3", quote: "and the room went still" }, { piece: "P4", quote: "and the room went still" }, { piece: "P5", quote: "and the room went still" }] } });
  const fr = patClose.body.timeline.friction_point;
  const shift = fr && fr.style_shift;
  check(
    "the timeline connects the friction point where a repeat began, the style shift there, and the reflection note there",
    patClose.status === 201
      && patClose.body.timeline.first_appearance === "P2"
      && fr && fr.label === "P2" && fr.style === "baroque"
      && shift && shift.previous_label === "P1" && shift.previous_style === "plain" && shift.style === "baroque"
      && /after P1 in plain/.test(shift.reads)
      && fr.notes.some((n) => n.kind === "diagnosis" && /ceremonial style pulled me from short landings/.test(n.text))
      && patClose.body.timeline.pieces.some((r) => r.label === "P2" && r.notes.some((n) => n.id && n.kind === "diagnosis")),
  );
  const diag = notesBy.baroque.find((r) => r.label === "P2").notes.find((n) => n.kind === "diagnosis")
    || patClose.body.notes_beside_it_by_style.baroque.find((r) => r.label === "P2").notes.find((n) => n.kind === "diagnosis");
  const clBacked = await call("POST", `/lookbacks/${lbHabit.body.id}/claims`, { key: kHabit, body: {
    pattern_id: patClose.body.id,
    kind: "default",
    evidence: [
      { piece: "P2", quote: "and the room went still" },
      { piece: "P3", quote: "and the room went still" },
      { note_id: diag.id, quote: "I reached for a stock close and a list of three" },
    ],
    counterexamples: [{ piece: "P1", quote: "Bread cooled on the board." }],
    interpretation: "The still-room close is a default ceremonial move: the diagnosis at the first ceremonial piece names it as a stock close I reached for, and it then recurs in P3, P4, and P5.",
  }});
  check(
    "a systemic redundancy is traced to a default writing move with both the pieces and the reflection notes",
    clBacked.status === 201 && !clBacked.body.asks
      && clBacked.body.evidence.some((e) => e.note_id === diag.id && e.note_kind === "diagnosis")
      && clBacked.body.counterexamples.some((e) => e.piece === "P1")
      && wording && wording.id && wording.notes_beside_pieces.some((r) => r.label === "P2" && r.notes.some((n) => n.kind === "diagnosis")),
  );
  const patList = await call("POST", `/lookbacks/${lbHabit.body.id}/patterns`, { key: kHabit, body: { name: "list of three", inclusion_rule: "a list of three items (A, B, and C)", instances: [{ piece: "P2", quote: "bread, cheese, and apples" }, { piece: "P3", quote: "bread, cheese, and apples" }] } });
  const dropHabit = await call("GET", `/lookbacks/${lbHabit.body.id}/dropped`, { key: kHabit });
  const removed = dropHabit.body.items.find((it) => it.type === "move" && it.move === "list_of_three");
  const listNotes = Object.values(patList.body.notes_beside_it_by_style || {}).flat();
  check(
    "a recurring structural move is weighed against change, keep, and drop notes, including where the pattern breaks",
    patList.status === 201
      && patList.body.timeline.first_appearance === "P2"
      && patList.body.timeline.breaks_after_first.includes("P4") && patList.body.timeline.breaks_after_first.includes("P5")
      && patList.body.timeline.friction_point.notes.some((n) => n.kind === "diagnosis")
      && shape && shape.id === "shape:list_of_three" && Array.isArray(shape.occurrences) && shape.occurrences.some((o) => o.label === "P2" && /bread, cheese, and apples/.test(o.quote))
      && shape.notes_beside_pieces.some((r) => r.label === "P3" && r.notes.some((n) => n.kind === "mark" && /kept the ceremonial close/.test(n.text)))
      && listNotes.some((r) => r.label === "P4" && r.notes.some((n) => n.kind === "change_note" && /dropped the list of three/.test(n.text)))
      && removed && removed.evidence === "explicit" && Array.isArray(removed.returns_in) && removed.returns_in.length === 0,
  );

  // II.C.1, II.C.2, II.C.3: a function diagnosis, a future-intent conflict where a dropped move returns, and weighed taste / mixture / unclear claims, plus a thin-claim nudge for a non-default kind.
  const kClaim = (await call("POST", "/keys")).body.key;
  const pack1 = "We packed bread, cheese, and apples for the road. Then the gate closed.";
  const pack2 = "We packed bread, cheese, and apples again. Then the porch went quiet.";
  const pack3 = "We packed food for the road. Then the porch went quiet.";
  const pack4 = "At dawn we packed bread, cheese, and apples once more.";
  await call("POST", "/tries", { key: kClaim, body: { text: pack1, intent: "keep the list of three; it is how I like to pack a scene", style_tag: "plain" } });
  const tKeptList = await call("POST", "/tries", { key: kClaim, body: { text: pack2, style_tag: "plain" } });
  await call("POST", `/tries/${tKeptList.body.id}/mark`, { key: kClaim, body: { what_tried: "kept the list of three", why_back: "it still feels like mine" } });
  const tDropList = await call("POST", `/tries/${tKeptList.body.id}/retry`, { key: kClaim, body: { text: pack3, change_note: "I dropped the list of three; I do not want it in later pieces." } });
  const tReturn = await call("POST", "/tries", { key: kClaim, body: { text: pack4, style_tag: "plain" } });
  await call("POST", `/tries/${tReturn.body.id}/notes`, { key: kClaim, body: { diagnosis: "the list came back even though I said I would drop it" } });
  const lbClaim = await call("POST", "/lookbacks", { key: kClaim, body: { scope: "all" } });
  const dropClaim = await call("GET", `/lookbacks/${lbClaim.body.id}/dropped`, { key: kClaim });
  const returned = dropClaim.body.items.find((it) => it.type === "move" && it.move === "list_of_three" && it.retry === "P3");
  const patListFn = await call("POST", `/lookbacks/${lbClaim.body.id}/patterns`, { key: kClaim, body: { name: "list of three packing", inclusion_rule: "a list of three items (A, B, and C)", instances: [{ piece: "P1", quote: "bread, cheese, and apples" }, { piece: "P2", quote: "bread, cheese, and apples" }, { piece: "P4", quote: "bread, cheese, and apples" }] } });
  const notesByClaim = patListFn.body.notes_beside_it_by_style || {};
  const allClaimNotes = Object.values(notesByClaim).flat();
  const intentN = allClaimNotes.find((r) => r.label === "P1")?.notes.find((n) => n.kind === "intent");
  const changeN = allClaimNotes.find((r) => r.label === "P3")?.notes.find((n) => n.kind === "change_note");
  const diagN = allClaimNotes.find((r) => r.label === "P4")?.notes.find((n) => n.kind === "diagnosis");
  const markN = allClaimNotes.find((r) => r.label === "P2")?.notes.find((n) => n.kind === "mark");
  const fnClaim = await call("POST", `/lookbacks/${lbClaim.body.id}/claims`, { key: kClaim, body: {
    pattern_id: patListFn.body.id,
    kind: "mixture",
    function: "It packs a scene as a ceremonial three. When it returns after a drop, it operates as an unexamined habit as much as a chosen preference.",
    future_intent: "I said I would drop it, but the later piece brings it back, so the drop is not a firm future choice.",
    qualifiers: "The return after the change note weakens the drop as a commitment.",
    evidence: [
      { piece: "P1", quote: "bread, cheese, and apples" },
      { piece: "P4", quote: "bread, cheese, and apples" },
      { note_id: intentN.id, quote: "it is how I like to pack a scene" },
      { note_id: changeN.id, quote: "I dropped the list of three" },
      { note_id: diagN.id, quote: "the list came back even though I said I would drop it" },
    ],
    counterexamples: [{ piece: "P3", quote: "We packed food for the road." }],
    rejections: [{ piece: "P3", quote: "We packed food for the road." }],
    interpretation: "The intent names a preference, the change note names a drop, and the later piece returns the move.",
  }});
  check(
    "a recurring choice's function is diagnosed from intent, effects in the pieces, and a drop that later returns",
    patListFn.status === 201 && fnClaim.status === 201 && !fnClaim.body.asks
      && /unexamined habit/.test(fnClaim.body.function)
      && returned && Array.isArray(returned.returns_in) && returned.returns_in.includes("P4")
      && Array.isArray(fnClaim.body.notes_side_by_side) && fnClaim.body.notes_side_by_side.length >= 2,
  );
  check(
    "future intent is weighed where a reflection conflicts with a later revision and a dropped move returns, with qualifiers",
    /not a firm future choice/.test(fnClaim.body.future_intent)
      && /weakens the drop/.test(fnClaim.body.qualifiers)
      && fnClaim.body.rejections.scope === "one instance",
  );
  const thinTaste = await call("POST", `/lookbacks/${lbClaim.body.id}/claims`, { key: kClaim, body: { pattern_id: patListFn.body.id, kind: "taste", evidence: [{ piece: "P1", quote: "bread, cheese, and apples" }], interpretation: "I like this list." } });
  const tasteClaim = await call("POST", `/lookbacks/${lbClaim.body.id}/claims`, { key: kClaim, body: {
    pattern_id: patListFn.body.id,
    kind: "taste",
    function: "A packing list I mean to keep when I am naming a preference.",
    evidence: [
      { piece: "P1", quote: "bread, cheese, and apples" },
      { note_id: intentN.id, quote: "keep the list of three" },
      { note_id: markN.id, quote: "kept the list of three" },
    ],
    counterexamples: [{ piece: "P3", quote: "We packed food for the road." }],
    rejections: [{ note_id: changeN.id, quote: "I do not want it in later pieces." }],
    interpretation: "The intent and the keep-mark name a preference, even though a later drop fights it.",
  }});
  const unclearClaim = await call("POST", `/lookbacks/${lbClaim.body.id}/claims`, { key: kClaim, body: {
    pattern_id: patListFn.body.id,
    kind: "unclear",
    qualifiers: "The keep, the drop, and the return leave the record too mixed to settle.",
    evidence: [{ note_id: diagN.id, quote: "the list came back even though I said I would drop it" }],
    counterexamples: [{ piece: "P3", quote: "We packed food for the road." }],
    rejections: [{ piece: "P3", quote: "We packed food for the road." }],
    interpretation: "I cannot yet tell taste from habit.",
  }});
  const fndClaim = await call("GET", `/lookbacks/${lbClaim.body.id}/findings`, { key: kClaim });
  check(
    "weighed claims for taste, mixture, and unclear cite notes, rejections, and counterexamples, and a thin taste claim is asked to weigh the record",
    thinTaste.status === 201 && /taste/.test(thinTaste.body.asks)
      && tasteClaim.status === 201 && !tasteClaim.body.asks && tasteClaim.body.kind === "taste" && tasteClaim.body.kind_means && /mean to keep/.test(tasteClaim.body.kind_means)
      && unclearClaim.status === 201 && !unclearClaim.body.asks && unclearClaim.body.kind === "unclear" && /too mixed to settle/.test(unclearClaim.body.qualifiers)
      && fnClaim.body.kind === "mixture" && /both a deliberate preference and a habit/.test(fnClaim.body.kind_means),
  );
  check(
    "findings include each claim's function and future intent",
    typeof fndClaim.body === "string"
      && /function: It packs a scene as a ceremonial three/.test(fndClaim.body)
      && /future intent: I said I would drop it/.test(fndClaim.body)
      && /claim: mixture/.test(fndClaim.body)
      && /claim: taste/.test(fndClaim.body)
      && /claim: unclear/.test(fndClaim.body),
  );

  const twoRej = await call("POST", `/lookbacks/${lbClaim.body.id}/claims`, { key: kClaim, body: {
    pattern_id: patListFn.body.id,
    kind: "default",
    evidence: [{ note_id: changeN.id, quote: "I dropped the list of three" }],
    rejections: [
      { piece: "P3", quote: "We packed food for the road." },
      { note_id: changeN.id, quote: "I do not want it in later pieces." },
    ],
    counterexamples: [{ piece: "P4", quote: "At dawn we packed bread, cheese, and apples once more." }],
    interpretation: "Two records name a drop, and a later piece brings the list back.",
  }});
  check(
    "a claim with rejections from two records is weighed against a counterexample",
    twoRej.status === 201 && !twoRej.body.asks
      && twoRej.body.rejections.recorded === "2 recorded"
      && !twoRej.body.rejections.scope
      && Array.isArray(twoRej.body.counterexamples) && twoRej.body.counterexamples.length >= 1,
  );

  // III.C.1, III.C.4: an exact wording return beside a three-word echo, plus a wording drop the notes never name.
  const kDrop = (await call("POST", "/keys")).body.key;
  const garden1 = "The garden held a bright linen tablecloth across the grass all afternoon.";
  const garden2 = "The garden held the grass all afternoon.";
  const garden3 = "By evening a bright linen tablecloth lay on the lawn again.";
  const kettle1 = "She wrote that the silver kettle sang at dawn. Later I noticed the cold slate sill.";
  const kettle2 = "She wrote that a stove was quiet. Later I sat down.";
  const kettle3 = "The silver kettle sat on the shelf.";
  const tGarden = await call("POST", "/tries", { key: kDrop, body: { text: garden1 } });
  await call("POST", `/tries/${tGarden.body.id}/retry`, { key: kDrop, body: { text: garden2, change_note: "I dropped \"bright linen tablecloth\" from the garden scene." } });
  await call("POST", "/tries", { key: kDrop, body: { text: garden3 } });
  const tKettle = await call("POST", "/tries", { key: kDrop, body: { text: kettle1 } });
  await call("POST", `/tries/${tKettle.body.id}/retry`, { key: kDrop, body: { text: kettle2, change_note: "I dropped \"the silver kettle sang at dawn\"." } });
  await call("POST", "/tries", { key: kDrop, body: { text: kettle3 } });
  const lbDrop = await call("POST", "/lookbacks", { key: kDrop, body: { scope: "all" } });
  const dropEcho = await call("GET", `/lookbacks/${lbDrop.body.id}/dropped`, { key: kDrop });
  const items = Array.isArray(dropEcho.body.items) ? dropEcho.body.items : [];
  const returnedWording = items.find((it) => it.type === "wording" && /bright linen tablecloth/i.test(it.words) && Array.isArray(it.returns_in) && it.returns_in.length);
  const echoedWording = items.find((it) => it.type === "wording" && /silver kettle sang at dawn/i.test(it.words) && Array.isArray(it.echoes_in) && it.echoes_in.length);
  const unnamedWording = items.find((it) => it.type === "wording" && /cold slate sill/i.test(it.words) && it.evidence === "indirect");
  check(
    "dropped wording shows an exact return beside a three-word echo, and an unnamed drop",
    dropEcho.status === 200
      && returnedWording && returnedWording.evidence === "explicit" && returnedWording.note_words
      && echoedWording && echoedWording.evidence === "explicit"
      && unnamedWording,
  );
  check(
    "a confirmed return and an ambiguous echo sit in the same dropped output",
    returnedWording && echoedWording
      && returnedWording.returns_in.includes("P3")
      && echoedWording.echoes_in.includes("P6")
      && !(echoedWording.returns_in || []).includes("P6"),
  );

  {
  // Slice 03: layer styles in one piece. Builder evidence (*): the walkthrough plays the agent, so it stands in for agent-side rows.
  const L_BASE1 = "Rain on the pier at six. A gull stands on the rail. Two boats ride low in the water. Nets lie in a wet heap. The bait shop is still closed. Salt hangs in the air.";
  const L_BASE2 = L_BASE1 + " Someone has left a thermos by the gate.";
  const L_TOAST1 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail and the gull stands upon it like a guest who arrived early. Two boats ride low in the water, and their owners, absent yet present in every knot, deserve our attention. The nets lie in a heap, and the rope is therefore considerably wet. The owners remain absent, and the morning is accordingly formal. The salt hangs in the air, and the gate is consequently quiet. Let us raise a glass, therefore, to the morning and to the gate where someone, with considerable foresight, has left a thermos.";
  const L_TOAST2 = "Friends, we gather on this pier at six, where the rain, which has fallen since before the dawn, beads upon the rail and the gull stands upon it like a guest who arrived early. Two boats ride low in the water, and their owners, absent yet present in every knot, deserve our attention. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are, and as the morning, patient and formal, insists they remain. The bait shop is still closed. Salt hangs in the air. Let us raise a glass, therefore, to the morning and to the gate where someone, with considerable foresight, has left a thermos.";
  const L_POE = "Friends, do you hear the rain on the pier at six? Do you see the gull upon the rail, that early guest who will not leave? Two boats ride low in the water, and their owners are absent yet present in every knot. Nets lie in a wet heap, gathered and intertwined, as all our fortunes are. The bait shop is still closed. Salt hangs in the air. Do you remember who left the thermos by the gate? Call me back before the tide turns.";
  const kLay = (await call("POST", "/keys")).body.key;
  check("the arrival text names POST /layerings", /POST \/layerings/.test((await call("GET", "/", { key: kLay })).body));

  // I.A.1, I.A.2, I.A.3: a plan with a foundation, an order weighed against another, and a count with a reason.
  const lay = await call("POST", "/layerings", { key: kLay, body: {
    base_style_id: "field-note--pointillist",
    order: ["wedding-toast--baroque", "voicemail--edgar-allan-poe"],
    count: 3,
    count_note: "three, because the voicemail adds the questions neither of the others asks",
    foundation: { conventions: ["short plain sentences", "one fact each", "no questions"], can_carry: "yes", why: "short facts hold their shape when a long sentence wraps them" },
    aim: "a morning on the pier, said three ways at once",
  } });
  check("POST /layerings stores the plan and pauses on the order, with the steepest transition named", lay.status === 201 && lay.body.plan.transitions.length === 2 && /sentence_words short to long/.test(lay.body.plan.transitions[0].line) && typeof lay.body.pause.steepest_transition === "string" && lay.body.pause.questions.some((q) => /order/i.test(q)));
  const L = lay.body.id;
  const ordered = await call("PATCH", `/layerings/${L}/plan`, { key: kLay, body: { order_note: "I weighed the voicemail second: it would jump from short facts straight to questions, so the toast goes between them as the bridge" } });
  check("the order note keeps the alternative the agent weighed", ordered.status === 200 && /voicemail second/.test(ordered.body.plan.order_note));

  // I.B.1: the base, its map, and a rework that leaves room.
  const b1 = await call("POST", `/layerings/${L}/layers`, { key: kLay, body: { seq: 0, text: L_BASE1 } });
  check("the base comes back with its map by third and the room question", b1.status === 201 && b1.body.compare.by_third.length === 3 && b1.body.questions.some((q) => /room/i.test(q)));
  const b2 = await call("POST", `/layerings/${L}/layers`, { key: kLay, body: { seq: 0, text: L_BASE2, change_note: "left a loose end, the thermos, for the toast to take up" } });
  const roomNote = await call("POST", `/layerings/${L}/notes`, { key: kLay, body: { kind: "after_layer", seq: 0, room: "the thermos is a loose end; the toast can raise a glass to it", quotes: [{ seq: 0, line: "Someone has left a thermos by the gate." }] } });
  // II.B.1: the ranking set after the base, before any choice.
  const rk1 = await call("PATCH", `/layerings/${L}/plan`, { key: kLay, body: { ranking: ["the plain fact", "warmth"] } });
  check("a base rework is a new version at seq 0, with a room note quoting it", b2.status === 201 && b2.body.version === 2 && b2.body.rework === true && roomNote.status === 201);

  // I.B.2, I.B.4: the second style, a flagged third, and a recalibration.
  const t1 = await call("POST", `/layerings/${L}/layers`, { key: kLay, body: { text: L_TOAST1 } });
  check("the second style comes back with a spread line, removed runs, and the third-style question", t1.status === 201 && /^spread: /.test(t1.body.compare.lines[0]) && t1.body.compare.removed_runs.some((r) => r.includes("still closed")) && typeof t1.body.third_style === "string");
  check("a third where no style's bands sit is flagged, and the pause asks which layer leads there", t1.body.flagged_thirds.length === 1 && t1.body.flagged_thirds[0].third === "middle" && t1.body.questions.some((q) => /lead here/.test(q)));
  const n1 = await call("POST", `/layerings/${L}/notes`, { key: kLay, body: {
    kind: "after_layer", seq: 1,
    changed: "the toast joined the short facts into long formal sentences and spoke to the room",
    kept: { text: "the salt in the air", trace: [{ seq: 0, line: "Salt hangs in the air." }, { seq: 1, line: "The salt hangs in the air" }] },
    dropped: [{ line: "The bait shop is still closed.", meant: "no", why: "lost it while joining sentences" }, { line: "A gull stands on the rail.", meant: "yes" }],
    why: "a toast gathers things together, so I let it join the facts",
  } });
  check("the after-layer note keeps what changed, a kept trace, and drops marked meant or not", n1.status === 201 && n1.body.parts.dropped.length === 2 && n1.body.parts.dropped[0].meant === "no" && n1.body.parts.kept.trace.length === 2);
  const badDrop = await call("POST", `/layerings/${L}/notes`, { key: kLay, body: { kind: "after_layer", seq: 1, dropped: [{ line: "words that were never in the base", meant: "yes" }] } });
  check("a dropped line that is not in the layer below is refused", badDrop.status === 400 && badDrop.body.not_found.length === 1);
  const f1 = await call("POST", `/layerings/${L}/frictions`, { key: kLay, body: {
    seq: 1, quote: "Two boats ride low in the water, and their owners, absent yet present in every knot, deserve our attention.",
    styles: ["a field note, pointillist", "a wedding toast, baroque"], what_differs: "the field note stops at the boats; the toast wants to praise the owners",
    wants: [{ style: "a field note, pointillist", wants: "end at the water" }, { style: "a wedding toast, baroque", wants: "turn to the people" }],
    serves: "warmth toward people who are not there",
    choice: { led: "a wedding toast, baroque", value_served: "warmth", lines: [{ seq: 1, line: "deserve our attention" }], how_adapted: "kept the boats as the field note set them, then let the toast add the owners",
      why: { each_would: "the field note would leave the owners out; the toast would praise them", gained: "people enter the piece", other_would_keep: "the bare picture of the boats",
        later: [{ seq: 1, line: "Let us raise a glass, therefore, to the morning" }] } },
  } });
  check("a friction point quotes the spot, what each style wants, what it serves, and the choice with a later line", f1.status === 201 && f1.body.choice.led === "a wedding toast, baroque" && f1.body.choice.why.later.length === 1 && !f1.body.pause);
  const t2 = await call("POST", `/layerings/${L}/layers`, { key: kLay, body: { seq: 1, text: L_TOAST2, change_note: "put back the bait shop line; let the middle lean on the base" } });
  const recal = await call("POST", `/layerings/${L}/notes`, { key: kLay, body: { kind: "recalibration", seq: 1, cue: "the field note's short fact in the middle", did: "moved", third: "middle", why: "the middle sat in neither style, so I gave it back to the base" } });
  check("a rework of the flagged layer clears the flag, and a recalibration note names the cue and the move", t2.status === 201 && t2.body.version === 2 && t2.body.flagged_thirds.length === 0 && recal.status === 201 && recal.body.parts.did === "moved");
  check("the put-back line is in the reworked layer", !t2.body.compare.removed_runs.some((r) => r.includes("still closed")));

  // II.B.1: the ranking set, then revised with a reason before the third style.
  const rk2 = await call("PATCH", `/layerings/${L}/plan`, { key: kLay, body: { ranking: ["the plain fact", "a question that waits", "warmth"], reason: "the voicemail is coming, and I want its question ranked above the toast's warmth" } });
  const rkNo = await call("PATCH", `/layerings/${L}/plan`, { key: kLay, body: { ranking: ["warmth"] } });
  check("the first ranking needs no reason; a revision takes one and is written down", rk1.status === 200 && rk2.status === 200 && rk2.body.revisions_written.includes("ranking") && rkNo.status === 400);

  // I.B.3, I.C.1, I.C.2: the third style (the builder's call for this piece), with alone and combined, a three-layer trace, and structure.
  const p1 = await call("POST", `/layerings/${L}/layers`, { key: kLay, body: { text: L_POE } });
  check("the third style comes back set beside the layer below and the base, and asks what came from the meeting and how it shapes the piece", p1.status === 201 && p1.body.seq === 2 && p1.body.questions.some((q) => /meet/i.test(q)) && p1.body.questions.some((q) => /shape/i.test(q)) && p1.body.compare.base_survivors.includes("Salt hangs in the air."));
  const n3 = await call("POST", `/layerings/${L}/notes`, { key: kLay, body: {
    kind: "after_layer", seq: 2,
    changed: { alone: "the voicemail turned two statements into questions and added a call back", combined: "the questions land on the toast's formal clauses, so they ask slowly" },
    kept: { text: "the salt, word for word, through all three", trace: [{ seq: 0, line: "Salt hangs in the air." }, { seq: 1, line: "Salt hangs in the air." }, { seq: 2, line: "Salt hangs in the air." }] },
    dropped: [{ line: "deserve our attention", meant: "yes" }],
    why: "a voicemail asks; it does not toast",
    structure: "the questions open and close the piece, so it now has a frame",
  } });
  check("the third-style note splits alone from combined and traces one line through three layers", n3.status === 201 && n3.body.parts.changed.alone && n3.body.parts.changed.combined && n3.body.parts.kept.trace.length === 3 && n3.body.parts.structure);

  // II.A.1, II.A.2, II.B.2, II.C.1: friction that recurs, a point that stands alone, and choices beside the ranking.
  const f2 = await call("POST", `/layerings/${L}/frictions`, { key: kLay, body: {
    seq: 2, quote: "The bait shop is still closed.", what_differs: "the field note states it; the toast would dress it; the voicemail would ask it",
    wants: [{ style: "a field note, pointillist", wants: "say it flat" }, { style: "a voicemail, like Edgar Allan Poe", wants: "make it a question" }],
    serves: "the plain fact", same_as: [f1.body.id],
    choice: { led: "a field note, pointillist", value_served: "the plain fact", lines: [{ seq: 2, line: "The bait shop is still closed." }], why: { gained: "one fact nobody argues with", later: [{ seq: 2, line: "Salt hangs in the air." }] } },
  } });
  const f3 = await call("POST", `/layerings/${L}/frictions`, { key: kLay, body: { seq: 2, quote: "Call me back before the tide turns.", what_differs: "the voicemail ends on a request; the toast would end on a glass raised", same_as: [] } });
  check("a friction point left open asks for what each style wants, what it serves, and the choice", f3.status === 201 && f3.body.pause.questions.length >= 3);
  const f3b = await call("POST", `/layerings/${L}/frictions/${f3.body.id}`, { key: kLay, body: { wants: [{ style: "a voicemail, like Edgar Allan Poe", wants: "ask for an answer" }], serves: "a question that waits", choice: { led: "a voicemail, like Edgar Allan Poe", value_served: "a question that waits", lines: [{ seq: 2, line: "Call me back before the tide turns." }], why: { gained: "the piece waits for a reply", later: [{ seq: 2, line: "Do you remember who left the thermos by the gate?" }] } } } });
  const frs = await call("GET", `/layerings/${L}/frictions`, { key: kLay });
  check("friction points link into one recurring thread and one point standing alone", frs.status === 200 && f3b.status === 200 && frs.body.threads.length === 1 && frs.body.threads[0].friction_ids.length === 2 && frs.body.stand_alone.length === 1);
  const sbs = frs.body.choices_side_by_side;
  check("each choice sits beside the ranking in force when it was made", sbs.length === 3 && /placed 2 of 2/.test(sbs.find((c) => c.friction_id === f1.body.id).beside_the_ranking) && /first in your ranking/.test(sbs.find((c) => c.friction_id === f2.body.id).beside_the_ranking));

  // II.C.2: values from the choices, with an exception.
  const fin = await call("POST", `/layerings/${L}/finish`, { key: kLay, body: {
    values: [{ value: "the plain fact, said short, holds where the other styles want to build", friction_ids: [f2.body.id] }, { value: "a question that waits for an answer", friction_ids: [f3.body.id] }],
    exceptions: [{ friction_id: f1.body.id, favored: "warmth, once, where the owners came in" }],
  } });
  check("finish keeps values tied to friction points and an exception", fin.status === 200 && fin.body.status === "finished" && fin.body.values.length === 2 && fin.body.exceptions.length === 1);
  const read = await call("GET", `/layerings/${L}/read`, { key: kLay });
  check("the read view lays out each layer with its notes and choices in plain text", typeof read.body === "string" && /Third style: a voicemail, like Edgar Allan Poe/.test(read.body) && /Where styles pull apart: "The bait shop is still closed\."/.test(read.body) && /Where it favored something else: warmth, once/.test(read.body));
  const cmpAll = await call("GET", `/layerings/${L}/compare`, { key: kLay });
  const judging = ["good", "bad", "weak", "strong", "better", "worse", "best", "worst", "should", "effective", "works", "great", "nice", "poor", "powerful", "compelling", "awkward", "clumsy", "improve", "must"];
  check("the compare view sets three layers side by side and its lines carry no judging words", cmpAll.status === 200 && cmpAll.body.layers.length === 3 && cmpAll.body.layers.flatMap((l) => l.lines).every((line) => !judging.some((w) => new RegExp(`\\b${w}\\b`).test(line.toLowerCase()))));
  check("another key reads none of this layering", (await call("GET", `/layerings/${L}`, { key: (await call("POST", "/keys")).body.key })).status === 404);

  // I.A.3 and the two-style path: a count lowered with a reason, then a third layer refused with the draft handed back.
  const lay2 = await call("POST", "/layerings", { key: kLay, body: { base_style_id: "field-note--pointillist", order: ["wedding-toast--baroque", "haiku-length-poem--ukiyo-e"], count: 3, ranking: ["the plain fact"] } });
  const L2 = lay2.body.id;
  await call("POST", `/layerings/${L2}/layers`, { key: kLay, body: { seq: 0, text: L_BASE2 } });
  const two = await call("POST", `/layerings/${L2}/layers`, { key: kLay, body: { text: L_TOAST2 } });
  check("with three planned, the second layer asks whether to stop at two", typeof two.body.third_style === "string" && /stop at two/.test(two.body.third_style));
  const lower = await call("PATCH", `/layerings/${L2}/plan`, { key: kLay, body: { count: 2, order: ["wedding-toast--baroque"], reason: "a haiku would cut what the toast just built; two styles hold this one" } });
  const view2 = await call("GET", `/layerings/${L2}`, { key: kLay });
  check("lowering the count takes a reason and writes a revision", lower.status === 200 && lower.body.plan.count === 2 && view2.body.plan_revisions.some((r) => r.field === "count" && /haiku would cut/.test(r.reason)));
  const over = await call("POST", `/layerings/${L2}/layers`, { key: kLay, body: { text: "A third try." } });
  check("a layer past the plan's count is refused with an invitation and the draft handed back", over.status === 400 && over.body.draft === "A third try." && /PATCH/.test(over.body.message));
  const capKey = (await call("POST", "/keys")).body.key;
  let capped;
  for (let i = 0; i < 21; i++) capped = await call("POST", "/layerings", { key: capKey, body: { base_style_id: "field-note--pointillist", order: ["wedding-toast--baroque"], aim: `plan ${i}` } });
  check("the layerings cap names itself, when it resets, and hands the plan back whole", capped.status === 429 && capped.body.cap === "layerings_per_key_per_day" && JSON.parse(capped.body.draft).aim === "plan 20");

  // I.A.2: a near pairing beside the far one. Two field notes share most bands, so the view says which measures cannot tell them apart.
  const lay3 = await call("POST", "/layerings", { key: kLay, body: { base_style_id: "field-note--pointillist", order: ["field-note--ernest-hemingway"], order_note: "only one order makes sense for two field notes; Hemingway goes on top because his clauses run longer", count_note: "two, because a third would be a third field note" } });
  check("a near pairing shows one measure moving in the plan", lay3.status === 201 && /: 1 measure moves \(clauses simple to moderate\)/.test(lay3.body.plan.transitions[0].line));
  await call("POST", `/layerings/${lay3.body.id}/layers`, { key: kLay, body: { seq: 0, text: L_BASE2 } });
  const near = await call("POST", `/layerings/${lay3.body.id}/layers`, { key: kLay, body: { text: "Rain fell on the pier at six and a gull stood on the rail. Two boats rode low in the water. The nets lay in a wet heap and the bait shop was still closed. Salt hung in the air. Someone had left a thermos by the gate, and nobody came for it." } });
  check("the near pairing's compare names the measures the two styles set alike", near.status === 201 && near.body.compare.lines.some((l) => /set the same band on .*cannot tell them apart/.test(l)));

  // 03 to 01: a layer skips 01's stitch pause (storeTry inLayering); a plain try in the same session keeps it, exactly as before.
  const kSt = (await call("POST", "/keys")).body.key;
  const plainFirst = await call("POST", "/tries", { key: kSt, body: { text: "A plain try before any layering." } });
  const stLay = await call("POST", "/layerings", { key: kSt, body: { base_style_id: "field-note--pointillist", order: ["wedding-toast--baroque"] } });
  const stBase = await call("POST", `/layerings/${stLay.body.id}/layers`, { key: kSt, body: { seq: 0, text: L_BASE2 } });
  const stTop = await call("POST", `/layerings/${stLay.body.id}/layers`, { key: kSt, body: { text: L_TOAST2 } });
  check("a layer's try carries no stitch pause; the after-layer pause asks instead", !("stitch" in plainFirst.body) && stBase.status === 201 && !("stitch" in stBase.body.try) && !("stitch" in stTop.body.try) && Array.isArray(stTop.body.questions));
  const plainAfter = await call("POST", "/tries", { key: kSt, body: { text: "A plain try after the layers." } });
  check("a plain try after layers in the same session still pauses for a stitch, tied to the last try and the knot", plainAfter.body.stitch?.questions.length === 2 && plainAfter.body.stitch.previous_try_id === stTop.body.try.id && plainAfter.body.stitch.knot_try_id === plainFirst.body.id);

  // 03 to 04 (afe8149): a look back over layered pieces counts each layer.
  const lbLay = await call("POST", "/lookbacks", { key: kLay, body: { scope: "all" } });
  const layered = lbLay.body.pieces.filter((p) => p.layer);
  check("a look back over layered pieces shows each layer with its layering and layer number", lbLay.status === 201 && layered.length >= 5 && /Layered pieces from slice 03 are here/.test(lbLay.body.limits.layered));
  const patLay = await call("POST", `/lookbacks/${lbLay.body.id}/patterns`, { key: kLay, body: { name: "salt in the air", inclusion_rule: "the words \"hangs in the air\"", instances: lbLay.body.pieces.filter((p) => p.text.includes("hangs in the air")).map((p) => ({ piece: p.label, quote: "hangs in the air" })) } });
  check("the default denominator counts the latest version of each layer", patLay.status === 201 && /each layer in a layered piece/.test(JSON.stringify(patLay.body)) && patLay.body.counts.denominator.size === new Set(layered.map((p) => `${p.layer.layering_id}:${p.layer.seq}`)).size && patLay.body.counts.denominator.size < layered.length);
  // Slice 09: a stack walk. Three layered pieces under a fresh key: one with the toast reworked through 03 and once as a plain retry,
  // a plan revision, and a layer note that quotes the layer below. Builder evidence (stand-in) for every agent-dependent row.
  const kS = (await call("POST", "/keys")).body.key;
  check("the arrival text names POST /stacks", /POST \/stacks/.test((await call("GET", "/", { key: kS })).body));
  const S_T2 = L_TOAST2 + " May the tide be kind to every boat.";
  const S_T3 = S_T2.replace("The bait shop is still closed. ", "");
  const sA = await call("POST", "/layerings", { key: kS, body: { base_style_id: "field-note--pointillist", order: ["wedding-toast--baroque", "voicemail--edgar-allan-poe"], aim: "a harbor morning, told to friends", foundation: { conventions: ["short plain lines"], can_carry: "yes", why: "short lines leave room" }, order_note: "the toast bridges the facts and the question", count_note: "three, since the toast leaves room", ranking: ["the plain fact", "warmth"] } });
  const A = sA.body.id;
  const aBase = await call("POST", `/layerings/${A}/layers`, { key: kS, body: { seq: 0, text: L_BASE2 } });
  const aV1 = await call("POST", `/layerings/${A}/layers`, { key: kS, body: { text: L_TOAST1 } });
  const aV2 = await call("POST", `/layerings/${A}/layers`, { key: kS, body: { seq: 1, text: S_T2, change_note: "nets back in, and a blessing on the boats" } });
  const aN1 = await call("POST", `/layerings/${A}/notes`, { key: kS, body: { kind: "after_layer", seq: 1, changed: "long sentences and an address to friends", kept: { text: "the boats", trace: [{ seq: 0, line: "Two boats ride low in the water." }, { seq: 1, line: "Two boats ride low in the water" }] }, why: "toasts run long" } });
  const aV3 = await call("POST", `/tries/${aV2.body.try.id}/retry`, { key: kS, body: { text: S_T3, change_note: "dropped the bait shop line from the toast" } });
  const aRank = await call("PATCH", `/layerings/${A}/plan`, { key: kS, body: { ranking: ["the plain fact", "a question that waits", "warmth"], reason: "the voicemail is coming, and I want its question above the toast's warmth" } });
  const aPoe = await call("POST", `/layerings/${A}/layers`, { key: kS, body: { text: L_POE } });
  const aN2 = await call("POST", `/layerings/${A}/notes`, { key: kS, body: { kind: "after_layer", seq: 2, changed: "questions open the piece", dropped: [{ line: "May the tide be kind to every boat.", meant: "yes" }], why: "the voicemail asks instead of blessing" } });
  check("the stack walk's setup stores three layers, two reworks of the toast, a plan revision, and two layer notes", [aBase, aV1, aV2, aPoe].every((r) => r.status === 201) && aV3.status === 201 && aRank.status === 200 && aN1.status === 201 && aN2.status === 201, JSON.stringify([aBase.status, aV1.status, aV2.status, aV3.status, aRank.status, aPoe.status, aN1.status, aN2.status]));
  const sB = await call("POST", "/layerings", { key: kS, body: { base_style_id: "field-note--pointillist", order: ["wedding-toast--baroque", "haiku-length-poem--ukiyo-e"], count: 3, ranking: ["the plain fact"] } });
  const B = sB.body.id;
  await call("POST", `/layerings/${B}/layers`, { key: kS, body: { seq: 0, text: L_BASE2 } });
  await call("POST", `/layerings/${B}/layers`, { key: kS, body: { text: L_TOAST2 } });
  await call("PATCH", `/layerings/${B}/plan`, { key: kS, body: { count: 2, order: ["wedding-toast--baroque"], reason: "a haiku would cut what the toast just built" } });
  const sC = await call("POST", "/layerings", { key: kS, body: { base_style_id: "field-note--pointillist", order: ["field-note--ernest-hemingway"], order_note: "Hemingway on top, since his clauses run longer" } });
  const C = sC.body.id;
  await call("POST", `/layerings/${C}/layers`, { key: kS, body: { seq: 0, text: L_BASE2 } });
  const S_HEM = "Rain fell on the pier at six and a gull stood on the rail. Two boats rode low in the water. The nets lay in a wet heap and the bait shop was still closed. Salt hung in the air. Someone had left a thermos by the gate, and nobody came for it.";
  await call("POST", `/layerings/${C}/layers`, { key: kS, body: { text: S_HEM } });
  await call("POST", "/tries", { key: kS, body: { text: "A plain piece about the tide over the flats, with no layers." } });

  const none = await call("POST", "/stacks", { key: (await call("POST", "/keys")).body.key, body: {} });
  check("a key with no layerings gets a plain no-stacks reply and no look", none.status === 200 && !none.body.id && /no layered pieces yet/.test(none.body.message));
  const look = await call("POST", "/stacks", { key: kS, body: {} });
  const SK = look.body.id;
  const stA = look.body.stacks?.find((s) => s.layering_id === A);
  check("POST /stacks lays out three stacks, S1 to S3, with a limits line and one next move", look.status === 201 && look.body.stacks.length === 3 && look.body.limits.includes("A rework counts as a newer version of its stage here.") && look.body.limits.some((l) => /1 try is in no layered piece/.test(l)) && typeof look.body.next === "string");
  check("fix 1: the plain retry of the toast is its third version, not a new piece", stA?.stages[1].versions.length === 3 && stA.stages[1].versions[2].try_id === aV3.body.id && stA.stages[1].versions[2].source === "retry" && stA.stages.length === 3);
  check("fix 2: the plan notes sit with the stack, on its latest top layer", ["plan order", "plan count", "plan foundation", "plan aim", "plan revision"].every((k) => stA?.plan_notes.some((n) => n.kind === k)));
  const nvA = await call("GET", `/stacks/${SK}/notes/${A}`, { key: kS });
  const poeNote = nvA.body.notes?.find((n) => n.id === `lnote:${aN2.body.id}`);
  check("fix 3: the voicemail's note quoting the toast below comes back placed", poeNote?.note_check.some((c) => c.span === "May the tide be kind to every boat." && c.result === "placed") && poeNote.below.try_id === aV3.body.id);
  check("the notes view lists the toast's three versions with the base as it stood then", nvA.body.reworked?.[0]?.versions.length === 3 && nvA.body.reworked[0].versions[0].below_then.try_id === aBase.body.try.id);
  const lbS = await call("POST", "/lookbacks", { key: kS, body: { scope: "all" } });
  check("04's look back still counts the toast's plain retry as its own piece, by design (t409, QUIRKS)", lbS.body.pieces?.some((p) => p.try_id === aV3.body.id && !p.layer));

  const stg = await call("GET", `/stacks/${SK}/stages/${A}`, { key: kS });
  check("the stages view gives each stage its versions, the compare against the stage below, and the thirds", stg.status === 200 && stg.body.stages.length === 3 && stg.body.stages[1].versions.length === 3 && stg.body.stages[2].against_below && stg.body.stages[2].by_third.length === 3);
  const R = (body) => call("POST", `/stacks/${SK}/readings`, { key: kS, body });
  const before = (await call("GET", `/stacks/${SK}`, { key: kS })).body.readings.length;
  const miss = await R({ kind: "stage", layering_id: A, stages: [{ seq: 1, retains: [{ seq: 0, line: "A heron lands on the rail." }], contributes: "length" }] });
  check("a reading with a quote not in the named stage stores nothing and names the quote", miss.status === 400 && miss.body.missed?.[0].includes("A heron lands on the rail.") && (await call("GET", `/stacks/${SK}`, { key: kS })).body.readings.length === before);
  const rStage = await R({ kind: "stage", layering_id: A, stages: [
    { seq: 1, retains: [{ seq: 0, line: "Two boats ride low in the water" }], changes: [{ seq: 1, line: "Friends, we gather on this pier at six" }], extends: [{ seq: 1, line: "May the tide be kind to every boat." }], contributes: "the toast turns the facts into an address and adds a blessing" },
    { seq: 2, retains: [{ seq: 1, line: "gathered and intertwined, as all our fortunes are" }], changes: [{ seq: 2, line: "do you hear the rain on the pier at six?" }], contributes: "the voicemail turns the address into questions that wait" },
  ] });
  check("I.A.1 (stand-in): a stage reading says what each layer retains, changes, and extends, with checked quotes", rStage.status === 201 && rStage.body.quotes.length === 5);
  const rNote = await R({ kind: "note_check", layering_id: A, note_id: `lnote:${aN2.body.id}`, accounts_for: [{ change: "the blessing is gone", layer: { seq: 2, line: "Call me back before the tide turns." }, below: { seq: 1, line: "May the tide be kind to every boat." } }], misses: [{ change: "the gull becomes a guest who will not leave", line: { seq: 2, line: "that early guest who will not leave" } }], reads: [{ word: "follows", line: { seq: 2, line: "Do you remember who left the thermos by the gate?" } }, { word: "departs", line: { seq: 2, line: "Salt hangs in the air." }, why: "the note says questions open the piece, but this fact stays plain" }] });
  check("I.B.1 (stand-in): a note check names what the note accounts for and misses, with quotes from both layers", rNote.status === 201 && rNote.body.seq === 2);
  const comb = (lid, strategy, roles) => R({ kind: "combination", layering_id: lid, strategy, roles });
  const rC1 = await comb(A, "the base carries the facts, the toast carries warmth, the voicemail turns it into a question", [{ style: "field-note--pointillist", role: "blends", line: { seq: 2, line: "The bait shop is still closed." } }, { style: "wedding-toast--baroque", role: "contrasts", line: { seq: 1, line: "Let us raise a glass" } }, { style: "voicemail--edgar-allan-poe", role: "shifts", at_seq: 2, line: { seq: 2, line: "Call me back before the tide turns." } }]);
  const rC2 = await comb(B, "the base carries the facts and the toast carries warmth", [{ style: "field-note--pointillist", role: "blends", line: { seq: 1, line: "The bait shop is still closed." } }, { style: "wedding-toast--baroque", role: "contrasts", line: { seq: 1, line: "Let us raise a glass" } }]);
  const rC3 = await comb(C, "two field notes: the top one lengthens the clauses", [{ style: "field-note--ernest-hemingway", role: "shifts", at_seq: 1, line: { seq: 1, line: "and nobody came for it" } }]);
  check("I.C.1 (stand-in): a combination reading names each style's role, blends, contrasts, or shifts, with a quote", [rC1, rC2, rC3].every((r) => r.status === 201));
  const plA = await call("GET", `/stacks/${SK}/plan/${A}`, { key: kS });
  const rev = plA.body.plan_notes?.find((n) => n.kind === "plan revision" && /voicemail is coming/.test(n.text));
  const plB = await call("GET", `/stacks/${SK}/plan/${B}`, { key: kS });
  check("the plan view lists each revision with its reason and layer", !!rev && plB.body.plan_notes.some((n) => /count changed from 3 to 2/.test(n.text)));
  const rPlan = await R({ kind: "plan", layering_id: A, priorities: [{ priority: "the plain fact first, and a question over warmth", rests_on: rev?.id, shows_at: { seq: 2, line: "The bait shop is still closed." } }] });
  check("II.A.1 (stand-in): a plan reading ties a priority to a revision and the stage where it shows", rPlan.status === 201);
  const rPred = await R({ kind: "predecessor", layering_id: A, seq: 1, items: [{ kind: "match", note_id: `lnote:${aN1.body.id}`, layer: { try_id: aV2.body.try.id, line: "Two boats ride low in the water" }, below: { seq: 0, line: "Two boats ride low in the water." } }, { kind: "mismatch", note_id: `lnote:${aN1.body.id}`, layer: { try_id: aV3.body.id, line: "Nets lie in a wet heap" }, below: { seq: 0, line: "Nets lie in a wet heap." }, why: "the note names the boats only; the nets came back too" }], effect: { text: "the boats and the nets both reach the top layer", line: { seq: 2, line: "Nets lie in a wet heap" } } });
  check("II.B.1 (stand-in): a predecessor reading follows a match and a mismatch across the toast's versions to a later stage", rPred.status === 201);
  const sty = await call("GET", `/stacks/${SK}/styles`, { key: kS });
  check("the styles view counts the configurations across the stacks", sty.status === 200 && sty.body.positions.some((p) => /field note/i.test(p.style) && p.at[0].stacks.length === 3) && sty.body.placements.length === 3);
  const qs = (seq, line) => [A, B, C].map((id) => ({ layering_id: id, seq, line }));
  const rGroup = await R({ kind: "grouping", groups: [{ configuration: "a field note at the base", layering_ids: [A, B, C], quotes: qs(0, "Rain on the pier at six.") }, { configuration: "the toast second", layering_ids: [A, B], quotes: [{ layering_id: A, seq: 1, line: "Let us raise a glass" }, { layering_id: B, seq: 1, line: "Let us raise a glass" }] }], rare: [{ configuration: "Hemingway on top of a field note", layering_ids: [C] }] });
  check("III.A.1 (stand-in): a grouping reading splits common configurations from a rare one", rGroup.status === 201);
  const evo = await call("GET", `/stacks/${SK}/evolution/${A}`, { key: kS });
  check("the evolution view reads each style at every stage and version, with a band line each", evo.status === 200 && evo.body.styles.length === 3 && evo.body.styles[1].rows.length === 4 && evo.body.styles.flatMap((s) => s.lines).every((l) => /in its bands|partly|out of its bands|too short to read/.test(l)));
  const rEvo = await R({ kind: "evolution", layering_id: A, styles: [{ style: "wedding-toast--baroque", pattern: "fades", quotes: [{ seq: 1, line: "Let us raise a glass" }, { seq: 2, line: "Friends, do you hear the rain" }] }, { style: "field-note--pointillist", pattern: "persists", quotes: [{ seq: 2, line: "The bait shop is still closed." }] }], one_off: [{ what: "the blessing on the boats", line: { try_id: aV2.body.try.id, line: "May the tide be kind to every boat." } }] });
  check("III.B.1 (stand-in): an evolution reading splits a one-off change from persist and fade", rEvo.status === 201);
  const strat = await call("GET", `/stacks/${SK}/strategies`, { key: kS });
  check("the strategies view sets the combination readings side by side with each stack's reworks", strat.body.stacks?.filter((s) => s.combinations.length === 1).length === 3 && strat.body.stacks.find((s) => s.layering_id === A).reworks === 2);
  const lone = await R({ kind: "strategy", recurs: [{ strategy: "facts low", layering_ids: [A], quotes: [{ layering_id: A, seq: 0, line: "Rain on the pier at six." }] }] });
  const rStrat = await R({ kind: "strategy", recurs: [{ strategy: "the base carries the facts and the top carries tone", layering_ids: [A, B], quotes: [{ layering_id: A, seq: 2, line: "The bait shop is still closed." }, { layering_id: B, seq: 1, line: "The bait shop is still closed." }] }], shifts: [{ strategy: "the voicemail takes the tone into a question", layering_ids: [A], quotes: [{ layering_id: A, seq: 2, line: "Call me back before the tide turns." }] }], differs: [{ strategy: "two field notes, with no tone layer", layering_ids: [C], quotes: [{ layering_id: C, seq: 1, line: "and nobody came for it" }] }] });
  check("III.C.1 (stand-in): a strategy reading names what recurs, shifts, and differs; a recurrence in one piece is turned back", lone.status === 400 && rStrat.status === 201);
  const readS = await call("GET", `/stacks/${SK}/read`, { key: kS });
  check("GET /stacks/:id/read hands Saving voice skill each stack and the strategy list as plain text", typeof readS.body === "string" && /Strategies across the stacks:/.test(readS.body) && /recurs: the base carries the facts and the top carries tone \(S1, S2\)/.test(readS.body));
  const listS = await call("GET", "/stacks", { key: kS });
  check("GET /stacks lists the looks and says single-piece patterns belong to a look back", listS.body.looks?.length === 1 && listS.body.scope === "Patterns in single pieces belong to a look back: POST /lookbacks. Saving what you found belongs to Saving voice skill.");
  check("another key reads none of this stack look", (await call("GET", `/stacks/${SK}`, { key: (await call("POST", "/keys")).body.key })).status === 404);
  let capS;
  for (let i = 0; i < 10; i++) capS = await call("POST", "/stacks", { key: kS, body: { layering_ids: [A] } });
  check("the stack looks cap names itself and when it resets", capS.status === 429 && capS.body.cap === "stack_looks_per_key_per_day");
  }
  {
  // 02-02 Saving voice skill. One agent under a fresh key: a look back with three taste claims, two default claims, a mixture,
  // and a taste claim a later look back overrides; then the voice skill written, saved, kept, checked, and revised.
  // Builder evidence (stand-in) for every agent-dependent row; each is marked (stand-in).
  const { createHash } = await import("node:crypto");
  const shaOf = (s) => createHash("sha256").update(s, "utf8").digest("hex");
  const kV = (await call("POST", "/keys")).body.key;
  const V = (method, path, body) => call(method, path, { key: kV, body });
  check("02-02: the arrival text names the Save your voice block and GET /voice-skills/sources", /Save your voice/.test((await call("GET", "/", { key: kV })).body) && /GET \/voice-skills\/sources/.test((await call("GET", "/", { key: kV })).body));
  const noTaste = await V("GET", "/voice-skills/sources");
  const noTasteMake = await V("POST", "/voice-skills", { name: "x", filename: "x.md", naming: "n", format: "md" });
  check("02-02: a key with no taste claim gets a plain reply naming POST /lookbacks and the claims route, and nothing is stored", noTaste.status === 200 && /POST \/lookbacks/.test(noTaste.body.message) && /POST \/lookbacks\/:id\/claims/.test(noTaste.body.message) && !noTasteMake.body.id && (await V("GET", "/voice-skills")).body.skills.length === 0);
  const VP = [
    "The kettle boiled at six. I felt the morning start without me. It held.",
    "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.",
    "The bus was late again. I was glad of the quiet, with bread, milk, and eggs in the bag. It held.",
    "There is a dog asleep on the step. Maybe he waits for someone. The sun found him first. Fine.",
    "The rain stopped at noon. I let the window stay open. Done.",
  ];
  const vt = [];
  for (const t of VP) vt.push((await V("POST", "/tries", { text: t, style_tag: "plain" })).body.id);
  const lbV = await V("POST", "/lookbacks", { scope: "all" });
  const lab = (i) => lbV.body.pieces.find((p) => p.try_id === vt[i]).label;
  const pat = async (lb, name, rule, inst) => (await call("POST", `/lookbacks/${lb}/patterns`, { key: kV, body: { name, inclusion_rule: rule, instances: inst.map(([i, quote]) => ({ piece: lab(i), quote })) } })).body.id;
  const claim = async (lb, pattern_id, kind, extra) => (await call("POST", `/lookbacks/${lb}/claims`, { key: kV, body: { pattern_id, kind, ...extra } })).body.id;
  const LB = lbV.body.id;
  const cLand = await claim(LB, await pat(LB, "short landing", "the last sentence is three words or fewer", [[0, "It held."], [2, "It held."], [4, "Done."]]), "taste", { interpretation: "a short last line lets the piece land", future_intent: "keep it" });
  const cFact = await claim(LB, await pat(LB, "plain fact first", "the first sentence states a plain fact", [[0, "The kettle boiled at six."], [2, "The bus was late again."], [4, "The rain stopped at noon."]]), "taste", { interpretation: "the fact comes before the feeling" });
  const cFeel = await claim(LB, await pat(LB, "feeling after fact", "a feeling sentence follows the fact", [[0, "I felt the morning start without me."], [1, "I minded less than I thought."], [2, "I was glad of the quiet"]]), "taste", { interpretation: "the feeling arrives second, smaller than the fact" });
  const cThere = await claim(LB, await pat(LB, "There is opening", "the piece opens with There is", [[1, "There is"], [3, "There is"]]), "default", { interpretation: "it puts the reader in a waiting room before anything happens", function: "a habit, not a choice" });
  const cMaybe = await claim(LB, await pat(LB, "maybe softening", "a sentence opens with Maybe", [[1, "Maybe it was always there."], [3, "Maybe he waits for someone."]]), "default", { interpretation: "Maybe takes back what the fact just said" });
  const cList = await claim(LB, await pat(LB, "list of three", "three items in a list", [[2, "bread, milk, and eggs"]]), "mixture", { interpretation: "sometimes chosen, sometimes not" });
  const cOneEarly = await claim(LB, await pat(LB, "one-word ending", "the last sentence is one word", [[1, "Enough."], [3, "Fine."], [4, "Done."]]), "taste", { interpretation: "a one-word close" });
  const lb2 = await V("POST", "/lookbacks", { scope: "all" });
  const cOneLate = await claim(lb2.body.id, await pat(lb2.body.id, "one-word ending", "the last sentence is one word", [[1, "Enough."], [3, "Fine."]]), "unclear", { interpretation: "I cannot tell yet whether I chose it" });
  const src = await V("GET", "/voice-skills/sources");
  const chosenIds = src.body.chosen?.map((c) => c.claim_id) ?? [];
  check("02-02 (a): sources sort chosen, old habits, and not chosen, and a later claim on the same pattern stands over the earlier one", src.status === 200 && chosenIds.length === 3 && [cLand, cFact, cFeel].every((id) => chosenIds.includes(id)) && src.body.old_habits.length === 2 && src.body.not_chosen.some((c) => c.claim_id === cList) && src.body.not_chosen.some((c) => c.claim_id === cOneLate) && src.body.overridden.some((o) => o.stands.id === cOneLate && o.earlier[0].id === cOneEarly) && src.body.chosen[0].instances[0].try_id && /POST \/lookbacks/.test(src.body.context_not_chosen.line));
  const end0 = await V("POST", "/session/end");
  check("F1: with taste claims and no saved voice skill, session end points to GET /voice-skills/sources", typeof end0.body === "string" && end0.body.includes("You named repeats you chose. You can write them into a voice skill: GET /voice-skills/sources."));
  const plainKey = (await call("POST", "/keys")).body.key;
  await call("POST", "/tries", { key: plainKey, body: { text: "One plain try and nothing else." } });
  const plainEnd = await call("POST", "/session/end", { key: plainKey });
  check("F1: a key with no taste claims and no voice skill ends its session with the same text as before", plainEnd.body === "Your marks from Voice Workshop\n\n(no marks yet)\n\nThank you for practicing. Everything you tried is still here for you to look back on. Come back with the same key whenever you want to try more.\n");

  const FN = { candidates: [{ format: "md", human_reading: "reads as plain text in any editor", agent_loading: "the SKILL.md shape skill loaders read", revision: "a diff shows each changed line" }, { format: "json", human_reading: "harder for my humans to read", agent_loading: "easy to parse", revision: "diffs are noisy" }], choice: "md", tradeoffs: "Markdown gives up strict structure for a file my humans read without tools." };
  const badName = await V("POST", "/voice-skills", { name: "plain landing", filename: "notes.txt", naming: "voice-<name>/SKILL.md", format: "md", format_note: FN });
  const mk = await V("POST", "/voice-skills", { name: "plain landing", filename: "voice-plain-landing/SKILL.md", naming: "a folder voice-<name> holding SKILL.md, one per voice", format: "md", format_note: FN });
  const SID = mk.body.id;
  check("II.B.1 (stand-in): the filename follows the agent's convention: a name that misses the skill's name and extension is refused; voice-plain-landing/SKILL.md is taken", badName.status === 400 && badName.body.missed.some((m) => /holds the skill's name/.test(m)) && badName.body.missed.some((m) => /ends in \.md/.test(m)) && mk.status === 201);
  const noNote = await V("POST", "/voice-skills", { name: "plain landing two", filename: "voice-plain-landing-two/SKILL.md", naming: "n", format: "md" });
  check("II.B.2 (stand-in): a format choice weighs two or more candidates against human reading, agent loading, and revision, with its tradeoffs", noNote.status === 400 && noNote.body.missed.some((m) => /two or more formats/.test(m)) && (await V("GET", `/voice-skills/${SID}`)).body.format_note.candidates.length === 2);
  const S = (p) => `/voice-skills/${SID}${p}`;
  const ex = (i, quote, points_to, qualifier) => ({ try_id: vt[i], quote, points_to, ...(qualifier ? { qualifier } : {}) });
  const useWhen = [{ work: "short personal notes and journal pieces", cue: "a small moment I want to set down plainly" }];
  const steerClear = [{ work: "toasts and speeches", why: "they want the feeling up front and a long close" }];
  const mLand = { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: [cLand], examples: [ex(0, "It held.", "three words close the piece")] };
  const mFact = (e) => ({ id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: [cFact], examples: [e] });
  const mFeel = { id: "feel", sentence: "I let the feeling come second, smaller than the fact.", claim_ids: [cFeel], examples: [ex(2, "I was glad of the quiet", "the feeling follows the late bus")] };
  const aThere = { id: "there", claim_ids: [cThere], habit: "Opening with There is.", effect: { said: "a waiting room before anything happens", as_pitfall: "The reader waits for the piece to start." }, shows_as: [{ try_id: vt[1], quote: "There is a crack in the cup." }, { try_id: vt[3], quote: "There is a dog asleep on the step." }], steer: "Start on the thing happening: The cup cracked." };
  const aMaybe = { id: "maybe", claim_ids: [cMaybe], habit: "Softening a fact with Maybe.", effect: { said: "Maybe takes back what the fact just said", as_pitfall: "The fact loses its weight the moment it lands." }, shows_as: [{ try_id: vt[1], quote: "Maybe it was always there." }, { try_id: vt[3], quote: "Maybe he waits for someone." }], steer: "Keep the fact and cut the Maybe sentence." };
  const pitfalls = [{ avoid_ids: ["there", "maybe"], how_they_pull: "In both pieces where There is opens, a Maybe sentence follows it, so the piece waits and then backs away before anything happens.", steer: "When a draft opens with There is, cut it, and check the next sentence for Maybe." }];
  const defaultMove = await V("PUT", S("/draft"), { moves: [{ id: "x", sentence: "I open with There is to set the scene.", claim_ids: [cThere], examples: [ex(1, "There is a crack in the cup.", "the opening")] }] });
  check("I.B.1 and I.B.2 (stand-in) (b): a move citing a default claim is refused and nothing is stored", defaultMove.status === 400 && defaultMove.body.missed.some((m) => /not a repeat you chose/.test(m)) && (await V("GET", S("/draft"))).status === 404);
  const missQuote = await V("PUT", S("/draft"), { moves: [mLand, mFact(ex(0, "The kettle boiled at seven.", "x"))] });
  check("a quote not in the named try stores nothing and names the quote", missQuote.status === 400 && missQuote.body.missed.some((m) => m.includes("The kettle boiled at seven.")));
  const draft1 = { summary: "A voice from my look back: plain facts and a short landing.", use_when: useWhen, steer_clear_when: steerClear, moves: [mLand, mFact(ex(1, "There is a crack in the cup.", "a plain fact opens the piece"))], avoid: [aThere, aMaybe], pitfall_patterns: pitfalls };
  const put1 = await V("PUT", S("/draft"), draft1);
  const chk1 = await V("GET", S("/draft/check"));
  const exFact = chk1.body.examples?.find((e) => e.move_id === "fact");
  check("I.B.3 (stand-in) (d): the check flags an example that also shows an old habit and sits outside the pattern's instances", put1.status === 200 && exFact?.flags.some((f) => f === "This passage also shows the habit There is opening.") && exFact.flags.some((f) => /not one of the pattern's instances/.test(f)));
  check("I.B.1 (stand-in): the check's audit names the chosen repeat that is not in the skill yet", chk1.body.audit.missing.length === 1 && chk1.body.audit.missing[0].claim_id === cFeel && /You called these taste, and they are not in the skill yet: feeling after fact/.test(chk1.body.next));
  check("II.C.2 (stand-in) (r): the check flags workshop shorthand in the summary", chk1.body.summary.shorthand.includes("look back"));
  check("I.C.3 (stand-in): the check lists a lookalike candidate where a move's example and a habit share a piece", chk1.body.lookalike_candidates.some((l) => l.move_id === "fact" && l.avoid_id === "there" && /share wording in/.test(l.ask)));
  check("I.A.3 (stand-in): the check lists each standalone part as present or missing", chk1.body.standalone.when_to_use === "present" && chk1.body.standalone.steer_away_from === "present" && chk1.body.standalone.moves_with_examples === "present");
  check("I.B.2 (stand-in): each move sentence is read for shape: a label with no sentence is named", (await V("PUT", S("/draft"), { ...draft1, moves: [{ ...mLand, sentence: "Landing: short" }] }).then(() => V("GET", S("/draft/check")))).body.moves[0].shape.length >= 2);
  const lookalikes = [{ move_id: "fact", avoid_id: "there", move_quote: { try_id: vt[0], quote: "The kettle boiled at six." }, habit_quote: { try_id: vt[1], quote: "There is a crack in the cup." }, boundary: "The move starts on a thing that happens; the habit starts by saying a thing exists." }];
  const ambiguous = [{ passage: { try_id: vt[3], quote: "The sun found him first." }, features: ["a plain past-tense fact", "it follows a There is opening"], traced_to: "fact", boundary: "A fact sentence is the move wherever it sits; There is is the habit only at the start." }];
  const draft2 = { ...draft1, summary: "A plain voice for short notes: the fact first, the feeling second and smaller, and a short last line.", moves: [mLand, mFact(ex(0, "The kettle boiled at six.", "a plain fact opens the piece")), { ...mFeel, examples: [ex(4, "I let the window stay open.", "the feeling sits in what I did, after the rain stopped", "this piece is not in the pattern's instances: the feeling is shown, not named")] }], lookalikes, ambiguous };
  await V("PUT", S("/draft"), { ...draft2, moves: draft2.moves.slice(0, 2) });
  const save0 = await V("POST", S("/save"), {});
  check("I.B.1 (stand-in) (c): the first save with a chosen repeat missing stores nothing and asks to add it or say why it stays out", save0.status === 409 && /You called these taste, and they are not in the skill yet: feeling after fact/.test(save0.body.ask) && (await V("GET", S("/file"))).status === 404);
  // 02-02 II.C.2 invitation: a summary too thin to stand is asked about beside the save line, never held; a preview returns every ask and writes nothing.
  await V("PUT", S("/draft"), { ...draft2, summary: "Plain and short." });
  const sumThin = await V("GET", S("/draft/check"));
  const sumThinSave = await V("POST", S("/save"), { preview: true });
  check("II.C.2 invitation (stand-in): a summary of three real words is asked about in the check and in a save preview, the save line stays first in next, and nothing is saved", /^Save the draft/.test(sumThin.body.next) && sumThin.body.summary_look.asks.some((a) => /holds 3 real words/.test(a)) && sumThinSave.status === 200 && sumThinSave.body.preview === true && sumThinSave.body.saved === false && sumThinSave.body.summary_look.asks.some((a) => /holds 3 real words/.test(a)) && (await V("GET", S("/file"))).status === 404);
  await V("PUT", S("/draft"), draft2);
  const chk2 = await V("GET", S("/draft/check"));
  const exFact2 = chk2.body.examples.find((e) => e.move_id === "fact");
  const exFeel2 = chk2.body.examples.find((e) => e.move_id === "feel");
  check("I.B.3 (stand-in) (d, e): the replaced example carries no flag; the qualified example keeps its flag beside the agent's qualifier", exFact2.flags.length === 0 && exFeel2.flags.some((f) => /not one of the pattern's instances/.test(f)) && /shown, not named/.test(exFeel2.qualifier) && chk2.body.audit.missing.length === 0 && chk2.body.summary.shorthand.length === 0);
  const sumTr = (close) => ({ traces: [{ phrase: "for short notes", use: true }, { phrase: "the fact first", move_ids: ["fact"] }, { phrase: "the feeling second and smaller", move_ids: ["feel"] }, { phrase: close, move_ids: ["land"] }], unchosen: [{ phrase: "A plain voice", why: "plain could read as flat, which I did not choose; the moves say what plain means here" }] });
  const SR1 = sumTr("a short last line");
  const sumNone = await V("POST", S("/save"), { preview: true });
  const sumPart = await V("POST", S("/save"), { preview: true, summary_reading: { ...SR1, traces: SR1.traces.filter((t) => !t.move_ids?.includes("feel")) } });
  const sumFull = await V("POST", S("/save"), { preview: true, summary_reading: SR1 });
  // Round four, II.C.2: "A" traced to every move shares no word with any of them, so the pairs are set beside each other on the first save, with the answer on the trace.
  const sumPairs = await V("POST", S("/save"), { preview: true, summary_reading: { traces: [{ phrase: "A", move_ids: ["fact", "feel", "land"], use: true }], unchosen: [] } });
  const sumPairsAns = await V("POST", S("/save"), { preview: true, summary_reading: { traces: [{ phrase: "A", move_ids: ["fact", "feel", "land"], use: true, looked: { answer: "names it", note: "A stands for the voice as a whole" } }], unchosen: [] } });
  check("II.C.2 pairs (stand-in): on the first save a summary trace of \"A\" to every move is set beside those moves with the question; the writer's answer on the trace closes it; nothing is saved or held", sumPairs.status === 200 && sumPairs.body.summary_look.pairs.length === 3 && sumPairs.body.summary_look.asks.some((a) => /Beside each other: "A" and the move fact/.test(a) && /does each phrase name the move it is traced to/i.test(a)) && sumPairsAns.status === 200 && !(sumPairsAns.body.summary_look?.asks ?? []).some((a) => /Beside each other/.test(a)) && (await V("GET", S("/file"))).status === 404);
  const sumMismatch = await V("POST", S("/save"), { summary_reading: { traces: [{ phrase: "a phrase the summary does not hold", move_ids: ["nope"] }], unchosen: [] } });
  check("II.C.2 invitation (stand-in): with no trace, or a trace that leaves a move out, each gap is an ask that sets the summary beside the move and holds nothing; a full trace has no ask", sumNone.status === 200 && sumNone.body.summary_look.asks.some((m) => /move feel/.test(m)) && sumNone.body.summary_look.asks.some((m) => /when to use the voice/.test(m)) && sumPart.status === 200 && sumPart.body.summary_look.asks.some((m) => /move feel/.test(m)) && !sumPart.body.summary_look.asks.some((m) => /move land/.test(m)) && sumFull.status === 200 && !sumFull.body.summary_look && (await V("GET", S("/file"))).status === 404);
  check("II.C.2 (stand-in): a trace that does not match the draft (a phrase not in the summary, an id not in the draft) still holds the save (409, nothing saved)", sumMismatch.status === 409 && sumMismatch.body.missed.length >= 2 && (await V("GET", S("/file"))).status === 404);
  // The trace is printed in the file, so it counts toward I.A.1's length line like every other word; this file sits just past it, and the writer weighs the parts as the gate asks.
  const sumLen = await V("POST", S("/save"), { preview: true, summary_reading: SR1 });
  const save1 = await V("POST", S("/save"), { summary_reading: SR1, trim: { kept: [{ part: "moves", needs: "each move with its example is how a reader uses this voice" }, { part: "steer away from", needs: "the habits and the effect each has on a reader" }], cut: [] } });
  check("I.A.1 with II.C.2 (stand-in): a save preview says where the file stands against the trim line, the printed trace counted, so an answer is never a surprise at the save", sumLen.status === 200 && sumLen.body.length?.words > 600 && /^The file is \d+ words/.test(sumLen.body.length.ask) && /This was a preview: nothing was saved/.test(sumLen.body.next));
  check("I.B.1 (stand-in) (c): with the chosen repeat added, the save writes version 1", save1.status === 201 && save1.body.version === 1 && save1.body.version_line === `Version 1, revised ${save1.body.revised}.`);
  const file1 = await V("GET", S("/file"));
  check("I.C.1 (stand-in) (f): the avoid item quotes what the agent said the habit does, beside the pitfall", file1.body.includes('What I said it does: "a waiting room before anything happens"') && file1.body.includes("The pitfall: The reader waits for the piece to start."));
  const badSaid = await V("PUT", S("/draft"), { ...draft2, avoid: [{ ...aThere, effect: { said: "it bores readers", as_pitfall: "x" } }, aMaybe] });
  check("I.C.1 (stand-in): an effect the agent did not say in the claim is refused, so no inferred effect enters", badSaid.status === 400 && badSaid.body.missed.some((m) => /is not in what you said/.test(m)));
  const badAvoid = await V("PUT", S("/draft"), { ...draft2, avoid: [{ ...aThere, claim_ids: [cList] }] });
  check("I.C.1 (stand-in): an avoid item resting on a claim that is not a default is refused", badAvoid.status === 400 && badAvoid.body.missed.some((m) => /Only default claims go in "avoid"/.test(m)));
  await V("PUT", S("/draft"), draft2);
  check("I.C.2 (stand-in) (g): the file renders the two pitfalls that pull together, and how to steer clear", file1.body.includes("Together, Opening with There is + Softening a fact with Maybe: In both pieces where There is opens"));
  check("I.C.3 (stand-in) (h): the file renders the lookalike pair and the ambiguous passage with its boundary", file1.body.includes("## Lookalikes") && file1.body.includes("The move starts on a thing that happens") && file1.body.includes('"The sun found him first."'));
  check("II.B.3: the file labels its version and date in the front matter and the first line", file1.body.startsWith("---\nname: \"plain landing\"\n") && file1.body.includes(`version: 1\nrevised: ${save1.body.revised}\n`) && file1.body.includes(`\nVersion 1, revised ${save1.body.revised}.\n`));
  check("the file's sha256 is stored with the version and served with the file", shaOf(file1.body) === save1.body.sha256.md);
  check("after the first save, the reply invites the home, fit, standalone, summary, notice, and check readings, once each", save1.body.next.length === 6 && /still be there next session/.test(save1.body.next[0]));
  const R = (body) => V("POST", S("/readings"), body);
  const rTrim = await R({ kind: "trim", cut: [{ part: "the second example sentence for the landing", why: "one example shows the landing" }], kept: [{ part: "the steer line under There is", needs: "it tells a reader what to write instead" }] });
  check("I.A.1 (stand-in) (i): a trim reading weighs what can go against what a reader needs", rTrim.status === 201 && rTrim.body.parts.cut.length === 1 && rTrim.body.parts.kept.length === 1);
  const prompt = await call("GET", "/prompt");
  const fitYes = await R({ kind: "fit", assignment: "a short note to a friend about the first snow", fits: "yes", moves_that_fit: ["fact", "land"], pitfalls_in_play: ["there"], why: "a small moment told plainly; the pull is to open with There is snow" });
  const fitNo = await R({ kind: "fit", assignment: prompt.body.prompt ?? "a wedding toast", fits: "no", moves_that_fit: [], pitfalls_in_play: ["maybe"], why: "a toast wants the feeling first; the voice would read as cold, and Maybe would creep in to soften it" });
  const fitBad = await R({ kind: "fit", assignment: "x", fits: "yes", moves_that_fit: ["nope"], pitfalls_in_play: ["there"], why: "x" });
  check("I.A.2 (stand-in) (j): a fit reading ties an assignment to saved moves and pitfalls, one that fits and one that steers clear", fitYes.status === 201 && fitNo.status === 201 && fitNo.body.parts.fits === "no" && fitBad.status === 400);
  const standPiece = await V("POST", "/tries", { text: "The lamp went out at ten. I was calm about it. It held." });
  const rStand = await R({ kind: "standalone", version: 1, file_only: true, try_id: standPiece.body.id, moves_used: ["fact", "feel", "land"], habits_steered: ["there"], gaps: [{ part: "Moves", unclear: "how short is short for the landing", needs: "a word count, or a second example" }, { part: "When to use it", unclear: "whether a work email counts as a personal note", needs: "a line on work writing" }] });
  const oldPiece = await R({ kind: "standalone", version: 1, file_only: true, try_id: vt[0], moves_used: ["fact"], gaps: [{ part: "x", unclear: "x", needs: "x" }] });
  check("I.A.3 (stand-in) (k): a standalone reading rests on a piece written after the save, with two gaps by part; an older piece is refused", rStand.status === 201 && rStand.body.parts.gaps.length === 2 && oldPiece.status === 400);
  const rHome = await R({ kind: "home", candidates: [{ path: "/tmp/scratch", lasts: "no", why: "the scratch folder clears between sessions" }, { path: "~/notes/skills", lasts: "yes", why: "my notes folder has held files for weeks" }], chosen: "~/notes/skills", together: "first", checks: { lasts_across_sessions: "files from last week are still there", agent_can_reach: "I read and write it every session", voice_skills_together: "it is where my other skills sit" }, conflicts: [{ conflict: "my humans read a different folder", settled: "I leave them a notice that points here" }] });
  check("II.A.1 (stand-in) (l): a home reading sets aside the temporary folder, checks the chosen one three ways, and settles a conflict", rHome.status === 201 && rHome.body.parts.candidates[0].lasts === "no" && rHome.body.workshop_keeps.startsWith("The workshop keeps every version") && (await V("GET", `/voice-skills/${SID}`)).body.folder === "~/notes/skills");
  const md1 = file1.body;
  const rSame = await R({ kind: "check", path: "~/notes/skills/voice-plain-landing/SKILL.md", sha256: shaOf(md1), version_line: `Version 1, revised ${save1.body.revised}.`, call: "this session only", evidence: "I wrote it a moment ago, in this session" });
  check("II.A.3 (stand-in) (n): a check in the session of the save matches version 1 and reads as the same session", rSame.status === 201 && rSame.body.found.matched.version === 1 && rSame.body.found.session === "the same session as the save" && rSame.body.parts.call === "this session only");
  const rSum = await R({ kind: "summary", traces: [{ phrase: "the fact first", move_ids: ["fact"] }, { phrase: "the feeling second and smaller", move_ids: ["feel"] }, { phrase: "a short last line", move_ids: ["land"] }], unchosen: [{ phrase: "A plain voice", why: "plain could read as flat, which I did not choose; the moves say what plain means here" }] });
  const sumBad = await R({ kind: "summary", traces: [{ phrase: "a voice from my look back", move_ids: ["fact"] }] });
  check("II.C.2 (stand-in) (r): a summary reading traces each phrase to its moves; a phrase not in the summary is refused", rSum.status === 201 && sumBad.status === 400);
  const ntc = await V("GET", S("/notice"));
  check("II.C.1 (stand-in): the notice draft names the folder, the filename, and how to open it, and asks for access details", ntc.body.draft.includes("~/notes/skills/voice-plain-landing/SKILL.md") && /opens in any text editor/.test(ntc.body.draft) && /what access they need/.test(ntc.body.access));
  const rNotice = await R({ kind: "notice", place: "the README in the shared project folder, where my human reads my work", link: "~/notes/skills/voice-plain-landing/SKILL.md", text: "My voice skill is at ~/notes/skills/voice-plain-landing/SKILL.md. It holds my chosen moves with examples, when to use the voice, and what I steer away from. Open it in any text editor; the folder is shared with you.", opens: true, checked_how: "I followed the path from the README and the file opened" });
  const vagueNotice = await R({ kind: "notice", place: "README", link: "x", text: "I saved my voice somewhere.", opens: false, checked_how: "x" });
  check("II.C.3 (stand-in) (q): a notice in the place the humans already look names the path and what it holds, and opened; a notice with no path is refused", rNotice.status === 201 && rNotice.body.found.names_path && vagueNotice.status === 400);
  const ren = await V("POST", S("/rename"), { filename: "voice-plain-landing/SKILL-plain-landing.md", why: "two voices now share the notes folder, so the file carries its name" });
  check("II.B.1 (stand-in) (p): a rename keeps the skill and its versions, and lists the notice still pointing to the old path", ren.status === 200 && ren.body.from === "voice-plain-landing/SKILL.md" && ren.body.notices_to_update.length === 1 && (await V("GET", S("/notice"))).body.pointing_to_old_path.length === 1 && (await V("GET", `/voice-skills/${SID}`)).body.versions.length === 1);
  await V("POST", S("/rename"), { filename: "voice-plain-landing/SKILL.md", why: "back to the loader shape; the folder name already carries the voice's name" });

  // A later session: the agent opens its copy (saved on Windows, so CRLF) and writes four new pieces.
  await V("POST", "/session/end");
  const crlf = md1.replace(/\n/g, "\r\n");
  const rLater = await R({ kind: "check", path: "~/notes/skills/voice-plain-landing/SKILL.md", sha256: shaOf(crlf), version_line: `Version 1, revised ${save1.body.revised}.`, call: "lasts", evidence: "I opened it in a new session and it is the file I saved" });
  check("II.A.3 and II.B.3 (stand-in) (o): a check in a later session matches version 1 after line endings, and the version line matches", rLater.status === 201 && rLater.body.found.matched.version === 1 && rLater.body.found.matched.as === "CRLF line endings" && rLater.body.found.session === "a later session than the save" && rLater.body.found.version_line === "matches the saved version");
  const DP = [
    "The train left at nine. I felt nothing much until the bridge. It held.",
    "I was tired before the meeting began. The room was cold. It held.",
    "I missed her more than I expected. The letter came on Tuesday. Done.",
    "There is a light on in the kitchen. The kettle is cold. It held.",
  ];
  const dt = [];
  for (const t of DP) dt.push((await V("POST", "/tries", { text: t })).body.id);
  const endDrift = await V("POST", "/session/end");
  check("F1: with a saved voice skill and 3 or more new pieces since its version, session end points to a drift check", typeof endDrift.body === "string" && new RegExp(`Your voice skill is version 1, saved before \\d+ new pieces. A drift check: POST /voice-skills/${SID}/drift.`).test(endDrift.body));
  const dr = await V("POST", S("/drift"), { opened: { path: "~/notes/skills/voice-plain-landing/SKILL.md", sha256: shaOf(crlf), version_line: `Version 1, revised ${save1.body.revised}.` } });
  const DID = dr.body.id;
  const pTrain = dr.body.pieces?.find((p) => p.try_id === dt[0]);
  const pLight = dr.body.pieces?.find((p) => p.try_id === dt[3]);
  check("III.A.1 (stand-in) (s): a drift check opens from the copy's hash, with the baseline from version 1 and the new pieces", dr.status === 201 && dr.body.opened.matched.version === 1 && dr.body.baseline.moves.length === 3 && dr.body.baseline.avoid.length === 2 && dr.body.pieces.length === 5 && dr.body.marks_are === "wording matches only; the call is yours");
  check("III.A.2: the drift marks wording that matches a move's example and a habit's instance, exact or near", pTrain.marks.some((m) => m.kind === "move" && m.id === "land" && m.how === "exact") && pLight.marks.some((m) => m.kind === "habit" && m.id === "there"));
  const DR = (body) => R({ drift_id: DID, ...body });
  const mixed = await DR({ kind: "baseline", moves: [{ id: "fact", line: "fact first" }, { id: "feel", line: "feeling second" }, { id: "land", line: "short close" }, { id: "there", line: "no There is" }], avoid: [{ id: "maybe", line: "no Maybe" }] });
  const rBase = await DR({ kind: "baseline", moves: [{ id: "fact", line: "I open on a plain fact." }, { id: "feel", line: "The feeling comes second and smaller." }, { id: "land", line: "The last line is short." }], avoid: [{ id: "there", line: "I do not open with There is." }, { id: "maybe", line: "I do not soften a fact with Maybe." }] });
  check("III.A.1 (stand-in) (s): a baseline names every move and habit once, in separate lists; a habit in the moves list is refused", mixed.status === 400 && rBase.status === 201);
  const rCmp = await DR({ kind: "compare", moves: [
    { id: "land", call: "persists", quotes: [{ try_id: dt[0], quote: "It held." }, { try_id: dt[1], quote: "It held." }] },
    { id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: dt[1], quote: "I was tired before the meeting began.", shows: "the feeling opens, and the fact comes after it" }, { try_id: dt[2], quote: "I missed her more than I expected.", shows: "again the feeling opens before any fact" }] },
    { id: "feel", call: "altered", pattern: "recurring", quotes: [{ try_id: dt[1], quote: "I was tired before the meeting began.", shows: "the feeling comes first and is not smaller" }, { try_id: dt[2], quote: "I missed her more than I expected.", shows: "the feeling leads and carries the piece" }] },
  ], avoid: [{ id: "there", appears: [{ try_id: dt[3], quote: "There is a light on in the kitchen." }], pattern: "isolated" }, { id: "maybe", appears: [] }], pattern: "recurring", why: "two pieces now open on the feeling" });
  const cmpOne = await DR({ kind: "compare", moves: [{ id: "land", call: "persists", quotes: [{ try_id: dt[0], quote: "It held." }] }, { id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: dt[1], quote: "I was tired before the meeting began." }] }, { id: "feel", call: "persists", quotes: [{ try_id: dt[0], quote: "I felt nothing much until the bridge." }] }], avoid: [], pattern: "recurring" });
  const cmpBody = { kind: "compare", moves: [{ id: "land", call: "persists", quotes: [{ try_id: dt[0], quote: "It held." }] }, { id: "fact", call: "persists", quotes: [{ try_id: dt[0], quote: "The train left at nine." }] }, { id: "feel", call: "persists", quotes: [{ try_id: dt[0], quote: "I felt nothing much until the bridge." }] }], pattern: "isolated" };
  const cmpNoAvoid = await DR({ ...cmpBody, avoid: [] });
  const cmpBlind = await DR({ ...cmpBody, avoid: [{ id: "there", appears: [] }, { id: "maybe", appears: [] }] });
  const cmpDecoy = await DR({ ...cmpBody, moves: [cmpBody.moves[0], { id: "fact", call: "altered", pattern: "recurring", quotes: [{ try_id: dt[1], quote: "The room was cold." }, { try_id: dt[2], quote: "The letter came on Tuesday." }] }, cmpBody.moves[2]], avoid: [{ id: "there", appears: [{ try_id: dt[3], quote: "There is a light on in the kitchen." }], pattern: "isolated" }, { id: "maybe", appears: [] }], pattern: "recurring" });
  check("III.A.2 lift (stand-in): a compare that leaves the habits out, or says There is does not appear where the drift marks it, is refused and names each; a recurring call on quotes that carry none of the move's wording and say nothing of it is refused", cmpNoAvoid.status === 400 && cmpNoAvoid.body.missed.some((m) => /name there once/.test(m)) && cmpNoAvoid.body.missed.some((m) => /name maybe once/.test(m)) && cmpBlind.status === 400 && cmpBlind.body.missed.some((m) => /the drift marks wording from the habit there in try /.test(m)) && !cmpBlind.body.missed.some((m) => /habit maybe/.test(m)) && cmpDecoy.status === 400 && cmpDecoy.body.missed.some((m) => /recurring rests on passages that show the move/.test(m)));
  check("III.A.2 (stand-in) (t): a move persists and a move is altered in two pieces, read as recurring; recurring on one piece is refused", rCmp.status === 201 && cmpOne.status === 400);
  const flagRec = await DR({ kind: "flag", passage: { try_id: dt[3], quote: "There is a light on in the kitchen." }, as: { what: "returning habit", id: "there" }, trend: "recurring" });
  const flagOne = await DR({ kind: "flag", passage: { try_id: dt[3], quote: "There is a light on in the kitchen." }, as: { what: "returning habit", id: "there" }, trend: "one piece", why: "once in four pieces" });
  const flagDecoy = await DR({ kind: "flag", passage: { try_id: dt[3], quote: "There is a light on in the kitchen." }, passages: [{ try_id: dt[1], quote: "The room was cold." }], as: { what: "returning habit", id: "there" }, trend: "recurring" });
  check("III.A.3 lift (stand-in): a second piece's unrelated line does not make a flag recurring; the refusal names that passage and the flag stays one piece", flagDecoy.status === 400 && /"The room was cold\." carries none of the wording of the habit there/.test(flagDecoy.body.message) && /stays "one piece" until a second piece holds a passage that shows it/.test(flagDecoy.body.message));
  check("III.A.3 (stand-in) (u): a returning habit in one piece is refused as recurring and stored as one piece", flagRec.status === 400 && /rests on one piece/.test(flagRec.body.message) && flagOne.status === 201);
  const v2base = { ...draft2, moves: [mLand, mFact(ex(0, "The kettle boiled at six.", "a plain fact opens the piece")), draft2.moves[2]] };
  await V("PUT", S("/draft"), { ...v2base, moves: [{ ...mLand, sentence: "I end a piece on a sentence of three words or fewer." }, v2base.moves[1], v2base.moves[2]] });
  const one = await V("POST", S("/save"), { changes: [{ target: "land", action: "revise", why: "three words is what I meant", kind: "growth", across: "isolated", across_line: "one piece", sources: [{ try_id: dt[0], quote: "It held." }] }], left_intact: "the rest holds" });
  const watch = await V("POST", S("/save"), { changes: [{ target: "land", action: "watch", drift_id: DID, why: "one piece so far", across: "isolated", sources: [{ try_id: dt[0], quote: "It held." }] }] });
  check("III.B.1 (stand-in) (v): a revision resting on one piece is asked about, then kept as a watch on the drift check, and the file stays at version 1", one.status === 409 && one.body.asks[0].ask.includes("This change shows in one piece. Revise on it, or watch for a second?") && watch.status === 200 && watch.body.saved === false && (await V("GET", S(`/drift/${DID}`))).body.watch.length === 1 && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  await V("PUT", S("/draft"), { ...v2base, moves: [v2base.moves[0], v2base.moves[1]] });
  const rmOne = await V("POST", S("/save"), { changes: [{ target: "feel", action: "remove", why: "the feeling did not come second in the letter piece", kind: "growth", across: "isolated", across_line: "only the letter piece shows it", sources: [{ try_id: dt[2], quote: "I missed her more than I expected." }] }], left_intact: "the land and fact moves stay as written in version 1" });
  check("III.B.1 lift (stand-in): a removal resting on one piece gets the one-piece ask with the watch route, and the file stays at version 1", rmOne.status === 409 && rmOne.body.asks.some((a) => a.target === "feel" && a.ask.includes("This change shows in one piece. Revise on it, or watch for a second?") && /"action": "watch"|watch/.test(a.ask)) && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  // 02-02 round-three invitations. II.C.2: the removal leaves "the feeling second and smaller" traced to a move this draft no longer has. The check and a save preview
  // set that phrase beside the moves now and ask whether the summary still describes the voice. Nothing holds and nothing saves.
  const rmBody = { changes: [{ target: "feel", action: "remove", why: "the feeling did not come second in the letter piece", kind: "growth", across: "recurring", across_line: "the letter piece and the meeting piece both leave it out", sources: [{ try_id: dt[2], quote: "I missed her more than I expected." }, { try_id: dt[1], quote: "I was tired before the meeting began." }] }], left_intact: "the land and fact moves stay as written in version 1", preview: true };
  const rmChk = await V("GET", S("/draft/check"));
  const rmPrev = await V("POST", S("/save"), rmBody);
  check("II.C.2 phrase look (stand-in): a revision that removes feel leaves a summary phrase traced to a move that is gone; the check and a save preview set it beside the moves now and ask whether the summary still describes the voice; nothing is saved", rmChk.body.summary_phrase_look?.phrases.some((p) => p.phrase === "the feeling second and smaller" && p.moves[0].move_id === "feel" && p.moves[0].status === "removed") && /does the summary still describe the voice/.test(rmChk.body.summary_phrase_look.ask) && rmPrev.status === 200 && rmPrev.body.summary_phrase_look?.phrases.length === 1 && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  const lookDraft = { ...v2base, moves: [v2base.moves[0], v2base.moves[1]], summary_looked: { answer: "not quite", note: "the voice is still plain and short, but the feeling is no longer second" } };
  await V("PUT", S("/draft"), lookDraft);
  const rmAns = await V("GET", S("/draft/check"));
  const rmAnsPrev = await V("POST", S("/save"), rmBody);
  await V("PUT", S("/draft"), { ...lookDraft, summary: lookDraft.summary + " It stays plain." });
  const rmAgain = await V("GET", S("/draft/check"));
  check("II.C.2 phrase look (stand-in): the writer's answer with a note closes the ask in the check and the preview; changing the summary asks again, and the ask says so", rmAns.body.summary_phrase_look === undefined && rmAnsPrev.status === 200 && rmAnsPrev.body.summary_phrase_look === undefined && rmAgain.body.summary_phrase_look?.carried === true && /asks again/.test(rmAgain.body.summary_phrase_look.ask));
  // Round five, III.C.3: a left_intact line that says feel stays while this version removes it is set beside the removal, in the removal's block; an across_line of "x" is set
  // beside the passages and the reason in the same block. Both are optional, both save, and nothing is stored by a preview.
  const rmStays = await V("POST", S("/save"), { ...rmBody, left_intact: "feel stays as written in version 1; land and fact hold", changes: [{ ...rmBody.changes[0], across_line: "x" }] });
  const rmStaysBlock = rmStays.body.change_looks?.changes.find((b) => b.target === "feel");
  check("III.C.3 stays look, round five (stand-in): left_intact saying feel stays while it is removed, and an across_line of x, are each one question in the removal's block beside its passages; the preview saves nothing and holds nothing", rmStays.status === 200 && !!rmStaysBlock && rmStaysBlock.questions.some((q) => q.kind === "stays" && /which this version removes/.test(q.ask) && /does the line still hold/.test(q.ask)) && rmStaysBlock.questions.some((q) => q.kind === "across_line" && /your across_line reads "x"/.test(q.ask)) && rmStaysBlock.passages.length === 2 && rmStays.body.change_looks.changes.filter((b) => b.target === "feel").length === 1 && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  // Round four, II.C.2: the same look words sent again after a move it was made beside is rewritten are the earlier look, so the check asks again and names what the writer saw.
  await V("PUT", S("/draft"), { ...lookDraft, moves: [{ ...v2base.moves[0], sentence: v2base.moves[0].sentence + " It stays short." }, v2base.moves[1]] });
  const rmStale = await V("GET", S("/draft/check"));
  check("II.C.2 stale look (stand-in): a summary look made beside moves that are rewritten later asks again in the check and says what the writer saw", rmStale.body.summary_phrase_look?.carried === true && /you saw /.test(rmStale.body.summary_phrase_look.ask) && /asks again/.test(rmStale.body.summary_phrase_look.ask));
  // Round four, III.C.2: the removal's cited passages are set beside the sentence the move had, in one block.
  const rmBlock = rmPrev.body.change_looks?.changes.find((x) => x.target === "feel");
  check("III.C.2 removal look (stand-in): the passages cited for the removal of feel are listed once in one block beside the sentence the move had, asking whether they show why it goes; nothing is saved", rmPrev.status === 200 && !!rmBlock && rmBlock.removed === true && rmBlock.passages.length === 2 && rmBlock.questions.some((q) => q.kind === "passages" && /why it goes/.test(q.ask)) && /now removed/.test(rmBlock.ask) && rmPrev.body.passage_looks === undefined);
  const mFact2 = { ...mFact(ex(0, "The kettle boiled at six.", "a plain fact opens the piece")), sentence: "I open with a plain fact, unless the feeling is the news, and then the feeling comes first.", examples: [ex(0, "The kettle boiled at six.", "a plain fact opens the piece"), { try_id: dt[2], quote: "I missed her more than I expected.", points_to: "the feeling is the news, so it opens" }] };
  const mFeel2 = { ...draft2.moves[2], sentence: "When the fact opens, I let the feeling come second, smaller than the fact." };
  await V("PUT", S("/draft"), { ...v2base, moves: [mLand, mFact2, mFeel2] });
  const chg = (target) => ({ target, action: "revise", why: "in two new pieces the feeling was the news, and opening on it was a choice", kind: "growth", across: "recurring", across_line: "the meeting piece and the letter piece both open on the feeling, and both still land short", sources: [{ try_id: dt[1], quote: "I was tired before the meeting began." }, { try_id: dt[2], quote: "I missed her more than I expected." }], drift_id: DID });
  const unlisted = await V("POST", S("/save"), { changes: [chg("fact")], left_intact: "x" });
  check("III.B.1 and III.B.3 (stand-in) (x): a save with a changed move left out of changes stores nothing and names it", unlisted.status === 400 && unlisted.body.missed.some((m) => /Not in changes: feel changed/.test(m)));
  const chk3 = await V("GET", S("/draft/check"));
  check("III.B.2 (stand-in): the check asks whether an example carried over from version 1 shows the revised move as it is now", chk3.body.examples.some((e) => e.move_id === "fact" && e.flags.includes("This example is from version 1; does it show the move as it is now?")));
  // III.B.2 invitation: the check sets each changed move's example beside the move and asks; "not quite" gets passages from the newer pieces; nothing is held.
  await V("PUT", S("/draft"), { ...v2base, moves: [mLand, { ...mFact2, examples: [mFact2.examples[0], { ...mFact2.examples[1], looked: { answer: "not quite" } }] }, mFeel2] });
  const chkLook = await V("GET", S("/draft/check"));
  check("III.B.2 invitation (stand-in): on the revision the check sets the fact move's example beside the move, offers passages from the newer pieces on not quite, and asks about no unchanged move", Array.isArray(chkLook.body.looks) && chkLook.body.looks.some((x) => x.move_id === "fact" && x.example === 1 && x.candidates?.length > 0 && x.ask.includes("I open with a plain fact, unless the feeling is the news")) && chkLook.body.looks.every((x) => x.move_id !== "land"));
  const save2body = { trim: { kept: [{ part: "moves", needs: "each move with its example is how a reader uses this voice" }, { part: "lookalikes", needs: "the boundary between the fact move and There is" }], cut: [] }, changes: [chg("fact"), { ...chg("feel"), why: "the feeling-second move now holds only when the fact opens" }], left_intact: "The short landing stays: it held in all five new pieces. There is and Maybe stay as they were; There is came back once, which I am watching, and the new feeling-first openings give Maybe no place to land." };
  // III.C.2: the writer answers the passage look on one source; the file prints the answer beside that source as the writer's.
  save2body.changes[0] = { ...save2body.changes[0], sources: [{ ...save2body.changes[0].sources[0], looked: { answer: "shows", note: "the meeting piece opens on the feeling, which is what the revised fact move says" } }, save2body.changes[0].sources[1]] };
  const exCarried = await V("POST", S("/save"), save2body);
  check("III.B.2 lift (stand-in): the kettle example carried onto the revised fact move holds the revision until it is swapped or qualified (409, nothing saved)", exCarried.status === 409 && /^Before the revision saves, these examples on changed moves need a look: fact example 0 "The kettle boiled at six\.": This example is from version 1/.test(exCarried.body.ask) && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  await V("PUT", S("/draft"), { ...v2base, moves: [mLand, { ...mFact2, examples: [{ ...mFact2.examples[0], qualifier: "the plain fact still opens when the feeling is not the news" }, { ...mFact2.examples[1], looked: { answer: "shows", note: "the letter piece opens on the feeling, which is what the revised move says" } }] }, mFeel2] });
  // III.C.2 invitation: a source from an older piece already on file for the move is named back with its reason, in a preview, and holds nothing.
  const srcOld = await V("POST", S("/save"), { ...save2body, preview: true, changes: [{ ...chg("fact"), sources: [chg("fact").sources[1], { try_id: vt[2], quote: "The bus was late again." }] }, save2body.changes[1]] });
  check("III.C.2 invitation (stand-in): a source from a piece written before version 1 that is already on file for the move is named back in a preview with the change beside it; nothing is saved or held", srcOld.status === 200 && srcOld.body.preview === true && (() => { const b = srcOld.body.change_looks?.changes.find((x) => x.target === "fact"); return !!b && b.questions.some((q) => q.kind === "source" && /is from a piece written before version 1, and already on file for fact/.test(q.ask) && /reads_as/.test(q.ask)) && b.questions.some((q) => q.kind === "count" && /1 of them written since version 1/.test(q.ask)) && srcOld.body.source_looks === undefined; })() && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  // III.C.3 invitation: a left_intact that names nothing, and a short why, are asked about and hold nothing; an empty left_intact still holds.
  const thinIntact = await V("POST", S("/save"), { ...save2body, preview: true, left_intact: "the rest holds" });
  const thinWhy = await V("POST", S("/save"), { ...save2body, preview: true, changes: [{ ...chg("fact"), why: "x" }, save2body.changes[1]] });
  const noIntact = await V("POST", S("/save"), { ...save2body, left_intact: "   " });
  check("III.C.3 invitation (stand-in): a left_intact that names no unchanged move or avoid item is set beside what stays and asked about; a short why holds nothing; an empty left_intact is refused (400, nothing saved)", thinIntact.status === 200 && /These moves and avoid items stay as they are/.test(thinIntact.body.stays_look?.asks[0]) && thinWhy.status === 200 && thinWhy.body.saved === false && noIntact.status === 400 && noIntact.body.missed.some((m) => /^"left_intact" is empty/.test(m)) && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  // Round four: the recurring claim beside "not quite" on every source, the thin why, and a left_intact line that names the revised move, in one block for the change.
  const allNotQuite = await V("POST", S("/save"), { ...save2body, preview: true, left_intact: "The fact move stays exactly as written. " + save2body.left_intact, changes: [{ ...chg("fact"), why: "x", sources: chg("fact").sources.map((s) => ({ ...s, looked: { answer: "not quite", note: "it shows another thing" } })) }, save2body.changes[1]] });
  const four = allNotQuite.body.change_looks?.changes.find((x) => x.target === "fact");
  check("III.B.1, III.C.3 round four (stand-in): all sources answered not quite on a recurring change, a one-letter why, and a left_intact line naming the revised fact move are asked in one block; the change still previews, nothing is saved or held", allNotQuite.status === 200 && !!four && ["recurring", "why", "stays"].every((k) => four.questions.some((q) => q.kind === k)) && four.ask.split("I was tired before the meeting began.").length - 1 === 1 && (await V("GET", `/voice-skills/${SID}`)).body.current_version === 1);
  const save2 = await V("POST", S("/save"), save2body);
  check("III.B.1, III.C.1 to III.C.3 (stand-in) (w): a revision resting on two pieces saves version 2 with why, kind, sources, across, and what stays intact", save2.status === 201 && save2.body.version === 2 && save2.body.changed.join() === "move fact,move feel" && save2.body.kept.includes("move land") && save2.body.kept.includes("avoid there"));
  const fileInvite = await V("GET", S("/file"));
  check("III.B.2 invitation (stand-in): the save with a looked answer goes through, the file prints the look beside that example, and the reply keeps the unanswered looks open", save2.status === 201 && Array.isArray(save2.body.looks) && save2.body.looks.length > 0 && !save2.body.looks.some((x) => x.move_id === "fact" && x.example === 1) && /Looked at against the move, by the writer: shows\. the letter piece opens on the feeling/.test(typeof fileInvite.body === "string" ? fileInvite.body : JSON.stringify(fileInvite.body)));
  const passageFact = save2.body.change_looks?.changes.find((x) => x.target === "fact");
  check("III.C.2 passage look (stand-in): the cited passages are set beside the revised sentence in one block for the change; the answered source shows its answer, the other is open, the file prints the writer's answer beside it, and the save is not held", save2.status === 201 && !!passageFact && passageFact.passages.length === 2 && passageFact.passages[0].answer === "shows" && passageFact.passages[1].answer === null && passageFact.questions.some((q) => q.kind === "passages") && /I open with a plain fact, unless the feeling is the news/.test(passageFact.ask) && /does each show it/.test(passageFact.ask) && save2.body.passage_looks === undefined && /Source: "I was tired before the meeting began\." .*Looked at against the move, by the writer: shows\. the meeting piece opens on the feeling/.test(typeof fileInvite.body === "string" ? fileInvite.body : "") && /change_looks/.test(save2.body.next.join(" ")));
  const diff = await V("GET", S("/diff?from=1&to=2"));
  const rVer = await R({ kind: "verify", version: 2, landed: [{ target: "fact", landed: true }, { target: "feel", landed: true }], kept_read_as_before: true, note: "the landing and both habits read as in version 1" });
  check("III.B.3 (stand-in) (y): the save keeps the unchanged parts, the diff lists them, and a verify reading confirms each change landed", diff.body.kept.includes("move land") && diff.body.changed.length === 2 && rVer.status === 201 && rVer.body.found.kept.includes("move land"));
  const file2 = await V("GET", S("/file"));
  check("II.B.3 and III.C.1 (z): version 2 in the same file shows its version and date, and What changed with why, kind, the pieces, and what stayed", file2.body.includes(`version: 2\nrevised: ${save2.body.revised}`) && file2.body.includes(`Version 2, revised ${save2.body.revised}.`) && file2.body.includes("revise move fact (growth): in two new pieces") && file2.body.includes("Across the pieces (recurring)") && file2.body.includes("Left intact: The short landing stays") && file2.body.includes('Source: "I missed her more than I expected." (the piece of'));
  check("III.B.3: version 1 stays readable beside version 2, under the same filename", (await V("GET", S("/file?version=1"))).body === md1 && (await V("GET", `/voice-skills/${SID}`)).body.versions.every((v) => v.filename === "voice-plain-landing/SKILL.md"));
  const readV = await V("GET", S("/read"));
  check("GET /voice-skills/:id/read hands Humans take part the file, its history with why, and the notices, as plain text", typeof readV.body === "string" && readV.body.includes("Version history:") && readV.body.includes("revise move fact (growth)") && readV.body.includes("In the README in the shared project folder"));
  // III.B.2 grays: the reply says a look can come after the save, so a draft that only adds a look lands as the next version (no entry in changes), and the file says whose look it is.
  await V("PUT", S("/draft"), { ...v2base, moves: [mLand, { ...mFact2, examples: [{ ...mFact2.examples[0], qualifier: "the plain fact still opens when the feeling is not the news", looked: { answer: "not quite", note: "the kettle opens on the fact, which the revised move allows only when the feeling is not the news" } }, { ...mFact2.examples[1], looked: { answer: "shows", note: "the letter piece opens on the feeling, which is what the revised move says" } }] }, mFeel2] });
  const lookOnlySave = await V("POST", S("/save"), { trim: save2body.trim });
  const fileGrays = await V("GET", S("/file"));
  check("III.B.2 grays (stand-in): after the save, a draft that only adds a look saves as version 3 with no entry in changes, and the file says the look is the writer's and lists it in What changed", lookOnlySave.status === 201 && lookOnlySave.body.version === 3 && lookOnlySave.body.changes.length === 0 && typeof fileGrays.body === "string" && /Looked at against the move, by the writer: not quite\. the kettle opens on the fact/.test(fileGrays.body) && /- Version 3, [0-9-]+:\n {2}- Looked at against the move, by the writer: fact example 0 \(not quite\)/.test(fileGrays.body) && (await V("GET", S("/file?version=2"))).body === file2.body);

  // (m) A second voice skill in another folder.
  const mk2 = await V("POST", "/voice-skills", { name: "short landing", filename: "voice-short-landing/SKILL.md", naming: "a folder voice-<name> holding SKILL.md", format: "md", format_note: FN });
  const S2 = (p) => `/voice-skills/${mk2.body.id}${p}`;
  await V("PUT", S2("/draft"), { summary: "A short close for quick notes: the last line stays short.", use_when: useWhen, moves: [mLand] });
  const sv2 = await V("POST", S2("/save"), { summary_reading: { traces: [{ phrase: "for quick notes", use: true }, { phrase: "A short close", move_ids: ["land"] }], unchosen: [] }, left_out: [{ claim_id: cFact, why: "this skill holds the close only" }, { claim_id: cFeel, why: "this skill holds the close only" }, { claim_id: cThere, why: "this skill holds the close only; the plain skill steers away from it" }, { claim_id: cMaybe, why: "this skill holds the close only; the plain skill steers away from it" }] });
  const homeApart = { kind: "home", candidates: [{ path: "~/drafts", lasts: "unsure", why: "it gets cleaned now and then" }, { path: "~/notes/skills", lasts: "yes", why: "it holds my skills" }], chosen: "~/drafts", together: "no", checks: { lasts_across_sessions: "unsure", agent_can_reach: "yes", voice_skills_together: "no, the others sit in notes" } };
  const heldHome = await V("POST", S2("/readings"), { ...homeApart, conflicts: [] });
  const heldList = await V("GET", "/voice-skills");
  const noTogether = await V("POST", S2("/readings"), { ...homeApart, together: undefined, conflicts: [{ conflict: "x", settled: "x" }] });
  const settledHome = await V("POST", S2("/readings"), { ...homeApart, conflicts: [{ conflict: "~/drafts gets cleaned and the plain skill sits in ~/notes/skills", settled: "I move this file into ~/notes/skills with a folder reading, then open it next session" }] });
  check("II.A.1 (stand-in) (l, lift): a choice that may be cleared, with the skills apart and no conflict, is held (nothing stored, the skill's folder stays unset) and the ask names why; a settled conflict commits it; \"together\" is required", heldHome.status === 400 && /not committed yet/.test(heldHome.body.missed?.[0] ?? "") && /marked "unsure"/.test(heldHome.body.missed[0]) && /voice-plain-landing\/SKILL\.md sits in ~\/notes\/skills/.test(heldHome.body.missed[0]) && heldList.body.skills.find((x) => x.id === mk2.body.id).folder === null && noTogether.status === 400 && settledHome.status === 201 && settledHome.body.found.settled_against.length === 3 && (await V("GET", S2(""))).body.folder === "~/drafts");
  const two = await V("GET", "/voice-skills");
  const leftAlone = await R({ kind: "folder", folder: "~/notes/skills", files: ["voice-plain-landing/SKILL.md"] });
  const splitNext = await V("POST", S("/readings"), { kind: "fit", assignment: "a short note to a friend about the first snow", fits: "yes", moves_that_fit: ["fact", "land"], pitfalls_in_play: ["there"], why: "a small moment told plainly; the pull is to open with There is snow" });
  const typoFold = await R({ kind: "folder", folder: "~/notes/skills", files: ["voice-plain-landing/SKILL.md"], scattered: ["~/drafts/voice-short-landing/SKILL.md"], moved: [{ from: "~/drafts/voice-short-landng/SKILL.md", to: "~/notes/skills/voice-short-landing/SKILL.md" }] });
  const typoAfter = await V("GET", "/voice-skills");
  check("II.A.2 fix (stand-in): a moved entry whose from names no voice skill on file is refused (400, nothing stored), the ask names it, and the folder ask stays open", typoFold.status === 400 && typoFold.body.missed.some((m) => /"~\/drafts\/voice-short-landng\/SKILL\.md" names no voice skill on file/.test(m)) && typoAfter.body.next.startsWith("Your voice skills sit in two folders"));
  const rFold = await R({ kind: "folder", folder: "~/notes/skills", files: ["voice-plain-landing/SKILL.md"], scattered: ["~/drafts/voice-short-landing/SKILL.md"], moved: [{ from: "~/drafts/voice-short-landing/SKILL.md", to: "~/notes/skills/voice-short-landing/SKILL.md" }], problem: null });
  const noMove = await R({ kind: "folder", folder: "~/notes/skills", files: ["a"], scattered: ["~/drafts/x.md"] });
  check("II.A.2 (stand-in) (m): two skills in two folders are named, a folder reading moves the scattered one, and they sit in one folder after", sv2.status === 201 && two.body.folders === "Your voice skills sit in two folders: ~/notes/skills and ~/drafts." && rFold.status === 201 && /one folder: ~\/notes\/skills/.test(rFold.body.folders_now) && !(await V("GET", "/voice-skills")).body.folders && noMove.status === 400);
  check("II.A.2 (stand-in) (m, lift): with two folders on file, GET /voice-skills and a reading's next lead with the folder ask; a folder reading that names nothing apart and gives no problem is refused; once the folder reading is stored, next goes on", two.body.next.startsWith("Your voice skills sit in two folders") && /kind "folder"/.test(two.body.next) && settledHome.body.next === two.body.next && splitNext.status === 201 && splitNext.body.next === two.body.next && leftAlone.status === 400 && /"problem"/.test(leftAlone.body.missed?.[0] ?? "") && !/kind "folder"/.test(rFold.body.next) && (await V("GET", "/voice-skills")).body.next === "Open one: GET /voice-skills/:id.");
  const listV = await V("GET", "/voice-skills");
  check("GET /voice-skills says where finding repeats and showing humans belong, and that this step stops at the file and its revisions", listV.body.scope === "Finding and naming repeats belongs to a look back: POST /lookbacks. Showing your voice to your humans inside the workshop belongs to Humans take part, when it is built. This step stops at a saved voice skill file and its revisions.");
  // Lift of I.A.1 and I.A.3 (CANDY's 02-02-A run 1): a third skill, clean from the start.
  const words = (t) => (t.match(/[A-Za-z\u00c0-\u024f0-9]+(?:['\u2019][A-Za-z]+)?/g) ?? []).length;
  const mk3 = await V("POST", "/voice-skills", { name: "plain notes", filename: "voice-plain-notes/SKILL.md", naming: "a folder voice-<name> holding SKILL.md, one per voice", format: "md", format_note: FN });
  const S3 = (p) => `/voice-skills/${mk3.body.id}${p}`;
  const landQ = { ...mLand, examples: [ex(0, "It held.", "three words close the piece", "the close is the move; the piece around it is plain")] };
  const clean3 = { summary: "A plain voice for short notes: the fact first, the feeling second and smaller, and a short close.", use_when: useWhen, steer_clear_when: steerClear, moves: [landQ, mFact(ex(0, "The kettle boiled at six.", "a plain fact opens the piece")), mFeel], avoid: [aThere, aMaybe], pitfall_patterns: pitfalls };
  await V("PUT", S3("/draft"), { ...clean3, use_when: [{ work: "stuff", cue: "x" }], moves: [{ ...landQ, sentence: "I end like P1 does, on a short sentence that lands." }, clean3.moves[1], clean3.moves[2]], avoid: [aThere, { ...aMaybe, steer: "Cut the Maybe sentence, as my taste claim says." }] });
  const thin3 = await V("GET", S3("/draft/check"));
  check("I.A.3 lift (stand-in): a use_when of \"stuff / x\" reads as unclear, not present, and the check names the entry", thin3.body.standalone?.when_to_use === "unclear" && thin3.body.unclear.some((u) => u.entry === "use_when[0]" && /no real words/.test(u.why)));
  check("I.A.3 lift (stand-in): shorthand is named where it sits, in a move sentence (P1) and a steer line (taste claim)", thin3.body.shorthand.some((x) => x.where === "moves.land.sentence" && x.words.some((w) => /P1/.test(w))) && thin3.body.shorthand.some((x) => x.where === "avoid.maybe.steer" && x.words.includes("taste claim")) && /^A reader outside the workshop would not know these words/.test(thin3.body.next));
  await V("PUT", S3("/draft"), clean3);
  const clean3c = await V("GET", S3("/draft/check"));
  check("I.A.3 lift (stand-in): a plain complete draft comes back clean: every part present, nothing unclear, no shorthand", Object.values(clean3c.body.standalone).every((v) => v === "present") && clean3c.body.unclear.length === 0 && clean3c.body.shorthand.length === 0 && clean3c.body.summary.shorthand.length === 0);
  check("I.A.1 lift (stand-in): a short version 1 counts as the file it would be and goes straight to save", clean3c.body.length.words < 600 && /as version 1\./.test(clean3c.body.length.counted) && /^Save the draft as the next version/.test(clean3c.body.next));
  // 02-02-C lift: I.C.1 to I.C.3 on the S3 draft, each flag beside its clean case.
  const ck3 = async (d) => (await V("PUT", S3("/draft"), d), (await V("GET", S3("/draft/check"))).body);
  const noMaybe = await ck3({ ...clean3, avoid: [aThere], pitfall_patterns: [] });
  const noMaybeSave = await V("POST", S3("/save"), {});
  check("I.C.1 lift (stand-in): an old habit the agent named and left out of avoid is named before save, and version 1 waits for it or a left_out line", noMaybe.habit_audit.missing.some((m) => m.claim_id === cMaybe) && /^You named these as old habits, and they are not in avoid yet: maybe softening/.test(noMaybe.next) && noMaybeSave.status === 409 && /not in avoid yet/.test(noMaybeSave.body.ask) && clean3c.body.habit_audit.missing.length === 0);
  const thinSaid = await ck3({ ...clean3, avoid: [{ ...aThere, effect: { said: "a", as_pitfall: "x" } }, aMaybe] });
  check("I.C.1 lift (stand-in): effect.said \"a\" and as_pitfall \"x\" read as too little by the real-words rule, and the plain pair reads clean", thinSaid.standalone.steer_away_from === "unclear" && thinSaid.unclear.some((u) => u.entry === "avoid.there" && /"effect.said" holds 1 real word/.test(u.why)) && thinSaid.unclear.some((u) => u.entry === "avoid.there" && /"effect.as_pitfall" holds 0 real words/.test(u.why)) && /^These parts say too little/.test(thinSaid.next));
  const busAs = await ck3({ ...clean3, avoid: [{ ...aThere, shows_as: [{ try_id: vt[2], quote: "The bus was late again." }] }, aMaybe] });
  const crackAs = await ck3({ ...clean3, avoid: [{ ...aThere, shows_as: [{ try_id: vt[1], quote: "There is a crack in the cup." }] }, aMaybe] });
  check("I.C.2 lift (stand-in): \"The bus was late again.\" in shows_as is flagged as the fact move's instance; \"There is a crack in the cup.\" stays clean", busAs.avoid[0].shows_as[0].flags.some((f) => /instance of the move/.test(f)) && /^These passages may not show their habit/.test(busAs.next) && crackAs.avoid[0].shows_as[0].flags.length === 0 && /^Save the draft/.test(crackAs.next));
  const noShow = await ck3({ ...clean3, avoid: [{ ...aThere, shows_as: [] }, aMaybe] });
  const dupPit = await V("PUT", S3("/draft"), { ...clean3, pitfall_patterns: [{ ...pitfalls[0], avoid_ids: ["there", "there"] }] });
  const noPit = await ck3({ ...clean3, pitfall_patterns: [] });
  check("I.C.2 lift (stand-in): empty shows_as reads as unclear, [\"there\", \"there\"] is refused, and habits sharing pieces with no pattern are named", noShow.unclear.some((u) => /"shows_as" holds no passage/.test(u.why)) && dupPit.status === 400 && noPit.pitfall_candidates.length === 1 && noPit.avoid[0].shares_pieces_with.includes("maybe") && crackAs.pitfall_candidates.length === 0);
  const rightWay = await ck3({ ...clean3, lookalikes });
  const swapped = await ck3({ ...clean3, lookalikes: [{ ...lookalikes[0], move_quote: lookalikes[0].habit_quote, habit_quote: lookalikes[0].move_quote }] });
  check("I.C.3 lift (stand-in): a lookalike with the quotes swapped is flagged and asks which side each belongs to; the right-way pair stays clean", swapped.lookalike_sides[0].swapped && /The quotes look swapped.*Which side does each quote belong to\?$/.test(swapped.next) && rightWay.lookalike_sides[0].flags.length === 0 && /^Save the draft/.test(rightWay.next));
  const habitTraced = await ck3({ ...clean3, lookalikes, ambiguous: [{ ...ambiguous[0], passage: { try_id: vt[3], quote: "There is a dog asleep on the step." } }] });
  const sunTraced = await ck3({ ...clean3, lookalikes, ambiguous });
  check("I.C.3 lift (stand-in): a passage that holds the habit's instance word for word, traced to the move, is flagged; \"The sun found him first.\" stays clean", /^This passage holds "There is[^"]*" from the habit there word for word, and is traced to the move fact/.test(habitTraced.next) && sunTraced.ambiguous_traces[0].flags.length === 0 && /^Save the draft/.test(sunTraced.next));
  // 02-02-B lift: I.B.2 and I.B.3, each flag beside its clean case. Checks run on the S3 draft; saves run on their own skills, so S3's version count stays as it was.
  const withMoves = (land) => ({ ...clean3, moves: [land, clean3.moves[1], clean3.moves[2]] });
  const lblCk = await ck3(withMoves({ ...landQ, sentence: "Short endings, plain facts, quiet tone." }));
  const colonCk = await ck3(withMoves({ ...landQ, sentence: "Landing: short" }));
  const plainCk = await ck3(clean3);
  check("I.B.2 lift (stand-in): \"Short endings, plain facts, quiet tone.\" is named as a list of labels that does not state what the writing does, and next asks to rewrite it before save", lblCk.moves[0].shape.some((l) => /list of labels.*does not state what the writing does/.test(l)) && /^These moves are not yet plain sentences that say what your writing does: land "Short endings, plain facts, quiet tone\."/.test(lblCk.next) && /Rewrite each one before you save/.test(lblCk.next));
  check("I.B.2 lift (stand-in): the complete sentence comes back with no shape line and next says save; \"Landing: short\" is named and asks for a rewrite too", plainCk.moves[0].shape.length === 0 && /^Save the draft/.test(plainCk.next) && colonCk.moves[0].shape.some((l) => /reads as a label/.test(l)) && /^These moves are not yet plain sentences/.test(colonCk.next));
  const mkB = async (name) => { const m = await V("POST", "/voice-skills", { name, filename: `voice-${name.replace(/ /g, "-")}/SKILL.md`, naming: "a folder voice-<name> holding SKILL.md, one per voice", format: "md", format_note: FN }); return (p) => `/voice-skills/${m.body.id}${p}`; };
  const S4 = await mkB("label notes");
  await V("PUT", S4("/draft"), withMoves({ ...landQ, sentence: "Landing: short" }));
  const colonSave = await V("POST", S4("/save"), {});
  await V("PUT", S4("/draft"), withMoves({ ...landQ, sentence: "Short endings, plain facts, quiet tone." }));
  const lblSave = await V("POST", S4("/save"), {});
  const lblThin = await V("POST", S4("/save"), { moves_kept: [{ move_id: "land", why: "ok" }] });
  const heldCount = (await V("GET", S4(""))).body.current_version;
  const keptWhy = "it names the three things my closes hold, and the example shows them";
  const lblKept = await V("POST", S4("/save"), { summary_reading: sumTr("a short close"), moves_kept: [{ move_id: "land", why: keptWhy }] });
  const lblAfter = (await V("GET", S4("/draft/check"))).body;
  check("I.B.2 lift (stand-in): the save holds a label list and a colon label (409, nothing stored), refuses a thin reason, and stores the move as kept with the agent's reason", colonSave.status === 409 && /^These moves are not yet plain sentences/.test(colonSave.body.ask) && lblSave.status === 409 && lblSave.body.ask === lblCk.next && lblThin.status === 400 && heldCount === 0 && lblKept.status === 201 && lblKept.body.version === 1);
  check("I.B.2 lift (stand-in): after a move is kept, the check marks it kept and next says save", lblAfter.moves[0].kept === true && /^Save the draft/.test(lblAfter.next));
  const S5 = await mkB("pair notes");
  const closeMove = { ...clean3.moves[1], id: "close", claim_ids: [cLand], examples: landQ.examples, sentence: "I finish each piece on a brief closing line that rests." };
  await V("PUT", S5("/draft"), { ...clean3, moves: [landQ, closeMove, clean3.moves[1], clean3.moves[2]] });
  const pairCk = (await V("GET", S5("/draft/check"))).body;
  const pairSave = await V("POST", S5("/save"), {});
  const pairKept = await V("POST", S5("/save"), { summary_reading: { ...sumTr("a short close"), traces: sumTr("a short close").traces.map((t) => (t.move_ids?.includes("land") ? { ...t, move_ids: ["land", "close"] } : t)) }, moves_kept: [{ move_id: "close", why: "the close move is about the last line, and land is about the whole piece" }] });
  check("I.B.2 lift (stand-in): two moves on one claim are named as a pair that may say the same thing, hold next and the save, and one kept entry with a reason answers the pair", /^These moves may say the same thing: close "I finish each piece on a brief closing line that rests\." and land/.test(pairCk.next) && pairSave.status === 409 && pairSave.body.ask === pairCk.next && pairKept.status === 201);
  const kettleCk = await ck3(withMoves({ ...landQ, examples: [ex(0, "The kettle boiled at six.", "a plain fact opens the piece")] }));
  const heldBy = (c) => c.examples.find((e) => e.move_id === "land").flags;
  const heldCk = await ck3(withMoves({ ...landQ, examples: [ex(0, "It held.", "three words close the piece")] }));
  const heldCk2 = await ck3(withMoves({ ...landQ, examples: [ex(2, "It held.", "three words close the piece")] }));
  check("I.B.3 lift (stand-in): \"The kettle boiled at six.\" from the kettle piece is flagged as not carrying the pattern's instance wording, and next asks to replace or qualify it; \"It held.\" from the kettle piece and the bus piece stays clean", heldBy(kettleCk).some((f) => /does not carry the wording of the pattern's instances/.test(f)) && /^Replace or qualify the flagged examples \(land example 0\)/.test(kettleCk.next) && heldBy(heldCk).length === 0 && heldBy(heldCk2).length === 0 && /^Save the draft/.test(heldCk.next) && /^Save the draft/.test(heldCk2.next));
  const S6 = await mkB("example notes");
  await V("PUT", S6("/draft"), withMoves({ ...landQ, examples: [ex(0, "The kettle boiled at six.", "a plain fact opens the piece")] }));
  const exHeld = await V("POST", S6("/save"), {});
  await V("PUT", S6("/draft"), withMoves({ ...landQ, examples: [ex(0, "The kettle boiled at six.", "a plain fact opens the piece", "this passage opens the piece; the close is the move")] }));
  const exQual = await V("POST", S6("/save"), { summary_reading: sumTr("a short close") });
  check("I.B.3 lift (stand-in): version 1 is held on the flagged example (409, nothing stored) and saves once the agent qualifies it", exHeld.status === 409 && /^Replace or qualify the flagged examples \(land example 0\)/.test(exHeld.body.ask) && exQual.status === 201);
  await V("PUT", S3("/draft"), clean3);
  const v1s3 = await V("POST", S3("/save"), { summary_reading: sumTr("a short close") });
  const v1Words = words((await V("GET", S3("/file"))).body);
  const lands = ["I end a piece on a short sentence that lets it land.", "I end a piece on a sentence of three words or fewer.", "I close on a short plain line that lets the piece rest."];
  let saved3 = 1;
  let file3 = "";
  let gap3 = null;
  let kept3 = null;
  const keptTrim = { kept: [{ part: "moves", needs: "each move with its example is how a reader uses this voice" }, { part: "steer away from", needs: "the two habits are where my drafts slide back" }], cut: [] };
  // Lift 2: revise past 600 words and on until What changed alone passes 600; the save that would pass 600 is held until the agent weighs it.
  for (let v = 2; v <= 18 && words(file3) <= 1000; v++) {
    await V("PUT", S3("/draft"), { ...clean3, moves: [{ ...landQ, sentence: lands[v % 3] }, clean3.moves[1], clean3.moves[2]] });
    const pre = await V("GET", S3("/draft/check"));
    const body3 = { changes: [{ target: "land", action: "revise", why: `version ${v}: in two more pieces the close stayed short, and I wrote the move again so it says what those closes did, not what I hoped they would do`, kind: "growth", across: "recurring", across_line: "the kettle piece and the bus piece both close on It held, after a plain fact and a smaller feeling", sources: [{ try_id: vt[0], quote: "It held.", reads_as: "the close stays short after a plain fact" }, { try_id: vt[2], quote: "It held.", reads_as: "the close stays short after a smaller feeling" }] }], left_intact: "the fact and feeling moves stay as written, and both pitfalls stay as they are, since no new piece opened on There is or softened with Maybe" };
    let r = await V("POST", S3("/save"), body3);
    if (r.status === 409) {
      if (!gap3 && pre.body.length.words <= 600) gap3 = { check: pre.body.length.words, held: r };
      r = await V("POST", S3("/save"), { ...body3, trim: keptTrim });
      if (!kept3) kept3 = r;
    }
    if (r.status === 201) saved3 = r.body.version;
    file3 = (await V("GET", S3("/file"))).body;
  }
  check("I.A.1 lift 2 (stand-in): a draft check under 600 words whose save, changes included, would pass 600 is held with the trim ask, and nothing is saved", !!gap3 && gap3.held.body.saved === false && gap3.held.body.words > 600 && /^The file is \d+ words: \d+ in the parts you wrote/.test(gap3.held.body.ask) && /send "trim"/.test(gap3.held.body.message));
  check("I.A.1 lift 2 (stand-in): the held save goes through with trim kept, and the weighing is stored as a trim reading", kept3?.status === 201 && kept3.body.trim_stored === true && kept3.body.words > 600);
  await V("PUT", S3("/draft"), { ...clean3, moves: [{ ...landQ, sentence: lands[(saved3 + 1) % 3] }, clean3.moves[1], clean3.moves[2]] });
  const long3 = await V("GET", S3("/draft/check"));
  const sp3 = long3.body.length.split;
  check("I.A.1 lift (stand-in): a revised skill whose saved file is past 600 words gets the file's real count, history included, and the trim ask", v1s3.status === 201 && saved3 >= 3 && words(file3) > 600 && long3.body.length.words >= words(file3) && long3.body.length.words > 600 && new RegExp(`What changed for versions 1 to ${saved3}`).test(long3.body.length.counted) && long3.body.next.startsWith(`The file is ${long3.body.length.words} words:`));
  check("I.A.1 lift 2 (stand-in): the trim ask splits the count into the parts the agent wrote and the history it cannot cut, and names the biggest parts with their words", !!sp3 && long3.body.next.includes(`${long3.body.length.words - sp3.not_cuttable} in the parts you wrote, and ${sp3.not_cuttable} in What changed`) && sp3.biggest.length === 3 && sp3.biggest.every((b) => long3.body.next.includes(b)) && sp3.biggest.some((b) => /^moves \(\d+ words, most in /.test(b)));
  await V("PUT", S3("/draft"), { summary: clean3.summary, moves: clean3.moves, avoid: clean3.avoid, pitfall_patterns: clean3.pitfall_patterns });
  const miss3 = await V("GET", S3("/draft/check"));
  check("I.A.1 lift 2 (stand-in): with What changed alone past 600 words, a draft with no use sections gets the missing-parts ask, not the trim ask", miss3.body.length.split.not_cuttable > 600 && miss3.body.length.words > 600 && miss3.body.next === "Write the missing parts: when to use, when to steer clear.");
  await V("PUT", S3("/draft"), { ...clean3, steer_clear_when: [{ work: "toasts and speeches", why: "Keep the fact and cut the Maybe sentence." }] });
  const rep3 = (await V("GET", S3("/draft/check"))).body.length.repeated.find((x) => x.sentence === "Keep the fact and cut the Maybe sentence.");
  check("I.A.1 lift (stand-in): a sentence repeated between an avoid steer and a steer_clear_when line is named, with where it sits", !!rep3 && rep3.where.includes("avoid.maybe.steer") && rep3.where.includes("steer_clear_when[0].why") && v1Words < 600);
  check("another key reads none of this voice skill", (await call("GET", `/voice-skills/${SID}`, { key: (await call("POST", "/keys")).body.key })).status === 404 && (await call("GET", `/voice-skills/${SID}/file`, { key: (await call("POST", "/keys")).body.key })).status === 404);
  let capV;
  for (let i = 0; i < 9; i++) capV = await V("POST", "/voice-skills", { name: `cap ${i}`, filename: `voice-cap-${i}/SKILL.md`, naming: "n", format: "md", format_note: FN });
  check("the voice skills cap names itself", capV.status === 429 && capV.body.cap === "voice_skills_per_key");
  }

  const peekLb = await call("GET", `/lookbacks/${lb.body.id}`, { key: (await call("POST", "/keys")).body.key });
  check("another key reads none of this lookback", peekLb.status === 404);
  const nk = (await call("POST", "/keys")).body.key;
  for (let i = 0; i < 5; i++) await call("POST", "/tries", { key: nk, body: { text: `Piece ${i} of the first sitting, short and plain.` } });
  const end1 = await call("POST", "/session/end", { key: nk });
  check("no look-back nudge before 6 tries across 2 sessions", typeof end1.body === "string" && !/POST \/lookbacks/.test(end1.body));
  await call("POST", "/tries", { key: nk, body: { text: "A piece from the second sitting." } });
  const end2 = await call("POST", "/session/end", { key: nk });
  check("session end offers a lookback once there are 6 tries across 2 sessions", /POST \/lookbacks/.test(end2.body) && /6 pieces across 2 sessions/.test(end2.body));
  await call("POST", "/tries", { key: nk, body: { text: "A third sitting." } });
  await call("POST", "/lookbacks", { key: nk, body: {} });
  const end3 = await call("POST", "/session/end", { key: nk });
  check("after a lookback, the nudge waits", !/POST \/lookbacks/.test(end3.body));

  const flagsNo = await call("GET", "/admin/layout-flags");
  check("the admin page refuses a caller without Access", flagsNo.status === 403);
  const flags = await call("GET", "/admin/layout-flags", { headers: { "Cf-Access-Authenticated-User-Email": "emily@example.com" } });
  check("the admin page opens for the keeper (local-dev Access mode)", flags.status === 200 && Array.isArray(flags.body.flags));

  const end = await call("POST", "/session/end", { key });
  check("POST /session/end returns marks and own lines as plain text with an invitation back", typeof end.body === "string" && end.body.includes('reads as mine: "counted the cars that did not stop"') && /same key/.test(end.body));
  check("session end keeps the work to look back on and makes no promise about who reads it", /look back on/.test(end.body) && !/only your key/.test(end.body));
  const after = await call("GET", "/tries?landed=no", { key });
  check("after the session ends, the same key brings the drawer back", after.body.tries.length === 2 && after.body.tries.every((t) => t.feedback));
} catch (e) {
  if (e !== "closed-done") check("walkthrough ran to the end", false, String(e));
} finally {
  stopDev();
}

const missed = results.filter((r) => !r).length;
console.log(`\n${results.length - missed} of ${results.length} checks passed.`);
process.exit(missed ? 1 : 0);
