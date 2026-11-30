# Manifest: 2.3 Looking back at layering and combining

Matrix: `criteria.json` (Quilt slice run v1 b609b2a3, 8 criteria, release 1.1.0), co-signed 2026-11-30 (t426). L3 is the target. Plan: `PLAN.md` (column 3 filled). Branch `main`; note fixes at 16c3e6e, 09 code in the commit after it.

**Locate status:** Slice 09 is closed with all eight rows at L3*. CANDY located domains I and II at e14b3a3 and domain III after them. II.B.1 was L2* at e14b3a3 and moved to L3* at the relocate of e45a5b9, where both locators placed it at 3. * marks the builder stand-in. A cold recheck with outside agents is still owed.

Paths are under `app/`. "Walkthrough" names a line in `npm run walkthrough`; "test:stacks" a test in `npm run test:stacks`.

## Criteria

| Criterion (Quilt number and label, verbatim) | Evidence | How to check it |
|---|---|---|
| I.A.1 read_layers_as_stages | L3* (stand-in). `GET /stacks/:id/stages/:layering_id` (`stagesView`): each stage's versions, 03's compare against the stage below, the thirds. Reading kind `stage` (`checkReading`): `retains`, `changes`, `extends` with quotes from the stage or the stage below, and `contributes`. Fix 1 (`stackVersionGroup`) keeps a rework inside its stage. | Walkthrough: "fix 1: the plain retry of the toast is its third version, not a new piece", "the stages view gives each stage its versions...", "I.A.1 (stand-in): a stage reading says what each layer retains, changes, and extends, with checked quotes". test:stacks: "fix 1: a plain retry of a layer is a newer version of that stage". |
| I.B.1 compare_layer_notes | L3* (stand-in). `GET /stacks/:id/notes/:layering_id` (`notesView`): each note beside its layer and the stage below, with the stack audit per span. Reading kind `note_check`: `accounts_for` (quotes from both layers), `misses`, `reads` (follows, revises, departs, each on a line). Fix 3 (`stackAudit`) reads a quote of the layer below as placed. | Walkthrough: "fix 3: the voicemail's note quoting the toast below comes back placed", "I.B.1 (stand-in): a note check names what the note accounts for and misses, with quotes from both layers". test:stacks: "fix 3: a layer note that quotes the layer below comes back placed...". |
| I.C.1 name_how_styles_combined | L3* (stand-in). Thirds by style in the stages view (`compareLayers`). Reading kind `combination`: `strategy` and `roles` (blends, contrasts, shifts with `at_seq`), each with a checked quote. | Walkthrough: "I.C.1 (stand-in): a combination reading names each style's role, blends, contrasts, or shifts, with a quote". test:stacks: "each reading kind takes checked quotes". |
| II.A.1 extract_plan | L3* (stand-in). Fix 2 (`planNotes`): order, count, foundation, aim, and each revision as plan notes. `GET /stacks/:id/plan/:layering_id` (`planView`). Reading kind `plan`: `priorities`, each with `rests_on` (a plan note id) and `shows_at` (a quote). | Walkthrough: "fix 2: the plan notes sit with the stack, on its latest top layer", "the plan view lists each revision with its reason and layer", "II.A.1 (stand-in): a plan reading ties a priority to a revision and the stage where it shows". test:stacks: "fix 2: plan notes sit on the latest top layer...". |
| II.B.1 compare_layer_notes | L3* at CANDY's relocate of e45a5b9 (L2* at e14b3a3). The notes view's `reworked` list: each version with its notes and the stage below as it stood then (`belowAsOf`). Reading kind `predecessor`: `items` (match or mismatch, quotes from both layers), `effect` with a quote from a later stage. The predecessor guard uses the same check as the notes view (`stage.versions.length > 1`), so a layer with one version is refused. | Walkthrough: "the notes view lists the toast's three versions with the base as it stood then", "II.B.1 (stand-in): a predecessor reading follows a match and a mismatch across the toast's versions to a later stage". test:stacks: "the notes view lists each version of a reworked stage...", "a predecessor reading on a one-version layer is refused and nothing stores". |
| III.A.1 identify_style_usage_across_pieces | L3* (stand-in). `GET /stacks/:id/styles` (`stylesView`): placements, sets, and positions, counted. Reading kind `grouping`: `groups` with a quote per piece, and `rare` (one or two pieces). | Walkthrough: "the styles view counts the configurations across the stacks", "III.A.1 (stand-in): a grouping reading splits common configurations from a rare one". |
| III.B.1 layer_evolution_comparison | L3* (stand-in). `GET /stacks/:id/evolution/:layering_id` (`evolutionView`): each style by third at every stage and version from its own up, with a band line each. Reading kind `evolution`: `persists`, `shifts`, or `fades` per style with quotes, and `one_off`. | Walkthrough: "the evolution view reads each style at every stage and version, with a band line each", "III.B.1 (stand-in): an evolution reading splits a one-off change from persist and fade". test:stacks: "every line the stack look writes passes slice 01's word check". |
| III.C.1 style_combination_recognition | L3* (stand-in). `GET /stacks/:id/strategies` (`strategiesView`): the combination readings side by side, with each stack's rework count. Reading kind `strategy`: `recurs` (two or more pieces), `shifts`, `differs`, each with a quote per piece. | Walkthrough: "the strategies view sets the combination readings side by side with each stack's reworks", "III.C.1 (stand-in): a strategy reading names what recurs, shifts, and differs; a recurrence in one piece is turned back". |

