# Relocate 1-B · Locator 1 (TOFFEE) — slice 09 · II.B.1 only

**Slice:** 2.3 Looking back at layering and combining (`layer_notes`)  
**Commit:** `e45a5b9` on `main` (parent `e14b3a3`)  
**Matrix:** `criteria.json` — **II.B.1** `compare_layer_notes` (domain II) only  
**Method:** Diff the lift, code, `test:stacks`, walkthrough; `MANIFEST.md`, `SESSION.md`, `QUIRKS.md` for chair record. **Locate, not grade.** Builder stand-in only; recheck with outside agents still owed.

**Out of scope:** Every other slice row.

**Naming:** **I.B.1** and **II.B.1** share the label `compare_layer_notes`. Domain **I.B.1** is reading kind **`note_check`**. Domain **II.B.1** is reading kind **`predecessor`**.

---

## Summary

| Skill | Level at e14b3a3 (CANDY) | Level after relocate |
|-------|-------------------------|----------------------|
| II.B.1 compare_layer_notes | **L2\*** | **L3\*** (stand-in) |

**What moved:** The lift aligns the **`predecessor`** entry guard with the **`reworked`** filter on the notes view (`stage.versions.length > 1`). At `e14b3a3`, any layer above the base with a valid `seq` could accept a predecessor POST even when that stage had only one version — so the stored reading did not require “across reworks.” That gap held the row at **L2\***.

**L4:** Not claimed. **\*** = stand-in walkthrough POST + unit test; agent must still perform L3 in practice.

---

## Lift (`e45a5b9`)

| File | Change |
|------|--------|
| `app/src/stacks/readings.ts` | Load stage by `seq`; refuse when `!stage \|\| stage.versions.length <= 1` with the same message as before (`"seq": name a reworked layer above the base…`). |
| `app/test/stacks.test.ts` | New test: seq **2** (one version) refused; seq **1** (three versions) still stores. **14** tests total. |
| `09-looking-back-at-layering-and-combining/*` | MANIFEST, PLAN tweak, SESSION lift note, QUIRKS rows from prior locate (no level change). |

**Unchanged:** `notesView` `reworked` (`look.ts` ~145), `PREDECESSOR_Q` when `reworked.length` (`~156`), walkthrough II.B.1 stand-in body, item/effect validation after the guard.

---

## II.B.1 — compare_layer_notes (domain II)

| | |
|--|--|
| **Level** | **L3\*** (stand-in) |
| **Relocate** | **From L2\*** at `e14b3a3` **to L3\*** at `e45a5b9` |

### Affordance (code)

| Level | What the workshop provides |
|-------|------------------------------|
| **L1–L2** | `notesView`: per-note layer + below; **`reworked`** only when `versions.length > 1`, each version with `below_then` (`look.ts` ~134–156). |
| **L3 (ship)** | Kind **`predecessor`** only on a **reworked** stage (`readings.ts` ~153–170): `items` (`match` \| `mismatch`, quotes on that stage’s version and stage below), `effect` with quote on a later stage (or latest rules for top). Invite: `PREDECESSOR_Q` (`invites.ts` ~7–8). |

### Boundary (after lift)

| Side | Holds? | Evidence |
|------|--------|----------|
| View and POST agree on “reworked” | **yes** | Both use `versions.length > 1`. Own case R0: only seq **1** in `reworked`; seq **2** has 1 version (`09-B-relocate1-locator2-cases.out.txt`). |
| One-version layer refused | **yes** | `test:stacks` `"a predecessor reading on a one-version layer is refused and nothing stores"` (~165–173). Own R1: seq 2 → `reworked layer` message, `ok: false`. |
| Reworked layer still stores | **yes** | Same test: seq **1** `stored.ok`. Walkthrough stand-in match+mismatch → **201** (`walkthrough.mjs` ~1126–1127). Own R2, R3. |
| Across versions + later effect | **yes (stand-in)** | Walkthrough; R3 two items; effect quote at seq 2. |
| Base seq / bad quotes | **yes** | R4 seq 0; shared quote-miss path (prior locate). R5 effect on same stage refused. |

### Gap to L4

Synthesize comparisons **across the whole stack** into one insight about how notes and predecessor layers shape evolving style — **agent**; one `predecessor` reading per POST, no auto-synthesis.

### Quirks (gray)

- **Match/mismatch** labels are not scored against note text (`QUIRKS.md` row: quote position only).
- **I.B.1** vs **II.B.1** label — different kinds (`SESSION.md`).
- Fix **3** audit on below-quote supports predecessor context; **04** counts differ (`QUIRKS.md`).

---

## Verify (`e45a5b9`, from `app/`)

| Step | Result |
|------|--------|
| `npm run typecheck` | Clean |
| `npm run test:stacks` | **14 / 14** |
| `npm run walkthrough` | **246 / 246** |

**No edits** under `app\`. Keys and `.dev.vars` unread.

---

*TOFFEE · II.B.1 relocate · run 1 · locator 1*