# 02-02 FGHI relocate, Locator 1

Slice 02-02, Saving voice skill. Nine skills: I.B.3, II.A.2, II.C.2, III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, III.C.3. Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `2222cc411464308f9eb80f6c39195dbfefaf410e` (2222cc4, "02-02 F/G/HI lift after CANDY's F, G, HI locates at 1a4c98b ..."). The Desktop repo was read only and was not changed, pulled or checked out.
- **Scope file:** `02-02-saving-voice-skill\locate\SCOPE-02-02-FGHI-relocate.md`. The 36 level lines and nine labels in the scope match `02-02-saving-voice-skill/criteria.json` at this commit word for word (36 of 36). The scope does not point to the Quilt export, so I did not use the Quilt key.
- **Checks:** run in the scratch clone `%TEMP%\vw-fghi-relocate` (`C:\Users\hellz\AppData\Local\Temp\vw-fghi-relocate`), detached at 2222cc4, on Dec 2, 2026 between 2:14 and 2:17 PM CT. The results are below. The scope's order was kept: typecheck, then test:voice, walkthrough and check:deploy.

| Check | Result |
|---|---|
| `npm install` (fresh clone) | Done. It reported 3 high severity vulnerabilities, which I left alone. |
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-fghi-state` | exit 0. Migrations 0001 to 0012 applied to a fresh state folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 33 of 33 pass. |
| `npm run walkthrough` | **334 of 334 checks passed**, exit 0. It ran against `VW_URL=http://127.0.0.1:8844`, a `wrangler dev --local --port 8844 --persist-to %TEMP%\vw-fghi-state` I started with the `.dev.vars.example` local values passed as `--var` (OPEN_KEYS, ACCESS_MODE, ADMIN_EMAIL, HUMAN_AUTH_MODE). There was no 403 and no 429, and keys_per_day was not reached. It finished at 2:16 PM CT. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": the TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, and the local-only D1 `database_id`. These are the four expected holds. There was no other failure. |
| `git checkout -- app/package-lock.json` (clone root) | Done. Afterwards `git status --short` in the clone is empty. |

My own cases are in `02-02-FGHI-relocate-locator1-cases.mjs`, with 88 cases. Their output is in `02-02-FGHI-relocate-locator1-cases.out.txt`. Both files are beside this report. The script runs from `%TEMP%` and imports the clone's `app/src/voice` read-only. It calls `planSave`, `summaryGate`, `draftCheck`, `exampleFlags`, `checkVoiceReading`, `recurringOn` and `render` in process, as test:voice does.

The fixture is the test fixture's pieces and claims, with dates added:
- t1 to t4 built version 1 on Nov 28.
- Version 1 was saved Nov 28 at 12:00 UTC (`prevAt`).
- t5 to t8 are new practice from Dec 1.
- An `unclear` claim, "a quiet aside", stands in for an unchosen repeat.

Case names marked "(rerun)" repeat a prior report's one next case.

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| I.B.3 attach an example from a piece | L3 |
| II.A.2 Keep skills together | L3 |
| II.C.2 open the file with a plain summary of the voice | L2 |
| III.A.2 Compare current voice | L3 |
| III.A.3 Flag drift and old habits | L3 |
| III.B.1 Revise changed moves only | L2 |
| III.B.2 Match examples to new moves | L2 |
| III.C.2 Identify source practice pieces | L2 |
| III.C.3 Explain rationale for change | L2 |

**Moves since the prior locates:**
- II.C.2 moved from L1 to L2.
- III.A.2 moved from L2 to L3.
- III.A.3 moved from L2 to L3.
- I.B.3 and II.A.2 hold at L3.
- III.B.1, III.B.2, III.C.2 and III.C.3 stay at L2. Each prior one next case now holds, and a nearer edge is still open, named below.

I name no L4. None of the nine meets its own L4 sentence.

## Skills

### I.B.3 attach an example from a piece

**Where it sits:** L3. It holds, unchanged from the B relocate at 4f0cca4.

**Why:** Each example is checked at the wording level for a habit's passage, for being outside the pattern's instances, and for not carrying the instance's wording. A misleading example asks to be replaced or qualified in `next`. In version 1, the instance flags hold the save until the example is swapped or qualified in four real words. The lift adds one thing on revisions: a new-practice example on a changed move skips the instance flags, and the III.B.2 gate checks it against the change's pieces.

