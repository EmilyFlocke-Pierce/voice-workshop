# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02 96c9788 relocate

Newest run on top. This run covers five skills at `96c9788`: I.A.1, II.C.2, III.B.2, III.C.2, and III.C.3.

---

## Run 02-02 96c9788 relocate · Dec 4, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Run | 02-02 96c9788 relocate |
| Commit located | Desktop repo `C:\Users\hellz\Desktop\voice-workshop`, `main` at `96c9788579b5861e3dd796f3e1ca6a3bb56fcca4` (`96c9788`). Both locators confirmed this HEAD. Local, pending push. |
| Range since the last recorded locate | `f1fb735..96c9788`. `6b79e86` is the locate-records commit for the `f1fb735` relocate. `96c9788` is round four: six optional looks (summary pairs, a stale summary look, removal passages, recurring beside “not quite”, a thin why, a stays line beside a revision) and one grouped block per change. |
| Matrix | `02-02-saving-voice-skill/criteria.json`, unchanged in this range. The five rows in the scope match the criteria. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 |
| Locator 2 | Locator 2 |
| Builder | Builder |
| Decider | Decider |
| Scope | I.A.1 Keep the skill short; II.C.2 open the file with a plain summary of the voice; III.B.2 Match examples to new moves; III.C.2 Identify source practice pieces; III.C.3 Explain rationale for change. II.C.2, III.C.2, and III.C.3 are the rows round four was built for. I.A.1 and III.B.2 join, as at `f1fb735`. Every other row carries forward. |
| Prior recorded place | At `f1fb735` (recorded in `6b79e86`, the same as at `2c0b29a`): I.A.1 L3*; II.C.2 L2*; III.B.2 L3*; III.C.2 L2*; III.C.3 L2*. Prior places are not used as evidence. |
| Intent | Confirmed by the builder for `96c9788`. Domain I: the voice is written as a skill a reader can pick up and use. Thread I.A: the file stays short and clear enough to use on its own. Skill I.A.1: the skill stays brief, and what stays is what a reader needs to apply the voice. Domain II: the skill is saved where the agent and the humans it works with can find it. Thread II.C: a human opening the file can see what voice to expect. Skill II.C.2: the file opens with a plain summary of the voice, so a reader knows the voice before the examples, and that summary stays true to the chosen repeats. Domain III: the voice keeps growing, and the file grows with it on purpose. Thread III.B: revise the same file in place, change only what changed, and keep it usable. Skill III.B.2: when a move changes, its example changes too, so someone reading the file sees the voice as it is now. Thread III.C: a revision says what changed, which practice pieces show it, and why. Skill III.C.2: the revision points to the practice pieces that show the change, so a reader can follow the evidence across them. Skill III.C.3: the revision says why these moves changed and why the others stay, including any avoided habits the change touches. Slice: the step in Voice Workshop where the agent writes the voice it chose into a skill file it can load and use in later work. The workshop is meant to stay light. |
| End user’s shoes | The end user here is the agent writing its voice. From that agent’s shoes, each row is a moment it meets its own words again. Picture that agent meeting any next case: a next case invites it to look, and adds no gate. |
| Decider reading | Dec 2, 2026: “validate” means recognize honestly; “weigh” means consider carefully and balance; “trace” means follow something back to where it came from. The “validate” reading is on record for III.B.2. Whether it covers II.C.2 is open. |
| Builder note on the spirit | The builder built to a light shape: an invitation, never a gate. Round four adds no hold. Holds remain only for integrity and empty content. |
| Status | Recorded. I.A.1 L3*; II.C.2 L3*; III.B.2 L3*; III.C.2 L3*; III.C.3 L2*. |

Both locator reports were read in full: `02-02-96c9788-relocate-locator1.md` and `02-02-96c9788-relocate-locator2.md`, with their case scripts and outputs beside them. The chair checked the cited lines at `96c9788` in `check.ts`, `save.ts`, `looks.ts`, `render.ts`, `routes.ts`, `invites.ts`, and `content.ts`, the level sentences in `criteria.json`, and the outputs for the cases each split turns on: Locator 1, N-A12, N-C2l, and N-S9m; Locator 2, R4-S13, R4-C2e, R4-C2f, and R4-C3e. The diff `f1fb735..96c9788` leaves the III.B.2 example look (`looks.ts` 39 on) unchanged.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.A.1 | Keep the skill short | L2 | L3 | No | L3* |
| II.C.2 | open the file with a plain summary of the voice | L3 | L2 | No | L3* |
| III.B.2 | Match examples to new moves | L3 | L3 | Yes | L3* |
| III.C.2 | Identify source practice pieces | L3 | L2 | No | L3* |
| III.C.3 | Explain rationale for change | L2 | L2 | Yes | L2* |

