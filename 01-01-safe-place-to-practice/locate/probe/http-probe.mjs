// TAFFY locate probe 4: local HTTP only (wrangler dev on 127.0.0.1, local D1). No deploy, no network.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8801;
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

function d1(sql) {
  const r = spawnSync("npx", ["wrangler", "d1", "execute", "DB", "--local", "--command", sql], { encoding: "utf8", shell: true });
  return r.stdout + r.stderr;
}

async function main() {
  dev = spawn(`npx wrangler dev --local --port ${PORT} --ip 127.0.0.1`, { shell: true, detached: false, stdio: ["ignore", "pipe", "pipe"] });
  const started = Date.now();
  while (Date.now() - started < 90000) {
    try {
      const r = await fetch(BASE + "/");
      if (r.ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 600));
  }

  const k1 = (await call("POST", "/keys")).body.key;
  const k2 = (await call("POST", "/keys")).body.key;

  // 1. Mark on another key's try.
  const a = await call("POST", "/tries", { key: k1, body: { text: "The door was open. I went in.", intent: "plain" } });
  const crossMark = await call("POST", `/tries/${a.body.id}/mark`, { key: k2, body: { what_tried: "plain", own_lines: ["The door was open."] } });
  console.log(`CROSS mark on another key's try -> ${crossMark.status} ${JSON.stringify(crossMark.body)}`);

  // 2. Same span twice, and a span that is only whitespace.
  const dup = await call("POST", `/tries/${a.body.id}/mark`, { key: k1, body: { what_tried: "plain", own_lines: ["The door was open.", "The door was open."] } });
  console.log(`DUP mark with the same span twice -> ${dup.status} own_lines=${JSON.stringify(dup.body.own_lines)}`);
  const ws = await call("POST", `/tries/${a.body.id}/mark`, { key: k1, body: { what_tried: "plain", own_lines: ["   "] } });
  console.log(`WS mark with a whitespace-only span -> ${ws.status} own_lines=${JSON.stringify(ws.body.own_lines)}`);

  // 3. A mark with no own_lines at all (the III.A.2 field left empty).
  const noLines = await call("POST", `/tries/${a.body.id}/mark`, { key: k1, body: { what_tried: "plain", why_back: "the second line" } });
  console.log(`NOLINES mark with no own_lines -> ${noLines.status} own_lines=${JSON.stringify(noLines.body.own_lines)}`);

  // 4. A retry with a change_note but no text, and a retry with text but no note.
  const rNoText = await call("POST", `/tries/${a.body.id}/retry`, { key: k1, body: { change_note: "shorter" } });
  console.log(`RETRY no text -> ${rNoText.status}`);
  const rNoNote = await call("POST", `/tries/${a.body.id}/retry`, { key: k1, body: { text: "Short." } });
  console.log(`RETRY no change_note -> ${rNoNote.status} ${JSON.stringify(rNoNote.body)}`);

  // 5. A retry that is byte-identical to the parent: does the workshop flag zero changes?
  const same = await call("POST", `/tries/${a.body.id}/retry`, { key: k1, body: { text: "The door was open. I went in.", change_note: "I meant to change the tense" } });
  console.log(`RETRY identical -> ${same.status} changes=${JSON.stringify(same.body.changes?.every_change_found)} same_conditions=${JSON.stringify(same.body.changes?.same_conditions)}`);

  // 6. The landed field: a value the schema rejects, and setting it twice.
  const badLanded = await call("POST", `/tries/${a.body.id}/landed`, { key: k1, body: { landed: "maybe" } });
  console.log(`LANDED bad value -> ${badLanded.status}`);
  await call("POST", `/tries/${a.body.id}/landed`, { key: k1, body: { landed: "no" } });
  const flip = await call("POST", `/tries/${a.body.id}/landed`, { key: k1, body: { landed: "yes" } });
  console.log(`LANDED flip no to yes -> ${flip.status} ${JSON.stringify(flip.body)}`);

  // 7. Landing a try does not say which session, and does not change the stored text.
  const after = await call("GET", `/tries/${a.body.id}`, { key: k1 });
  console.log(`AFTER landed flip: landed=${after.body.landed} text unchanged=${after.body.text === "The door was open. I went in."}`);

  // 8. Session current: two tries, then check what a second session looks like.
  const s1 = await call("GET", "/tries?session=current", { key: k1 });
  console.log(`SESSION now: ${s1.body.tries.length} tries, id=${s1.body.session_id?.slice(0, 8)}`);

  // 9. Age the session out by 3 hours in local D1 and ask again.
  const sql = `UPDATE sessions SET last_seen_at = '2020-01-01T00:00:00.000Z' WHERE agent_id = (SELECT id FROM agents ORDER BY created_at LIMIT 1);`;
  d1(sql);
  const s2 = await call("GET", "/tries?session=current", { key: k1 });
  console.log(`SESSION after ageing: ${s2.body.tries.length} tries, id=${s2.body.session_id?.slice(0, 8)} same=${s2.body.session_id === s1.body.session_id}`);

  // 10. Does the drawer survive a new session? (It should: it is key-wide.)
  const d = await call("GET", "/tries?landed=no", { key: k1 });
  console.log(`DRAWER after new session: ${d.body.tries.length}`);
  const m = await call("GET", "/marks", { key: k1 });
  console.log(`MARKS after new session: ${Object.keys(m.body.grouped_by_what_tried).length} groups`);

  // 11. Admin: local-dev header vs none vs wrong email.
  const adminNone = await call("GET", "/admin/layout-flags");
  const adminWrong = await call("GET", "/admin/layout-flags", { headers: { "Cf-Access-Authenticated-User-Email": "someone@example.com" } });
  console.log(`ADMIN none=${adminNone.status} wrong=${adminWrong.status}`);

  // 12. Does a layout flag from the code path ever fire? (The code's own lines always fit.)
  const flagRows = d1("SELECT COUNT(*) AS n FROM layout_flags;");
  console.log(`FLAGS rows from this run:\n${flagRows.split("\n").filter((l) => l.trim()).slice(-4).join("\n")}`);

  // 13. Body cap: a JSON object over 64 KB but a draft under the char cap.
  const fat = { text: "short draft", intent: "x".repeat(70000) };
  const fatRes = await call("POST", "/tries", { key: k1, body: fat });
  console.log(`FAT body (intent 70k) -> ${fatRes.status} cap=${fatRes.body.cap ?? "none"} draft-returned=${JSON.stringify(fatRes.body.draft)?.slice(0, 40)}`);

  // 14. Non-JSON, and a JSON array.
  const notJson = await call("POST", "/tries", { key: k1, body: "hello" });
  const arr = await call("POST", "/tries", { key: k1, body: "[1,2]" });
  console.log(`BAD body non-JSON=${notJson.status} array=${arr.status}`);

  // 15. Empty text, and whitespace text.
  const empty = await call("POST", "/tries", { key: k1, body: { text: "   " } });
  console.log(`EMPTY text -> ${empty.status}`);

  // 16. Does a try with no intent still return your_intent (null) above observations?
  const noIntent = await call("POST", "/tries", { key: k1, body: { text: "The door was open. I went in. Nobody came." } });
  console.log(`NOINTENT your_intent=${JSON.stringify(noIntent.body.feedback.your_intent)} obs=${noIntent.body.feedback.observations.length}`);

  // 17. The 2-hour idle end: POST /session/end then a read.
  const end = await call("POST", "/session/end", { key: k2 });
  console.log(`END for a key with no marks -> ${end.status} has-invite=${/same key/.test(end.body)} body=${JSON.stringify(String(end.body).slice(0, 90))}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => {
    if (dev) {
      if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
      else process.kill(-dev.pid, "SIGTERM");
    }
  });