**Where in the code:**
- `check.ts` 251-273: `exampleFlags`. The habit flag is at 260. 265 is `newPractice`. 266-268 are the outside and not-instance flags. 270 is the carried flag.
- `check.ts` 275, 277: `qualifierReads` (four real words) and `holdsSave`.
- `check.ts` 365-368: a flagged example leads `next`.
- `save.ts` 57-62, 89-90: `exampleGate` on version 1.

**Cases:**
- B run1 3b (rerun, IB3-1): the kettle passage from t1 is still held (409). Qualified, it saves (IB3-2).
- "It held." from t7 is held as outside (IB3-3).
- New-practice examples on a revised move carry no instance flags (IB3-5).
- Nearest edge, not a drop (IB3-4): a version-1 passage that carries the instance wording and also an old habit's passage is flagged, and `next` asks to replace or qualify it. But version 1 saves (IB3-4c), because `holdsSave` is only the instance flags, while a revision now holds the habit flag (`save.ts` 184).
- Same-day edge (IB3-6): see the notes.

### II.A.2 Keep skills together

**Where it sits:** L3. It holds, unchanged from the IIA relocate at 1a4c98b, with a tighter floor.

**Why:** With two folders on file, `next` leads with the folder ask until a folder reading follows the latest home reading. That reading must either list what sits apart, with `moved` or `problem`, or say in `problem` why the folders stand. The lift closes the IIA gray: a `moved.from` that names no skill on file is refused, and so is a `to` outside the folder read (400, nothing stored).

**Where in the code:**
- `readings.ts` 114-135: the folder reading. 120 is scattered with moved or problem. 123 is the silent split. 126-132 are the move-target checks.
- `routes.ts` 35-40: `folderOpen`.
- `routes.ts` 129, 176, 421: `next`.
- `routes.ts` 403-408: a move updates the skill's folder.

**Cases:**
- The IIA typo gray (rerun, A2-1) is now refused with `moveMatchAsk`.
- A `to` outside the folder is refused (A2-2).
- A silent split is refused (A2-4).
- A problem alone stores (A2-5), and a good move stores (A2-3).
- Windows paths with backslashes and a trailing slash store (A2-8).
- Leftover gray, not a drop:
  - A2-6: three folders on file, two files listed as scattered, only one moved, and no problem. This stores, because 120 asks for one move for any number of scattered files. `folderOpen` then goes quiet with two folders still on file.
  - A2-7: `from` is matched by suffix, so `.../not-voice-dry/SKILL.md` counts as voice-dry.

### II.C.2 open the file with a plain summary of the voice

**Where it sits:** L2. It moved from L1 (F at 1a4c98b).

**Why:** The save now validates the summary before the file is written:
- A summary under six real words, or one that uses shorthand, holds the save.
- A `summary_reading` must trace every move.
- It must have a phrase for when to use the voice.
- Every sentence must trace to a move, a habit or a use.
- Habit or unchosen wording must be steered or owned, with a why of four real words.

So a standalone summary that names the moves and when to use them is required in normal cases (L2).

L3's validation is there in shape, but its boundary does not hold. A trace phrase is matched as a substring of the summary and of each sentence, so the one-letter phrase "a" traces any sentence and can stand in for every move and the use. Nothing reads a move trace against the move's sentence. And habit wording counts as steered whenever its phrase is traced to an avoid id, even when the phrase endorses the habit.

**Where in the code:**
- `routes.ts` 221-225: `summaryGate` at save.
- `check.ts` 387-457: `SUMMARY_WORDS` and `summaryProblems`. 419 and 434 are `includes` substring tests. 429-430 are moves and use. 436-440 is habit and unchosen wording, with steered at 437.
- `check.ts` 443-457: `summaryGate`, including the earlier trace at 454.
- `readings.ts` 152-165: the post-save summary reading.

**What already holds and the one next case:**
- Held: the F next case (rerun). An empty summary, "Plain." and a vague untraced line are all held (C2-1, C2-1b, C2-1c). Unowned unchosen wording is held (C2-4). A partial post-save reading does not carry the next save (C2-6b).
- Gaps:
  - C2-8, C2-8b, C2-8c: one trace `{ "phrase": "a" }` (or "the") naming both moves and `use: true` passes the gate. This includes "I open on the feeling and let the piece trail off over several long lines.", which says the opposite of both moves.
  - C2-2 and C2-5: a vague sentence, or an unchosen repeat in other words, traced to both moves passes.
  - C2-3: "I open with There is" traced to `avoid_ids: ["there"]` passes as steered.
