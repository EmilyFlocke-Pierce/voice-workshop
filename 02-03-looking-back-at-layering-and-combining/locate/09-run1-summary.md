# Slice 09, run 1 — recorded levels

First locate of Looking back at layering and combining, at local `main` `e14b3a3`. Three domains, one run each: 09-A, 09-B, and 09-C, Nov 30, 2026, America/Chicago. Locator 1 TOFFEE (code-first), Locator 2 TAFFY (sentence-first). II.B.1 was then relocated at `e45a5b9` (09-B relocate 1). Every recorded level is agent-side stand-in (`*`); a cold recheck with outside agents is owed.

Chair reports: `09/A/09-A-run1.md`, `09/B/09-B-run1.md`, `09/C/09-C-run1.md`, `09/B-relocate/09-B-relocate1.md`.

`e45a5b9` (2:28 PM CST) landed the II.B.1 lift: kind `predecessor` refuses a layer with `versions.length <= 1`. 09-B relocate 1 confirmed both sides of that edge and recorded L3*. Domain III at 09-C was located on the `e14b3a3` paths, which that commit leaves unchanged.

## Recorded levels

| Skill | Label | Domain | Run | Locator 1 | Locator 2 | Recorded |
|---|---|---|---|---|---|---|
| I.A.1 | read_layers_as_stages | I `stack_review` | 09-A | L3 | L3 | L3* |
| I.B.1 | compare_layer_notes | I `stack_review` | 09-A | L3 | L3 | L3* |
| I.C.1 | name_how_styles_combined | I `stack_review` | 09-A | L3 | L3 | L3* |
| II.A.1 | extract_plan | II `layer_notes` | 09-B | L3 | L3 | L3* |
| II.B.1 | compare_layer_notes | II `layer_notes` | 09-B, relocate 1 | L3 | L3 | L3* |
| III.A.1 | identify_style_usage_across_pieces | III `style_map` | 09-C | L3 | L3 | L3* |
| III.B.1 | layer_evolution_comparison | III `style_map` | 09-C | L3 | L3 | L3* |
| III.C.1 | style_combination_recognition | III `style_map` | 09-C | L3 | L3 | L3* |

I.B.1 and II.B.1 share the label `compare_layer_notes` under different parents. I.B.1 was located on kind `note_check`. II.B.1 was located on kind `predecessor`.

## Lift notes

| Skill | Recorded | The case |
|---|---|---|
| II.B.1 compare_layer_notes | Closed by `e45a5b9`. Recorded L3* at 09-B relocate 1. | At `e14b3a3` this row sat at L2*: the reworked path already held, and kind `predecessor` also stored on a layer with one version. The 400 message named a reworked layer; the check was only `seq > 0`. `e45a5b9` uses `stage.versions.length > 1`, the same filter `notesView` already uses. The relocate confirmed a one-version layer is refused (`readings.ts` 155–156; `stacks.test.ts` 165–170; Locator 2 case P2) and a reworked layer still stores a match and a mismatch with an effect on a later stage (walkthrough 1126–1127; cases P1, P6). |

No row in run 1 now sits below L3.

## Quirks

These are gray. They do not move a recorded level.

- 04's look back still counts a layer's plain retry as its own piece, and 04's audit still reads a quote of the layer below as misplaced. 09 counts the retry as a newer version and places the quote. By design, in 09 `QUIRKS.md`.
- `retains` / `changes` / `extends` and `accounts_for` / `misses` are the agent's labels. The check is that the quote sits in the named stage, not that the label matches the visible diff.
- Kind `combination` stores a reading with one role; the other styles in the stack may be omitted, though the refusal message says "for each style."
- Kind `plan` does not require `rests_on` to be a plan revision when revisions exist.
- Under three stacks, `limits` and `nextMove` name grouping and strategy as waiting. The store still takes those kinds. Designed in PLAN.
- A grouping `group` may hold one piece. The "few" side is gated on `rare`, which is capped at one or two pieces and needs no quote.
- Kind `evolution` does not require a row for every style; `one_off` may be omitted; pattern labels are not checked against band lines; a one-version style may be labeled `persists`. The evolution view does not list layer notes.
- `shifts` and `differs` have no two-piece floor. `recurs` does. Kind `strategy` does not require combination readings to exist first.
- `stagesView` and `notesView.below` read each stage's latest text. Audit placement uses `belowAsOf` and the parent.
- Kind `stage` will not take a quote from two stages below.
- One `predecessor` item is enough, though the error text says "across the versions." A try `change_note` is a legal `predecessor` `note_id`.
- The matrix `session_id` is `1925caee-…`, `name` `"redo"`, the same session id slice 04 used.

`*` marks an agent-side stand-in placement; a cold recheck is owed.
