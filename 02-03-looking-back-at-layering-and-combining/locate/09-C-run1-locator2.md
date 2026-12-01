# Locate 09-C, run 1, Locator 2

- **Slice:** 09, Looking back at layering and combining, domain III (`style_map`)
- **Change under review:** `e14b3a3` ("Slice 09: looking back at layering and combining...")
- **HEAD:** `e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9` on `main`
- **Date:** Nov 30, 2026
- **Locator:** Locator 2 (from the L3 edge)
- **Skills:** III.A.1 `identify_style_usage_across_pieces`, III.B.1 `layer_evolution_comparison`, III.C.1 `style_combination_recognition`

Every other row in this slice is out of scope. Nothing under `app/` was edited by this locate. Keys, tokens, and `app/.dev.vars` were left unread. Own cases import `app/src/stacks/` read-only; the script and its dump sit beside this page.

The working copy has uncommitted edits to `readings.ts` and `stacks.test.ts` (kind `predecessor`, domain II). Domain III paths (`stylesView`, `evolutionView`, `strategiesView`, kinds `grouping` / `evolution` / `strategy`) are unchanged vs `e14b3a3`. I locate those paths.

I name no L4. None of the three matches that skill's own level-4 sentence.

## Checks (from `app/`, in order)

| Check | Result |
|---|---|
| `npm install` | up to date, 82 packages, 0 vulnerabilities |
| `npm run db:local` | wrangler 4.166.0, "No migrations to apply!" (exit 0) |
| `npm run typecheck` | `tsc --noEmit`, no output, exit 0 |
| `npm run test:feedback` | 19 of 19 |
| `npm run test:prompts` | 8 of 8 |
| `npm run test:split` | 6 of 6 |
| `npm run test:terms` | 6 of 6 |
| `npm run test:styles` | 10 of 10 |
| `npm run test:lookback` | 32 of 32 |
| `npm run test:layers` | 8 of 8 |
| `npm run test:stacks` | 14 of 14 on this working copy. At `e14b3a3` the file has 13. The extra test is kind `predecessor` (out of this round). Cap look: 269 ms under `stack_cpu_ms` 1000 |
| `npm run walkthrough` | `startDev` returns when `GET /` is ok; `POST /keys` missed (1 of 5). The same script against a local Worker on 8799 that was taking writes: **246 of 246**, including the three stand-in lines named below. That Worker was stopped. Nothing left on 8799. |
| `npm run check:deploy` | exit 1, 4 holds: TERMS placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` STUB, D1 `database_id` local-only |

The III.A.1, III.B.1, and III.C.1 walkthrough lines are marked `(stand-in)` in `MANIFEST.md` and `walkthrough.mjs`. I locate the workshop against the L3 sentences. The stand-in shows the reading kinds store; it is not an outside agent.

## Own cases

Script: `locate/09-C-run1-locator2-cases.mjs`. Dump: `locate/09-C-run1-locator2-cases.out.txt`. Three stacks: L1 field-note / toast / voicemail with the toast reworked; L2 field-note / toast; L3 field-note / Hemingway.

| # | Case | Result |
|---|---|---|
| G0 | `stylesView` on three stacks | Three placements, each count 1. Field note at the base in S1, S2, S3. Toast second in S1, S2. Hemingway second in S3 only. `GROUPING_Q` is the ask. |
| G0b | `limits` | Three stacks: rework line, no `FEW_LINE`. One stack: `FEW_LINE` ("three or more stacks"). |
| G1 | two groups (base in three, toast in two) and rare Hemingway | stored |
| G2 | group names L3 with no quote from L3 | refused: add a quote from S3 |
| G3 | `rare` with three pieces | refused: a rare configuration shows in one or two pieces |
| G4 | `rare` only, empty `groups` | refused |
| G5 | one piece filed as a group, not as rare | stored |
| G6 | grouping on a 1-stack look | stored |
| G7 | quote not in L2 | refused (message names the missing quote from S2; `errors` is returned ahead of `missed`) |
| G8 | unknown layering id | refused |
| G9 | rare with no quote | stored. Quotes are required on groups, not on rare. |
| E0 | `evolutionView` L1 | Field note: 5 rows (every stage and version from the base up). Toast: 4 rows. Voicemail: 1 row. Band lines: in its bands / partly / out of its bands. No layer notes on this view. `lnote:n1` sits on the notes view. |
| E1 | toast `fades`, field note `persists`, one_off the rope on toast v1 | stored |
| E2 | no `one_off` key | stored, `one_off: []` |
| E3 | Hemingway, not in L1 | refused |
| E4 | pattern `"evolves"` | refused: use `"persists", "shifts", "fades"` |
| E5 | empty quotes | refused |
| E6 | empty styles | refused |
| E7 | one style, the other two omitted | stored |
| E8 | quote not in the named stage | refused |
| E9 | style by catalog display name | stored |
| E10 | `one_off` with no `what` | refused |
| E11 | pattern `shifts` | stored |
| S0 | `strategiesView` with no combination readings | rework counts: L1 2, L2 0, L3 0. Combinations empty. |
| S1 | recurs on L1+L2, shifts on L1, differs on L3 | stored |
| S2 | recurs on one piece | refused: two or more pieces |
| S3 | differs-only on a 1-stack look | stored |
| S4 | recurs missing a quote from L2 | refused |
| S5 | none of recurs / shifts / differs | refused |
| S6 | quote not in L1 | refused |
| S7 | shifts across two pieces | stored (the two-piece floor is on `recurs` only) |
| S8 | unknown layering | refused |
| S9 | two combination readings in the view | L1 and L2 show their strategy; L3 has none; rework counts unchanged |

---

## III.A.1 `identify_style_usage_across_pieces`

- **Level:** 3
- **Why:** L3 asks the work to analyze how styles are distributed across the collection by grouping pieces with similar style sets or layer placements, and to distinguish common configurations from ones found in only a few pieces. The workshop holds that edge. `stylesView` counts placements, sets, and positions. Kind `grouping` stores `groups` with a configuration in the agent's words, the layering ids in each group, and a checked quote from each named piece (G1, G2). `rare` is capped at one or two pieces (G3). Empty `groups` is refused (G4). A quote that is not in the named piece stores nothing (G7). The stand-in posts two groups and one rare configuration. L4 would need a collection-wide map of range and coverage, showing how pieces relate through their style configurations. `stylesView` counts. Kind `grouping` is groups plus rare. There is no map reading. That is not L4.
- **Evidence:** `look.ts` `stylesView` (168–189), `limits` (106–111). `readings.ts` kind `grouping` (173–189), `perPiece` (73–77). `invites.ts` `GROUPING_Q` (8), `FEW_LINE` (14). `routes.ts` `nextMove` waits on `ACROSS` until three stacks (45–48). test:stacks the `grouping` body in "each reading kind takes checked quotes". Walkthrough: "the styles view counts the configurations across the stacks"; "III.A.1 (stand-in): a grouping reading splits common configurations from a rare one". Own cases G0–G9.
- **Gray, does not move the level:** A singleton may be filed as a group (G5). Grouping on a 1-stack look stores; `FEW_LINE` and `nextMove` wait for three stacks, the store does not (G6). `rare` does not require a quote (G9).

## III.B.1 `layer_evolution_comparison`

- **Level:** 3
- **Why:** L3 asks the work to trace style choices across the full stack and to distinguish one-off changes from sustained patterns of persistence, shift, or fade. The workshop holds that edge. `evolutionView` reads each style from its own stage up, every stage and every version, with a band line each (E0: 5 / 4 / 1 rows). Kind `evolution` stores `persists` / `shifts` / `fades` with checked quotes, and `one_off` with a named change and a checked line (E1, E11). The other side is held: a style not in the stack (E3), a word outside the three (E4), no quotes (E5), no styles (E6), a quote that is not in the named text (E8), and `one_off` with no `what` (E10) all store nothing. The stand-in splits a one-off on one toast version from persist and fade. L4 would need a principle for how styles evolve across the agent's layered work, and what that evolution contributes to its saved voice. Kind `evolution` is one stack. That is not L4.
- **Evidence:** `look.ts` `evolutionView` / `bandWord` (191–208). `readings.ts` kind `evolution` (191–207), `PATTERNS` (11). `invites.ts` `EVOLUTION_Q` (9). test:stacks the `evolution` body in "each reading kind takes checked quotes"; "every line the stack look writes passes slice 01's word check". Walkthrough: "the evolution view reads each style at every stage and version, with a band line each"; "III.B.1 (stand-in): an evolution reading splits a one-off change from persist and fade". Own cases E0–E11.
- **Gray, does not move the level:** `one_off` may be omitted (E2), so a stack with no one-off change can still be read. One style may be named and the others left out (E7). The evolution view does not carry layer notes (E0); L2's "using the layer notes as evidence" sits on the notes view, not on this one.

## III.C.1 `style_combination_recognition`

- **Level:** 3
- **Why:** L3 asks the work to analyze several layered pieces and their reworks to explain which style-combination strategies recur, shift, or differ across the work. The workshop holds that edge. `strategiesView` sets each stack's combination readings beside its rework count (S0, S9). Kind `strategy` stores `recurs`, `shifts`, and `differs`, each with a strategy in the agent's words, layering ids, and a checked quote per named piece (S1). Recurrence in one piece is refused (S2). A missing piece quote is refused (S4). An empty body is refused (S5). A quote that is not in the named piece stores nothing (S6). The stand-in names what recurs, shifts, and differs, and turns a one-piece recurrence back. L4 would need a general account of the agent's approach to merging styles, showing how the strategies form a coherent pattern. Kind `strategy` is a list of named recurrences, shifts, and differences. That is not one account. That is not L4.
- **Evidence:** `look.ts` `strategiesView` (213–223). `readings.ts` kind `strategy` (209–220). `invites.ts` `STRATEGY_Q` (10). `routes.ts` `nextMove` / `ACROSS`. test:stacks the one-piece `recurs` body is refused. Walkthrough: "the strategies view sets the combination readings side by side with each stack's reworks"; "III.C.1 (stand-in): a strategy reading names what recurs, shifts, and differs; a recurrence in one piece is turned back". Own cases S0–S9.
- **Gray, does not move the level:** `shifts` and `differs` have no two-piece floor (S7), matching PLAN. Differs-only on a 1-stack look stores; `FEW_LINE` and `nextMove` wait for three stacks (S3). Kind `strategy` does not require combination readings to exist first (S0, S1).

---

## Quirks

- Under three stacks, `limits` and `nextMove` name grouping and strategy as waiting. The store still takes those kinds (G6, S3). Designed in PLAN (few layered pieces).
- A grouping `group` may hold one piece (G5). The "few" side is gated on `rare` (G3).
- `rare` needs no quote (G9).
- When a grouping or strategy quote misses, `errors` (add a quote from Sn) can be returned ahead of `missed` (G7, S6). Nothing is stored.
- The evolution view does not list layer notes. Own case E0.
- `one_off` is optional (E2).
- Kind `evolution` does not require a row for every style in the stack (E7).

## Take

All three domain-III L3 sentences sit at 3. The views count configurations, trace each style up the stack, and set combination readings beside rework counts. The reading kinds require the L3 fields with quotes checked word for word, refuse a rare configuration in three pieces, and refuse a recurrence in one piece. No L4. The person in charge says whether this round is finished.
