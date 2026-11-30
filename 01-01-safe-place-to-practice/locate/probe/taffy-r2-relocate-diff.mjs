// TAFFY run 2 relocate: I.C.2 diff conditions at HEAD, draft sized inside the cap.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8823;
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
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) {
    try { if ((await fetch(BASE + "/")).ok) break; } catch {}
    await new Promise((r) => setTimeout(r, 600));
  }

  const key = (await call("POST", "/keys")).body.key;
  const TEXT = "Perhaps the light was wrong. I waited by the door. Perhaps nobody came. Perhaps it rained. Perhaps that was all.";

  // 640 sentences of "Wn here." ~ 6400 chars: inside the cap, well past run 1's 400 window.
  const long = Array.from({ length: 640 }, (_, i) => `W${i} here.`).join(" ");
  console.log(`D0 draft chars=${long.length} fits=${long.length <= 8000} sentences=640`);
  const lt = await call("POST", "/tries", { key, body: { text: long } });
  console.log(`D0 parent created ${lt.status}`);

  for (const at of [100, 400, 401, 480, 601, 639]) {
    const retry = long.replace(`W${at} here.`, `W${at} there.`);
    const lr = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: retry, change_note: `one word at ${at}` } });
    const c = lr.body.changes ?? {};
    console.log(`D1 change at sentence ${at}: ${lr.status} found=${c.every_change_found?.length} by_position=${c.by_position} compared=${JSON.stringify(c.sentences_compared)}`);
  }

  const same = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: long, change_note: "meant to change something" } });
  console.log(`D2 identical: ${same.status} nothing_changed=${same.body.changes?.nothing_changed} found=${same.body.changes?.every_change_found?.length}`);
  console.log(`D2 read_it="${same.body.changes?.read_it?.slice(0, 80)}"`);

  // A single-sentence change on a short try, and a full rewrite.
  const st = await call("POST", "/tries", { key, body: { text: TEXT } });
  const one = await call("POST", `/tries/${st.body.id}/retry`, { key, body: { text: TEXT.replace("Perhaps it rained.", "It rained."), change_note: "cut one perhaps" } });
  console.log(`D3 one sentence: found=${one.body.changes?.every_change_found?.length} kinds=${JSON.stringify((one.body.changes?.every_change_found ?? []).map((c) => c.kind))} before=${JSON.stringify(one.body.changes?.every_change_found?.[0]?.before)} after=${JSON.stringify(one.body.changes?.every_change_found?.[0]?.after)}`);

  // Three sentences rewritten as one.
  const before3 = "It feels like a floor. Maybe that's it. Maybe it is the floor.";
  const t3 = await call("POST", "/tries", { key, body: { text: `I sat. ${before3} I stood.` } });
  const r3 = await call("POST", `/tries/${t3.body.id}/retry`, { key, body: { text: "I sat. It feels like a floor, and I want to say something wise about it. I stood.", change_note: "three into one" } });
  console.log(`D4 three-into-one: found=${r3.body.changes?.every_change_found?.length} kinds=${JSON.stringify((r3.body.changes?.every_change_found ?? []).map((c) => c.kind))}`);

  // A retry with an intentional change plus an incidental one.
  const t5 = await call("POST", "/tries", { key, body: { text: "One. Two. Three. Four." } });
  const r5 = await call("POST", `/tries/${t5.body.id}/retry`, { key, body: { text: "One. Two now. Three. Four!", change_note: "changed Two" } });
  console.log(`D5 intended plus incidental: found=${r5.body.changes?.every_change_found?.length} :: ${JSON.stringify((r5.body.changes?.every_change_found ?? []).map((c) => [c.kind, c.before, c.after]))}`);
  console.log(`D5 read_it="${r5.body.changes?.read_it}"`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => { if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" }); });