## Rows from the intent

| Sentence | Evidence | How to check it |
|---|---|---|
| "This slice stops at reading the layered pieces as stacks" | `GET /stacks` scope line; tries in no layered piece are counted and left out. | Walkthrough: "GET /stacks lists the looks and says single-piece patterns belong to a look back", "POST /stacks lays out three stacks...". |
| "carry that into the voice it saves" | `GET /stacks/:id/read` (`readText`), plain text for Saving voice skill. | Walkthrough: "GET /stacks/:id/read hands Saving voice skill each stack and the strategy list as plain text". |

## The three fixes (from CANDY's locate 04-H run 1)

| Fix | Where | Check |
|---|---|---|
| 1. A plain retry of a layer is a newer version of that layer | `src/stacks/versions.ts` `stackVersionGroup`, `stagesOf` | test:stacks "fix 1" (two tests); walkthrough "fix 1". |
| 2. Plan notes join the reflections | `src/stacks/plan.ts` `planNotes` | test:stacks "fix 2"; walkthrough "fix 2". |
| 3. A layer note may quote the layer below | `src/stacks/audit.ts` `stackAudit`, `expectedFor` | test:stacks "fix 3" (two tests); walkthrough "fix 3". |

04 keeps its own counts and audit (QUIRKS, by design per t409).

## Verify

From `app/`:

```
npm install
npm run db:local
npm run typecheck
npm run test:feedback
npm run test:prompts
npm run test:split
npm run test:terms
npm run test:styles
npm run test:lookback
npm run test:layers
npm run test:stacks
npm run walkthrough
npm run check:deploy
```

Expect typecheck clean; test:stacks 14 of 14; earlier tests at baseline (19, 8, 6, 6, 10, 32, 8); walkthrough 246 of 246 (219 unchanged, 27 for 09); check:deploy exits 1 on its 4 expected holds.

## Files

| Path | What it holds |
|---|---|
| `migrations/0011_stacks.sql` | `stack_looks` and `stack_readings`. |
| `src/stacks/versions.ts` | Fix 1: stages and versions. |
| `src/stacks/plan.ts` | Fix 2: plan notes. |
| `src/stacks/audit.ts` | Fix 3: the stack audit. |
| `src/stacks/look.ts` | The look and every view. |
| `src/stacks/readings.ts` | The eight reading kinds and the quote check. |
| `src/stacks/invites.ts` | Every question and line the stack look writes. |
| `src/stacks/routes.ts` | Every 09 route. |
| `test/stacks.test.ts` | The fixes, a corpus with no layerings, the quote check, the word check, timing, and the predecessor guard on a one-version layer. |
