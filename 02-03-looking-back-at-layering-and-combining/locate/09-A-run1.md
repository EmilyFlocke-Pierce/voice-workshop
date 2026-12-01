# LOCATE: Voice Workshop · Slice 09 · Looking back at layering and combining

Newest run on top. Each run is one domain of at most six skills.

---

## Run 09-A run 1: Domain I (`stack_review`) · Nov 30, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 09, Looking back at layering and combining |
| Domain | I, `stack_review` |
| Run | 09-A run 1 |
| Commit located | local `main` at `e14b3a3` (`e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9`) |
| Matrix | `02-03-looking-back-at-layering-and-combining/criteria.json` at `e14b3a3` (slice run b609b2a3, v1, session `1925caee`) |
| Locating Chair | Locating Chair |
| Locator 1 | TOFFEE (code-first) |
| Locator 2 | TAFFY (sentence-first) |
| Builder | Builder |
| Decider | Decider |
| Scope | I.A.1 read_layers_as_stages, I.B.1 compare_layer_notes, I.C.1 name_how_styles_combined |
| Carried forward | None. This is the first locate of slice 09. Domains II and III wait in their own runs. |

Both locator files are on disk: `02-03-looking-back-at-layering-and-combining/locate/09-A-run1-locator1.md` (1:51 PM CST) and `09-A-run1-locator2.md` (1:56 PM CST). Locator 2 also saved `09-A-run1-locator2-cases.mjs` and `09-A-run1-locator2-cases.out.txt`. There is no Locator 1 cases file. The earlier note that Locator 2's file was not written is stale. HEAD is still `e14b3a3`. `app\` was left unedited.

The Locating Chair read both reports and traced the cited functions, kinds, and fields in `app/src/stacks/` and the walkthrough 09 block (lines 1058–1150). The chair ran no tests.

Both locators' checks, from `app/`: typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 13 of 13; walkthrough 246 of 246; check:deploy exit 1 on 4 expected holds.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.A.1 | read_layers_as_stages | L3 | L3 | Yes | L3* |
| I.B.1 | compare_layer_notes | L3 | L3 | Yes | L3* |
| I.C.1 | name_how_styles_combined | L3 | L3 | Yes | L3* |

Why, per skill. Each row is held to 09's own code and its own level sentence.

- **I.A.1, L3\*.** L3 asks the work to analyze how each stage contributes, and to explain what later layers retain, change, or extend from earlier ones. That act lives in 09. `stagesOf` and `stackVersionGroup` (`versions.ts` 36–46, 49–67) keep a plain retry inside its stage (fix 1; `stacks.test.ts` 62–70; walkthrough 1093). `stagesView` (`look.ts` 119–132) lays each stage in order with its versions and 03's `compareLayers` against the stage below. That compare is the L1–L2 view. The L3 discrimination is kind `stage` in `readings.ts` 92–104: each listed layer above the base needs `contributes` and at least one checked quote in `retains`, `changes`, or `extends`, drawn from that stage or the stage below (`STAGE_Q`, `invites.ts` 3). The other side holds: a missing contribution or quote is refused; a quote that is not in the named text is refused and nothing is stored (`readings.ts` 52; `stacks.test.ts` 144–148, 154; walkthrough 1107, 1112; Locator 2 cases A1, A4–A7). L4 would need one account of the full stack's staged construction. Kind `stage` is per-stage `contributes`.

- **I.B.1, L3\*.** L3 asks the work to diagnose how accurately a note accounts for the visible changes between a layer and the stage it builds on, using the note and both layers, and to mark where the work follows, revises, or departs. That act lives in 09. `notesView` (`look.ts` 136–157) sets each layer note beside its layer and the stage below, with `stackAudit` per span (`audit.ts` 15–30, 32–57). Fix 3 places a quote of the layer below (`stacks.test.ts` 91–100; walkthrough 1097). Kind `note_check` (`readings.ts` 106–123; `NOTE_Q`, `invites.ts` 4) stores when `accounts_for` quotes both the note's layer and the stage below, or `misses` names a change, and `reads` marks `follows`, `revises`, or `departs` on a checked line (`stacks.test.ts` 155; walkthrough 1113–1114; Locator 2 cases B1, B7, B12). The other side holds: a note on the base is refused (`readings.ts` 111; case B2); a below-quote from the wrong stage is refused (B3, B4); a missing `reads` or a word outside the three is refused (B5, B8). 04's `audit` on the same owners span is still `misplaced` (`stacks.test.ts` 98–100; case B11). Kind `predecessor` belongs to II.B.1 and is out of this run. L4 would need comparisons synthesized across successive layers.