Neither locator names an L4. No decisions-model call.

### Disagreement / arbitration

Each split is framed once, neutrally, and then checked against the code.

| Skill | Disagreement | Arbitration |
|---|---|---|
| I.A.1 | Both find the length gate unchanged: a file past 600 words, counted as it would be saved, holds until the draft is cut or `trim` names what stays and what a reader needs it for (`check.ts` 34–80, `routes.ts` 277–278). Both find the writer’s printed answers in the file that count reads. They split on what that does to the L3 act. Locator 1 measured a normal three-version life that reaches 701 words with 490 the writer cannot cut in a draft (N-A12), and reads those record lines as details that can be removed. Locator 2 reads the gate and the trim ask as the weighing, and names the same question as one the sentence does not settle. | The chair confirmed N-A12 in Locator 1’s output and the ask’s wording (`invites.ts` 23–24). The split turns on how to read L3’s “details that can be removed”: whether the writer’s own record lines are among them. That is a reading of the criteria sentence, so it is kept as a gray for the Decider. On the code, the weighing L3 names is invited each time the file passes the line. Recorded L3*. |
| II.C.2 | Both find the moves side met: a thin or wrong trace is set beside its move on the save that makes it (Locator 1, N-P1; Locator 2, R4-S1, R4-S3), and a carried look comes back when a move it saw is rewritten (Locator 1, N-S9h; Locator 2, R4-S9). They split on the avoid side. Locator 2 found a summary that carries “maybe”, the word its own avoid item names (“Softening with Maybe.”), saves with nothing set beside it (R4-S13). Locator 1 read the avoid side as checked by wording and found no gap in its cases. | The chair confirmed R4-S13 in the output (`"asks": []`) and in the code: the avoid side is checked by whole passages from the habit (`summaryWording`, `check.ts` 415–424), and pairs skip avoid traces on purpose (`check.ts` 492–493). L3 asks to validate against the habits marked for avoidance; it does not say how close a summary may come to a habit’s wording. That is a reading of the sentence, kept as a gray. Recorded L3*. |
| III.C.2 | Both find a removal’s passages now set beside the sentence the item had (Locator 1, N-C2d2; `save.ts` 218–229), and the recurring claim set beside the writer’s answers when every passage is “not quite” (Locator 1, N-C2j; Locator 2, R4-C2c). They split on one “not quite” beside one “shows”. Both ran it (Locator 1, N-C2l; Locator 2, R4-C2e), and both got no recurring question. Locator 1 lists it among the edges without weighing it. Locator 2 reads it as the isolated case L3 names. | The chair confirmed both outputs and the line at `save.ts` 234: the recurring question opens only when every cited passage is “not quite”. In the mixed case the save asks no recurring question. The file it writes prints “Across the pieces (recurring)” and, under it, each source with the writer’s answer: one “not quite”, one “shows” (Locator 1, N-C2l; `render.ts` 80–82). The two cases the `f1fb735` record named are met: a removal’s passages sit beside the sentence the item had, and “recurring” sits beside two “not quite” answers. The mixed case is a neighbor of that second case. L3 asks to trace how evidence across the pieces shows a change, distinguishing a recurring shift from an isolated example. The file sets the recurring line beside the writer’s own answers on each passage, so a reader can follow them. Whether that printed meeting is enough when one of two is “not quite”, or whether the recurring question should open then too, is a reading the sentence does not settle. Kept as a gray. Recorded L3*. |
| III.C.3 | None on level. The locators name different cases for the same L2. | Both cases are kept in the lift notes. Neither is a next task. |
| III.B.2 | None on level. | Recorded as placed. |

### Why, per skill

**I.A.1 Keep the skill short, L3\*.** L3 reads: “Prioritize content so the skill remains brief and independently usable, weighing what readers need to apply the voice against details that can be removed.” The file is still counted as it would be saved, What changed included (`check.ts` 34–58). Past 600 words the save holds until the draft is cut or `trim.kept` names each part that stays with what a reader needs it for (`check.ts` 63–80). The ask sets the words the writer wrote beside the words it cannot cut in a draft, names the biggest parts it can cut, and asks “What does a reader need to use this voice, and what can go?” (`invites.ts` 23–24). The preview reports the length before anything is stored (`routes.ts` 258–262). Round four adds four answer kinds that print in What changed (`render.ts` 56, 79, 81, 84). Locator 1, N-A10: one fully answered revision adds 150 words. N-A12: 316, then 545, then 701 words, and at version 3 the ask reads “211 in the parts you wrote, and 490 in What changed and the file’s frame”. The gate meets that file and asks the writer to weigh it. Whether the writer’s record lines are among the “details that can be removed” is the gray named below.

