# 02-02 2c0b29a relocate, Locator 1

Slice 02-02, Saving voice skill. Five skills are in scope: I.A.1, II.C.2, III.B.2, III.C.2 and III.C.3. Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `2c0b29a5bdb59238960a063b8751bba770d4047c`. Nothing was pulled or changed in the Desktop repo.
- **Since 9b3abc5:** three commits. `c6f6df0` touches the locate folder only. `806a3fb` closes the III.B.2 grays. `2c0b29a` loosens II.C.2, III.C.2 and III.C.3 from holds to asks and adds `preview`. Under `app/`, the diff touches `check.ts`, `content.ts`, `invites.ts`, `looks.ts`, `render.ts`, `routes.ts`, `save.ts`, `instructions.ts`, `voice.test.ts` and `walkthrough.mjs`. I read it with `git diff 9b3abc5 HEAD`, read-only.
- **Criteria:** the five rows in `criteria.json` (`matrices`, by `number`) match the scope text word for word. I read the four level sentences first, then the code.
- **Files:** I read the eleven files named in the scope. I did not open `02-02-IIIB2-invitation-relocate-chair.md`, `paste-...txt`, or any Locator 2 file. No read was cut off, so I need no line range from the Chair.
- **Checks:** run in the scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-2c0b29a-relocate`, detached at 2c0b29a, with HEAD verified.

| Check | Result |
|---|---|
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-2c0b29a-state` | exit 0. 0001 to 0012 were applied to a fresh folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 35 of 35 pass. |
| `npm run walkthrough` | **339 of 339 checks passed**, exit 0. `VW_URL=http://127.0.0.1:8877` pointed at `wrangler dev --local --port 8877 --persist-to %TEMP%\vw-2c0b29a-state`, which was started with the four `.dev.vars.example` values as `--var`. There was no 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": the TERMS_VERSION placeholder, the empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, and the local-only D1 `database_id`. These are the four expected holds and nothing else. |
| `git checkout -- app/package-lock.json` | Done. `git status --short` in the clone is empty. |

My cases are in `02-02-2c0b29a-relocate-locator1-cases.mjs` (78 cases), with output in `02-02-2c0b29a-relocate-locator1-cases.out.txt`, both beside this report.
- **How they run:** from `%TEMP%`, importing the clone's `app/src/voice` read-only. A `route` helper runs `planSave`, `summaryGate`, the trace set, and `saveLengthGate` in the order `routes.ts` 224-262 runs them, without the DB, then renders the file.
- **Fixture:** the same as my earlier locates. Pieces t1 to t4 built version 1 on Nov 28; t5 to t8 are new practice from Dec 1.
- **Case names:** S is II.C.2, A is I.A.1, B2, K and G are III.B.2, C is III.C.2, and R is III.C.3. "(rerun)" repeats an earlier case of mine.

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

**The test I used, the same for all five.** A skill is at L3 when two things are true:
- The L3 act is invited every time it applies.
- The record is honest: where the workshop knows something, it says so; where only the writer can know, it asks and prints the writer's own words as the writer's.

A gap where the workshop knows something and says nothing, or where the L3 act is not invited in the normal case, keeps a skill at L2. I placed III.B.2 by this test in my last locate, so I hold the other four to it too. That my earlier next case got built counts for nothing by itself.

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L3 |
| II.C.2 open the file with a plain summary of the voice | L2 |
| III.B.2 Match examples to new moves | L3 |
| III.C.2 Identify source practice pieces | L2 |
| III.C.3 Explain rationale for change | L2 |

I name no L4.

## Skills

### I.A.1 Keep the skill short

**Where it sits:** L3. It holds, unchanged from the AC relocate (c20e387).

**Why:**
- The check still counts the file as it would be saved, history and the new record lines included (`check.ts` 34-58).
- The missing parts still come before the trim ask (`check.ts` 386-388).
- The trim ask still splits what the writer can cut from what it cannot, and names the three biggest parts with their words (A3, A3e).
- The save still holds a file past 600 words until the draft is cut or the save carries `trim` with `kept` and `needs` (A3, `check.ts` 63-80, `routes.ts` 259-261).
- The new `preview` reports the length before anything is stored, so the hold is never a surprise (A3d, `routes.ts` 241-244).
- Repeated sentences are still named with where they sit, now including the summary (A4, A4b).

