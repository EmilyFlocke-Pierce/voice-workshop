// TAFFY run 2: where the new notes are readable, and whether anything loses them.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8813;
const BASE = `http://127.0.0.1:${PORT}`;
let dev;

async function call(method, path, { key, body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(key ? { Authorization: `Bearer ${key}` } : {}), ...(body !== undefined ? { "content-type": "application/json" } : {}) },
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
  const t = await call("POST", "/tries", { key, body: { text: TEXT, intent: "flat hedging", rough_edges: [{ span: "Perhaps it rained.", reason: "flat on purpose" }] } });
  await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "intent said flat; page shows hedging 3 times; so the hedges carry it" } });
  await call("POST", `/tries/${t.body.id}/landed`, { key, body: { landed: "no" } });

  const one = await call("GET", `/tries/${t.body.id}`, { key });
  console.log(`VIEW diagnosis=${!!one.body.diagnosis} edges=${(one.body.rough_edges ?? []).length}`);

  const fb = await call("GET", `/tries/${t.body.id}/feedback`, { key });
  console.log(`FEEDBACK route has diagnosis=${"diagnosis" in fb.body} edges=${"rough_edges" in fb.body}`);

  const side = await call("GET", "/tries?session=current", { key });
  const row = side.body.tries[0];
  console.log(`SESSION row has diagnosis=${row?.diagnosis !== null && row?.diagnosis !== undefined} edges=${(row?.rough_edges ?? []).length}`);

  const dr = await call("GET", "/tries?landed=no", { key });
  const drow = dr.body.tries[0];
  console.log(`DRAWER fields=${Object.keys(drow).join(",")}`);
  console.log(`DRAWER has diagnosis=${"diagnosis" in drow} edges=${"rough_edges" in drow} feedback=${!!drow.feedback}`);

  const end = await call("POST", "/session/end", { key });
  console.log(`SESSION END mentions diagnosis=${/diagnosis|intent said/i.test(end.body)} mentions rough=${/flat on purpose/i.test(end.body)}`);

  // A retry: does diagnosis carry to the child?
  const r = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT.replace("Perhaps it rained.", "It rained."), change_note: "cut one perhaps" } });
  const child = await call("GET", `/tries/${r.body.id}`, { key });
  console.log(`RETRY child diagnosis=${JSON.stringify(child.body.diagnosis)} edges=${JSON.stringify(child.body.rough_edges)} intent=${JSON.stringify(child.body.intent)}`);

  // Can diagnosis be overwritten with a second call?
  await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "a second, later diagnosis" } });
  const again = await call("GET", `/tries/${t.body.id}`, { key });
  console.log(`OVERWRITE diagnosis now=${JSON.stringify(again.body.diagnosis)} (no history kept)`);

  // Can diagnosis be blanked?
  const blank = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { diagnosis: "   " } });
  console.log(`BLANK diagnosis ${blank.status} (str() drops whitespace, so it writes nothing)`);

  // rough_edges with a reason that is whitespace
  const wr = await call("POST", `/tries/${t.body.id}/notes`, { key, body: { rough_edges: [{ span: "Perhaps it rained.", reason: "   " }] } });
  console.log(`WHITESPACE reason ${wr.status}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => { if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" }); });
