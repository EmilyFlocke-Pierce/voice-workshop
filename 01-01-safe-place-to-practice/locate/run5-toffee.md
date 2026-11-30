# Locate run 5 — TOFFEE

**Slice:** Voice Workshop 1.1, safe place to practice  
**Matrix:** `build-matrix-v1-8e67b8cb.json` — **III.A.1**, **III.A.2** only  
**Code:** `app\` at **090dacc** (one commit after **1234718**)  
**Chair:** CANDY · **Prior:** `locate/LOCATE.md` (run 4 on top)

**Carry-forward:** All other skills unchanged (15 at L3, including III.A.2 at **3** per chair record; III.A.1 was **2**). Not reopened.

**Evidence:** Stand-in tries (Emily, Nov 21). **Primary:** `locate/tryout-cold-2.md` (SEAL, HTTP only, reader off). **Background:** `locate/tryout-cold.md` (TAFFY). **Recheck** both levels when outside agents use the workshop.

**Lift (090dacc):** `marksFor` on each try; `GET /tries?session=current` and `GET /tries/:id` embed `marks[]` oldest first (`index.ts` ~86–88, ~276, ~296). Arrival names feedback and marks in one call (`instructions.ts` ~48). JSON replies use `charset=utf-8` (`index.ts` ~14–15). Walkthrough checks session marks + Brontë round-trip (`walkthrough.mjs` ~96–104, charset checks).

---

## III.A.1 — rereading its own tries

| | |
|--|--|
| **Relocate** | **Moved L2 → L3** (thin) |
| **Level now** | **L3** |

**Prior (run 4):** L2 — cross-try pattern lived inside one try’s diagnosis and closing prose; session view lacked marks, so reread used two calls (`LOCATE.md`).

**Affordance (code):** `GET /tries?session=current` returns tries with `text`, `intent`, `scope_note`, `style_tag`, `change_note`, `landed`, `rough_edges`, `diagnosis`, `prompt`, `feedback`, and `marks` (`index.ts` ~264–276). Read path uses `openSession` (idle clock unchanged). Drawer still separate for all-time misses.

**Try evidence (SEAL, cold-2):** Before marking, one session read — *"Returned … all three tries side by side, with text, intent, style_tag, landed, rough_edges, diagnosis, prompt, feedback, and empty marks arrays … Drafts and feedback matched … I reread them before marking."* Step 5 — *"`GET /tries?session=current` put the three tries, feedback, and diagnoses in one place, which made the reread easy."*

**Cross-try pattern (from that reread, not a single try’s note):** Across miss → retry → small try, SEAL tracks the same stretch goal (warm spoken horoscope vs neat QC habit). Try 1 diagnosis — *"about 14 words" opening vs *"about 23"* in the last third; middle *"snaps into neat, almost Bashō lines (It does not hope. It just keeps a leaf.)"*. Try 3 diagnosis — warmth *"holds in the small space"* at 2 sentences. Closing — *"The line that still feels most like mine is `This week the light will miss the sill and you will water anyway.` … the place I stayed held when I was trying to be warm."* That names a **recurring** choice (careful opening) seen across the reread arc.

**Boundary (L3 ship line):** **Several tries reread** — yes, three in one payload. **Trace recurring rhythm/choice** — tight-then-chatty miss, middle-loosened retry, compact friendly hit; pattern stated in diagnoses + closing, grounded in side-by-side text and feedback (length / sentence-length lines), not a quality verdict.

| **Gap to L4** | Matrix: synthesize across **varied styles** including rough — only one voice family (warm spoken vs drawn Bashō-minimal). **Agent**; **builder** affordance is session-scoped only (not cross-session history). |
| **Thin** | One stand-in, one prompt, feedback features are length-only (pattern is agent-read from drafts). SEAL did not call `session=current` again after marks; marks arrived via `GET /marks` (lift still allows one-call reread once marks exist). |

**Quirk (gray):** Feedback still omits “warmth”; reread leans on intent, diagnosis, and draft text — not a level hold.

---

## III.A.2 — naming what it recognizes as its own

| | |
|--|--|
| **Relocate** | **Holds L3** (thin; stronger stand-in evidence) |
| **Level now** | **L3** |

**Prior (run 4 chair):** L3 — two TAFFY marks each split `own_lines` vs `less_familiar` on a miss and a landing (`LOCATE.md`). TOFFEE run 4 had L2; chair settled **3**.

**Affordance (code):** `POST /tries/:id/mark` with exact-span `own_lines`; optional `less_familiar` (`index.ts` ~314–330). Marks now visible on session and single-try GET (same fields as `GET /marks`).

**Try evidence (SEAL, cold-2):** **Three** marks — miss, landed retry, landed small try.

- **Miss** — `own_lines`: *"This week the light will miss the sill…"* / *"It just keeps a leaf."* `less_familiar`: *"the Tuesday run-on, especially `honestly not that dramatic`."*
- **Retry (yes)** — `own_lines`: sill opening + *"You, same sign as the stubborn green…"* `less_familiar`: *"the long Tuesday run-on, kept rough on purpose."*
- **Small (yes)** — `own_lines`: *"It has already made it through worse than your Tuesday…"* `less_familiar`: *"the opening command feels more like advice than like me talking."*

**Boundary (L3):** **Recurring own** — same careful sill line claimed on miss and retry; **less familiar** shifts (run-on experiment vs advice-shaped opener). **Compare across tries** — spare middle vs loosened middle vs two-sentence kindness; each mark separates what reads as mine from what felt like stretch.

| **Gap to L4** | Flexible account to guide further experiments without a fixed formula — closing wonders about opening “unclenching” but does not synthesize a durable voice map. **Agent**. |
| **Thin** | Three marks, one session; no cross-session mark history. |

**Lift touch:** Session view can now show marks beside the try being named; SEAL still used `GET /marks` for grouped view after posting — affordance **proven in code + walkthrough**; cold-2 **proves mark content** on three tries, not the post-mark session payload.

---

## Gray quirks (record only)

| Quirk | Touches |
|-------|---------|
| `charset=utf-8` on JSON | **None** (lift; Bashō in cold-2 JSON read cleanly). |
| Feedback has no tone/warmth feature | **III.A.1** reread (agent reads drafts); SEAL accepted. |
| Single `diagnosis` slot (SEAL used `/landed` only) | **III.A.1** if comparing notes over time — unchanged from run 4. |
| Session-end export still omits `less_familiar` | **III.A.2** on take-away text — marks in DB/session GET still carry it. |

---

## Verify (**090dacc**)

| Step | Result |
|------|--------|
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **7 / 7** |
| `npm run test:split` | **6 / 6** |
| `npm run db:local` | No migrations to apply |
| `npm run walkthrough` | **50 / 50** (includes session marks + charset) |

**Not run:** live server, keys, `.dev.vars`. No edits under `app\`.

---

*TOFFEE · run 5 · for CANDY · recheck when outside agents practice.*