**II.C.2 open the file with a plain summary of the voice, L3\*.** L3 reads: “Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.” On the save where a trace is made, a phrase that shares no content word with the move it is traced to is set beside that move, and “names it”, or “not quite” with a note, closes it (`check.ts` 470–497). “A” traced to every move now meets each move on the first save (Locator 2, R4-S1). A look stores the moves it was made beside (`looks.ts` 18–31). When one of them is rewritten or removed, the look is asked again, and the file names the sentence the writer saw (`looks.ts` 34–37, `check.ts` 545–554, `render.ts` 41–47; Locator 1, N-S9h and N-S9p; Locator 2, R4-S9). Wording from a habit’s passages or from an unchosen repeat is still set beside the summary unless the trace steers from it or owns it (`check.ts` 510–515). Read as the Decider read “validate” for III.B.2, recognizing honestly, the summary is set beside the chosen moves and the avoided habits, and the file says what the writer saw. The avoid side is read at the level of a habit’s passages, not a single word from its name (R4-S13). That is kept as a gray.

**III.B.2 Match examples to new moves, L3\*.** The example look is unchanged in this range. On a revision, each example on a changed move is set beside the move and the old example, and the writer is asked whether the passage shows the move as it is now. The earlier holds stand: a carried, habit, uncited, or thin example holds until it is swapped or qualified (Locator 2, B2 reruns; Locator 1, B2 reruns). Both locators place it at L3. The raw note stays a gray.

**III.C.2 Identify source practice pieces, L3\*.** L3 reads: “Trace how evidence across the source pieces shows a meaningful change in the voice, distinguishing a recurring shift from an isolated example.” Each cited passage is set beside the sentence it is cited for, now including a removal, beside the sentence the item had in the last version (`save.ts` 218–229; Locator 1, N-C2d2 and N-C2i). When every cited passage is answered “not quite” on a recurring change, the claim is set beside those answers, and the writer’s answer prints under the across line (`save.ts` 231–236, `render.ts` 81; Locator 2, R4-C2c and R4-C2f). The count of pieces written since the version is printed (`save.ts` 243–248). A recurring change needs two or more pieces (`save.ts` 185). With two pieces answered one “shows” and one “not quite” with a note, the save asks no recurring question (`save.ts` 234). The file prints “Across the pieces (recurring)” and, under it, each source with the writer’s answer (Locator 1, N-C2l; Locator 2, R4-C2e; `render.ts` 80–82). From the writing agent’s shoes, it meets its recurring line beside its own two answers when it reads the file. Whether a question should open on that save as well is kept as a gray.

**III.C.3 Explain rationale for change, L2\*.** L3 reads: “Weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected.” A why under two real words is set beside the sentence and the cited passages, and the answer prints under the change (`save.ts` 237–242, `render.ts` 79; Locator 1, N-R6; Locator 2, R4-C3a). A `left_intact` line that names a move this version revises is set beside how the move read and how it reads now (`save.ts` 324–331, `render.ts` 84; Locator 1, N-R4; Locator 2, R4-C3f). The touch look is unchanged. Two places still leave the writer’s own line unmet. The stays line opens only for a revised move (`save.ts` 328), so `left_intact` saying “fact stays as written” beside a removal of `fact`, or “there stays exactly as it is” beside a revision of the avoid item `there`, meets nothing (Locator 1, N-R4c, N-R4d). And `across_line`, the line where the writer says how the pieces together show the change, has no thin-line look: “x” beside a full why saves, and the file prints “Across the pieces (recurring): x” (Locator 2, R4-C3e).

### Lift notes

The L2* row has the cases the locators named. The Decider column is left blank. These are cases, not a next task.

Written from the end user’s shoes. The end user here is the agent writing its voice. Each case is a moment that agent meets its own words again.

| Skill | The case | The decider can close it by deciding |
|---|---|---|
| III.C.3 Explain rationale for change | Picture the agent removing `fact`. It writes `left_intact` from the version it remembers: “fact stays as written; land, there and maybe hold.” The file will say both that `fact` was removed and that it stays. Nothing sets the line beside the removal (Locator 1, N-R4c; the same for a revised avoid item, N-R4d). The other case: the agent writes a full why, then `across_line` “x”. When it meets the revision again, it is asked about its why, and not about the line that says how the pieces together show the change (Locator 2, R4-C3e). | |

### Observations and notes

Sorted by the Locating Chair. These are gray areas. They do not move a recorded level.