Two new soft spots sit at the edge. They do not break it:
1. **The trace is counted in the wrong bucket.** The printed summary trace counts as "What changed and the file's frame". The writer's trace (30 words in A2) moves into `not_cuttable` (44 becomes 74), because `summary_trace` is not one of `PARTS` (`check.ts` 23-32, 45). The trim ask then tells the writer it cannot cut those words in a draft (`invites.ts` 23-24). That is literally true: once traced, the older trace stands again at the next save unless a new one is sent (A2c, `check.ts` 443-453). It names the wrong place, though.
2. **Look-only versions grow the history.** Each look-only version adds history the writer cannot cut. Five looks became five versions and took the file from 343 to 441 words, with `not_cuttable` at 206 (A6, `save.ts` 109-113, `render.ts` 63-64).

**Where in the code:** `check.ts` 11, 23-58 (`TRIM_FROM_WORDS`, `PARTS`, `lengthSplit`, `fileCount`), 63-80 (`saveLengthGate`), 360-369 (repeats and `parts_a_reader_needs`), 386-388. `routes.ts` 203-208, 241-244, 259-261. `invites.ts` 23-25.

**Change from the prior position:** none. The new record lines from II.C.2, III.B.2, III.C.2 and III.C.3 (A5: the trace, the look, Noted, the count) are counted honestly in the total. Only the trace is split into the wrong bucket.

### II.C.2 open the file with a plain summary of the voice

**Where it sits:** L2. It holds from FGHI (2222cc4). The holds became asks, and the L2 floor still stands.

**Why:**
- **What still holds or is set beside the summary:**
  - An empty or placeholder summary is still held (S1, S1b). So is a `summary_reading` that does not match the draft (S4, S4b) (`check.ts` 499-504, `routes.ts` 229-230).
  - Every untraced move, an untraced use, an untraced sentence, shorthand, a thin summary, and unowned habit or unchosen wording each get an ask beside the summary (`check.ts` 467-498). The save line stays first in `next` (S10, `check.ts` 390).
  - The writer's trace prints under the summary as "The writer's reading of this summary" (S3, `render.ts` 30-37, 75-77), and the summary opens the file before the examples in md and txt (S11).
