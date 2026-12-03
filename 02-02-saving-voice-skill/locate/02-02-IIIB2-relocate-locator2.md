# 02-02 IIIB2 relocate, Locator 2

Slice 02-02, Saving voice skill. One skill: III.B.2 Match examples to new moves (Domain III, thread III.B Update existing skill file). Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `0d7e84b63cf3431fa6c79973c4c226cfb4e8f9c1`. Confirmed before any other work. The Desktop repo was read only; nothing was pulled or checked out, and nothing under `app\` was edited.
- **Scope file:** `locate\SCOPE-02-02-IIIB2-relocate.md`. The four III.B.2 level sentences in it match `criteria.json` at this commit word for word. Criteria came from the scope and that file; the Quilt API was not used.
- **Why this row came back:** At the FGHI relocate (`2222cc4`) I sat III.B.2 at L3 and did not run Locator 1's cited-piece, wrong-passage case (B2-8). Locator 1 sat L2 on that gap. Jev placed the row at L2 (0.75, lead 0.61, decisive). The chair recorded L2*. The Decider's Dec 2 note kept it at L2* and asked the builder to explain where the example check stops and why, before any relocate. `0d7e84b` is that write-down: no behavior change. `git diff 2222cc4..0d7e84b -- app` adds one line at `instructions.ts` 116 and four comment lines at `check.ts` 265-268. `save.ts` is unchanged. A QUIRKS row names the same stop-point.
- **Files:** The ten files the scope lists, plus the commit diff, QUIRKS (the new III.B.2 row), Locator 1's FGHI relocate report, the FGHI chair (including the Decider note), and Locator 1's III.B.2 relocate report and cases, which landed in the locate folder during this run. I re-tested every III.B.2 case Locator 1 named in the FGHI report, every one they named in the new relocate report, and our `2222cc4` cases.
- **Checks:** run in the scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-relocate`, already detached at `0d7e84b63cf3431fa6c79973c4c226cfb4e8f9c1`, on Dec 2, 2026, about 10:55 PM CT.

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| III.B.2 Match examples to new moves | L2 |

Unchanged from the recorded place at `2222cc4` (L2*). My earlier L3 at that commit does not hold once B2-8 is run. I name no L4.

## Skills

### III.B.2 Match examples to new moves

**Where it sits:** L2. Not yet L3. Unchanged since the recorded place at `2222cc4`.

**Why:** On a revision, a carried-over, habit-showing, or outside-the-change example still holds the save (409, nothing written) until it is swapped or qualified in four real words, and a thin `points_to` still holds. Those are our `2222cc4` cases, and they all still hold:

- Carried v1 example `"It held."` on the revised sentence: holds (L2-1 / B2-1c).
- Habit passage `"There is a fog on the hill."` as the revised move's example: holds (L2-2 / B2-2b).
- Outside-the-change example from uncited t8: holds (L2-3 / B2-4).
- Three-word qualifier `"it still fits"` on a carried example: holds (L2-6).
- Four-or-more-word qualifier on a carried example: saves as version 2 (L2-7).
- Thin `points_to` `"ok"` (one real word): holds (L2-4 / B2-5). Thin `points_to` `"x"`: holds, and is counted as 0 real words, not 1 (L2-5).

A faithful `"Done."` from cited t5 and t6 still saves with no qualifier (B2-3/B2-6). An added move with a cited new-piece example still saves (B2-10). `points_to` of two real words (`"the end"`) still saves (B2-9). That is L2: each changed move is paired with a short example from a practice piece, checked at the piece.

L3 asks to "Validate each move-example pairing against the actual passage." The check still stops at the cited piece. Locator 1's FGHI next case, B2-8, still saves: `"I was tired before the meeting began."` from cited t5, with a `points_to` that says it shows the one-word close, is written as version 2 for `"I close on one plain word, set apart."` `exampleFlags` on that example is empty. The same gap holds on a source-adjacent sentence from the same piece (`"The room was cold."`, B2-8b) and on an added move whose cited example does not show the aside (B2-8-add). B2-16, the source quote itself used as the example, also saves.

The new comments do not change that. They say it is on purpose: for new practice the workshop reads the piece, and `points_to` carries the reading for a reader to judge, because a wording-overlap gate would be gameable. I take that as the builder's design. It does not meet the L3 sentence as written. The Decider's reading ("validate means recognize honestly") sits beside the criteria, not in them; the scope's intent line is not a hint about where the work sits. `points_to` is not itself a validation: `"the end"`, `"this shows the move here"`, a `points_to` that names another move (`"the fact comes before any feeling"`), and one that contradicts the passage (`"a long trailing sentence of feeling"`) all save (B2-9, B2-12, B2-12b, B2-12c).

**Where in the code:**
- `save.ts` 173-191: the revision example gate. 183 is carried. 184 is the habit and carried flags. 185 is `NOT_SOURCE_FLAG`, at the piece. 186 is the qualifier that clears them. 187-188 is the `points_to` floor of two real words (`CLEAR_LINE_WORDS`).
- `check.ts` 263-269: `newPractice`. 265-268 is the new comment (the stated stop-point). 270 and 272 are the instance flags, skipped for new practice. 274 is carried. 279 is `qualifierReads` (four real words, `CLEAR_PAIR_WORDS`).
- `invites.ts` 77-78: `NOT_SOURCE_FLAG` and `revisionExampleAsk`.
- `instructions.ts` 116: the new `points_to` line.
- Official test:voice "III.B.2 lift" and walkthrough stand-in still describe the held cases; they do not cover B2-8.

