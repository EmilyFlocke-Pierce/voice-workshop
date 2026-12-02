# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-FGHI relocate

Newest run on top. Each run is one domain of at most six skills. This run covers nine skills across three domains, at the Decider’s say.

---

## Run 02-02-FGHI relocate: Domains I, II, III (I.B.3, II.A.2, II.C.2, III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, III.C.3) · Dec 2, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | I (Voice skill authoring), II (Skill file saving), III (Voice skill revision), the nine rows named above |
| Run | 02-02-FGHI relocate |
| Commit located | GitHub `main` at `2222cc411464308f9eb80f6c39195dbfefaf410e` (`2222cc4`; parent `65a8e55`). This is the F, G, and HI lift after the `1a4c98b` locates, with the II.A.2 typo fix. Both locators ran at this commit from scratch clones, not from the Desktop copy of `app\`. The Desktop repo was confirmed at `2222cc4` before they started. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `2222cc4` (slice run 15bb1e71, v1, session `1925caee`). Both locators took the sentences from the scope file and confirmed all 36 level lines and nine labels match `criteria.json` word for word, including typographic apostrophes. The scope does not point at the Quilt export, and neither locator fetched it. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | I.B.3 attach an example from a piece, II.A.2 Keep skills together, II.C.2 open the file with a plain summary of the voice, III.A.2 Compare current voice, III.A.3 Flag drift and old habits, III.B.1 Revise changed moves only, III.B.2 Match examples to new moves, III.C.2 Identify source practice pieces, III.C.3 Explain rationale for change. Every other row was out of scope. I.B.3 was added by the chair because `qualifierReads` now needs four real words. |
| Prior place | At `1a4c98b`: II.C.2 L1*; III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, and III.C.3 L2*; II.A.2 L3* with a typo gray; I.B.3 L3* from the B relocate at `4f0cca4`. Prior places are not used as evidence for any row. |
| Status | Final. I.B.3, II.A.2, III.A.2, and III.A.3 L3* by agreement. II.C.2 L2*, III.B.1 L3*, III.B.2 L2*, III.C.2 L2*, and III.C.3 L2* by Jev (all five decisive). |

Both locator reports were read in full from copies on the box, taken from `02-02-saving-voice-skill/locate/`: `02-02-FGHI-relocate-locator1.md` with its `-cases.mjs` and `-cases.out.txt`, and `02-02-FGHI-relocate-locator2.md` with its `-cases.mjs` and `-cases.out.txt`. Locator 1 ran from `C:\Users\hellz\AppData\Local\Temp\vw-fghi-relocate`, with 88 own cases, and ran its checks between 2:14 PM and 2:17 PM CT (America/Chicago) on Dec 2, 2026; its report was saved at 2:29 PM CT. Locator 2 ran from `%TEMP%\vw-fghi-relocate`, and its report was saved at 2:21 PM CT. The Desktop `app\` was left unedited by both, and both restored `app/package-lock.json` in their clones.

The Locating Chair checked every cited file:line range against `app/src/voice/` at `2222cc4` in the box clone `/workspace/voice-workshop-gh` (read-only, clean). The chair also re-ran Locator 1’s 88-case script on the box against that clone, with only the import path pointed at the box clone and nothing written under `app/`. The output matched Locator 1’s own `.out.txt` line for line (1606 lines, no difference). So every executed claim below, including the ones Locator 2 did not run, is confirmed from the code and from a second run.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 33 of 33 (25 at `1a4c98b`); walkthrough **334 of 334** (325 at `1a4c98b`) against a fresh `--persist-to` state folder with local-dev vars from `.dev.vars.example` and public fixtures; check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1 used port 8844 and Locator 2 used port 8788.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.B.3 | attach an example from a piece | L3 | L3 | Yes | L3* |
| II.A.2 | Keep skills together | L3 | L3 | Yes | L3* |
| II.C.2 | open the file with a plain summary of the voice | L2 | L3 | No | L2* |
| III.A.2 | Compare current voice | L3 | L3 | Yes (Locator 1 with lower confidence) | L3* |
| III.A.3 | Flag drift and old habits | L3 | L3 | Yes | L3* |
| III.B.1 | Revise changed moves only | L2 | L3 | No | L3* |
| III.B.2 | Match examples to new moves | L2 | L3 | No | L2* |
| III.C.2 | Identify source practice pieces | L2 | L3 | No | L2* |
| III.C.3 | Explain rationale for change | L2 | L3 | No | L2* |

Neither locator names an L4 for any row.

Why, per skill. Each row is held to 02-02’s own code at `2222cc4` and its own level sentence. Prior recorded levels are not used as evidence.

- **I.B.3, L3*.** `exampleFlags` (`check.ts` 251–273) still flags a habit’s passage (260), an example outside the pattern’s instances (266), and one that is not an instance or carries no instance wording (268). Version 1 waits on the flags at save through `exampleGate` (`save.ts` 57–62, 89–90). The lift makes `qualifierReads` need four real words (`check.ts` 275), so a three-word qualifier no longer clears the example. A new-practice example on a changed move skips the instance flags (265) and is checked at save against the change’s pieces. Both locators place it at L3; the kettle-passage and “It held.” cases still hold (409), and the qualified example saves.
- **II.A.2, L3*.** With two folders on file, `next` leads with the folder ask until a folder reading follows the latest home reading (`routes.ts` 35–40, 129, 176, 421). The lift closes the typo gray: a `moved.from` that names no skill on file, or a `to` outside the folder read, is refused with `moveMatchAsk` or `moveToAsk` (400, nothing stored; `readings.ts` 126–132, `invites.ts` 68–69). A silent split is still refused. Both locators place it at L3.
- **II.C.2, L2\*.** The save now validates the summary before the file is written (`routes.ts` 220–224, `summaryGate` at `check.ts` 443–457). A summary under six real words or with shorthand holds the save; the `summary_reading` must trace every move, a phrase for when to use the voice, and every sentence; habit and unchosen wording must be steered or owned with a four-word why; a stale earlier trace does not carry a draft that no longer fits. That clears L2’s “standalone summary that names the chosen voice moves and when to use them.” Where the two locators split is how the trace is read. A trace phrase is tested with plain text containment against the summary and against each sentence (`check.ts` 419, 434), and a trace that lists a move id counts the move as named without reading the phrase against the move’s sentence (429). The chair confirmed in code and in a second run that a one-letter phrase “a” (or “the”), named for both moves and for the use, passes a six-word summary that names neither move, and passes one that says the opposite of both moves (cases C2-8, C2-8b, C2-8c). A trace to an avoid item also counts habit wording as steered when the sentence endorses the habit (437; C2-3). Locator 2 did not run these cases. Jev placed it at L2 (decisive).
- **III.A.2, L3*.** A compare names every move once and every avoid item once (`readings.ts` 210, 231). Where the drift marks a habit’s wording in a piece, that piece is quoted in `appears` or explained in `not_shown` in four real words (226–227). An absent move with marked wording needs a four-word `why` (204–207). A recurring entry counts a piece only where the quote carries the move’s or habit’s wording or a `shows` line of four real words (199–203, 219–223, `shownPieces` at 296–302), and an overall `recurring` must rest on a recurring entry (234). That is L3’s “isolated variations or recurring patterns, with evidence from the pieces and the saved skill.” Both locators place it at L3. Locator 1’s lower confidence rests on gray the chair confirmed: persists and isolated entries’ quotes are not read against the move or habit (195, 197, 217–218; A2c-4, A2c-10), and an overall `isolated` can sit beside a recurring entry (232–234; A2c-8).
- **III.A.3, L3*.** A recurring flag needs passages from two or more pieces, and a second passage counts only where it shows the flagged thing: it carries the habit’s wording, shares wording with the first passage, or has a `shows` line of four real words (`readings.ts` 253–261). A decoy second line is refused with `notShownLine` plus `ONE_PIECE_FLAG`, and nothing is stored (`invites.ts` 74–75). That matches “without treating one occurrence as a trend.” Both locators place it at L3. Leftover gray: `trend: "one piece"` with passages from three pieces stores (A3-4), and a filler `shows` of four words counts a piece (A3-3).
- **III.B.1, L3\*.** Unlisted and stray changes are refused (`save.ts` 126–136). An add, revise, or remove on fewer than two pieces, or with `across` isolated, gets the one-piece ask with the watch route (138–149); a watched removal keeps the item and writes no version (213–224). Sources from older pieces, already on file, or from the other side are named back (150–171). The two-piece count at 145 takes the piece of every source, including one cleared only by `reads_as` at 163: one new piece plus a version-1 passage with a `reads_as` saves as recurring, and a revision resting on version 1’s own two instances, each with a `reads_as`, saves (B1-4, B1-4b, C-2s-3; confirmed). Jev placed the row at L3 (decisive). The row’s own L3 sentence asks for a diagnosis of sustained against one-off change and revising only the confirmed moves; one-piece, isolated, and removal changes are all held, which is the gap that held it at L2* at `1a4c98b`. The padded count is the same edge that holds III.C.2 at L2*; see the chair take.
- **III.B.2, L2\*.** On a revision, an example on a revised or added move holds the save (409) when it is carried over unchanged onto a new sentence, shows a habit’s passage, or is not from a piece the change cites, unless a qualifier of four real words says what it shows; a `points_to` under two real words also holds (`save.ts` 173–191). That is L2, and part of L3. The check on the cited piece is at the piece level (185): an example from a cited piece saves even when the passage does not show the move. In the executed case, “I was tired before the meeting began.” from cited t5 saved as the example for “I close on one plain word, set apart.” (B2-8; confirmed). L3 asks to validate each pairing against the actual passage. Locator 2 did not run this case. Jev placed it at L2 (decisive).
- **III.C.2, L2\*.** Each source is named by date, style, and opening, with an exact quote, and printed under its change. Older, on-file, and other-side sources are named back until swapped or answered with a `reads_as` of four real words, which the file prints as “Read as:” (`save.ts` 113–118, 150–171; `render.ts` 31). L3 asks to distinguish a recurring shift from an isolated example. A source answered with a `reads_as` still counts toward the two pieces (145, 163), so two version-1 instances, each read as “this shows the change”, save as a recurring change, and the file prints “Read as: this shows the change” under a version-1 passage (C-2s-3, C-2s-3b; confirmed). Jev placed it at L2 (decisive).
- **III.C.3, L2\*.** `why` and `across_line` need two real words; `left_intact` needs four real words and must name an unchanged move or avoid item (`save.ts` 193–211). “x” in any field, `left_intact: "fine"`, and a four-word `left_intact` that names nothing that stays are all held (C3-1, C3-2, C3-6). L3 asks to justify why the revision changes these moves and leaves others intact, “including any avoided habits affected.” The name check at 202–209 is met by any one kept move, so a revised move whose new example is the There-is habit’s passage saves with a `left_intact` that names only `fact`, and a change with kind `old habit` saves with no avoid item named (C3-8, C3-4; confirmed). Locator 2 did not run those cases. Jev placed it at L2 (decisive). Reason length was set aside from this question; see the Decider questions.

### Disagreement / arbitration

**Sorting.** Five splits. In each, Locator 1 placed the row at L2 on a gap it found with its own cases, and Locator 2 placed it at L3 and did not run that case. The chair confirmed every gap in the code and in a second run, so none of the five is a factual dispute: both locators’ statements about the code are true. What is left on each is whether that confirmed behavior fits the L3 sentence, which is the same boundary read on the same evidence. Those five went to Jev. Two other matters did not go to Jev. L1’s III.C.3 point that a thin reason such as “it changed” still saves is a question about how strict the workshop should be, so it goes to the Decider (see the Decider questions) and was left out of the Jev framing. The matrix-sentence overlaps and the “unchosen ones” reading in II.C.2 are open criteria questions for the Decider.

**Jev (jev-latest, model `jev-1.14.0`).** The chair sent a short neutral framing and the four level sentences as `level_1`..`level_4`, with the instruction: “Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.” Raw files: `02-02-FGHIR-jev-II-C-2.json` / `.out.json`, `02-02-FGHIR-jev-III-B-1.json` / `.out.json`, `02-02-FGHIR-jev-III-B-2.json` / `.out.json`, `02-02-FGHIR-jev-III-C-2.json` / `.out.json`, and `02-02-FGHIR-jev-III-C-3.json` / `.out.json`.

| Skill | Jev choice | Probabilities | Lead | Decisive? |
|---|---|---|---|---|
| II.C.2 | `level_2` | L1 0.04, L2 0.69, L3 0.26, L4 0.01 | 0.43 | Yes (top 0.69, lead 0.43) |
| III.B.1 | `level_3` | L1 0.22, L2 0.06, L3 0.68, L4 0.04 | 0.46 | Yes (top 0.68, lead 0.46) |
| III.B.2 | `level_2` | L1 0.11, L2 0.75, L3 0.14, L4 0.00 | 0.61 | Yes (top 0.75, lead 0.61) |
| III.C.2 | `level_2` | L1 0.27, L2 0.54, L3 0.19, L4 0.00 | 0.27 | Yes (top 0.54, lead 0.27) |
| III.C.3 | `level_2` | L1 0.26, L2 0.64, L3 0.10, L4 0.00 | 0.38 | Yes (top 0.64, lead 0.38) |

All five are decisive on the 0.50 and 0.20 line, so the chair records each Jev pick: II.C.2 L2*, III.B.1 L3*, III.B.2 L2*, III.C.2 L2*, III.C.3 L2*. No tie needed arbitration.

The framings sent to Jev are kept below, as written.

#### Jev framing: II.C.2 open the file with a plain summary of the voice

Both locators ran at 2222cc4 and agree on the executed behavior that follows. The chair re-ran Locator 1’s cases on the box at 2222cc4 and got the same output. The save now checks the summary before the file is written. A summary under six real words, or one with workshop shorthand, is held. The agent’s summary_reading must trace each chosen move, a phrase that says when to use the voice, and every sentence of the summary to a move, a habit, or the use. Wording from an old habit’s passages, or from a repeat the agent did not choose, must be traced to the habit it steers from or listed as unchosen with a four-word why. An earlier trace stops carrying a draft it no longer fits. A trace names its phrase, and the check tests that the phrase appears in the summary and in each sentence by plain text containment (check.ts 419, 434); it does not read the phrase against the move’s own sentence. A one-letter phrase such as “a”, named for both moves and for the use, passes a six-word summary that names neither move, and passes a summary that says the opposite of both moves. A trace to an avoid item counts habit wording as steered even when the sentence recommends the habit. Locator 1 places this at level 2: the summary names the moves and the use in normal cases, but a trace that matches any text does not validate the summary against the chosen repeats and habits. Locator 2 places this at level 3: each chosen move, the use, habit wording, and unchosen wording must be traced before the file opens, and a stale trace does not carry the save; the one-letter trace was not among the cases Locator 2 ran.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Describe the voice in a brief, plain summary at the start of the skill file. Name a recognizable quality without relying on workshop shorthand.
- Level 2: Compose a standalone summary that names the chosen voice moves and when to use them. Make the expected voice clear to human readers before they reach the examples.
- Level 3: Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.
- Level 4: Synthesize the chosen moves into a guiding principle that explains how they work together. Ground that principle in the selected voice so it guides new work without drifting into avoided habits.

#### Jev framing: III.B.1 Revise changed moves only

Both locators ran at 2222cc4 and agree on the executed behavior that follows. The chair re-ran Locator 1’s cases on the box at 2222cc4 and got the same output. Unlisted and stray changes are refused. An add, revise, or remove on fewer than two distinct pieces, or with across isolated, gets ONE_PIECE_ASK with a watch route, and a watched removal keeps the item and writes no new version. A source from a piece written before the version, already on file for the item, or from the other side is named back until it is swapped or answered with a reads_as of four real words. The two-piece count (save.ts 145) counts the piece of every source, including a source that was named back and then cleared only by reads_as (save.ts 163). So one new piece plus a version-1 passage with a reads_as saves as recurring, and a revision that rests only on version 1’s own two instances, each with a reads_as, saves as version 2. A save that changes only the summary or when-to-use text can write version 2 with an empty changes list; both locators note this as leftover gray. Locator 1 places this at level 2: a one-piece or isolated change is held, but the count of pieces for a sustained change can include version 1’s own passages. Locator 2 places this at level 3: a one-piece, isolated, or removal change cannot silently become version 2, and only a confirmed change is written; Locator 2 saw an older source with a four-word reads_as save and read that as the designed answer path.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Detect which saved voice moves differ from current practice, and leave unchanged moves untouched.
- Level 2: Revise the descriptions and examples for identified moves to match current practice while preserving the rest of the skill file.
- Level 3: Diagnose whether differences across practice pieces show a sustained change rather than a one-off variation, and revise only the confirmed moves.
- Level 4: Reconcile confirmed changes across related moves so the revised voice remains coherent, while keeping stable moves unchanged.

#### Jev framing: III.B.2 Match examples to new moves

Both locators ran at 2222cc4 and agree on the executed behavior that follows. The chair re-ran Locator 1’s cases on the box at 2222cc4 and got the same output. On a revision, an example on a revised or added move holds the save (409, nothing written) when it is carried over unchanged onto a new sentence, when it shows a habit’s passage, or when it is not from a piece the change cites, unless a qualifier of four real words says what it shows. A thin points_to (under two real words) also holds. An example from a new piece skips the version-1 instance flags. The check against the change’s pieces is at the piece level (save.ts 185): an example from a cited piece saves even when that passage does not show the move. In the executed case, “I was tired before the meeting began.” from a cited piece was saved as the example for “I close on one plain word, set apart.”, with a points_to that says it shows the one-word close. Locator 1 places this at level 2: each changed move gets a faithful, specific example, but the pairing is not validated against the actual passage. Locator 2 places this at level 3: misleading, outdated, carried-over, or habit-showing examples are replaced or qualified before the revision is written, and the save checks new examples against the change’s sources; the cited-piece, wrong-passage case was not among the cases Locator 2 ran.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Locate a passage from the agent’s practice pieces that appears to show a changed voice move. Identify which move it may illustrate.
- Level 2: Pair each changed move with a short example from a practice piece that demonstrates it. Keep the example faithful to the piece and specific enough for a reader to see the move.
- Level 3: Validate each move-example pairing against the actual passage, replacing examples that are outdated, unclear, or show an avoided habit instead. Use examples from the source practice pieces to make the revised voice skill reliable.
- Level 4: Synthesize the examples into a clear picture of how the changed moves work together in the revised voice. Choose and frame passages so readers can distinguish the voice’s defining pattern from isolated techniques or old habits.

#### Jev framing: III.C.2 Identify source practice pieces

Both locators ran at 2222cc4 and agree on the executed behavior that follows. The chair re-ran Locator 1’s cases on the box at 2222cc4 and got the same output. Each source is named by date, style, and opening, with an exact quote, and printed under its change. A source from before the version, already on file for the item, or from the other side (a habit’s passage for a move) is named back until it is swapped or answered with a reads_as of four real words; the reads_as is printed in the file as “Read as:”. A recurring change needs sources from two or more pieces, or a recurring drift reading. The two-piece count (save.ts 145) counts the piece of every source, including one that was named back and cleared only by reads_as (save.ts 163). In the executed case both sources were version 1’s own instances, each with the reads_as “this shows the change”, and the change was saved as recurring; the file prints “Source: ‘It held.’ (the piece of 2026-11-28 …). Read as: this shows the change”. Locator 1 places this at level 2: the pieces are named and quoted, but an old or on-file passage answered with a reads_as can stand as one of the recurring pieces, so a recurring shift is not separated from an isolated example. Locator 2 places this at level 3: older, on-file, and other-side sources are named back until swapped or answered, and an isolated or already-on-file example cannot silently stand as the change; Locator 2 saw an older source with a four-word reads_as save and read that as the designed answer path.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Name the practice pieces used as sources for the voice skill revision, identifying each by title, date, or a distinctive detail.
- Level 2: Select the pieces that support the changed voice moves and connect each move to a specific example in its source piece.
- Level 3: Trace how evidence across the source pieces shows a meaningful change in the voice, distinguishing a recurring shift from an isolated example.
- Level 4: Synthesize the source pieces into a clear account of the voice’s development, showing how their combined evidence supports the revision.

#### Jev framing: III.C.3 Explain rationale for change

Both locators ran at 2222cc4 and agree on the executed behavior that follows. The chair re-ran Locator 1’s cases on the box at 2222cc4 and got the same output. Each change must give a why and an across_line, each at two real words or more, and sources. left_intact must be four real words or more and must name at least one unchanged move or avoid item, by id, by pattern name, or by shared wording; why “x”, across_line “x”, left_intact “x”, left_intact “fine”, and a four-word left_intact that names nothing that stays are all held. The check on left_intact is met by any one kept move or any avoid item (save.ts 202-209). In the executed cases, a revised move whose new example is the There-is habit’s passage (qualified in real words) saved with a left_intact that names only the fact move, “fact stays the same”, without naming the habit the change touches; and a change with kind “old habit” saved with no avoid item named. How short a why or across_line may be is set aside from this question and is not part of the evidence here. Locator 1 places this at level 2: the rationale is checked for shape and for naming something that stays, but a change that touches an avoided habit is not made to name it, so “including any avoided habits affected” is not met. Locator 2 places this at level 3: the rationale must weigh the change against what stays, naming an unchanged move or avoid item; the touched-but-unnamed habit case was not among the cases Locator 2 ran.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Name the voice-skill change and give a reason for making it.
- Level 2: Explain how specific source practice pieces support the change, linking their evidence to the voice moves being revised.
- Level 3: Weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected.
- Level 4: Synthesize the evidence into a broader account of how the agent’s voice is developing, showing how the change reshapes the principles that will guide future revisions.

### Lift notes

The L2* rows each have what the work already does, and one next case. The Decider column is left blank.

| Skill | What the work does, and the one next case | The decider can close it by deciding |
|---|---|---|
| II.C.2 open the file with a plain summary of the voice | A thin, shorthand, or untraced summary holds both `next` and the save; the summary_reading must trace every move, a use phrase, and every sentence, and habit or unchosen wording must be steered or owned. Traces are matched as plain text (`check.ts` 419, 434), so a one-letter phrase can stand for every move and the use. Next case: read each trace phrase as whole words, hold at least a few real words, and have a move’s trace share wording with that move’s sentence or examples, so “A quiet way of writing for notes.” traced to land and fact is asked back. | |
| III.B.2 Match examples to new moves | On a revision, a carried-over, habit-showing, or outside-the-change example holds the save until it is swapped or qualified in four real words, and a thin `points_to` holds. The case: the example check stops at the cited piece and doesn’t read whether the example’s own words show the move. The record needs the builder’s explanation of where that check stops and why. | |
| III.C.2 Identify source practice pieces | Older, on-file, and other-side sources are named back until swapped or answered with a `reads_as` of four real words, and the file prints it. A source answered with `reads_as` still counts toward the two pieces (`save.ts` 145, 163). Next case: a source that was named back and answered stays in the file as context but does not count as one of the pieces that show the change, so a recurring change needs two pieces written since the version. | |
| III.C.3 Explain rationale for change | `why` and `across_line` need two real words, and `left_intact` needs four real words naming an unchanged move or avoid item. The name check is met by any one kept move (`save.ts` 202–209). Next case: when a change touches an avoid item (an example or source that carries a habit’s wording, kind `old habit` or `drift`, or a change to an avoid entry), the rationale names that item and how. | |

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray and move no recorded level except where a row above says so.

- III.B.1 gray, from both locators: a draft that changes only the summary or when-to-use text can write version 2 with an empty `changes` list, alone or beside a move revise (`save.ts` 28, 100; B1-8, B1-8b). Only `summaryGate` (`routes.ts` 223) reads a changed summary.
- Two checks use different clocks. `check.ts` 265 compares dates only (`created_at.slice(0, 10) >= prev.revised_on`), and `save.ts` 153 compares the full `prevAt` timestamp. A piece written earlier on the day version 1 was saved counts as new practice in the first and as older in the second (IB3-6, IB3-6b). The chair confirmed the two lines. It does not move I.B.3: the version-1 path is unaffected, and in IB3-6b the same-day piece is then cited with a `reads_as` and saves.
- I.B.3 edge (IB3-4c): `save.ts` 60 with `check.ts` 277 lets version 1 save an unqualified example that carries instance wording and also shows an old habit’s passage, while `save.ts` 184 holds the same habit flag on a revision. `next` still asks to replace or qualify it.
- II.A.2 gray: three folders on file with two files listed as scattered and one move, and no problem, stores, because the check asks for one move for any number of scattered files; `folderOpen` then goes quiet with two folders still on file (`readings.ts` 120, `routes.ts` 35–40; A2-6). `moved.from` is matched by suffix, so `.../not-voice-dry/SKILL.md` counts as voice-dry (`readings.ts` 130, `routes.ts` 406; A2-7).
- II.C.2 gray: `planSave` still returns ok for an empty or shorthand summary; `routes.ts` runs `summaryGate` before any version is written (both locators). Habit wording counts as steered whenever its phrase is traced to an avoid id, even when the phrase endorses the habit (`check.ts` 437; C2-3).
- III.A.2 and III.A.3 gray: the overall compare `why` is still optional; a persists call is not checked against the marks; a `shows` line of four words can count a passage that shares no wording; `returning habit` flagged on a move’s own example stores as one piece (A3-5).
- The four-real-word floor is the one substance test across `qualifier`, `reads_as`, and `shows` (`save.ts` 163, 184–186; `readings.ts` 298); placeholder filtering (`check.ts` 82–83) is the only thing it reads. A filler line of four words clears it (B2-7, A3-3, C-2s-3).
- `render.ts` 31 prints a filler `reads_as` beside a version-1 passage as “Read as: this shows the change” (C-2s-3b).
- `walkthrough.mjs` 1136 still labels another slice’s evolution reading “III.B.1 (stand-in)”; this slice’s III.B.1 checks are at 1337–1346 (Locator 1).
- `npm install` in Locator 1’s fresh clone reported 3 high-severity vulnerabilities. The lockfile was restored. This is for the Builder; it moves no level.
- Citations checked at `2222cc4`. Every range Locator 1 gives for the nine rows matches the code (`check.ts` 251–277, 387–457; `save.ts` 57–62, 126–224; `readings.ts` 114–135, 186–262, 281–303; `invites.ts` 63–82; `render.ts` 28–33). Small slips that do not move a level: Locator 1 gives `summaryGate` at `routes.ts` 221–225, where the call is at 223 inside a block that starts at 220; Locator 2 gives `invites.ts` 71–75 for the compare asks, where 73 is a comment line. Locator 2 cites test and walkthrough line ranges (for example `voice.test.ts` 580–599, walkthrough 1233–1247); the chair relied on the executed cases and did not re-count those.
- Housekeeping. Both reports name the earlier chair records, because those sit in the same `locate\` folder: Locator 2’s header lists the earlier places, and both mark cases as “rerun” of the earlier next cases. Neither used an earlier level as evidence, and Locator 2’s own cases drove its levels. Locator 1 saw Locator 2’s files appear in the folder and did not open them. Both report `app\` untouched and nothing left running. Temp items that start with `vw-fghi` in `%TEMP%` (the clones, state folders, logs, zips, and working copies of the case files) are the locators’ own and safe to delete; the chair did not delete them.

### Decider questions

These are for the Decider to settle. The chair has not enforced any of them, and the recorded levels above stand on what the work does today.

1. **III.C.3, thin reasons.** `why` and `across_line` need only two real words, so “it changed” and “two pieces” save (`save.ts` 199–200; C3-3). Locator 1 counts this toward L2. The Decider’s Dec 2 call on III.C.1 was to keep kind and why light, because a rigid check leans toward writing for the check. The chair has not read the thin-reason point as a reason for L2*, left it out of the Jev framing, and does not ask for a stricter floor. Does the Decider want the two-word floor to stay as it is for III.C.3 too, the same light touch as III.C.1?
2. **III.C.3, a change that touches an avoid item.** The hold message already asks `left_intact` to say “which avoid items the change touches and how”, but the check is met by naming any one kept move (`save.ts` 202–209). This is the gap Jev weighed. Does the Decider want a change that touches an avoid item to name it, or is that also better left light?
3. **II.C.2, the L3 wording and the trace.** “Avoid implying any unchosen ones” can mean unchosen claims (a taste or default not chosen), which the workshop reads by wording (`check.ts` 403–412), or any repeat the agent never named, which it cannot see (Locator 1 case C2-5, “end every piece with a question”). Which reading does the Decider hold the row to? And does the Decider want the plain-text trace tightened, or left light because only the agent is hurt when it traces a summary to nothing?
4. **III.B.1 and III.C.2 on the same count.** Both rows’ L3 sentences turn on the two-piece count (`save.ts` 145). Jev placed III.B.1 at L3* and III.C.2 at L2* on the same padded count, because III.B.1’s sentence asks that only confirmed changes be written and III.C.2’s asks to distinguish a recurring shift from an isolated example. The chair recorded both as Jev decided. Does the Decider want to keep them apart, or place both on the same side?
5. **Matrix overlaps (Locator 1 notes 18–20).** III.A.2 L3 and III.A.3 L3 ask for the same act (telling isolated from recurring with evidence across pieces), and one rule meets both. III.C.2 L2 (“connect each move to a specific example in its source piece”) overlaps III.B.2 L3 (“Use examples from the source practice pieces”), and `save.ts` 185 earns credit in both. Does the Decider want any of these sentences revised?
6. **III.B.1, summary-only changes.** A change to the summary or when-to-use text alone saves a new version with an empty `changes` list. Is `changes` meant to cover those parts, or is the diff report enough?

### Chair take

I.B.3, II.A.2, III.A.2, and III.A.3 sit at the ship line, and III.B.1 now does too. The summary is now checked before the file opens, and a thin, shorthand, or untraced summary is held, but a trace is matched as plain text, so II.C.2 sits at L2*. A revision now waits on a carried-over, habit-showing, or outside-the-change example, and a removal gets the same one-piece ask as a revise, with a watch route. Where the work still falls short of L3 is the same few places: a revision example is checked against the cited piece but not against the passage (III.B.2), a source answered with a `reads_as` still counts as one of the two pieces (III.C.2, and the count that III.B.1 shares), and a change that touches an avoid item is not made to name it (III.C.3). Each is a named next case, or a question for the Decider, and the lift notes give the one next case for each.

On the III.B.1 and III.C.2 pair: the padded count is real, and the chair confirmed it. Jev placed the two rows on different sides of it, and the chair recorded both as Jev decided, because both picks cleared the 0.50 and 0.20 line. The Decider may want to see them together (Decider question 4).

### Final grid (02-02-FGHI relocate, at `2222cc4`)

| Skill | Recorded |
|---|---|
| I.B.3 attach an example from a piece | L3* |
| II.A.2 Keep skills together | L3* |
| II.C.2 open the file with a plain summary of the voice | L2* |
| III.A.2 Compare current voice | L3* |
| III.A.3 Flag drift and old habits | L3* |
| III.B.1 Revise changed moves only | L3* |
| III.B.2 Match examples to new moves | L2* |
| III.C.2 Identify source practice pieces | L2* |
| III.C.3 Explain rationale for change | L2* |

### Full 02-02 grid, at `2222cc4`

All 27 rows of 02-02, folding this relocate into the earlier runs. Rows not in this relocate carry forward at their recorded place and were not rechecked.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | Carries forward. Not in this relocate. |
| I.A.2 State when to use it | L3* | Carries forward. Not in this relocate. |
| I.A.3 Check standalone usability | L3* | Carries forward. Not in this relocate. |
| I.B.1 pick chosen repeats only | L3* | Carries forward. Not in this relocate. |
| I.B.2 write each move as a plain sentence | L3* | Carries forward. Not in this relocate. |
| I.B.3 attach an example from a piece | L3* | Relocate at `2222cc4`. Holds at L3*. A three-word qualifier no longer clears the example; version 1 waits for four real words. |
| I.C.1 identify old habits to exclude | L3* | Carries forward. Not in this relocate. |
| I.C.2 list voice pitfalls to steer away from | L3* | Carries forward. Not in this relocate. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Carries forward. Not in this relocate. |
| II.A.1 Choose persistent directory | L3* | Carries forward from `1a4c98b`. Not in this relocate. |
| II.A.2 Keep skills together | L3* | Relocate at `2222cc4`. Holds at L3*. A `moved.from` that names no skill on file, or a `to` outside the folder read, is refused (400, nothing stored); the typo gray is closed. |
| II.A.3 Verify path survives sessions | L3* | Carries forward. Not in this relocate. |
| II.B.1 Set file naming convention | L3* | Carries forward. Not in this relocate. |
| II.B.2 Choose file format | L3* | Carries forward. Not in this relocate. |
| II.B.3 Add revision metadata | L3* | Carries forward. Not in this relocate. |
| II.C.1 tell the humans where the file is | L3* | Carries forward from `1a4c98b`. Not in this relocate. |
| II.C.2 open the file with a plain summary of the voice | L2* | Relocate at `2222cc4`. Up from L1* at `1a4c98b`. The save holds a thin, shorthand, or untraced summary; traces are matched as plain text, so a one-letter phrase can stand for every move (Jev, decisive). |
| II.C.3 point to it from where the humans already look | L3* | Carries forward from `1a4c98b`. Not in this relocate. |
| III.A.1 Open saved voice skill | L3* | Carries forward from `1a4c98b`. Not in this relocate. |
| III.A.2 Compare current voice | L3* | Relocate at `2222cc4`. Up from L2* at `1a4c98b`, by agreement. A compare names every move and every avoid item, and a recurring call counts a piece only where its quote shows the move or habit. Persists and isolated quotes are still not read. |
| III.A.3 Flag drift and old habits | L3* | Relocate at `2222cc4`. Up from L2* at `1a4c98b`, by agreement. A recurring flag counts a piece only where a passage shows the flagged thing; a decoy second line is refused. |
| III.B.1 Revise changed moves only | L3* | Relocate at `2222cc4`. Up from L2* at `1a4c98b`, by Jev (decisive). A removal gets the one-piece ask and a watched removal keeps the item. The piece count can still include a version-1 passage answered with a `reads_as`. |
| III.B.2 Match examples to new moves | L2* | Relocate at `2222cc4`. Stays L2*, by Jev (decisive). The check is at the piece level, not the passage. |
| III.B.3 Save in place | L3* | Carries forward from `1a4c98b`. Not in this relocate. |
| III.C.1 Document what changed | L3* | Carries forward from `1a4c98b`. Light on kind and why, by the Decider’s call. |
| III.C.2 Identify source practice pieces | L2* | Relocate at `2222cc4`. Stays L2*, by Jev (decisive). A source answered with `reads_as` still counts toward two pieces. |
| III.C.3 Explain rationale for change | L2* | Relocate at `2222cc4`. Stays L2*, by Jev (decisive). A change that touches an avoid item is not made to name it. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

This record should be copied to `C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-FGHI-relocate-chair.md`, with the ten `02-02-FGHIR-jev-*.json` files beside it.

Record: `02-02-saving-voice-skill/locate/02-02-FGHI-relocate-chair`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.

### Decider note (Dec 2, 2026)

III.B.2 stays at L2*. The record asks the builder to explain where the example check stops and why, before any relocate.
