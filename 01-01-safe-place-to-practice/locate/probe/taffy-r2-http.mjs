// TAFFY run 2: HTTP probes against a local Worker (127.0.0.1, local D1). No deploy, no network.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8811;
const BASE = `http://127.0.0.1:${PORT}`;
let dev;

async function call(method, path, { key, body, headers = {} } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(key ? { Authorization: `Bearer ${key}` } : {}), ...(body !== undefined ? { "content-type": "application/json" } : {}), ...headers },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
  const type = res.headers.get("content-type") ?? "";
  return { status: res.status, body: type.includes("json") ? await res.json() : await res.text() };
}

async function main() {
  dev = spawn(`npx wrangler dev --local --port ${PORT} --ip 127.0.0.1`, { shell: true, stdio: ["ignore", "pipe", "pipe"] });
  const started = Date.now();
  while (Date.now() - started < 90000) {
    try { if ((await fetch(BASE + "/")).ok) break; } catch {}
    await new Promise((r) => setTimeout(r, 600));
  }

  const key = (await call("POST", "/keys")).body.key;
  const TEXT = "Perhaps the light was wrong. I waited by the door. Perhaps nobody came. Perhaps it rained.";

  // --- the new notes route
  const t = await call("POST", "/tries", { key, body: { text: TEXT, intent: "flat hedging", style_tag: "hedging" } });
  console.log(`N0 create ${t.status} rough_edges=${JSON.stringify(t.body.rough_edges)}`);

  const n1 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "I meant the hedges to carry the scene; the page shows perhaps 3 times." } });
  console.log(`N1 diagnosis only ${n1.status} has=${typeof n1.body.diagnosis === "string"}`);
  const g1 = await call("GET", `/tries/${t.body.id}`, { key });
  console.log(`N1 stored diagnosis=${String(g1.body.diagnosis).slice(0, 40)} rough_edges=${JSON.stringify(g1.body.rough_edges)}`);

  const n2 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { rough_edges: [{ span: "Perhaps it rained.", reason: "flat on purpose" }] } });
  console.log(`N2 rough_edges only ${n2.status} edges=${JSON.stringify(n2.body.rough_edges)} diagnosis kept=${String(n2.body.diagnosis).slice(0, 30)}`);

  const n3 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: {} });
  console.log(`N3 empty notes ${n3.status}`);
  const n4 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { rough_edges: [{ span: "not in the try", reason: "x" }] } });
  console.log(`N4 bad span ${n4.status} not_found=${JSON.stringify(n4.body.not_found)}`);
  const n5 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { rough_edges: [{ span: "Perhaps it rained." }] } });
  console.log(`N5 span without reason ${n5.status}`);
  const n6 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { rough_edges: "not a list" } });
  console.log(`N6 rough_edges not a list ${n6.status}`);

  // Does a later notes call that sends only diagnosis wipe rough_edges?
  const n7 = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "second read" } });
  console.log(`N7 diagnosis only again: rough_edges kept=${JSON.stringify(n7.body.rough_edges)}`);

  // diagnosis on /landed
  const l1 = await call("POST", `/tries/${t.body.id}/landed`, { key, body: { landed: "no", diagnosis: "it missed; the hedges flatten the scene" } });
  console.log(`N8 landed+diagnosis ${l1.status} diagnosis=${String(l1.body.diagnosis).slice(0, 30)} edges=${JSON.stringify(l1.body.rough_edges)} next=${l1.body.next?.length}`);
  const g2 = await call("GET", `/tries/${t.body.id}`, { key });
  console.log(`N8 stored landed=${g2.body.landed} diagnosis=${String(g2.body.diagnosis).slice(0, 30)} edges=${(g2.body.rough_edges ?? []).length}`);

  // rough_edges at create time
  const t2 = await call("POST", "/tries", { key, body: { text: TEXT, rough_edges: [{ span: "I waited by the door.", reason: "kept plain" }] } });
  console.log(`N9 create with edges ${t2.status} edges=${JSON.stringify(t2.body.rough_edges)}`);

  // --- identical retry, through the reply
  const r0 = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT, change_note: "meant to cut a perhaps" } });
  console.log(`Q1 identical retry ${r0.status} nothing_changed=${r0.body.changes.nothing_changed} found=${r0.body.changes.every_change_found.length}`);
  console.log(`Q1 read_it="${r0.body.changes.read_it}"`);
  const r1 = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT.replace("Perhaps it rained.", "It rained."), change_note: "cut one perhaps" } });
  console.log(`Q2 real change: found=${r1.body.changes.every_change_found.length} nothing_changed=${r1.body.changes.nothing_changed} read_it="${r1.body.changes.read_it.slice(0, 60)}"`);

  // --- long draft, sentence 601
  const long = Array.from({ length: 640 }, (_, i) => `W${i} here.`).join(" ");
  const lt = await call("POST", "/tries", { key, body: { text: long } });
  const lr = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: long.replace("W600 here.", "W600 there."), change_note: "one word near the end" } });
  console.log(`Q3 sentence 601 ${lr.status} found=${lr.body.changes.every_change_found.length} compared=${JSON.stringify(lr.body.changes.sentences_compared)} by_position=${lr.body.changes.by_position}`);

  // --- body cap
  const bigText = "y".repeat(70000);
  const bb = await call("POST", "/tries", { key, body: { text: bigText } });
  console.log(`B1 body cap whole=${bb.body.draft === bigText} status=${bb.status}`);
  const bbRaw = await call("POST", "/tries", { key, body: "{" + "z".repeat(70000) });
  console.log(`B2 unreadable body draft=${JSON.stringify(bbRaw.body.draft)} msg-has-could-not=${/could not read a draft/.test(bbRaw.body.message)}`);
  const bbArr = await call("POST", "/tries", { key, body: JSON.stringify([1, 2]) + " ".repeat(70000) });
  console.log(`B3 oversized non-object draft=${JSON.stringify(bbArr.body.draft)}`);

  // --- session read
  const fresh = (await call("POST", "/keys")).body.key;
  const s1 = await call("GET", "/tries?session=current", { key: fresh });
  const s2 = await call("GET", "/tries?session=current", { key: fresh });
  console.log(`S1 read with no session: id=${JSON.stringify(s1.body.session_id)} tries=${s1.body.tries.length} msg=${!!s1.body.message}`);
  console.log(`S2 second read: id=${JSON.stringify(s2.body.session_id)}`);
  const s3 = await call("POST", "/tries", { key: fresh, body: { text: "One. Two." } });
  const s4 = await call("GET", "/tries?session=current", { key: fresh });
  console.log(`S3 after a try: session=${s4.body.session_id?.slice(0, 8)} tries=${s4.body.tries.length} same_as_try=${s3.body.session_id === s4.body.session_id}`);

  // --- marks: empty span, repeated span
  const e1 = await call("POST", `/tries/${t.body.id}/mark`, { key, body: { what_tried: "x", own_lines: ["  "] } });
  console.log(`M1 empty span ${e1.status} msg-has-paste=${/Paste the words/.test(e1.body.message ?? "")}`);
  const e2 = await call("POST", `/tries/${t.body.id}/mark`, { key, body: { what_tried: "x", own_lines: [7] } });
  console.log(`M2 non-string span ${e2.status}`);
  const e3 = await call("POST", `/tries/${t.body.id}/mark`, { key, body: { what_tried: "x", own_lines: ["Perhaps it rained.", "Perhaps it rained."] } });
  console.log(`M3 repeated span ${e3.status} kept=${e3.body.own_lines.length} note=${!!e3.body.note}`);
  const e4 = await call("POST", `/tries/${t.body.id}/mark`, { key, body: { what_tried: "hedging" } });
  console.log(`M4 no own_lines at all ${e4.status} own_lines=${JSON.stringify(e4.body.own_lines)}`);

  // --- rename merge
  await call("POST", `/tries/${t.body.id}/mark`, { key, body: { what_tried: "flat" } });
  const m5 = await call("POST", "/marks/rename", { key, body: { from: "flat", to: "hedging" } });
  console.log(`M5 merge renamed=${m5.body.marks_renamed} merged=${m5.body.merged} msg=${!!m5.body.message}`);
  const m6 = await call("POST", "/marks/rename", { key, body: { from: "hedging", to: "hedging" } });
  console.log(`M6 self-rename renamed=${m6.body.marks_renamed} merged=${m6.body.merged}`);

  // --- drawer carries feedback
  const dr = await call("GET", "/tries?landed=no", { key });
  console.log(`D1 drawer rows=${dr.body.tries.length} all-with-feedback=${dr.body.tries.every((x) => x.feedback)}`);

  // --- privacy on notes
  const other = (await call("POST", "/keys")).body.key;
  const pk = await call("POST", `/tries/${t.body.id}/notes`, { key: other, body: { diagnosis: "x" } });
  console.log(`P1 other key notes POST ${pk.status}`);
  const pk2 = await call("GET", `/tries/${t.body.id}`, { key: other });
  console.log(`P2 other key GET ${pk2.status}`);

  // --- does notes move the idle clock? (it is real activity)
  const before = await call("GET", "/tries?session=current", { key });
  const nn = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "clock check" } });
  console.log(`K1 notes on an open session ${nn.status} session-before=${before.body.session_id?.slice(0, 8)}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => {
    if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
  });