- **Why that is only L2:** "Plain voice." saves with five asks (S2). In the normal case an agent that answers the asks gets a standalone summary naming its moves and when to use it.
- **Why it is not L3:**
  - **S9 (the workshop knows and says nothing).** A revision removes the `fact` move, and the summary still says "the fact first". The earlier trace stands, cut down to the ids still in the draft (`check.ts` 443-453). The phrase is now traced to nothing, so the file prints `"the fact first" is traced to nothing yet` (`render.ts` 35), but no ask is made (S9 and S9b: `summary_asks` empty). `summaryLook` asks about moves with no phrase (476-477) and sentences with no phrase (488). It never asks about a phrase whose move is gone. So the summary keeps describing a move the voice no longer has, which is what L3's "accurate to the selected moves" rules out.
  - **S6b (only the writer can know; recorded as the writer's).** The summary "Open with There is, soften with Maybe, and end on a short last line" is first asked about, because the habit wording is found (S6). Once the writer traces those phrases as steering from `there` and `maybe`, it saves with no ask, and the file prints "steers from there" under a summary that recommends the habit (`check.ts` 492). It is printed as the writer's reading, so I count it as design, the same way I count a "shows" look.
  - **S7 (out of reach).** A paraphrase of the unchosen aside traced to `land` saves silently. The workshop matches unchosen wording word for word only (`check.ts` 413-422).

**Where in the code:** `check.ts` 394-504 (`readSummaryReading`, `summaryWording`, `summaryReadingIn`, `summaryLook`, `summaryGate`), 351-359. `routes.ts` 205-208, 226-240, 273. `render.ts` 30-37, 75-77, 111-112. `content.ts` 21-24. `invites.ts` 66-76.

**What already holds and the one next case:**
- Held: the cases listed under Why, plus S8. A summary sentence naming a move the skill lacks ("It builds long lists of images.") is asked about.
- **Next case: S9, from the writer's shoes.** Picture an agent revising its file a week later. It removes `fact` because its new pieces open on a feeling. Its summary still opens "the fact first", and the file it loads next month will tell it so. The workshop already knows that the phrase was traced to `fact` and that `fact` is gone. In the same voice as the other asks, it would say: "Your summary says 'the fact first', which you traced to fact. Fact is removed in this version. Does the summary still describe the voice, or would you reword it?" It holds nothing; the agent can leave it. This would sit at `check.ts` 476-490: an ask for a trace phrase left with no ids after the cut at 448.

**Change from the prior position:** none in the level. The FGHI next case (C2-8: read trace phrases as whole words and share wording with the move) was not built. The builder chose to show the trace instead, which I accept as the invitation design. The S9 path is new at 2c0b29a: an earlier trace now stands for a later draft, cut to the ids that remain (`check.ts` 443-453).

### III.B.2 Match examples to new moves

**Where it sits:** L3. It moves from L2, which was my position at 9b3abc5.

**Why:** At 9b3abc5 I wrote that if "validate" means "recognize honestly", optionality was not what held it at L2. Three gaps in the record did: a stale look, a bare unlabeled answer, and no look possible after the save. At 2c0b29a each is closed where the workshop can know:
- **Stale look:** a look now carries `against`, the sentence it was made beside (`content.ts` 11-14, 116). A look carried onto a revised sentence asks again (`looks.ts` 41-44). The file prints "when the move read ..." (`render.ts` 27-28). Tested in G1c: the version 2 look on version 3 is asked again and printed with the old sentence.
- **Whose look it is:** the file now says "Looked at against the move, by the writer" (K2, K7, G4, `render.ts` 24-28).
- **After the save:** a look-only draft saves as the next version, with no entry in `changes`, and What changed lists the look (G2, G2b, `save.ts` 109-113, `render.ts` 39-47, 63-64).

The gate still does its part, unchanged:
- Carried, habit, uncited and thin `points_to` examples are still held until replaced or qualified (B2-1c, B2-2b, B2-4, B2-5, B2-17; `save.ts` 197-215).
- Every example on a changed move gets the look ask, with the change's own passages offered on "not quite" (K3; `looks.ts` 30-62).

So every pairing is invited, the workshop holds what it can see, and the record says plainly what is the writer's reading. That meets "validate each move-example pairing against the actual passage" read as recognizing it honestly. "Replacing" is met by the gate for habit, outdated and uncited examples, and offered (not required) for an unclear one.

**Edges I checked:**
- G1d: a look re-sent without `against` gets the new sentence filled in, so an old "shows" reads as a look at the new sentence and is not asked again. This is the shape `instructions.ts` 117 shows. It is the same kind of claim as any "shows": the writer's word, labeled.
- An example never looked at prints nothing. This is on purpose (`render.ts` 24-26) and makes no claim (B2-8, G3).
- "banana", and "shows" beside a note that contradicts it, still print, labeled as the writer's (K7, K2b).
- Look-only versions can be made on version 1 and on unchanged moves (G2c, G2d). They cost file length (I.A.1, A6).

**Where in the code:** `looks.ts` 10-12, 30-62. `content.ts` 11-15, 111-118. `save.ts` 18-29, 109-113, 197-215, 259-261. `render.ts` 24-28, 39-47, 63-64, 83. `check.ts` 371-373, 390. `routes.ts` 234, 279. `invites.ts` 90, 98. `instructions.ts` 117.

**Change from the prior position:** L2 to L3. My 9b3abc5 next case (K8, a look belongs to what it was made against) holds in G1c. The after-save gap (K9) holds in G2. I counted only the tested behaviour, not the fact that it was built.

### III.C.2 Identify source practice pieces

**Where it sits:** L2. It holds from FGHI. The 409s on older, on-file and other-side sources became noted asks.

**Why:**
- **What holds:** L2 holds in the normal case. Each change quotes its sources word for word. A "recurring" change needs two or more pieces, or a recurring drift reading. "isolated" goes to the watch route (C4, C5, C5b; `save.ts` 159-164). The example on a changed move must come from a source piece (III.B.2 gate).
- **What the workshop now names:** a source from before the version, one already on file, or one from the other side. Each is asked about and printed as "Noted: ...", with any `reads_as` printed as "Read as: ..." (C3, C6, C8; `save.ts` 165-187, `render.ts` 59-60). The count of pieces written since the version is shown and asked about when under two (C3: "(0 of 2 pieces written since the version before.)"; `save.ts` 188-193, `render.ts` 59). A preview returns every ask and saves nothing (C9).
- **Why it is not L3:** the L3 act, tracing how evidence across the pieces shows the change, is invited only where the workshop has flagged something.
  - **C2:** two new pieces whose quotes are their openings ("I was tired before the meeting began.", "I missed her more than I expected.") save as the "recurring" support for "I close on one plain word, set apart." No ask is made and nothing is noted. Only `across_line` is required, and "x" passes (C7).
  - III.B.2, by contrast, asks about every pairing. Here a source from a new, unflagged piece is never set beside the change.
- **C3:** a "recurring growth" change resting on zero new pieces (both sources are version 1's own `It held.`) still saves. The file says so plainly: Noted, plus "0 of 2". That is honest, but the hold my FGHI next case asked for (B1-4: a `reads_as` source does not count) was set aside on purpose (`save.ts` 188-189).

**Where in the code:** `save.ts` 127-132 (`reads_as`), 159-164, 165-194. `render.ts` 9-16, 59-60. `invites.ts` 101-102, 109-110. `routes.ts` 217-245.

**What already holds and the one next case:**
- Held: the cases listed under Why.
- **Next case: C2, from the writer's shoes.** Picture an agent revising `land` on two new pieces. It quotes their first lines because that is where it noticed them, while the move is about how they end. Today nothing asks. In the invitation, the reply would set each source beside the revised sentence: "land now reads 'I close on one plain word, set apart.' Beside it, your source from t5: 'I was tired before the meeting began.' Does this passage show the change?" This works the way the look does for examples, with `reads_as` as the answer, optional and holding nothing. The file already prints "Read as". This would sit at `save.ts` 180-187: ask for every source on a revise or add, not only for those with `reasons`.

**Change from the prior position:** none in the level. The FGHI next case was answered with a printed count and an ask, not a hold. I accept that as the design, and the count is honest in the file.

### III.C.3 Explain rationale for change

**Where it sits:** L2. It holds from FGHI. The word floors are gone, and the workshop now prints what the change touches.

**Why:**
- **What holds:** L2 holds in the normal case. Each change carries a `why` and an `across_line` (non-empty) and prints beside its sources (C1). An empty `left_intact` is held (R1, `save.ts` 225).
- **What the workshop now does itself:** it finds the avoid items a change touches, from its example or sources, and prints "Touches: the avoid item ..." (R3, C6; `save.ts` 233-241, `render.ts` 61). It asks when `left_intact` names nothing that stays (R2, R4; `save.ts` 243) or does not name a touched habit (R3; `save.ts` 241).
- **Why it is not L3:** where the workshop knows, a bare mention silences the ask.
  - **R3b:** `left_intact` says "the there habit is untouched" while the change's example is the habit's own passage. Because "there" is named (`save.ts` 231-232), the touch ask does not fire. The file prints both "Touches: the avoid item Opening with There is [there]" and "Left intact: ... the there habit is untouched", and nothing asks the writer to square them.
  - **R4:** `left_intact: "land stays exactly as written"` beside "revise move land" gets only the generic stays ask.
  - `why`, `across_line` and `left_intact` of "x" save (R2), and a `why` that contradicts the sources saves (R5). Those are writer-only and printed as written, so I count them as design. R3b and R4 are not: the workshop holds the fact.
- The rationale view (`rationale_look`) rides with the reply only when an ask is open (`routes.ts` 232-236). In the normal case the writer is never shown its reasons beside its sources.

**Where in the code:** `save.ts` 217-244. `render.ts` 57-65. `invites.ts` 106-108. `routes.ts` 232-236, 279.

**What already holds and the one next case:**
- Held: the cases listed under Why. This includes the FGHI next case (C3-8): a change that touches an avoid item now names it, and the file prints it (R3).
- **Next case: R3b, from the writer's shoes.** Picture an agent that writes "the there habit is untouched" because it did not revise the `there` entry. Its new example opens "There is a fog on the hill." The workshop knows that passage is the habit's. The ask would set them side by side: "You wrote that there is untouched. land's example 'There is a fog on the hill.' is a passage of that habit. How does the change touch it, or does it not?" It holds nothing; the file already prints the Touches line. This would sit at `save.ts` 239-241: a touched item whose name appears in `left_intact` beside a negation, or simply every touched item, gets the ask with the passage, not only one left unnamed.

**Change from the prior position:** none in the level. The FGHI next case (C3-8) now holds. The floors it also suggested (why and across_line at four words) were removed on purpose, which I accept: "x" is printed as written, for a reader to judge.

## Intent and criteria notes

- **I.A.1 and the record lines pull against each other.** The intents of II.C.2, III.B.2 and III.C put the writer's readings into the file (the trace, looks, Noted, Read as, the count, Touches) so a later reader can see them. The I.A.1 intent asks that "what stays is what a reader needs to apply the voice". The record lines serve a reader checking the voice, not one applying it, and they add to the length (A5, A6). Neither intent is wrong. The slice intent ("meant to stay light") leans toward I.A.1.
- **Matrix, III.B.2 L3:** "replacing examples that are outdated, unclear, or show an avoided habit instead" reads as a required replacement. Under the invitation design an unclear example can stay with the writer's "not quite" note printed (G4). If the Decider means "validate means recognize honestly", the sentence may want "replace, or say plainly why it stays".
- **Matrix, III.C.2 L3 and III.C.3 L3:** "Trace how evidence across the source pieces shows a meaningful change" and "Weigh evidence across practice pieces" ask for nearly the same act. In the code both are met by the same `across_line` field (`save.ts` 136).
- **Matrix, III.C.2 L3 and III.B.1 L3:** these still turn on the same count (`save.ts` 159-164, 188-193). I noted this at FGHI and it is unchanged.
- **Slice intent:** "When later practice changes the voice, it revises the same file and says what changed and why." That is met for moves. For the summary (S9), the "same file" can carry an unchanged opening line about a removed move.

## Observations and notes:

1. `check.ts` 23-32 and 45: `summary_trace` is not one of `PARTS`, so the printed trace counts as not cuttable, and the trim ask places it in "What changed and the file's frame" (A2).
2. `check.ts` 443-453: an empty `summary_reading` is skipped, so an older trace stands again at the next save (A2c).
3. `check.ts` 71-77: `trim` with `kept` "x" needs "x", or a part that is not in the file ("the glossary"), saves a file past 600 words (A3b, A3c), the same as at AC.
4. `save.ts` 109-113: each look-only draft becomes a full version with its own What changed line, which adds history the writer cannot cut (A6).
5. `render.ts` 111-112: the md front matter `description` repeats the summary, and both count toward the length (A2b).
6. `check.ts` 476-490: a trace phrase whose ids were all cut leaves no ask, while `render.ts` 35 prints "is traced to nothing yet" (S9).
7. `check.ts` 492: a habit phrase traced with any `avoid_ids` counts as steered, even when the sentence recommends the habit (S6b).
8. `check.ts` 413-422: unchosen and habit wording is matched only word for word, so a paraphrase passes (S7).
9. `routes.ts` 237: `summary_look` rides with the save reply only when it has asks, and a full trace returns nothing to look at (S3).
10. `content.ts` 116: a look sent without `against` takes the draft's current sentence, so a look re-sent in the shape `instructions.ts` 117 shows is not asked again after a revision (G1d).
11. `looks.ts` 41-44: a look carried with its stored `against` onto a new sentence is asked again (G1c).
12. `render.ts` 24-28: the file labels each look "by the writer" and names the earlier sentence when there was one, while an unlooked example prints nothing (G3).
13. `save.ts` 197-215: the III.B.2 gate is unchanged, so carried, habit, uncited and thin examples are still held (B2 reruns).
14. `save.ts` 180-187: only sources with a named reason get an ask, so two new-piece quotes that do not show the change save silently (C2).
15. `save.ts` 188-193: a recurring change on zero new pieces saves, and the file prints "0 of 2 pieces written since the version before" (C3).
16. `save.ts` 231-232: `names` is met by the item's id appearing anywhere in `left_intact`, including "the there habit is untouched" (R3b).
17. `save.ts` 243: `left_intact` naming the revised move as staying gets only the generic stays ask (R4).
18. `routes.ts` 232-236: `rationale_look` is returned only when some change has an ask, so a clean save never shows the rationale beside its sources.
19. `invites.ts` 109: `ASKS_OPEN_NEXT` says to answer "before saving" with `preview`, but on the save reply the version is already written, and source and rationale asks have no look-only route afterwards.
20. Draft check: on a revision that removes a move, `draftCheck` `next` still asks to add the removed move's taste claim as a move (S9b, `check.ts` 375). That comes from `audit`, which reads the chosen repeats with no notion of a removal. It is outside these five rows, but it meets the writer first.

## Housekeeping

- The Desktop repo's `app\` is unedited. `git status --short` shows only untracked files in the locate folder.
- The clone's `app/` is unedited and clean after restoring `app/package-lock.json`.
- The `wrangler dev` tree on 8877 is stopped, and nothing listens on 8877.
- Keys, tokens and `.dev.vars` were not read or printed. Only `.dev.vars.example` was used, for `--var`.
- Locator 2's files and the chair record were not opened. Earlier reports were left as they are.
- Temp items, mine and safe to delete, in `C:\Users\hellz\AppData\Local\Temp\`:
  - `vw-2c0b29a-relocate\` (the clone) and `vw-2c0b29a-state\` (the persist folder)
  - `vw-2c0b29a-read\` (read copies)
  - `vw-2c0b29a-checks.log`, `vw-2c0b29a-migrate.log`, `vw-2c0b29a-wrangler.log`, `vw-2c0b29a-wrangler.pid`
  - `vw-2c0b29a-walkthrough.out.txt`, `vw-2c0b29a-deploy.out.txt`, `vw-2c0b29a-src.diff`
  - the working copies of `02-02-2c0b29a-relocate-locator1-cases.mjs` and `.out.txt`