**What already holds and the one next case:**
- Held, same as at `2222cc4`: carried, habit, uncited, thin `points_to`, and a three-word qualifier on a carried example. A four-word qualifier on a carried example, and a faithful cited example, save.
- Held, from Locator 1's new cases, confirmed on this commit: an older uncited piece (B2-11); a habit inside a longer quote (B2-14b, 14c); of two examples, only the one off the sources is held (B2-17); a one-word-altered quote or a quote under the wrong piece is refused by `readDraft` before the save (B2-13, B2-13b).
- Still saves, the gap: B2-8, B2-8b, B2-8-add, B2-16; a filler or wrong `points_to` of two or more real words (B2-9, B2-12, B2-12b, B2-12c); the whole of a piece as the example (B2-13c); a habit in other words (B2-14); a four-word filler qualifier on a habit or uncited piece (B2-7, B2-15b); an older piece cited only with `reads_as` used as the example (B2-11b).
- **Next case:** The FGHI next case (compare the example's wording with the change's source passages at `save.ts` 185) is not built, and the comment now sets that overlap aside as gameable. Keep the quote check meaning-light, as the comment asks, but tie `points_to` to the revised move or to a word in the quote: `points_to` should share a stem with the new sentence, or name a word or feature that is in the passage. Then B2-12b (`"the fact comes before any feeling"` on the one-word close) and B2-12c (a `points_to` that contradicts `"Done."`) are asked back, while `"the one word stands apart at the end"` on `"Done."` still passes. That is a floor, not a judge, and it would sit at `save.ts` 187-188 beside the existing two-word floor. If the builder wants no such check either, the file's What changed block should say the example was recognized by piece only, so a reader can judge (`render.ts` 28-33).

## Check results

All four official checks were run from `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-relocate\app`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 33 of 33 pass, exit 0. |
| `npm run walkthrough` | **334 of 334 checks passed**, exit 0, against `VW_URL=http://127.0.0.1:8856`. `wrangler dev --local --ip 127.0.0.1 --port 8856 --persist-to C:\Users\hellz\AppData\Local\Temp\vw-iiib2-relocate-d1-202612022251` with `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`, after `wrangler d1 migrations apply DB --local --persist-to` that same folder (0001–0012, exit 0). No 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. The four expected holds; nothing else. |
| `git checkout -- app/package-lock.json` | Done. `git status --short` in the clone is empty. `HEAD` remains `0d7e84b63cf3431fa6c79973c4c226cfb4e8f9c1`. |

## Observations and notes

1. `save.ts` 185 still checks only whether the example's piece is among the change's sources, so B2-8, B2-8b, B2-8-add, and B2-16 all save.
2. `check.ts` 269 sets `newPractice` from the piece's date (`created_at.slice(0, 10) >= prev.revised_on`), then skips the instance wording flags, so the B2-8 tired-line example has an empty `flags` array and `draftCheck` tells the agent to save (B2-23, B2-23b).
3. `save.ts` 187-188 is a two-real-word floor only, so `"the end"` and `"this shows the move here"` pass, and a `points_to` that names another move or the reverse of the passage also passes (B2-9, B2-12, B2-12b, B2-12c). `"x"` counts as 0 real words.
4. `check.ts` 279 (`qualifierReads`) clears a flag on any four real words, so `"this one is fine here"` lets a habit passage or an uncited piece save (B2-7, B2-15b).
5. An older piece cited only with `reads_as` can then stand as the example (B2-11b); the habit check is wording-based, so `"Maybe it was the window."` is not seen as the Maybe habit (B2-14).
6. `check.ts` 265-268 and `instructions.ts` 116 now name the stop-point in the same terms as the Decider note; the executed gate is the one I read at `2222cc4`.
7. The official "III.B.2 lift" test names a check "against its passage" and covers habit, carried, and outside-the-change holds; it does not run a cited-piece quote that fails to show the move.
8. Matrix: III.B.2 L3 ends "Use examples from the source practice pieces", which is the same act as III.C.2 L2; `save.ts` 185 earns credit in both rows. That overlap is unchanged.

## Line ranges from the Chair

None needed. Every named file was read in full at `0d7e84b`, or confirmed unchanged from `2222cc4` by the diff.

## Housekeeping

- Cases and output: `locate\02-02-IIIB2-relocate-locator2-cases.mjs` and `locate\02-02-IIIB2-relocate-locator2-cases.out.txt`. They import the clone's `app/src/voice` read-only and call `planSave` and `exampleFlags` in process. I also re-ran Locator 1's full case file against the same clone; every result matched theirs and is summarized above.
- The Desktop repo's `app\` is unedited. `git status --short` there shows only untracked files in the locate folder (this report, our cases, Locator 1's III.B.2 relocate files, and the scope).
- The clone's `app/` is unedited and clean after restoring `app/package-lock.json`.
- The `wrangler dev` tree we started on port 8856 is stopped: nothing listens on 8856.
- Keys, tokens, and `.dev.vars` were not read or printed. The Quilt key was not used, so there is no read-log.