- **Next case: C2-8.** Read each trace phrase as whole words, holding at least a few real words. A move trace should share wording with the move's sentence or examples (`sharedRun` or the `shareMost` stems in `check.ts` 242-248). Then "A quiet way of writing for notes." traced to land and fact is asked back. This would be at `check.ts` 419-434.

### III.A.2 Compare current voice

**Where it sits:** L3, with lower confidence. It moved from L2 (G at 1a4c98b).

**Why:** A compare names every move once and every avoid item once. Where the drift marks a habit's wording in a piece, that piece must be quoted in `appears` or explained in `not_shown`. An absent move whose example wording is marked needs a `why`. A recurring entry counts a piece only when its quote carries the move's or habit's wording or a `shows` line. An overall `recurring` must rest on a recurring entry. So a diagnosis of isolated against recurring is supported by passages from the pieces and the saved skill's moves and habits (L3).

**Where in the code:**
- `readings.ts` 186-236: compare. Absent with marks is at 204-207. Every avoid item is at 211-231. Recurring with `shownPieces` is at 199-203 and 219-223.
- `readings.ts` 291-303: `driftReads` and `shownPieces`.
- `drift.ts` 8-29: the marks.
- `match.ts` 10-31, 48-56: `findIn` and `sharedRun`.

**Cases:**
- The G next case (rerun) is now refused. An empty `avoid` list is refused (A2c-1), and `appears: []` for the habit marked in t7 is refused (A2c-2).
- An altered move read recurring with no move wording and no `shows` is refused (A2c-5). With `shows` it stores (A2c-5b).
- A habit read recurring on its one instance plus an unrelated line is refused (A2c-6).
- Absent with marks and no why is refused (A2c-9).
- Leftover gray. It is the reason for the lower confidence, not a drop:
  - Persists and isolated entries' quotes are not read. `land persists` quoting the habit passage stores (A2c-4), and `there` appears quoting "The room was cold." under isolated stores (A2c-10).
  - An altered move quoted in three pieces can be read isolated (A2c-7).
  - The overall pattern can be isolated while an entry is read recurring (A2c-8).
  - "Isolated variations" across pieces can be a fair reading, so I do not count A2c-7 as a boundary break.

### III.A.3 Flag drift and old habits

**Where it sits:** L3. It moved from L2 (G at 1a4c98b).

**Why:** A recurring flag now counts a piece only where a passage shows the flagged thing. The passage must carry the habit's wording, share wording with the first passage, or have a `shows` line of four real words. Otherwise the flag is refused with `notShownLine` and `ONE_PIECE_FLAG`, and nothing is stored. One occurrence plus an unrelated line stays one piece, which is the clause L3 names: "without treating one occurrence as a trend". A missing move, which has no wording, always needs a `shows` line to recur.

**Where in the code:**
- `readings.ts` 237-262: flag. The two-piece rule is at 251-252, and the shown-pieces rule is at 253-261.
- `readings.ts` 281-288: `recurringOn`.
- `invites.ts` 74-75: `notShownLine` and `ONE_PIECE_FLAG`.

**Cases:**
- The G next case (rerun, A3-1) is now refused, naming the passage.
- With a real `shows` line it stores, and `recurringOn("there")` is true (A3-2, A3-2b).
- A missing move with no `shows` is refused (A3-6).
- A passage outside the drift is refused (A3-7).
- Leftover gray:
  - `trend: "one piece"` with passages from three pieces stores (A3-4, an under-call).
  - A `returning habit` flagged on a move's own example "It held." stores as one piece (A3-5). Classification is not read on one-piece flags.
  - A filler `shows` ("this shows the habit too") counts a piece (A3-3). See the note on the four-word floor.

### III.B.1 Revise changed moves only

**Where it sits:** L2. It holds. The HI next case now holds.

**Why:**
- Unlisted and stray changes are refused.
- An add, revise or remove on one piece, or `across: isolated`, gets the one-piece ask with the watch route.
- A watched removal keeps the item.
- Sources older than the version, sources already on file, and sources from the other side are named back.

