# Locate run 1-B · Locator 1 (TOFFEE) — slice 09 domain II

**Slice:** 2.3 Looking back at layering and combining (`layer_notes`)  
**Commit:** `e14b3a3` on `main`  
**Matrix:** `criteria.json` — **II.A.1**, **II.B.1** only  
**Method:** Code and tests first; `MANIFEST.md`, `PLAN.md`, `QUIRKS.md`, `SESSION.md` for builder intent. **Locate, not grade.** No cold agent try-out for slice 09 — evidence is **builder stand-in** (walkthrough + `test:stacks`). **Recheck** when real outside agents post readings.

**Out of scope:** Domain I, III, and all other slice rows.

**Naming:** **I.B.1** and **II.B.1** both use the label `compare_layer_notes` under different parents (`SESSION.md`, Decision 5). Domain **I.B.1** is `note_check` on one note vs layer + below; domain **II.B.1** is **`predecessor`** across reworks (`PLAN.md` §5).

---

## Summary

| Skill | Level now | Thin? |
|-------|-----------|-------|
| II.A.1 extract_plan | **L3\*** (stand-in) | yes — no agent try-out |
| II.B.1 compare_layer_notes | **L3\*** (stand-in) | yes |

**L4:** Not claimed (decider). **\*** = affordance + stand-in POST; agent must perform L3 acts in practice before treating levels as settled.

---

## II.A.1 — extract_plan

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** (this slice) |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1** | **Fix 2** — `planNotes` builds reflection notes from layering row + `plan_revisions`: kinds `plan order`, `plan count`, `plan foundation`, `plan aim`, `plan revision` (`plan.ts` ~30–45). Ids `plan:<layering_id>:order` … `planrev:<revision_id>`. |
| **L2** | Notes sit on **latest try of top stage** (`topStage`, `latestOf`), `about: "layering"`, `free_text: null` so plan notes skip misplaced audit (`plan.ts` ~24–34, ~14). `planView` lists `plan_notes` with `detail` extras and stack `styles` (`look.ts` ~159–164). `PLAN_Q` (`invites.ts` ~6). |
| **L3 (ship)** | **`plan` reading:** `priorities[]` — each `priority` (agent words), `rests_on` (must be a plan note id from that stack), `shows_at` (checked quote on a stage) (`readings.ts` ~141–150). `SESSION.md`: `rests_on` may point at any plan note, so **no revisions** still readable via `PLAN_KEPT` line (`invites.ts` ~11; `look.ts` ~163). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| **Plan notes on stack** | yes | Walkthrough: `fix 2: the plan notes sit with the stack, on its latest top layer` — all five kinds present (`walkthrough.mjs` ~1094). `test:stacks` fix 2: notes on `t2` (top layer), not in audit (`stacks.test.ts` ~80–88). |
| **Revision visible** | yes | Walkthrough: `the plan view lists each revision with its reason and layer` (builder stand-in corpus). Seed revision `count` 2→3 with reason at second style (`stacks.test.ts` ~49). |
| **L3 stand-in POST** | yes | Walkthrough: `II.A.1 (stand-in): a plan reading ties a priority to a revision and the stage where it shows` — 201 (`walkthrough.mjs` ~1125). `test:stacks` valid `plan` with `rests_on: "planrev:r1"` (`stacks.test.ts` ~157). |
| **Invalid `rests_on`** | yes | `checkReading` requires id ∈ plan notes for layering (`readings.ts` ~145). |

### Gap to L4

Synthesize **plans from several pieces** into a guiding combination principle — **agent**; single-stack `plan` reading only. Cross-piece synthesis lives on **III** rows, not II.A.1.

### Quirks (gray)

- Plan with **no revisions:** `PLAN_KEPT` only — agent reads static plan notes (`look.ts` ~163; `PLAN.md` unknown revisions).
- Plan notes are **not** layer `free_text` notes — different thread from slice 03 `after_layer` notes.

---

## II.B.1 — compare_layer_notes (domain II)

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | `notesView`: flat `notes` with layer + below latest text and per-span `note_check` audit (`look.ts` ~134–144). **`reworked`** when `versions.length > 1`: each version's text, notes on that try, **`below_then`** via `belowAsOf` (`look.ts` ~145–155; `versions.ts` ~71–75). `PREDECESSOR_Q` when reworks exist (`invites.ts` ~7–8). Fix **1** keeps retries on one stage (`versions.ts`). Fix **3** places quotes of layer below (`audit.ts`). |
| **L3 (ship)** | **`predecessor` reading** on a reworked `seq`: `items[]` with `match` \| `mismatch`, `note_id` on a version of that stage, quotes **layer** (that version) and **below** (stage below), optional `why`; **`effect`** text + quote from a **later** stage (or latest when top) (`readings.ts` ~153–170). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| **Rework timeline + below-as-then** | yes | Walkthrough: `the notes view lists the toast's three versions with the base as it stood then` — 3 versions, `below_then` on v1 = base try (`walkthrough.mjs` ~1098). `stacks.test.ts` ~135–141. |
| **Match + mismatch across versions** | yes (stand-in) | Walkthrough predecessor: one **match** on `lnote:n1` at v2, one **mismatch** at v3 (nets vs note about boats only), `effect` quoted at seq 2 (`walkthrough.mjs` ~1126–1127). |
| **Stand-in POST** | yes | `II.B.1 (stand-in): … follows a match and a mismatch across the toast's versions to a later stage` — 201 (`walkthrough.mjs` ~1127). Unit seed: single-item predecessor in `test:stacks` (`stacks.test.ts` ~158). |
| **Wrong seq / quote** | yes | `predecessor` requires `seq > 0` reworked stage; quotes constrained to version of that stage and stage below (`readings.ts` ~163–167). Bad quotes: shared miss path. |

### Gap to L4

Synthesize **across the whole stack** how notes and predecessor layers shape evolving style — **agent**; workshop stores one `predecessor` reading per POST, no auto-synthesis.

### Quirks (gray)

- **Same label as I.B.1** — different reading kind; do not conflate locate records (`SESSION.md`).
- Plain retry on layer expects **below** in audit (QUIRKS row 3) — supports II.B.1 predecessor context.
- **04 vs 09** audit on below-quote — II.B.1 benefits from fix 3; 04 unchanged (QUIRKS row 2).

---

## Verify (`e14b3a3`, from `app/`)

| Step | Result |
|------|--------|
| `npm run db:local` | No migrations to apply |
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **8 / 8** |
| `npm run test:split` | **6 / 6** |
| `npm run test:terms` | **6 / 6** |
| `npm run test:styles` | **10 / 10** |
| `npm run test:lookback` | **32 / 32** |
| `npm run test:layers` | **8 / 8** |
| `npm run test:stacks` | **13 / 13** |
| `npm run walkthrough` | **246 / 246** |
| `npm run check:deploy` | **4 expected HOLDs** (exit 1) |

**Not run:** live server, keys, `.dev.vars`. **No edits** under `app\`.

---

*TOFFEE · code-first · slice 09 · domain II · run 1-B locator 1*