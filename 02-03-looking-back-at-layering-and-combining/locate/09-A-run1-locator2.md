# Locate 09-A, run 1, Locator 2

- **Slice:** 09, Looking back at layering and combining, domain I (`stack_review`)
- **Change under review:** `e14b3a3` ("Slice 09: looking back at layering and combining...")
- **HEAD:** `e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9` on `main`
- **Date:** Nov 30, 2026
- **Locator:** Locator 2 (from the L3 edge)
- **Skills:** I.A.1 `read_layers_as_stages`, I.B.1 `compare_layer_notes`, I.C.1 `name_how_styles_combined`

Every other row in this slice is out of scope. Nothing under `app/` was edited. Keys, tokens, and `app/.dev.vars` were left unread. Own cases import `app/src/stacks/` read-only; the script and its dump sit beside this page.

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
| `npm run test:stacks` | 13 of 13. Cap look: 248 ms under `stack_cpu_ms` 1000 |
| `npm run walkthrough` | 246 of 246, including the three stand-in lines named below |
| `npm run check:deploy` | exit 1, 4 holds: TERMS placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` STUB, D1 `database_id` local-only |

The walkthrough starts `wrangler dev` (`walkthrough.mjs` `startDev`) and kills the tree with `taskkill /T /F` (`stopDev`). `stopDev` left no wrangler, workerd, or esbuild process running, and nothing was listening on 8700–8900 or 8787–8788.

`git status` on `app/` shows `package-lock.json` modified (two insertions). This locate did not add to it. Untracked work for this round lives under `09-looking-back-at-layering-and-combining/locate/`.

The I.A.1, I.B.1, and I.C.1 walkthrough lines are marked `(stand-in)` in `MANIFEST.md` and `walkthrough.mjs`. I locate the workshop against the L3 sentences. The stand-in shows the reading kinds store; it is not an outside agent.

## Own cases

Script: `locate/09-A-run1-locator2-cases.mjs`. Dump: `locate/09-A-run1-locator2-cases.out.txt`. It imports `buildLook`, `stagesView`, `notesView`, `stackView`, `checkReading`, `stagesOf`, `stackVersionGroup`, and 04's `audit` / `buildCorpus` / `versionGroup`. Fixture is the `seed()` from `test/stacks.test.ts`, plus a base note `n0` and a misplaced note `nX`.

| # | Case | Result |
|---|---|---|
| A0 | toast versions | `t1` layer v1, `t1b` layer v2, `t1c` retry v3. Group `layer:L1:1`. Three stages. Latest toast `t1c`. |
| A0b | stages view | seq 1 and seq 2 each have `against_below`, `removed_runs`, `by_third`, and a spread line. `base_survivors`: `"The bait shop is still closed."` Parent of `t2` is `t1b`; compare of seq 2 reads latest toast `t1c`. |
| A1 | stage reading, both layers, retains / changes / extends + contributes | stored, 5 quotes |
| A2 | seq 2 quoting seq 0 | refused: `quote this stage (2) or the stage below (1).` |
| A3 | `retains` quote that is only in this stage, not in the stage below | stored |
| A4 | `seq: 0` as a stage reading | refused: `"seq" names a layer above the base.` |
| A5 | quote not in the named stage | refused, `missed` names `"A gull flies off."` |
| A6 | missing `contributes` | refused |
| A7 | missing retains / changes / extends | refused |
| A8 | `try_id: "t1"` on seq 1 (toast v1, not the last version) | stored, labeled `S1 second style v1` |
| A9 | only seq 1, seq 2 omitted | stored |
| A10 | seq 2 `retains` bait shop from seq 1 | stored against `t1c` (latest), which has the line; `t1b` (parent of `t2`) does not |
| B0 | notes view + audit | `lnote:n2` owners span `placed`; salt span `ambiguous` (`also_in` base v1 and toast v1). `lnote:nX` rope span `misplaced` (`also_in` toast v1). `lnote:n1` `on` is v2 (`t1b`); `layer.try_id` is latest `t1c`. `lnote:n0` `below` is null. Reworked toast: three versions, each `below_then` `t0`. |
| B1 | `note_check` with `accounts_for` from both layers, `misses`, `follows` and `departs` | stored, `seq` 2 |
| B2 | note on the base | refused: `no stage below to read it against` |
| B3 | `accounts_for.below` from seq 0 | refused: `quote the stage below (1).` |
| B4 | `accounts_for` with no `below` quote | refused |
| B5 | missing `reads` | refused |
| B6 | missing `accounts_for` and `misses` | refused |
| B7 | `misses` only, no `accounts_for` | stored |
| B8 | `reads.word` `"echoes"` | refused: use `"follows", "revises", "departs"` |
| B9 | note on `t1b` quoted via `try_id`, not latest | stored, labeled `S1 second style v2` |
| B10 | `note_id` a try `change_note` | stored (any note with `about !== "layering"`) |
| B11 | 04 beside 09 | `t1c.layer` null, `versionGroup` is chain root `t0`. 04 `audit` of the owners span is `misplaced`. |
| B12 | `reads.word` `"revises"` | stored |
| C1 | all three styles, `blends` / `contrasts` / `shifts` with `at_seq` 2 | stored |
| C2 | `shifts` with no `at_seq` | refused |
| C3 | one style, the other two omitted | stored |
| C4 | empty `strategy` | refused |
| C5 | style not in this stack | refused |
| C6 | style `"field note"` | refused |
| C6b | style `"a field note, pointillist"` (catalog display name) | stored |
| C7 | no roles | refused |
| C8 | role `"merges"` | refused: use `"blends", "contrasts", "shifts"` |
| C9 | `at_seq: 9` | refused |
| C10 | quote not in the named stage | refused, `missed` names the line |
| C11 | thirds at seq 2 | base bands in all three thirds; `"the second style's bands show in no third; the third style's bands show in no third"` |

---

## I.A.1 `read_layers_as_stages`

- **Level:** 3
- **Why:** L3 asks the work to analyze how each stage contributes, and to explain what later layers retain, change, or extend from earlier ones. The workshop holds that edge. `stagesView` lays each stage in order with its versions, 03's `compareLayers` against the stage below (`against_below`, `removed_runs`, `by_third`), and `STAGE_Q`. A plain retry of the toast is v3 of that stage, not a fourth stage (A0, fix 1). `checkReading` kind `stage` stores only when each listed layer above the base has a `contributes` line and at least one checked quote in `retains`, `changes`, or `extends`, drawn from that stage or the stage below (A1). The other side of the edge is held: a missing contribution or quote is refused (A6, A7); a quote that is not in the named text is refused and nothing is stored (A5); the base cannot be posted as a stage reading (A4); a quote two stages down is refused (A2). L4 would need one account of the full stack that shows how the layers and their revisions work together to shape overall progression. Kind `stage` is per-stage `contributes`. Revisions appear as version rows with `change_note`. That is not L4.
- **Evidence:** `versions.ts` `stackVersionGroup` (36–46), `stagesOf` (49–67). `look.ts` `layerTexts` / `stagesView` (113–132). `readings.ts` kind `stage` (92–103). `invites.ts` `STAGE_Q` (3). test:stacks "fix 1: a plain retry of a layer is a newer version of that stage"; "a reading with a quote that is not in the named stage stores nothing and names the quote"; "each reading kind takes checked quotes" (the `stage` body). Walkthrough: "fix 1: the plain retry of the toast is its third version, not a new piece"; "the stages view gives each stage its versions, the compare against the stage below, and the thirds"; "I.A.1 (stand-in): a stage reading says what each layer retains, changes, and extends, with checked quotes" (5 quotes, both layers above the base). Own cases A0–A10.
- **Gray, does not move the level:** A `retains` quote need not appear in the stage below (A3). A reading may omit seq 2 (A9). `stagesView` compares each stage's latest text, so seq 2 is read against `t1c` even though `t2.parent_id` is `t1b` (A0b, A10). A version of the same stage other than the last can be quoted by `try_id` (A8).

## I.B.1 `compare_layer_notes`

- **Level:** 3
- **Why:** L3 asks the work to diagnose how accurately the note accounts for the visible changes between a layer and the stage it builds on, using evidence from the note and both layers, and to pinpoint where the work follows, revises, or departs. The workshop holds that edge. `notesView` sets each layer note beside its layer and the stage below, with `stackAudit` per span, and `NOTE_Q` asks the accuracy question. Kind `note_check` stores only when `accounts_for` quotes both the note's layer and the stage below, or `misses` names a visible change, and `reads` marks `follows`, `revises`, or `departs` on a checked line (B1, B7, B12). The other side is held: a note on the base is refused (B2); a below-quote from the wrong seq is refused (B3, B4); missing `reads` is refused (B5); a word outside the three is refused (B8); a quote that is not in the named text is refused, same as every kind. Fix 3 holds the placement boundary 04 does not: a layer note that quotes the layer below comes back `placed` (owners span on `lnote:n2`); a span that also sits in another version comes back `ambiguous` (salt); a span that lives only in an older toast version comes back `misplaced` (`lnote:nX`, B0). 04's `audit` on the same owners span is `misplaced` (B11). L4 would need comparisons synthesized across successive layers, and an insight about how the notes relate to the visible progression. Kind `note_check` is one note. Kind `predecessor` belongs to II.B.1, which is out of scope. That is not L4 for I.B.1.
- **Evidence:** `audit.ts` `expectedFor` (15–29), `stackAudit` (32–57). `look.ts` `notesView` (136–157). `readings.ts` kind `note_check` (106–123), `READS` (10). `invites.ts` `NOTE_Q` (4). test:stacks "fix 3: a layer note that quotes the layer below comes back placed..."; "fix 3: a span that also shows in another version comes back ambiguous..."; "the notes view lists each version of a reworked stage with the stage below as it stood then"; the `note_check` body in "each reading kind takes checked quotes". Walkthrough: "fix 3: the voicemail's note quoting the toast below comes back placed"; "I.B.1 (stand-in): a note check names what the note accounts for and misses, with quotes from both layers" (`follows` and `departs` on the same note). Own cases B0–B12.
- **Gray, does not move the level:** `notesView.layer` is the latest version of that seq, so a note written on `t1b` is shown next to `t1c` while `on` names v2 (B0). The agent can quote the note's own version by `try_id` (B9). `accounts_for` vs `misses` is not checked against the note's wording. A try `change_note` is a legal `note_id` (B10). `notesView.below` is latest of the stage below; `expectedFor` uses `belowAsOf` plus the parent.

## I.C.1 `name_how_styles_combined`

- **Level:** 3
- **Why:** L3 asks the work to diagnose the combination strategy used across the piece's layers, showing how the styles blend, contrast, or shift roles within the stack. The workshop holds that edge. `stagesView` shows where each style's bands sit by third, and `COMBINATION_Q` asks for the strategy and a role per style. Kind `combination` stores a `strategy` in the agent's words plus `roles` whose word is `blends`, `contrasts`, or `shifts`, each with a checked quote; a shift must name `at_seq` on a stage this stack has (C1, C2, C9). The other side is held: empty strategy (C4), no roles (C7), a style not in the stack (C5), a role word outside the three (C8), and a quote that is not in the named text (C10) all store nothing. L4 would need a unifying principle that connects those roles to the distinctive voice they create together. `strategy` is one sentence. There is no voice field, and kind `strategy` belongs to III.C.1. That is not L4.
- **Evidence:** `look.ts` `stagesView` `by_third` / `lines` (119–132); `stackView.styles` (91). `readings.ts` kind `combination` (125–138), `ROLES` (9). `invites.ts` `COMBINATION_Q` (5). test:stacks the `combination` body in "each reading kind takes checked quotes". Walkthrough: "the stages view gives each stage its versions, the compare against the stage below, and the thirds"; "I.C.1 (stand-in): a combination reading names each style's role, blends, contrasts, or shifts, with a quote" (three stacks; S1 uses all three words, with `at_seq` 2 on the voicemail). Own cases C1–C11, C6b.
- **Gray, does not move the level:** One role is enough; the other styles in the stack may be omitted (C3). The walkthrough's S3 combination names only the Hemingway layer. Style "name" is the catalog display string (`"a field note, pointillist"`), not a short alias (C6 vs C6b). On this fixture, seq 2's thirds show only the base's bands (C11); blend / contrast / shift at the top then rests on quotes and the agent's reading of the text, which is what `roles[].line` is for.

---

## Quirks

- 04's look back counts a layer's plain retry as its own piece; 09 counts it as a newer version of that stage. Same as `QUIRKS.md`. Own case B11.
- 04's audit reads a layer note that quotes the layer below as `misplaced`; 09's `stackAudit` reads it as `placed`. Same as `QUIRKS.md`. Own case B0 / B11.
- `stagesView` and `notesView.below` read each stage's latest text. A top layer whose parent is a middle-stage version that is not the last is compared with that last middle version, not with the parent. Audit placement uses `belowAsOf` and the parent. Own cases A0b, A10, B0.
- Kind `stage` will not take a quote from two stages below. Retain-from-base on the top layer is visible in `base_survivors` and `against_base`, and can be quoted from the top layer's own text. Own case A2.
- `retains` / `changes` / `extends` and `accounts_for` / `misses` are the agent's labels. The check is that the quote sits in the named stage, not that the label matches the visible diff. Own cases A3, B1.
- Kind `combination` does not require a role for every style in the stack, though `C7`'s message says "for each style". Own case C3.
- A note on a plain retry of a layer expects the stage below too (`QUIRKS.md`). `expectedFor` on `t2` is `["t2", "t1c", "t1b"]`.
- Readings are write-once (`QUIRKS.md`). Not exercised here.

## Take

The three domain-I L3 sentences name agent acts. The workshop at `e14b3a3` holds the edge of each: the view shows the stack as stages, the reading kind requires the L3 fields with quotes checked word for word, and the clear cases on the other side are refused. Fix 1 keeps a rework inside its stage. Fix 3 places a layer note that quotes the layer below. I.C.1 gates blend / contrast / shift and makes a shift name its stage.

What is not in the code is L4 for any of the three. What is stand-in is the walkthrough's three posts. The person in charge says whether this round is finished, and whether an outside-agent trial is another round.