1. I.A.1, the writer’s record lines. L3 asks to weigh “what readers need to apply the voice against details that can be removed.” Round four prints four more answer kinds in What changed, and they count toward the 600-word line (the builder keeps this on purpose, with the preview reporting the length). Locator 1, N-A12: by version 3, 490 of 701 words are lines the writer cannot cut in a draft, and the parts the ask names to cut are the moves and the habits. From the agent’s shoes, it answered every look in good faith and is then asked what of its voice can go. Whether those record lines are among the details that can be removed is open for the Decider. Locator 1 and Locator 2 each name this as a reading the sentence does not settle.

2. I.A.1, what the ask counts as not cuttable. The summary trace and the summary look are draft fields, and they are not among the parts the length split measures (`check.ts` 23–32), so they count as “cannot cut in a draft” (Locator 1, F-A9). With a summary look present, removing a move to measure it makes the look line quote the move instead, so the move reads smaller than it is (Locator 1, F-A8; `check.ts` 40 with `render.ts` 41–47). The f1fb735 record named the first part.

3. II.C.2, the avoid side. A summary that carries an avoid item’s own name-word passes when the word is not a whole passage from the habit: “a short last line, maybe” beside the avoid item “Softening with Maybe.” (Locator 2, R4-S13; `check.ts` 415–424, 492–493). L3 names “the habits marked for avoidance” and does not say how close a summary may come to a habit’s wording. Open for the Decider.

4. II.C.2, “validate”. This place reads “validate” as the Decider read it for III.B.2: recognize honestly. Whether that reading covers II.C.2 is still open.

5. II.C.2, a re-look in the same words. The workshop cannot tell a re-look in the same words from a carried look. The answer stays tied to the moves first seen, the look is asked again, and the file says “when land read” the old sentence (Locator 1, N-S9m; `looks.ts` 26–30). The record says less than the writer did, not more.

6. II.C.2, two meetings with one phrase. After a move is rewritten, the same phrase can come back as the phrase look and as a pair in one reply (Locator 1, N-S9h). An unanswered pair is asked on every save while it stays open, including one where its move did not change (Locator 1, N-P4; `check.ts` 490–497, `routes.ts` 246), while the instructions say “on the first save”.

7. III.C.2, one “not quite” of two under a recurring claim. The recurring question opens only when every cited passage is “not quite” (`save.ts` 234). When one of two is “not quite” and one is “shows”, no recurring question opens (Locator 1, N-C2l; Locator 2, R4-C2e). The file prints “Across the pieces (recurring)” and, under it, each source with the writer’s answer (`render.ts` 80–82). Locator 2 reads this as the isolated case L3 names. Locator 1 lists it among the edges without weighing it. L3 does not say whether the printed answers beside the recurring line are the meeting, or whether the recurring question should open when the writer’s own “not quite” answers leave fewer than two pieces showing. Open for the Decider.

8. III.C.2, the label beside the writer’s answer. When the writer answers the recurring look “isolated”, the file prints “Across the pieces (recurring)” and, under it, “by the writer: isolated” (Locator 2, R4-C2f; `render.ts` 80–81). Both lines are labeled. L3 does not say whether the label follows the writer’s reading or whether printing both is enough. Open for the Decider.

9. III.C.2, the passages question. It opens on every save where a cited source has no answer yet, now as one line in the change block rather than one ask per source (`save.ts` 224–229). Locator 2 counted a clean one-move revision with sources unanswered at three asks, and two once the sources are answered (R4-N2, R4-N1). A removal’s source answer prints as “Looked at against the move”, though its question asked whether the passage shows why the move goes (Locator 1, N-C2i; `render.ts` 82).

10. III.C.3, asks with nothing changed under the writer’s line. The stays line opens when `left_intact` already describes the revision in the new sentence’s words (Locator 1, N-R4e). Removing an avoid item asks how the change touches that same item (Locator 1, N-C2m; `save.ts` 292). An id that is an ordinary word brings the stays line by chance (Locator 2, R4-C3g). The builder keeps the last one named.

11. III.B.2, a raw note. The example look’s note is read with `trim()`, not flattened (`content.ts` 131–135), so a note with a line break and a heading mark opens a heading in the file (Locator 1, F-N1; Locator 2, I22). The round-three and round-four answers are flattened (`content.ts` 76–86). The builder keeps this gray.

12. Locator 2’s next cases open “only when something is off”, with thresholds Locator 2 names as its own guesses. As at `f1fb735`, the chair leaves those in Locator 2’s report and does not record them as the meaning of “off”.

