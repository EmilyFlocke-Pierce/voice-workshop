# Session: 2.1 Looking back for patterns

| Field | Value |
|---|---|
| slice | Looking back for patterns, Quilt slice 02-01 |
| matrix | `criteria.json`, Quilt session 1925caee, v1, 27 criteria |
| plan | `PLAN.md` (copied from `plans/04-looking-back-for-patterns-plan.md`, which stays as signed) |
| builder | Grok Bot |
| decider | Emily |
| locating manager | CANDY |
| status | built. Batch 04-A closed at 4/4 L3* after run 1. Batch 04-B closed at 3/3 L3* after run 2. Batch 04-C closed at 6/6 L3* after run 2. Batch 04-D closed at 3/3 L3* after run 2. Domain II of slice 04 is at L3* across Threads A, B, and C. Batch 04-E closed at 4/4 L3* after run 1 (III.A.2 and III.A.4 chair-recorded from a 2-2 split). Batch 04-F closed at 3/3 L3* after run 1. Batch 04-G closed at 4/4 L3* after run 2. Domain III of slice 04 is at L3* across Threads A, B, and C. Slice 04 is complete at L3* across Domains I to III. |

## Decisions

| Date | Decider's words | Call |
|---|---|---|
| Nov 25, 2026 | "build it all at once ... line it up to intent, locating as you go" (pt223u) | CHANGE. One local branch, `build-all`, in place of `slice-04`. |
| Nov 25, 2026 | "Anything like that you can stub out ... flag it for us to look at together" (pt224u) | KEEP. Judgment calls are in `FLAGS.md`. |

## Running record

All rows Nov 25, 2026. Code lives in `app/`.

| Row | What landed | Where |
|---|---|---|
| Module and migration | `src/lookback/`, `0007_lookbacks.sql`. Plan changes: `lookback_pieces.seq`, `pattern_revisions.instances`, a `lookback_writes` table for the daily write cap. | 2ab3810 |
| Corpus and audit | Labels, note ids, chains, audit, placements, pull. | `corpus.ts`, `routes.ts` |
| Recurring | Exact 3 to 6 words in two passes; near on 4-word spans with integer stem ids. | `recurring.ts`, `near.ts` |
| Dropped | Word-level removed runs; a quoted span inside a removed run gets its own line; returns and echoes. | `dropped.ts` |
| Patterns, counts, claims, findings | As in the plan. | `patterns.ts`, `routes.ts` |
| Nudge | At session end with 6 tries across 2 sessions and no lookback since the last end. | `routes.ts`, `src/index.ts` |
| Timing | First run 1069 ms on 200 pieces against the 1000 ms cap; recurring was the slow part. Two-pass maps and 4-word near brought 200 short pieces to about 0.27 s. Then 200 pieces at 8000 characters took about 2 s, so I added `lookback_chars: 400000`: about 50 full pieces in about 0.8 s. | `src/caps.ts`, `test/lookback.test.ts` |
| Checks | test:lookback 29 of 29; walkthrough 184 of 184 with the lookback and nudge lines. | |

Two test fixes, both on my own expectations: the first appearance of the fixture move is t12, not t15. The dropped check now reads returns on the words the change note quotes.

## Builder try-out (stand-in)