That makes L2 reliable. L3's "sustained change rather than a one-off" does not hold at its edge. The two-piece count takes every source's piece, including a source cleared only by `reads_as`. So one new piece plus a version-1 passage read as "the contrast" saves as recurring. A revision resting only on version 1's own two instances, each with `reads_as`, also saves.

**Where in the code:**
- `save.ts` 126-136: unlisted and stray.
- `save.ts` 138-149: the one-piece ask, removals included. The count is at 145.
- `save.ts` 150-171: the source checks. 163 skips a source with `reads_as`.
- `save.ts` 213-224: watch.

**What already holds and the one next case:**
- Held:
  - The HI next case (rerun). Removing `fact` or the habit item `maybe` on one piece gets the ask (B1-1, B1-1b, B1-1c), and a removal on two new pieces saves (B1-1d).
  - A watched removal writes no version and keeps `fact` (B1-W).
  - HI B1-2 (rerun): sources that are the version-1 instances are named back.
  - A recurring drift reading backs a one-piece revise (B1-5), but not an `isolated` one (B1-5b).
- Gap:
  - B1-4: land is revised "recurring" on t5 plus t1 "It held." with `reads_as` "the old two-word close, kept as the contrast". It saves version 2.
  - B1-4b: removing `fact` the same way saves.
  - C-2s-3: both sources are the version-1 instances, each with `reads_as` "this shows the change". It saves.
- **Next case: B1-4.** Count toward "two or more pieces" only sources that are not named back, meaning from a piece written since the version and not already on file. A `reads_as` source then stands as context, not as a second piece. This would be at `save.ts` 145, using the same `older` and `own` tests as 153-166.

### III.B.2 Match examples to new moves

**Where it sits:** L2. It holds. The HI next case now holds.

**Why:** On a revision, an example on a revised or added move is now held (409, nothing saved) in each of these cases, unless it is swapped or qualified in four real words:
- it is carried over unchanged,
- it shows a habit's passage,
- it is not from a piece the change cites,
- its `points_to` is under two real words.

A faithful new example from a cited piece needs no qualifier. That is L2: each changed move is paired with a faithful, specific example.

L3 asks to validate the pairing against the actual passage. The check is at the piece level only, so a passage in a cited piece that does not show the revised move saves. This is the same gap I.B.3 had before 4f0cca4: instance piece, not instance wording.

**Where in the code:**
- `save.ts` 173-191: the revision example gate. 183 is carried. 184 is the habit and carried flags. 185 is `NOT_SOURCE_FLAG`, at the piece level. 187-188 is `points_to`.
- `check.ts` 263-268: `newPractice`.
- `invites.ts` 77-78.

**What already holds and the one next case:**
- Held:
  - The HI next case (rerun). Carried (B2-1c), habit passage (B2-2b), uncited piece (B2-4) and `points_to: "ok"` (B2-5) are all held.
  - A faithful "Done." from cited t5 and t6 saves without a qualifier (B2-3/B2-6).
  - An added move with a cited example saves (B2-10).
- Gap: B2-8. "I was tired before the meeting began." (t5, cited) as the example for "I close on one plain word, set apart." saves version 2. Its `points_to` says it shows the one-word close.
- **Next case: B2-8.** Compare the example's wording with the change's source passages (`overlaps` or `sharedRun`), the way `exampleFlags` compares a version-1 example with the instance wording (`check.ts` 268). Hold an example that shares no wording with any source passage until it is swapped or qualified. This would be at `save.ts` 185.

### III.C.2 Identify source practice pieces

**Where it sits:** L2. It holds. The HI next case now holds.

