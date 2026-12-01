# Locate run 1-A · Locator 1 (TOFFEE) — slice 09 domain I

**Slice:** 2.3 Looking back at layering and combining (`stack_review`, thread stack)  
**Commit:** `e14b3a3` on `main`  
**Matrix:** `criteria.json` (8 skills; **3 in scope**)  
**Method:** Code and tests first; `MANIFEST.md`, `PLAN.md`, `QUIRKS.md` for builder intent. **Locate, not grade.** No cold agent try-out for slice 09 yet — evidence is **builder stand-in** (walkthrough + `test:stacks`) per `MANIFEST.md`. **Recheck** all three levels when real outside agents post readings.

**Out of scope:** Rows II–III and all non–domain-I skills in other slices.

---

## Commit under review (`e14b3a3`)

Adds slice **09** stack look: `migrations/0011_stacks.sql`, `src/stacks/*`, `test/stacks.test.ts` (13 tests), walkthrough **+27** checks (246 total). Carries **three fixes** from locate 04-H run 1 (see `QUIRKS.md` t409): fix **1** `stackVersionGroup` / `stagesOf`, fix **2** `planNotes`, fix **3** `stackAudit` + `belowAsOf`. Slice **04** code unchanged; 04 vs 09 count divergence is **by design**.

---

## Summary

| Skill | Level now | Thin? |
|-------|-----------|-------|
| I.A.1 read_layers_as_stages | **L3\*** (stand-in) | yes — no agent try-out |
| I.B.1 compare_layer_notes | **L3\*** (stand-in) | yes |
| I.C.1 name_how_styles_combined | **L3\*** (stand-in) | yes |

**L4:** Not claimed on any (decider). **\*** = ship-line **affordance** and stand-in POST hold; **agent** must perform the discriminate act in practice before treating L3 as settled.

---

## I.A.1 — read_layers_as_stages

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** (built, not previously located in this slice) |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | **Stages and versions:** `stagesOf` / `stackVersionGroup` group a plain retry under `layer:<layering_id>:<seq>` (`versions.ts` ~36–66). `stackView` lists each stage with `versions`, `reworks`, latest text (`look.ts` ~81–99). `limits` states `REWORK_LINE` (`invites.ts` ~12). |
| **L2** | **Order and build-on:** `stagesView` walks stages in seq order with **03** `compareLayers` output per stage (spread lines, thirds, flags), **versions** with `change_note`, and `base_survivors` (`look.ts` ~118–131; `compare.ts`). Fix **1** tests: toast v1/v2/v3 on one stage, not a second piece (`stacks.test.ts` ~62–70; walkthrough "fix 1"). |
| **L3 (ship)** | **Agent act:** `STAGE_Q` (`invites.ts` ~3). `POST /stacks/:id/readings` kind **`stage`**: per layer above base, `retains` / `changes` / `extends` (quotes only from stage **n** or **n−1**) plus **`contributes`** (`readings.ts` ~92–104). Quotes checked against try text (`readings.ts` ~52). |

### Boundary (stop rule)

| Side | Holds? | Evidence |
|------|--------|----------|
| **Success path** | yes (stand-in) | Walkthrough: `I.A.1 (stand-in): a stage reading says what each layer retains, changes, and extends, with checked quotes` — 201, 5 quotes stored (`walkthrough.mjs` ~1112). `test:stacks` posts valid `stage` reading (`stacks.test.ts` ~154). |
| **Failure path** | yes | `"a reading with a quote not in the named stage stores nothing and names the quote"` — walkthrough + `stacks.test.ts` ~144–148. |
| **Rework = version, not new piece** | yes | Walkthrough + fix 1 tests; 04 still counts retry separately (`stacks.test.ts` ~72–78). |

### Gap to L4

Matrix L4: synthesize **full stack** staged construction — **agent** (no `kind` that auto-synthesizes progression). **Builder** supplies views + `GET /stacks/:id/read` export only.

### Quirks (gray)

- 04 vs 09 version grouping (`QUIRKS.md` row 1) — touches counts when comparing lookback vs stack look; not I.A.1 level hold.
- Workshop describes bands/thirds; **retains/changes/extends** prose is agent (`PLAN.md`).

---

