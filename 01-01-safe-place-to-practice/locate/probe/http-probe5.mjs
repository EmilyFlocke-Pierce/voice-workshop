// TAFFY locate probe 5: the session boundary and the drawer edge. Local Worker only.
import { spawn, spawnSync, execSync } from "node:child_process";

const PORT = 8803;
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
    try {
      const r = await fetch(BASE + "/");
      if (r.ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 600));
  }

  const key = (await call("POST", "/keys")).body.key;
  const t1 = await call("POST", "/tries", { key, body: { text: "Perhaps the light was wrong. Perhaps nobody came. Perhaps it rained. Perhaps that was all.", style_tag: "hedging" } });
  await call("POST", `/tries/${t1.body.id}/landed`, { key, body: { landed: "no" } });
  const before = await call("GET", "/tries?session=current", { key });
  console.log(`BEFORE session=${before.body.session_id.slice(0, 8)} tries=${before.body.tries.length} total=${(await call("GET", "/tries?landed=no", { key })).body.tries.length}`);

  // Age every session: the 2-hour idle end.
  execSync(`npx wrangler d1 execute DB --local --file="${process.cwd()}\\..\\locate\\probe\\age-sessions.sql"`, { stdio: "ignore" });
  const after = await call("GET", "/tries?session=current", { key });
  console.log(`AFTER AGE session=${after.body.session_id.slice(0, 8)} tries=${after.body.tries.length} new=${after.body.session_id !== before.body.session_id}`);
  const drawer = await call("GET", "/tries?landed=no", { key });
  console.log(`AFTER AGE drawer=${drawer.body.tries.length} (a key-wide list, so it should still be 1)`);

  // Does the old session's try still carry its feedback?
  const old = await call("GET", `/tries/${t1.body.id}/feedback`, { key });
  console.log(`AFTER AGE old try feedback=${old.status} obs=${old.body.observations?.length}`);

  // A landed flip back to 'no' after the key was already in the drawer.
  await call("POST", `/tries/${t1.body.id}/landed`, { key, body: { landed: "no" } });
  const drawer2 = await call("GET", "/tries?landed=no", { key });
  console.log(`DRAWER after re-landing no: ${drawer2.body.tries.length}`);

  // style_tag filter with a tag that has no matches, and with no tag at all on the try.
  const t2 = await call("POST", "/tries", { key, body: { text: "No tag here at all.", landed: "no" } });
  const tagMiss = await call("GET", "/tries?landed=no&style_tag=nonexistent", { key });
  const tagEmpty = await call("GET", "/tries?landed=no&style_tag=", { key });
  console.log(`TAG miss=${tagMiss.body.tries.length} empty=${tagEmpty.body.tries.length}`);
  console.log(`TAG untagged try style_tag=${JSON.stringify(t2.body.feedback ? "stored" : "?")}`);

  // Does GET /tries?landed=no carry the feedback (so the drawer can be reread)?
  const one = drawer2.body.tries[0];
  console.log(`DRAWER row fields=${Object.keys(one).join(",")}`);

  // Marks: does GET /marks carry the try's landed state, so a missed try is visible there?
  const mk = await call("POST", `/tries/${t1.body.id}/mark`, { key, body: { what_tried: "hedging", why_back: "the counted cars line", own_lines: ["Perhaps it rained."] } });
  const marks = await call("GET", "/marks", { key });
  console.log(`MARKS row=${JSON.stringify(Object.values(marks.body.grouped_by_what_tried)[0][0])}`);

  // Rename to a label that already exists (a merge) and to itself.
  await call("POST", `/tries/${t2.body.id}/mark`, { key, body: { what_tried: "short", why_back: "x" } });
  const merge = await call("POST", "/marks/rename", { key, body: { from: "short", to: "hedging" } });
  const self = await call("POST", "/marks/rename", { key, body: { from: "hedging", to: "hedging" } });
  console.log(`RENAME merge renamed=${merge.body.marks_renamed} self=${self.body.marks_renamed}`);

  // Session end: what does it list when marks span sessions?
  const end1 = await call("POST", "/session/end", { key });
  console.log(`END text has both labels=${/hedging/.test(end1.body) && /short/.test(end1.body)}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => {
    if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
  });
