# Locate 02-02-B relocate: Locator 1

Slice 02-02 Saving voice skill. Domain I, thread Write chosen moves with examples. This relocate covers two skills only: I.B.2 and I.B.3. I.B.1 and every other row are out of scope.

Code was read and the checks were run in a clone of `https://github.com/EmilyFlocke-Pierce/voice-workshop` at detached `4f0cca486023a2bc03e4dc8dc94dba6e596238ae` (`4f0cca4 02-02 I.B lift after CANDY's lift cases for I.B.2 and I.B.3`). The clone lived at `C:\Users\hellz\AppData\Local\Temp\vw-b-relocate`. The Desktop copy of the repo was not read or edited.

Earlier locate for these skills: `02-02-B-run1-locator1.md` at `35d3699` / HEAD then `08d500f`. I.B.2 was L3; I.B.3 was L2, with next case 3b (land example "The kettle boiled at six." from t1 unflagged). I.B.2 quirk 2e: a label-shaped move still said Save and the save stored it.

## Summary

| Skill | Level | One line |
|---|---|---|
| I.B.2 write each move as a plain sentence | 3 | Shape now names a colon label, a list of labels, a fragment, a short line, and a thin real-words line. Shape and overlap hold next (after the lookalike asks) and the save (409) until the agent rewrites the move or sends `moves_kept` with a reason. Unchosen repeats still cannot enter a move. Stays L3. |
| I.B.3 attach an example from a piece | 3 | `exampleFlags` now compares instance wording, not only the try id. An incidental passage in an instance piece is flagged (`NOT_INSTANCE_FLAG`); version 1 waits until it is replaced or qualified. A revision holds next only. Moves from L2 to L3. |

I name no L4. Neither skill matches its own level_4 sentence.

## I.B.2 write each move as a plain sentence: Level 3

**Why.** `sentenceShape` (`check.ts` lines 204-215) still names a line that does not end as a sentence, a line under five words, and a "Label: ..." form. The lift adds `labelList` (lines 197-203): a list of short parts joined by commas, slashes, or "and", with no acting word in most parts, and no colon. It also names a line of five or more words that holds fewer than four real words (`thinShapeFlag`, line 214). Those findings, and overlap, come together in `moveReads` (lines 220-234). Overlap is still a shared claim id or `shareMost` on the sentences (line 226). Open shape and open pairs become `next` after the habit and lookalike asks (line 366) and hold the save through `shapeGate` (`save.ts` lines 63-65, 92, 99): 409, nothing stored, until the agent rewrites the move or sends `moves_kept` with a why of four or more real words (`readKept`, lines 44-57). A kept move is stored as a `moves_kept` reading (`routes.ts` lines 47-48, 238) and is asked about again only when its sentence or claims change. One kept entry on either side answers an overlap pair (line 232-233). Unchosen repeats still cannot enter a move (I.B.1 guards). That is L3: each chosen move is a distinct plain sentence, or the agent says why it stands. L4 would need the sentences organized into an account of how the moves work together. The summary is still free text.

**Where in the code.**
- `app/src/voice/check.ts` 197-215: `labelList` and `sentenceShape`.
- `app/src/voice/check.ts` 218-238, 366: `KeptMove`, `moveReads`, `moveAsk`; the ask sits after lookalike and before shorthand.
- `app/src/voice/save.ts` 44-65, 80-99: `readKept`, `shapeGate` on version 1 and on a revision.
- `app/src/voice/invites.ts` 50-53: `listShapeFlag`, `thinShapeFlag`, `shapeAsk`, `overlapAsk`.
- `app/src/voice/routes.ts` 47-48, 196, 210, 238: `keptOf`, passed into `draftCheck` and `planSave`, stored on save.
- test:voice "I.B.2 lift: a move reads as a plain sentence..." (line 440). All five walkthrough "I.B.2 lift (stand-in)" lines pass.

**What moved since run 1.** Run 1 already sat this at L3 on clear cases, but quirk 2e was real: a colon label ("Landing: short last line.") left `next` at Save, and the save stored it. That quirk is gone. Own case 2e now returns `shapeAsk` as `next`, and version 1 returns 409. A label list ("Short endings, plain facts, quiet tone.") and an overlap pair hold the same way. A kept reason of four or more real words stores the move and returns `next` to Save; a thin why ("ok") is refused 400; changing the sentence re-asks. A revision with a label list is also held (2-rev). I stay at L3; the floor is tighter.

**Leftover gray (do not move the level).**
- "Short sentences at the very end." still has no shape flag (2a). It is five words, ends as a sentence, is not a colon label or a list of labels, and has four or more real words. Shape is still surface form.
- 2c still holds: a paraphrase of `land` ("Every piece closes on a brief line of a few words.") written under the fact claim is not named as overlapping, because overlap needs a shared claim or `shareMost` stems.
- 2d is tighter than run 1 in one place: one sentence carrying two chosen repeats still reads, and the audit counts both as included, but if another move also cites one of those claims, `moveReads` names the pair as possibly the same thing even when the sentences are distinct acts. A lone move with two claims and no partner is still clean.

## I.B.3 attach an example from a piece: Level 3

