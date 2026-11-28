// TAFFY locate probe 12: is the try stored byte-for-byte, and what the body cap returns.
import { spawn, spawnSync } from "node:child_process";

const PORT = 8805;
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

  const cases = {
    leadingSpace: "   two leading spaces and a trailing one   ",
    newlines: "line one.\n\nline three.\n",
    tabs: "\tindented with a tab.\t",
    crlf: "windows\r\nline\r\nendings",
    unicode: "caf\u00e9 \u2014 na\u00efve \u4e2d\u6587 \ud83d\ude42",
    onlySpaces: "     ",
    markupLooking: "<b>bold?</b> {json: true}",
    longLine: "x".repeat(7999),
  };
  for (const [name, text] of Object.entries(cases)) {
    const r = await call("POST", "/tries", { key, body: { text } });
    if (r.status !== 201) {
      console.log(`STORE ${name}: status=${r.status} (${r.body.message ?? r.body.cap})`);
      continue;
    }
    const got = await call("GET", `/tries/${r.body.id}`, { key });
    console.log(`STORE ${name}: exact=${got.body.text === text} len-sent=${text.length} len-stored=${got.body.text.length}`);
  }

  // Body cap: what comes back as "draft"?
  const fatBody = JSON.stringify({ text: "A real draft that the agent wrote.", intent: "y".repeat(70000) });
  const fat = await call("POST", "/tries", { key, body: fatBody });
  console.log(`FAT status=${fat.status} cap=${fat.body.cap}`);
  console.log(`FAT draft returned starts: ${JSON.stringify(String(fat.body.draft).slice(0, 60))}`);
  console.log(`FAT draft is the agent's text: ${fat.body.draft === "A real draft that the agent wrote."}`);

  // Draft too long: is it returned whole?
  const tooLong = "z".repeat(8001);
  const over = await call("POST", "/tries", { key, body: { text: tooLong } });
  console.log(`OVER draft cap status=${over.status} returned-whole=${over.body.draft === tooLong} len=${String(over.body.draft).length}`);
}

main()
  .catch((e) => console.log("PROBE ERROR", String(e)))
  .finally(() => {
    if (dev && process.platform === "win32") spawnSync("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
  });