- **I.C.1, L3\*.** L3 asks the work to diagnose the combination strategy across the piece's layers, showing how the styles blend, contrast, or shift roles within the stack. `stagesView`'s `by_third` and spread lines come from 03's `compareLayers` and show where styles appear (L1–L2). They are not the L3 evidence. On this fixture, seq 2's thirds can show only the base's bands (Locator 2 case C11), so a combination reading cannot rest on thirds alone. The L3 discrimination is kind `combination` in `readings.ts` 125–138: a `strategy` in the agent's words, plus `roles` whose word is `blends`, `contrasts`, or `shifts`, each with a checked quote, and a shift naming `at_seq` on a stage this stack has (`ROLES`, line 9; `COMBINATION_Q`, `invites.ts` 5; `stacks.test.ts` 156; walkthrough 1115–1119; cases C1, C2, C9). The other side holds: empty strategy, no roles, a style not in the stack, a role word outside the three, and a quote that is not in the named text all store nothing (C4, C7, C5, C8, C10). L4 would need a unifying principle that ties those roles to the distinctive voice they create together. Kind `strategy` belongs to III.C.1 and is out of this run.

### Disagreement / arbitration

| Skill | Locator 1 reading | Locator 2 reading | Chair framing | Jev call? | Recorded |
|---|---|---|---|---|---|
| — | — | — | Both locators place all three skills at L3, and the cited 09 code holds. | No | — |

### Lift notes (L2 skills)

None. All three skills in this run sit at L3*.

### Matrix gaps & quirks

- I.B.1 and II.B.1 share the skill label `compare_layer_notes` under different parents. This run locates only I.B.1, against I.A–I.C's own sentences. II.B.1 waits in 09-B and is held to its own question.
- The matrix `session_id` is `1925caee-ea41-428d-a7a3-be26d4708336`, and `name` is `"redo"`. That is the same session id slice 04 used.
- `retains` / `changes` / `extends` and `accounts_for` / `misses` are the agent's labels. The check is that the quote sits in the named stage, not that the label matches the visible diff. Both locators named this. It is gray and leaves the level where it is.
- Kind `combination` stores a reading with one role; the other styles in the stack may be omitted, though the refusal message says "for each style" (`readings.ts` 137; case C3). Gray.
- 04's look back still counts a layer's plain retry as its own piece, and 04's audit still reads a quote of the layer below as misplaced. 09 counts the retry as a newer version and places the quote. This is already in `02-03-looking-back-at-layering-and-combining/QUIRKS.md`, by design.
- `stagesView` and `notesView.below` read each stage's latest text. A top layer whose parent is not the last middle version is compared with that last version. Audit placement uses `belowAsOf` and the parent. Gray.
- Kind `stage` will not take a quote from two stages below. A retain-from-base on the top layer can be quoted from the top layer's own text. Gray.
- Locator 1's I.C.1 quirk cites `compare.ts` ~61 (`transitions()`, an own style has no targets). `stagesView` calls `compareLayers`, which does not call `transitions()`. The own-style band gap in 09 `QUIRKS.md` sits on III.B.1's evolution view. The citation is slightly off; it does not move I.C.1.
- Locator 1's header and footer name TOFFEE, and the title says "run 1-A". Locator 2's header is "09-A, run 1, Locator 2" and does not self-name. A few line ranges in both reports are one line short of the function's close. The named functions, kinds, and fields exist and do what the reports say.
- Locator 2 reports `app/package-lock.json` modified (two insertions) and says this locate did not add to it. The Locating Chair did not inspect or edit that file.

### Chair take

Both locators place I.A.1, I.B.1, and I.C.1 at L3, and the chair records L3* on each. The L3 evidence for each row sits in 09's reading kinds and views in `app/src/stacks`, not in 04's corpus or in 03's `compareLayers` alone. Kind `stage` requires what later layers retain, change, or extend, plus how the stage contributes. Kind `note_check` requires how accurately a note accounts for the changes, using both layers. Kind `combination` requires the strategy and a blend, contrast, or shift of roles. Clear cases on the other side are refused. Fix 1 keeps a plain retry inside its stage. Fix 3 places a layer note that quotes the layer below. 04's counts and audit stay as they are. Every recorded level carries a star: the walkthrough posts are builder stand-in, and a cold recheck with outside agents is owed. Domains II and III remain to locate.

### Final recorded levels

| Skill | Level | Note |
|---|---|---|
| I.A.1 read_layers_as_stages | L3* | First place. Kind `stage` holds retains / changes / extends and contributes, with quotes from that stage or the one below. |
| I.B.1 compare_layer_notes | L3* | First place. Kind `note_check` holds accounts_for or misses, with quotes from both layers, and follows / revises / departs. |
| I.C.1 name_how_styles_combined | L3* | First place. Kind `combination` holds strategy plus blend / contrast / shift; a shift names its stage. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-03-looking-back-at-layering-and-combining/locate/09-A-run1`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
