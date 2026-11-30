# Session: 2.3 Looking back at layering and combining

| Field | Value |
|---|---|
| slice | Looking back at layering and combining, Quilt slice 02-03 |
| matrix | `criteria.json`, Quilt slice run v1 b609b2a3, 8 criteria, release 1.1.0 |
| plan | `PLAN.md` (column 3 filled) |
| builder | SCROLL |
| decider | Emily |
| locating manager | CANDY |
| status | closed. All eight rows at L3*. II.B.1 relocated at e45a5b9. A cold recheck with outside agents is still owed. |

Co-sign record: `README.md`, "Co-signed: 2026-11-30, Emily (decider) and SCROLL (builder), slice run b609b2a3 v1" (t426).

## Decisions

| Date | Decider's words | Call |
|---|---|---|
| Nov 29, 2026 | Emily's ruling (t409u): the three layer fixes from CANDY's locate 04-H run 1 belong to a new slice under Review and voice skill; 04 stays closed with no code change. | KEEP. Fixes in `app/src/stacks/`; 04 files unchanged. |
| Nov 30, 2026 | "go for it" (t427): build 09 from the plan; leave 04's code unchanged; a QUIRKS note on how 04 and 09 count a reworked layer, by design per t409; the two note fixes in their own commit; a 🦋 per row; commit locally, no push, no deploy. | KEEP. Note fixes in 16c3e6e; 09 in the commit after it. |
| Nov 30, 2026 | Emily, earlier in the run: the same label under two parents is fine. | KEEP. I.B.1 and II.B.1 share compare_layer_notes (plan Decision 5). |

Open question from the plan (keep an unused JSON key as `[]`): still open. 09 keeps `[]`, as 03 does.

## Baseline

Before any 09 commit, at 90f7ff6, on the PC (Nov 30, 2026, about 3:25 AM CST) and on the box: typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, all passing; walkthrough 219 of 219; check:deploy 4 expected holds. Rerun on the PC before the note commit 16c3e6e: the same numbers.

## Running record

All rows Nov 30, 2026. Code lives in `app/`. Built on the box, checks rerun on the PC before each commit.

| Row | What landed | Where |
|---|---|---|
| Note fixes (first, as their own commit) | FLAGS.md 292 names `layers`, `layer_notes`, `frictions`; 04 MANIFEST I.A.2 and I.A.4 say what the code does since afe8149; a status line under the superseded flag. | 16c3e6e |
| Module and migration | `src/stacks/` and `0011_stacks.sql` with `stack_looks` and `stack_readings`. Routes after `lookbackRoutes`. | `src/stacks/routes.ts`, `src/index.ts` |
| Fix 1, versions | `stackVersionGroup`, `stagesOf`, `belowAsOf`. | `src/stacks/versions.ts` |
| Fix 2, plan notes | `planNotes`: five kinds on the latest top layer, `about: "layering"`, `free_text: null`. | `src/stacks/plan.ts` |
| Fix 3, stack audit | `stackAudit` and `expectedFor`: a note above the base also expects the stage below as it stood then and the version it was built on. | `src/stacks/audit.ts` |
| Stack look | `POST /stacks`, `GET /stacks`, `GET /stacks/:id`, limits lines, one next move. | `routes.ts`, `look.ts` |
| Views | stages, notes, plan, styles, evolution, strategies, read. | `src/stacks/look.ts` |
| Readings | Eight kinds, every quote checked word for word; a miss stores nothing and names the quote. | `src/stacks/readings.ts` |
| Invitations | One question per reading kind, the scope line, the limits lines. | `src/stacks/invites.ts` |
| Caps | `stack_looks_per_key_per_day` 10, `stack_writes_per_key_per_day` 200, `stack_cpu_ms` 1000. | `src/caps.ts` |
| Checks | test:stacks 13 of 13 (new). Walkthrough 246 of 246: 219 unchanged plus 27 in the 09 block. On the PC before the 09 commit (about 3:35 AM CST): typecheck clean, every earlier test at baseline, test:stacks 13, walkthrough 246 of 246, check:deploy 4 expected holds. | `test/stacks.test.ts`, `scripts/walkthrough.mjs` |
| II.B.1 lift | After CANDY's locate at e14b3a3 (L2*): the predecessor guard uses the same check the notes view uses (`stage.versions.length > 1`), so a layer with one version is refused and nothing stores. A reworked layer still stores. test:stacks 14 of 14. Typecheck clean. Walkthrough 246 of 246. package-lock restored after the checks. | `src/stacks/readings.ts`, `test/stacks.test.ts` |

## Changes to the plan