**Why.** Every example must still be the agent's own words, with `points_to` required. `exampleFlags` (`check.ts` lines 251-269) still flags an old habit's passage (exact or near), a piece that is not one of the pattern's instances (`OUTSIDE_FLAG`), and an example carried onto a revised move. The lift adds a wording check on an instance piece: if the quote does not overlap any instance quote of the move's claims, the flag is `NOT_INSTANCE_FLAG` (line 264; `invites.ts` line 55). `holdsSave` is that flag or `OUTSIDE_FLAG` (line 271). On an unqualified flagged example, `next` is `flaggedAsk` (line 358). Version 1 is held (`exampleGate`, `save.ts` lines 58-61, 87-88): 409, nothing stored. A qualifier keeps the flag visible and lets the save through; `next` then moves on. A revision is not save-gated on these flags (the change entry carries the reason); the flag still holds `next`. A passage that holds the instance wording, even with other sentences around it, stays clean. That is L3: each passage is validated as a chosen repeat rather than an incidental feature or an old habit, and a misleading example is replaced or qualified. L4 would need each passage and its explanation synthesized into a model of how the move creates this voice. `points_to` is still a required free-text line.

**Where in the code.**
- `app/src/voice/check.ts` 251-271, 358: `exampleFlags`, `NOT_INSTANCE_FLAG` on wording, `holdsSave`, `flaggedAsk` as `next`.
- `app/src/voice/save.ts` 58-61, 87-88: `exampleGate` on version 1 only.
- `app/src/voice/invites.ts` 47, 55-56: `OUTSIDE_FLAG`, `NOT_INSTANCE_FLAG`, `flaggedAsk`.
- test:voice "I.B.3 lift: an example carries the pattern's instance wording..." (line 495). Both walkthrough "I.B.3 lift (stand-in)" lines pass.

**What moved since run 1.** Run 1's next case 3b now holds. `land` (instances "It held." in t1 and t3) with the example "The kettle boiled at six." from t1 comes back with only `NOT_INSTANCE_FLAG`, `next` is `flaggedAsk`, and version 1 returns 409. Qualifying it keeps the flag and saves version 1. "It held." from t1 and from t3 stays clean, and a longer passage from t1 that holds "It held." stays clean (3a). "It held." from t5 is still `OUTSIDE_FLAG` (3c). A revision that leaves the unqualified kettle example in place saves (3-rev); the check still asks to replace or qualify it. I move this from L2 to L3.

## Observations and notes

- I re-ran run 1's 3b and 2e, plus fresh edges around label lists, thin `moves_kept` why, kept-then-rewritten, overlap answered by one kept entry, paraphrase 2c, two claims on one sentence 2d, and a revision of both a label list and an unqualified kettle example. What moved is named above.
- Habit flags on examples are unchanged: they still appear, and an unqualified flagged example still becomes `next`, but `holdsSave` is only `OUTSIDE_FLAG` or `NOT_INSTANCE_FLAG`. I did not need a new next case at L3.
- A doubled period on `habitFlag` when the habit name already ends in one was noted in run 1 and was not re-litigated here.
- The clone has no `.dev.vars` (none was read or written). `wrangler.jsonc` ships `OPEN_KEYS` false, `HUMAN_AUTH_MODE` neon, and `ACCESS_MODE` jwt, which is what `check:deploy` wants. A first walkthrough against a persist-to Worker started with only `--var OPEN_KEYS:true` passed 315 of 323; the eight misses were the human-sign-in block and "the admin page opens for the keeper (local-dev Access mode)". A second run, still on a fresh persist-to folder, started the Worker with the local-dev values from `app/.dev.vars.example` (`OPEN_KEYS=true`, `HUMAN_AUTH_MODE=local-dev`, `ACCESS_MODE=local-dev`, `ADMIN_EMAIL=emily@example.com`) and passed 323 of 323. All I.B.2 and I.B.3 lift lines already passed in the first of those two runs.
- `npm install` in the clone reported 3 high severity vulnerabilities (82 packages were not restated the same way as the Desktop run 1 install, which had 0). I did not change the lockfile to address them. After the checks, `git checkout -- app/package-lock.json` left the clone clean.

## Checks (from the clone's `app/`, in the order the scope names)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 23 of 23 pass |
| `npm run walkthrough` | **323 of 323 checks passed**, including all five I.B.2 lift lines and both I.B.3 lift lines. Run against a Worker started with `--local --persist-to C:\Users\hellz\AppData\Local\Temp\vw-b-state2 --port 8789` and `VW_URL=http://127.0.0.1:8789`, with the local-dev vars from `.dev.vars.example` as noted above. Port 8789 was used because 8799 was already in use on the machine. The walkthrough finished at 7:41 PM CT. The Worker was stopped after the run. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. |

After the checks I ran `git checkout -- app/package-lock.json` from the clone root.

My own cases are in `locate/02-02-B-relocate-locator1-cases.mjs`, and their output is in `locate/02-02-B-relocate-locator1-cases.out.txt`. The script was run from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone at `./vw-b-relocate/app/src/voice/` (content, sources, check, and save) read-only. It uses the fixture from `app/test/voice.test.ts` lines 20-68. It writes nothing under `app\`.

## Line ranges from the Chair

None needed. Every named file was read in full at `4f0cca4` in the clone. No read was truncated.

## Housekeeping

- The checks ran in order from the clone's `app/`. The walkthrough used a fresh state folder outside the repo, and I stopped the wrangler / workerd tree I started on port 8789. No process I started is still running.
- The clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status` at `4f0cca4` was "nothing to commit, working tree clean".
- The Desktop repo, including its `app\`, was not read and not edited.
- Case scripts stayed outside `app\`.
- Keys, tokens, and `.dev.vars` were not read or printed.
