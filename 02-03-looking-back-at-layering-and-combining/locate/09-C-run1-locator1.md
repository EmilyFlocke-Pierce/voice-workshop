# Locate run 1-C · Locator 1 (TOFFEE) — slice 09 domain III

**Slice:** 2.3 Looking back at layering and combining (`style_map`)  
**Commit:** `e14b3a3` on `main`  
**Matrix:** `criteria.json` — **III.A.1**, **III.B.1**, **III.C.1** only  
**Method:** Code and tests first; `MANIFEST.md`, `PLAN.md`, `QUIRKS.md`, `SESSION.md` for builder intent. **Locate, not grade.** No cold agent try-out for slice 09 — evidence is **builder stand-in** (walkthrough + `test:stacks`). **Recheck** when real outside agents post readings.

**Out of scope:** Domains I, II, and all other slice rows.

---

## Summary

| Skill | Level now | Thin? |
|-------|-----------|-------|
| III.A.1 identify_style_usage_across_pieces | **L3\*** (stand-in) | yes — needs ≥3 stacks for full across-piece invite |
| III.B.1 layer_evolution_comparison | **L3\*** (stand-in) | yes |
| III.C.1 style_combination_recognition | **L3\*** (stand-in) | yes — needs combination readings + ≥3 stacks for `recurs` |

**L4:** Not claimed (decider). **\*** = affordance + stand-in POST; agent must perform L3 acts in practice before treating levels as settled.

---

## III.A.1 — identify_style_usage_across_pieces

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** (this slice) |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | `stackView` / per-stack `styles` name each stack's placement (`look.ts`). Single-stack seed supports layer-level style ids in readings on one piece. |
| **L3 (ship)** | **`GET /stacks/:id/styles`** (`stylesView`): each stack's **placement** and sorted **set**; **placements** and **sets** counted across the look; **positions** list where each catalog style sits by layer name (`look.ts` ~168–188). Reading kind **`grouping`** (`layering_id` null): **`groups`** — agent configuration label, `layering_ids`, **one checked quote per piece** (`perPiece`); **`rare`** — one or two `layering_ids` max (`readings.ts` ~173–188). `GROUPING_Q` (`invites.ts` ~8). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| Counted distribution | yes | Walkthrough: field-note base in **3 of 3** stacks via `positions`; **3 distinct placements** (`walkthrough.mjs` ~1128–1129). Own cases F1 (`09-C-run1-locator2-cases.out.txt`). |
| Groups + rare stand-in | yes | Walkthrough: two groups (all three at base; toast second on A+B) + rare Hemingway stack C — **201** (`~1131–1132`). |
| Quote per piece in group | yes | Own case F3: missing S2/S3 quotes → refused. `test:stacks` grouping in "each reading kind takes checked quotes". |
| Rare cap | yes | Own case F4: three ids in `rare` → refused. |
| Fewer than 3 stacks | yes (gray) | `limits` adds `FEW_LINE` when `layerings.length < 3` (`look.ts` ~106–109). `routes.ts` `nextMove` omits `grouping`/`strategy` from open order until ≥3 stacks (`~47`). Own case F0. |

### Gap to L4

**Collection-wide map** relating every piece through style configurations — **agent**; the view counts configurations but does not synthesize a map artifact.

### Quirks (gray)

- III.A.1 reads **across stacks**; one-stack looks still accept `grouping` if posted, but the invite line warns (`PLAN.md` Decision on few pieces).
- **Sets** vs **placements**: sorted set vs order-sensitive placement string — both counted separately.

---