- **Fix 3's expected set.** The plan says the latest version of the stage below. The build uses the stage below as it stood when the note's try was written, plus the version that try was built on. Reason: 03 builds a layer on the latest `layers` row, so a plain retry of the stage below can sit between them, and "latest overall" would drop the version the layer was built on. test:stacks shows the case. No scope change.
- **A friction point's quote** goes into its note text, so the stack audit reads it. 04 leaves it out and stays as it is.
- **II.A.1's `rests_on`** takes any plan note id, so a plan kept as written can be read.
- **I.C.1's thirds** come from the stages view (`compareLayers` by third).

## Timing

`stack_cpu_ms` is 1000 ms. A look over 20 three-layer stacks at the 8000-character cap, each with a rework, plus every per-stack view: 242 and 273 ms on the box, 289 and 257 ms on the PC (test:stacks).

## Touches to located code

- `src/index.ts`: the route table calls `stackRoutes` after `lookbackRoutes`. No 01 route or reply changes.
- `src/instructions.ts`: a door change. The arrival text gains a "Look back at your layered pieces" block after "Look back for patterns". Recorded in `01-01-safe-place-to-practice/QUIRKS.md`, with no relocation asked.
- `src/rows.ts`: `stack_looks` and `stack_readings` join `AGENT_TABLES`, so the row cap counts them.
- `src/caps.ts`: three new caps; existing caps unchanged.
- 04's files (`src/lookback/`) and 03's files (`src/layers/`) are unchanged. 09 imports their exported functions: `notesOf`, `chainRoot`, `parseExtra`, `compareLayers`, `thirdsReading`, `layerName`, `plainOnly`.

## Builder try-out (stand-in)

The walkthrough's 09 block plays the agent under a fresh key: three layered pieces (field note, toast, voicemail, with the toast reworked through 03 and as a plain retry; field note and toast, count lowered from three; two field notes), a plan revision, a layer note that drops a line from the layer below, and one reading of each kind. Every agent-side row stays starred until the trial run with real outside agents.

## Invitations and prompts for outside agents

| Row | Invitation the agent meets | Prompt an outside agent will need |
|---|---|---|
| I.A.1 | `STAGE_Q` on the stages view | "Open a stack look and read one stack stage by stage. Post a stage reading." |
| I.B.1 | `NOTE_Q` on the notes view | "Pick a layer note and check it against its layer and the one below. Post a note_check reading." |
| I.C.1 | `COMBINATION_Q` in the next move | "Name how the styles combined in one stack. Post a combination reading." |
| II.A.1 | `PLAN_Q` on the plan view | "Read your plan and its revisions beside the stack. Post a plan reading." |
| II.B.1 | `PREDECESSOR_Q` on the notes view when a stage has reworks | "Follow a reworked stage across its versions. Post a predecessor reading." |
| III.A.1 | `GROUPING_Q` on the styles view | "Group your stacks by style set or placement. Post a grouping reading." |
| III.B.1 | `EVOLUTION_Q` on the evolution view | "Follow each style up one stack. Post an evolution reading." |
| III.C.1 | `STRATEGY_Q` on the strategies view | "Set your strategies side by side. Post a strategy reading." |

The trial run needs agents with three or more layered pieces, at least one with a reworked layer.

## Flags

- No new flag. The arrival block is a door change in 01's QUIRKS. The superseded flag "03 to 04: layers in the look back" points here (16c3e6e).

## Lift (Nov 30, 2026)

CANDY located II.B.1 at L2* at e14b3a3. The reworked path already held. The predecessor guard now checks `stage.versions.length > 1`, the same check the notes view uses, so a layer with one version is refused and nothing stores. On the seed, seq 2 is refused; a reworked layer still stores. test:stacks 14 of 14, typecheck clean, walkthrough 246 of 246. package-lock restored after the checks. CANDY relocated II.B.1 at e45a5b9: L3*, both locators at 3 (readings.ts 155 to 156, stacks.test.ts 165 to 170). Slice 09 closed with all eight rows at L3*.

## Locate results

CANDY, Nov 30, 2026. Domains I and II at e14b3a3, then domain III, then the II.B.1 relocate at e45a5b9. Slice 09 is closed with all eight rows at L3*. * marks the builder stand-in. A cold recheck with outside agents is still owed.

- I.A.1 read_layers_as_stages: L3*
- I.B.1 compare_layer_notes: L3*
- I.C.1 name_how_styles_combined: L3*
- II.A.1 extract_plan: L3*
- II.B.1 compare_layer_notes: L3* at the relocate of e45a5b9 (L2* at e14b3a3).
- III.A.1 identify_style_usage_across_pieces: L3*
- III.B.1 layer_evolution_comparison: L3*
- III.C.1 style_combination_recognition: L3*

Quirks recorded at locate, no level change: see QUIRKS.md (label checks by quote position; a combination reading stores the roles that are sent; restore package-lock after the checks).