**Why:**
- Each source is named by date, style and opening, with an exact quote, and printed under its change.
- A source from before the version, one already on file for the item, or one from the other side (a habit's passage for a move) is named back. It stays named back until it is swapped or answered with `reads_as` of four real words. The `reads_as` is printed in the file.
- Examples must come from the cited pieces (III.B.2).

That is L2. L3's "distinguishing a recurring shift from an isolated example" is not met. A `reads_as` answer lets an old or on-file passage count as one of the recurring pieces (B1-4, C-2s-3). The file then prints "Read as: this shows the change" under a version-1 passage.

**Where in the code:**
- `save.ts` 113-118: `reads_as`.
- `save.ts` 150-171: the source checks. 153 is `older`, with `prevAt` from `routes.ts` 218. 163 skips a source with `reads_as`.
- `render.ts` 31: "Read as".
- `content.ts` 30, 43-51: `pieceName` and `ref`.

**What already holds and the one next case:**
- Held:
  - The HI next case (rerun). The version-1 instances (B1-2) are named back as older and on file. The habit's version-1 passages (C-2s-1) are named back as older and as the habit's passage. A new-piece habit passage (C-2s-2) is named back as the habit's passage.
  - Source lines print with piece and date (C-1).
- Gap: C-2s-3. Both sources are the version-1 instances t1 and t3, each with `reads_as` "this shows the change", and the change is "recurring". It saves. The file reads `Source: "It held." (the piece of 2026-11-28 ...). Read as: this shows the change` (C-2s-3b).
- **Next case: the same as III.B.1's, C-2s-3 or B1-4.** A source that was named back and answered with `reads_as` stays in the file as context, but does not count as one of the pieces that show the change. A "recurring" change then needs two pieces written since the version (`save.ts` 145 and 163).

### III.C.3 Explain rationale for change

**Where it sits:** L2. It holds. The HI next case now holds.

**Why:**
- `why` and `across_line` must hold two real words.
- `left_intact` must hold four real words and name an unchanged move or avoid item, so the HI cases "x" and "fine" are refused.
- Each change links its sources and an across line to the move.

That is L2. L3 asks the rationale to weigh evidence across pieces and to justify "including any avoided habits affected". "It changed", "two pieces" and "fact stays the same" save. A change whose new example shows the There-is habit saves with a `left_intact` that names only `fact`. And kind `old habit` is stored without naming any avoid item.

**Where in the code:**
- `save.ts` 193-211: the rationale floor. 199-200 is the two-word floor, and 202-209 is `left_intact` names.
- `check.ts` 86-87: `CLEAR_PAIR_WORDS` and `CLEAR_LINE_WORDS`.
- `save.ts` 110, 122: `kind`.
- `render.ts` 28-33: the What changed lines.

**What already holds and the one next case:**
- Held:
  - The HI next case (rerun). "x" in all three fields is refused (C3-1), and `left_intact: "fine"` is refused (C3-2).
  - A `left_intact` naming no unchanged move or avoid item is refused (C3-6).
- Gap:
  - C3-8: land's new example is the There-is passage (t7), qualified, and `left_intact` is "fact stays the same". It saves.
  - C3-3: `why` "it changed" and `across_line` "two pieces" save.
  - C3-4: kind `old habit` with no avoid item named saves.
- **Next case: C3-8.** When a change touches an avoid item, the rationale names that item and how. This covers an example or source that carries a habit's wording (qualified or read as), kind `old habit` or `drift`, or a change to an avoid entry. This would be at `save.ts` 202-209, where `stays.some(names)` is met today by any one kept move. Raising `why` and `across_line` to the pair floor (four real words) would answer C3-3.

## Observations and notes:

1. `check.ts` 419 and 434 match summary trace phrases with `includes`, so a one-letter phrase "a" traces every sentence that holds the letter a (C2-8, C2-8b, C2-8c).
2. `check.ts` 437 counts habit wording in the summary as steered whenever its phrase is traced to any avoid id, even when the phrase recommends the habit (C2-3).
3. `check.ts` 429 accepts a move as named when a trace lists its id, without reading the phrase against the move's sentence (C2-2, C2-5).
4. `save.ts` 145 counts every source's piece toward "two or more pieces", including a source that 163 cleared only by `reads_as` (B1-4, B1-4b, C-2s-3).
5. `render.ts` 31 prints a filler `reads_as` beside a version-1 passage as `Read as: this shows the change` (C-2s-3b).
6. `save.ts` 185 checks a revision example's piece, not its passage, against the change's sources (B2-8).
7. `check.ts` 265 compares dates only (`created_at.slice(0, 10) >= prev.revised_on`), so a piece written earlier on the day version 1 was saved counts as new practice and skips the instance flags (IB3-6). In IB3-6b that example then saves when the piece is cited with `reads_as`. `save.ts` 153 uses the `prevAt` timestamp, so the two checks use different clocks.
8. `save.ts` 60 with `check.ts` 277 lets version 1 save with an unqualified example that shows a habit's passage (IB3-4c), while `save.ts` 184 holds the same flag on a revision.
9. `save.ts` 184 and 186 clear a habit-passage example with any qualifier of four real words, such as "this one is fine here" (B2-7). `readings.ts` 298 counts a piece on a `shows` line of four real words, such as "this shows the habit too" (A3-3, A2c-5c). `save.ts` 163 clears a source on `reads_as` the same way. The four-real-word floor is the one substance test in these rows, and placeholder filtering (`check.ts` 82-83) is the only thing it reads.
10. `save.ts` 199-200 sets the `why` and `across_line` floor at two real words, so "it changed" and "two pieces" pass (C3-3).
11. `save.ts` 28 and 100 let a revision that rewrites only summary and use_when save version 2 with no `changes` entry (B1-8). The same holds alongside a move revise (B1-8b). Only `summaryGate` (`routes.ts` 223) reads a changed summary.
12. `readings.ts` 195-197 and 217-218 do not read persists or isolated quotes against the move or habit, so `land persists` on the There-is passage stores (A2c-4), and so does `there` appearing as "The room was cold." (A2c-10).
13. `readings.ts` 232-234 store an overall `isolated` beside a recurring entry (A2c-8), and an isolated entry quoted in three pieces (A2c-7).
14. `readings.ts` 250-252 store `trend: "one piece"` with passages from three pieces (A3-4), and a `returning habit` flag on a move's own example (A3-5).
15. `readings.ts` 120 accepts one move for any number of scattered files (A2-6). `routes.ts` 35-40 then stop the folder ask, though two folders are still on file.
16. `readings.ts` 130 and `routes.ts` 406 match `moved.from` by suffix, so `.../not-voice-dry/SKILL.md` moves voice-dry (A2-7).
17. `walkthrough.mjs` 1136 still labels another slice's evolution reading "III.B.1 (stand-in)". This slice's III.B.1 checks are at 1337-1346.
18. Matrix: the III.A.2 L3 and III.A.3 L3 sentences still ask for the same act, telling isolated from recurring with evidence across pieces. One rule meets both (`readings.ts` 291-303), so the two ship lines may not separate the skills.
19. Matrix: the III.B.1 L3 ("sustained change rather than a one-off variation") and III.C.2 L3 ("distinguishing a recurring shift from an isolated example") sentences turn on the same count (`save.ts` 145-148). One next case answers both.
20. Matrix: III.C.2 L2 ("connect each move to a specific example in its source piece") overlaps III.B.2 L3 ("Use examples from the source practice pieces"). `save.ts` 185 earns credit in both rows.
21. Matrix, a reading note: II.C.2 L3 "avoid implying any unchosen ones" can mean unchosen claims (taste or default not chosen) or any repeat the agent never named. The workshop can only read the first, by wording (`check.ts` 403-412), so C2-5 ("end every piece with a question") is out of its sight. I read the sentence as written.
22. While I worked, Locator 2's FGHI files appeared in the locate folder (`git status`). I did not open them.

## Line ranges from the Chair

None needed. Every named file was read in full at 2222cc4 in the clone, paging where a read was long, and no read stayed cut off.

## Housekeeping

- The Desktop repo's `app\` is unedited, and the repo was not pulled or checked out. `git status --short` there shows only untracked files in the locate folder.
- The scratch clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status --short` in the clone is empty.
- The `wrangler dev` tree I started on port 8844 is stopped: the cmd parent and its child processes. Nothing listens on 8844, and no process with `vw-fghi` in its command line is left.
- Keys, tokens and `.dev.vars` were not read or printed. Only `app/.dev.vars.example` was read, for the local `--var` values. The Quilt key was not used.
- Temp items outside the repo are mine and safe to delete:
  - `%TEMP%\vw-fghi-relocate` (clone) and `%TEMP%\vw-fghi-state` (persist folder).
  - `vw-fghi-checks.log`, `vw-fghi-wrangler.log`, `vw-fghi-wrangler.pid` and `vw-fghi-walkthrough.out.txt`.
  - `vw-fghi-pack\`, `vw-fghi-pack.zip` and `vw-fghi-src.zip`, which are read copies of the clone's files.
  - `02-02-FGHI-relocate-locator1-cases.mjs` and `.out.txt`, which are working copies of the files beside this report.