## I.B.1 — compare_layer_notes

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1** | `notesView`: each layer note beside **layer** latest text and **below** stage; `note_check` audit spans (`look.ts` ~134–144). |
| **L2** | `reworked` list: each version with notes and **`below_then`** via `belowAsOf` (`look.ts` ~145–155; `versions.ts` ~71–75). `NOTE_Q` (`invites.ts` ~4). |
| **L3 (ship)** | **`note_check` reading:** `note_id`, `accounts_for` (layer + below quotes), `misses`, `reads` with **`follows` \| `revises` \| `departs`** (`readings.ts` ~106–122). Fix **3** `stackAudit` / `expectedFor` treats quote of stage below as **placed** (`audit.ts` ~14–28; test ~91–100). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| **Placed quote of below** | yes | Walkthrough: `fix 3: the voicemail's note quoting the toast below comes back placed` (`walkthrough.mjs` ~1097). Span `"May the tide be kind to every boat."` placed. |
| **vs 04 audit** | yes (by design) | Same span **misplaced** in 04 corpus audit (`stacks.test.ts` ~99–100). |
| **Diagnose note vs layers** | yes (stand-in) | Walkthrough `I.B.1 (stand-in): a note check names what the note accounts for and misses, with quotes from both layers` — 201, `seq === 2` (`walkthrough.mjs` ~1113–1114). |
| **Base note refused** | yes | `note_check` on seq 0 returns 400: no stage below (`readings.ts` ~111). |
| **Bad quote** | yes | Shared quote-check with other kinds. |

### Gap to L4

Synthesize comparisons **across successive layers** for how notes explain style evolution — **agent**; builder stores per-reading `note_check` rows only (`0011_stacks.sql`).

### Quirks (gray)

- Note on plain retry expects stage below too (`QUIRKS.md` row 3) — supports audit, not a level dodge.
- `ambiguous` when span appears in other versions (`stacks.test.ts` ~103–107) — agent reads `also_in`.

---

## I.C.1 — name_how_styles_combined

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **First place** |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1** | `stagesView` / `compareLayers`: per-stage **thirds**, `shows`, band flags — where each style appears (`look.ts` ~119–126; `compare.ts` ~32–45). |
| **L2** | Neighbor compare in 03 view (spread lines, removed runs on compare — carried in layer compare pipeline used for stack stages). |
| **L3 (ship)** | `COMBINATION_Q` (`invites.ts` ~5). **`combination` reading:** `strategy` + `roles[]` with **`blends` \| `contrasts` \| `shifts`**, `at_seq` required for shifts, checked quote per role (`readings.ts` ~125–138). |

### Boundary

| Side | Holds? | Evidence |
|------|--------|----------|
| **Valid combination** | yes (stand-in) | Walkthrough `I.C.1 (stand-in): a combination reading names each style's role, blends, contrasts, or shifts, with a quote` — three stacks 201 (`walkthrough.mjs` ~1115–1119). |
| **Schema enforcement** | yes | `test:stacks` combination with blend + shift + quotes (`stacks.test.ts` ~156). |
| **Workshop does not name strategy** | yes | No automatic "combination diagnosis"; thirds are descriptive only (`PLAN.md` I.C.1 row). |

### Gap to L4

Unifying principle across stack tying roles to **distinctive voice** — **agent**; `GET /stacks/:id/strategies` is for **III.C.1**, not a substitute for L4 here.

### Quirks (gray)

- Own styles without targets: transition line leaves measures to agent (`compare.ts` ~61) — I.C.1 leans on agent `strategy` text.

---

## Cross-cutting (domain I only)

- **Instructions:** `GET /stacks/...`, `POST /stacks/:id/readings` kinds listed (`instructions.ts` ~109–110).
- **Routes:** `routes.ts` wires views + reading POST (`stacks/routes.ts`).
- **Judging words:** stack invite/view lines pass slice 01 check (`stacks.test.ts` ~165–173).
- **No agent evidence ceiling:** levels are **not** placed above what stand-in proves; real agent readings required to drop **\***.

---

## Verify (`e14b3a3`, from `app/`)

| Step | Result |
|------|--------|
| `npm install` | OK (0 vulnerabilities) |
| `npm run db:local` | No migrations to apply (0011 already local) |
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

*TOFFEE · code-first · slice 09 · domain I · run 1-A locator 1*