**Try-out 2 (`01-02-experimenting-with-styles/tryouts/tryout-all.mjs`), Nov 25, about 8:47 PM CST.** One lookback over four pieces.
- Worked: labels, note counts, and "the tea went cold" recurring across three pieces with each quote as written.
- Snags:
  - A recurring span crossed a sentence end: "I counted. The" matched "I counted the". Listed in QUIRKS.
  - The retry was sent wrong (see 02's SESSION), so no chain showed in this try-out. The walkthrough covers chains.

Each agent-side row needs a cold try-out by CANDY's locators.

## Locate run 1 (batch 04-A), Nov 27, 2026

Report: `locate/04-A-run1.md`. CANDY located I.A.1 to I.A.4 against `98264b0` and closed the batch at 4/4 L3* on run 1, unanimous. Two 🦋 takes (notes whose try sits outside the corpus; `parent_outside` checks one hop) are in FLAGS.md. Three quirks are in QUIRKS.md, including the stale walkthrough count, now updated to 171 of 171. The other rows of slice 04 wait for locating.

## Locate run 1 and lift (batch 04-B), Nov 27, 2026

Report: `locate/04-B-run1.md`. CANDY located I.B.1, I.B.2, and I.C.1 against `98264b0` at 2/3 L3* (I.B.2 and I.C.1 unanimous; I.B.1 at L2*). The lift adds reflection notes of every kind that belongs to a piece beside it on GET /compare, and names how the measure holds, rises, or falls along the sequence. A walkthrough finishes a four-piece sequence that holds, then rises, then holds, with intent, scope_note, diagnosis, and a mark beside the pieces. `measureOf` and `breaks_after_first` now have unit checks. Three 🦋 takes are in FLAGS.md. Waiting for relocation of I.B.1; I.B.2 and I.C.1 carry forward.


## Locate run 1 and lift (batch 04-C), Nov 27, 2026

Report: `locate/04-C-run1.md`. CANDY located II.A.1, II.A.2, and II.B.1 to II.B.4 against `98264b0` at 1/6 L3* (II.B.1 unanimous; the other five at L2*). The lift puts reflection notes of every kind beside recurring candidates and beside the pieces on the pattern view, with ids and occurrence quotes. The timeline connects the friction point, the style shift there, and the note there. `across_styles` surfaces a cross-style view of an intended choice (wording that holds or changes with the style, notes and passages beside the pieces). A walkthrough weighs a generic transition and a stock close against notes, traces a default claim with `note_id` evidence, and weighs a list of three against keep and drop notes, including where it breaks. Four 🦋 takes are in FLAGS.md. Waiting for relocation of the five lifted rows; II.B.1 carries forward at L3*.

## Locate run 1 and lift (batch 04-D), Nov 27, 2026

Report: `locate/04-D-run1.md`. CANDY located II.C.1, II.C.2, and II.C.3 against `98264b0` at 0/3 L3* (II.C.1 and II.C.2 at L1*; II.C.3 at L2*). The lift posts `function` and `future_intent` on claims and prints both in findings. A walkthrough diagnoses a packing list that is dropped and then returns, weighs future intent against that conflict, and posts taste, mixture, and unclear claims with notes, rejections, and counterexamples, beside the thin-claim nudge (now for every kind). Exercise notes carry pull effects and calibration fields into the lookback. Four 🦋 takes are in FLAGS.md. Waiting for relocation of II.C.1 to II.C.3.

## Locate run 2 close (batch 04-B), Nov 27, 2026

Report: `locate/04-B-run2.md`. CANDY relocated I.B.1 against `1725848` at L3* (moved from L2*, both locators agree). Batch 04-B is closed at 3/3 L3*. I.B.2 and I.C.1 carry forward at L3*. Two 🦋 takes are in FLAGS.md (the previous-piece baseline for a shift, and relevance left unowned because every note on the piece is attached). Logged two open quirks, and fixed the stale walkthrough count and the 04 MANIFEST header to 184 of 184 at `1c12e28`. No code changed. Batches 04-C and 04-D remain lifted, waiting for relocation at `1c12e28`.

## Locate run 2 close (batch 04-C), Nov 27, 2026

Report: `locate/04-C-run2.md`. CANDY relocated II.A.1, II.A.2, II.B.2, II.B.3, and II.B.4 against `1c12e28` at L3* (moved from L2*, both locators agree, chair verified). With II.B.1 carried forward at L3*, batch 04-C is closed at 6/6 L3*. Two 🦋 takes are in FLAGS.md (the previous-piece baseline for the friction point, and `across_styles` leaving out styles where the move never appears). Logged six open quirks. The stale walkthrough count and `2ab3810` header that CANDY saw at `1c12e28` were already fixed in `d33f390`, after that locate commit. No code changed. Batch 04-D remains lifted, waiting for relocation at `1c12e28`.

## Locate run 2 close (batch 04-D), Nov 27, 2026

Report: `locate/04-D-run2.md`. CANDY relocated II.C.1, II.C.2, and II.C.3 against `1c12e28` at L3* (II.C.1 and II.C.2 moved from L1*, II.C.3 from L2*; both locators agree, chair verified). Batch 04-D is closed at 3/3 L3*. Domain II of slice 04 is at L3* across Threads A, B, and C. Two 🦋 takes are in FLAGS.md (default overlapping mixture on a preference dropped and then returned, and the stricter evidence ask for a default claim). Logged nine open quirks. The stale walkthrough count and `2ab3810` header that CANDY carried at `1c12e28` were already fixed in `d33f390`. No code changed.

## Locate run 1 close (batch 04-E), Nov 28, 2026

Report: `locate/04-E-run1.md`. CANDY located III.A.1 to III.A.4 against `1c12e28` at L3*. Locators split 2-2 on III.A.2 and III.A.4 (one at L2*); the chair recorded L3* on both from the executed cases. Batch 04-E is closed at 4/4 L3*. Three 🦋 takes are in FLAGS.md (what cited examples do not cover, note order and supersession, and findings not printing the kind's meaning). Logged six open quirks, and marked the 4-word near-match and misplaced-audit quirks as carried. The stale walkthrough count and `2ab3810` header that CANDY carried at `1c12e28` were already fixed in `d33f390`; she is reading that older tree. No code changed. Domain III Threads B and C still wait for locating.

## Locate run 1 close (batch 04-F), Nov 28, 2026

Report: `locate/04-F-run1.md`. CANDY located III.B.1, III.B.2, and III.B.3 against `1c12e28` at L3*. Both locators agreed on every row. Batch 04-F is closed at 3/3 L3*. Two 🦋 takes are in FLAGS.md (cited instances versus found occurrences, and ranking across differing denominators). One locator noted that the patOpen pattern (three surface forms under one rule) matches the III.B.1 L4 sentence in shape. L4 stays Emily's call. This close makes no L4 claim. Logged seven open quirks. No code changed. Domain III Thread C still waits for locating.

## Locate run 1 and lift (batch 04-G), Nov 28, 2026

Report: `locate/04-G-run1.md`. CANDY located III.C.2 against `1c12e28` at L3*, and III.C.1, III.C.3, and III.C.4 at L2*. Locators split 3 of 4; the chair checked the walkthrough, the lookback tests, and the fixture, and recorded the lower level on those three. This run used links only, no chair excerpts. The lift walks one dropped wording whose later piece holds a three-word run of it but not all of it (`echoes_in`), beside a different drop with an exact `returns_in`, plus a wording drop the notes never name (indirect). A claim with rejections from two records reads "2 recorded" and is weighed against a counterexample. The same dropped output holds the exact return and the three-word echo in separate fields. Explicit dropped items now carry the note's own words as `note_words`. Three 🦋 takes are in FLAGS.md (a move return by shape versus an exact wording return, the note's words on explicit items, and piece quotes and note quotes under the same rejections scope). Logged seven new open quirks, and marked the dropped-item id quirk as carried. Waiting for relocation of III.C.1, III.C.3, and III.C.4. Walkthrough 187 of 187. test:lookback 31 of 31.

## Locate run 2 close (batch 04-G), Nov 28, 2026

Report: `locate/04-G-run2.md`. CANDY relocated III.C.1, III.C.3, and III.C.4 against `c0aeb22` at L3* (moved from L2*). III.C.2 carries forward at L3*. Batch 04-G is closed at 4/4 L3*. Domain III of slice 04 is at L3* across Threads A, B, and C. Slice 04 is complete at L3* across Domains I to III. Two 🦋 takes are in FLAGS.md (a dropped item has no id for an agent's qualification, and the untested thinClaimAsk edge with one rejection, one counterexample, and no note evidence). Logged six open quirks, marked the echoesOf and dropped-item id quirks as carried, and closed the stale MANIFEST header (`1c12e28` now reads `c0aeb22`, the code commit; this close is docs only). No code changed.