13. Test label. `voice.test.ts` 1071 files the recurring look under III.B.1. The builder’s to-be-done list files it under III.C.2 (Locator 1).

14. Checks, as both locators report them: typecheck clean; `test:voice` 45 of 45; walkthrough 346 of 346 on a fresh state folder; `check:deploy` exit 1 on the four expected holds (the TERMS_VERSION placeholder, the empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, the local-only D1 `database_id`). Both restored `app/package-lock.json`. The chair did not rerun them.

### Chair take

At `96c9788`, I.A.1, II.C.2, III.B.2, and III.C.2 sit at L3*. III.C.3 sits at L2*. The locators agree on III.B.2 and III.C.3 and split on the other three.

Round four adds six optional looks and gathers the asks for one change into one block. Each look sets the writing agent’s own words beside the thing they are about, holds nothing, and lets the agent answer or move on. The cases the `f1fb735` record named are in the work: a thin trace meets its move on the first save, a carried “still describes” comes back when a move it saw is rewritten, a removal’s passages sit beside the sentence the move had, “recurring” sits beside two “not quite” answers, a why of “x” sits beside the move and its passages, and a `left_intact` that says a revised move stays sits beside the revision.

From the end user’s shoes, the agent still meets places where its own words are not set beside each other. A `left_intact` that says a removed move or a revised avoid item stays. An across line of “x”. Those are the cases on the L2* row. Both locators’ cases are kept.

The record lines that grow I.A.1’s file, the avoid item’s name-word in a summary, one “not quite” of two under a recurring claim, and the label beside the writer’s “isolated” are each a reading of a criteria sentence. They are recorded as grays for the Decider.

### Full 02-02 grid, at `96c9788`

Rows not in this relocate carry forward at their recorded place and were not rechecked.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | This relocate. Stays L3*. The save holds a file past 600 words and asks the writer to weigh it. Whether the printed answers are details that can be removed is open. |
| I.A.2 State when to use it | L3* | Carries forward. Not in this relocate. |
| I.A.3 Check standalone usability | L3* | Carries forward. Not in this relocate. |
| I.B.1 pick chosen repeats only | L3* | Carries forward. Not in this relocate. |
| I.B.2 write each move as a plain sentence | L3* | Carries forward. Not in this relocate. |
| I.B.3 attach an example from a piece | L3* | Carries forward. Not in this relocate. |
| I.C.1 identify old habits to exclude | L3* | Carries forward. Not in this relocate. |
| I.C.2 list voice pitfalls to steer away from | L3* | Carries forward. Not in this relocate. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Carries forward. Not in this relocate. |
| II.A.1 Choose persistent directory | L3* | Carries forward. Not in this relocate. |
| II.A.2 Keep skills together | L3* | Carries forward. Not in this relocate. |
| II.A.3 Verify path survives sessions | L3* | Carries forward. Not in this relocate. |
| II.B.1 Set file naming convention | L3* | Carries forward. Not in this relocate. |
| II.B.2 Choose file format | L3* | Carries forward. Not in this relocate. |
| II.B.3 Add revision metadata | L3* | Carries forward. Not in this relocate. |
| II.C.1 tell the humans where the file is | L3* | Carries forward. Not in this relocate. |
| II.C.2 open the file with a plain summary of the voice | L3* | This relocate. L2* to L3*. A thin trace meets its move on the first save, and a carried look comes back when a move it saw changes. An avoid item’s name-word in the summary is a gray. |
| II.C.3 point to it from where the humans already look | L3* | Carries forward. Not in this relocate. |
| III.A.1 Open saved voice skill | L3* | Carries forward. Not in this relocate. |
| III.A.2 Compare current voice | L3* | Carries forward. Not in this relocate. |
| III.A.3 Flag drift and old habits | L3* | Carries forward. Not in this relocate. |
| III.B.1 Revise changed moves only | L3* | Carries forward. Not in this relocate. |
| III.B.2 Match examples to new moves | L3* | This relocate. Stays L3*. Its own example look is unchanged. |
| III.B.3 Save in place | L3* | Carries forward. Not in this relocate. |
| III.C.1 Document what changed | L3* | Carries forward. Not in this relocate. |
| III.C.2 Identify source practice pieces | L3* | This relocate. L2* to L3*. A removal’s passages and an all-“not quite” recurring claim are met. In the mixed case, the file prints the recurring line with each source’s answer under it. Whether a question should open then too is a gray. |
| III.C.3 Explain rationale for change | L2* | This relocate. Stays L2*. A thin why and a stays line beside a revised move are met. A removed move or avoid item named as staying, and a thin across line, are not. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-96c9788-relocate-chair.md`.