## III.B.1 — layer_evolution_comparison

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | Fix **1**: successive versions on one stage (`versions.ts`); toast **3 versions** on seq 1. |
| **L3 (ship)** | **`GET /stacks/:id/evolution/:layering_id`** (`evolutionView`): for each style from its own stage up, **every stage version** with thirds + **`bandWord`** line — `in its bands` / `partly` / `out of its bands` / `too short to read`; own styles without targets get the explicit deferral line (`look.ts` ~191–207, `QUIRKS.md` row). Reading **`evolution`**: per style **`pattern`** ∈ `persists` \| `shifts` \| `fades` with quotes; **`one_off`** entries with `what` + quoted line (`readings.ts` ~191–206). `EVOLUTION_Q` (`invites.ts` ~9). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| Full-stack trace in view | yes | Walkthrough: **3 styles**, toast **4 rows** (3 toast versions + top stage), all band lines match regex (`~1133–1134`). Own case G0: toast 4 rows, field note 5 rows (base through versions). |
| persist / fade / one_off stand-in | yes | Walkthrough evolution POST — **201** (`~1135–1136`). `test:stacks` evolution + one_off rope at `t1` (`~159`). Own case G1. |
| Invalid pattern / style | yes | Own G2, G3; `PATTERNS` enforced. |
| Empty styles / one_off | yes | Own G4, G5. |
| Bad quote | yes | Shared miss path; own G6. |
| 01 word check on view lines | yes | `test:stacks` "every line the stack look writes passes slice 01's word check" includes `evolutionView` lines (`~169`). |

### Gap to L4

Principle for how styles evolve across the agent's layered work and what that contributes to **saved voice** — **agent**; `readText` can carry evolution JSON as text but does not synthesize a voice principle.

### Quirks (gray)

- Band lines use **five measures** only; own-style bands deferred to agent (`QUIRKS.md`).
- **Pattern** labels are not checked against band lines — quotes must sit in named stages only.
- Layer **notes** are evidence in the criterion text; evolution reading does not require citing notes (agent may use evolution view + notes view separately).

---

## III.C.1 — style_combination_recognition

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | Per-stack **`combination`** readings (domain I.C.1) supply strategy + roles; input to cross-piece compare. |
| **L3 (ship)** | **`GET /stacks/:id/strategies`** (`strategiesView`): each stack's **`reworks`** count (sum of `versions.length - 1` per stage) and parsed **combination** readings side by side (`look.ts` ~212–222). Reading **`strategy`** (`layering_id` null): **`recurs`** (≥2 `layering_ids`, quote each), **`shifts`**, **`differs`** — each with strategy text + `perPiece` quotes (`readings.ts` ~209–219). `STRATEGY_Q` (`invites.ts` ~10). **`readText`** prints `Strategies across the stacks:` block for slice 05 (`look.ts` ~243–253). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| Side-by-side + reworks | yes | Walkthrough: **3 stacks** each with one combination; **A reworks = 2** (`~1137–1138`). Own H0. |
| recurs / shifts / differs stand-in | yes | Walkthrough `rStrat` **201** (`~1140–1141`). Own H1. |
| One-piece recurs refused | yes | Walkthrough `lone` **400**; `test:stacks` same (`~161–162`). Own H2. |
| At least one bucket required | yes | Own H3. |
| Missing per-piece quote | yes | Own H4. |
| Saving voice plain text | yes | Walkthrough `GET .../read` matches strategies line (`~1142–1143`). Own H5. |

### Gap to L4

**General account** of the agent's approach to merging styles across pieces — **agent**; workshop stores one `strategy` reading per POST, no auto-pattern across all combination readings.

### Quirks (gray)

- **`recurs`** is enforced at **two or more pieces**; shift/differ may use one piece (`PLAN.md` III.C.1 decision).
- III.C.1 **depends** on prior **`combination`** posts per stack (walkthrough posts three before strategy).
- Fewer than 3 stacks: same `FEW_LINE` / `nextMove` gate as III.A.1 for the invite order; `strategy` can still validate if posted.

---

## Verify (`e14b3a3`, from `app/`)

| Step | Result |
|------|--------|
| `npm install` | up to date, 0 vulnerabilities |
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

**Not run:** live server beyond walkthrough's managed `wrangler dev` cycle. Keys and `.dev.vars` unread. **No edits** under `app\`.

---

*TOFFEE · code-first · slice 09 · domain III · run 1-C locator 1*