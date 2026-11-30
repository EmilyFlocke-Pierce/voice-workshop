// TAFFY run 2 relocate: I.C.2 at HEAD, including the new prompt condition.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8821;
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

  // --- the prompt condition
  const p = await call("GET", "/prompt?seed=abc123");
  console.log(`P1 GET /prompt ${p.status} id=${p.body.prompt_id} prompt=${JSON.stringify(p.body.prompt)}`);
  const p2 = await call("GET", "/prompt?seed=abc123");
  console.log(`P2 same seed same prompt: ${p.body.prompt === p2.body.prompt}`);
  const p3 = await call("GET", "/prompt?seed=other");
  console.log(`P3 different seed differs: ${p.body.prompt !== p3.body.prompt}`);
  const badSeed = await call("GET", "/prompt?seed=" + "x".repeat(65));
  console.log(`P4 bad seed ${badSeed.status}`);

  // A try that answers a drawn prompt
  const t = await call("POST", "/tries", { key, body: { text: TEXT, prompt_id: p.body.prompt_id, intent: "flat" } });
  console.log(`P5 try with prompt_id ${t.status} prompt.id=${t.body.prompt?.prompt_id} feedback.your_prompt=${t.body.feedback?.your_prompt?.prompt_id}`);

  // A retry carries the parent's prompt
  const r = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT.replace("Perhaps it rained.", "It rained."), change_note: "cut one perhaps" } });
  console.log(`P6 retry ${r.status} prompt_carried=${r.body.changes?.same_conditions?.prompt_carried_from_parent} prompt.id=${r.body.prompt?.prompt_id}`);

  // A retry that asks for a different prompt
  const r2 = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT, change_note: "x", prompt_id: p3.body.prompt_id } });
  console.log(`P7 retry with a different prompt ${r2.status} msg=${JSON.stringify(String(r2.body.message).slice(0, 70))}`);

  // A retry with NO prompt at all — does it still carry the parent's?
  const r3 = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: TEXT.replace("Perhaps it rained.", "It rained."), change_note: "cut one perhaps" } });
  console.log(`P8 retry with no prompt ${r3.status} carried=${r3.body.changes?.same_conditions?.prompt_carried_from_parent} prompt=${r3.body.prompt?.prompt_id}`);

  // A parent with no prompt, retried with a prompt
  const t2 = await call("POST", "/tries", { key, body: { text: TEXT } });
  const r4 = await call("POST", `/tries/${t2.body.id}/retry`, { key, body: { text: TEXT, change_note: "x", prompt_id: p.body.prompt_id } });
  console.log(`P9 retry adds a prompt to a promptless parent ${r4.status} (parent has no prompt, so this is a mismatch)`);

  // own_prompt, and two prompt fields at once
  const t3 = await call("POST", "/tries", { key, body: { text: TEXT, own_prompt: "Write a field note about a heron." } });
  console.log(`P10 own_prompt ${t3.status} source=${t3.body.prompt?.source} text=${JSON.stringify(t3.body.prompt?.prompt)}`);
  const t4 = await call("POST", "/tries", { key, body: { text: TEXT, own_prompt: "x", prompt_id: p.body.prompt_id } });
  console.log(`P11 two prompt fields ${t4.status}`);

  // --- the diff conditions, untouched by the prompt work
  const long = Array.from({ length: 900 }, (_, i) => `W${i} here.`).join(" ");
  const lt = await call("POST", "/tries", { key, body: { text: long } });
  const lr = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: long.replace("W850 here.", "W850 there."), change_note: "one word near the end" } });
  console.log(`D1 sentence 851 of 900: found=${lr.body.changes?.every_change_found?.length} compared=${JSON.stringify(lr.body.changes?.sentences_compared)} by_position=${lr.body.changes?.by_position}`);

  const same = await call("POST", `/tries/${lt.body.id}/retry`, { key, body: { text: long, change_note: "meant to change something" } });
  console.log(`D2 identical: nothing_changed=${same.body.changes?.nothing_changed} found=${same.body.changes?.every_change_found?.length}`);

  const rewrite = await call("POST", `/tries/${t.body.id}/retry`, { key, body: { text: "Maybe the light was off. I stood by the gate. Nobody came. It stayed dry. That was it.", change_note: "one rewrite" } });
  console.log(`D3 full rewrite: found=${rewrite.body.changes?.every_change_found?.length} kinds=${JSON.stringify((rewrite.body.changes?.every_change_found ?? []).map((c) => c.kind))}`);

  // same_conditions, all four fields now
  console.log(`D4 same_conditions keys=${JSON.stringify(Object.keys(r.body.changes?.same_conditions ?? {}))}`);
  console.log(`D4 values=${JSON.stringify({ lv: r.body.changes?.same_conditions?.layout_version, cv: r.body.changes?.same_conditions?.code_version, intent: r.body.changes?.same_conditions?.intent_carried_from_parent, prompt: r.body.changes?.same_conditions?.prompt_carried_from_parent })}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => { if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" }); });
