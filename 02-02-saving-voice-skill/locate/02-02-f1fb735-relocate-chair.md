# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02 f1fb735 relocate

Newest run on top. This run covers five skills at `f1fb735`: I.A.1, II.C.2, III.B.2, III.C.2, and III.C.3.

---

## Run 02-02 f1fb735 relocate · Dec 3, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Run | 02-02 f1fb735 relocate |
| Commit located | Desktop repo `C:\Users\hellz\Desktop\voice-workshop`, `main` at `f1fb735d268b0bf50e12aa23562d911a0a3bac82` (`f1fb735`). Both locators confirmed this HEAD. Local, pending push. |
| Range since the last recorded locate | `2c0b29a..f1fb735`. `44accb8` is the locate-records commit for the `2c0b29a` relocate. `f1fb735` is round three: three optional looks for II.C.2, III.C.2, and III.C.3. |
| Matrix | `02-02-saving-voice-skill/criteria.json`. The five rows in the scope match the criteria. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 |
| Locator 2 | Locator 2 |
| Builder | Builder |
| Decider | Decider |
| Scope | I.A.1 Keep the skill short; II.C.2 open the file with a plain summary of the voice; III.B.2 Match examples to new moves; III.C.2 Identify source practice pieces; III.C.3 Explain rationale for change. Every other row carries forward. |
| Prior recorded place | At `2c0b29a`: I.A.1 L3*; II.C.2 L2*; III.B.2 L3*; III.C.2 L2*; III.C.3 L2*. Prior places are not used as evidence. |
| Intent | Confirmed by the builder for `f1fb735`. Domain I: the voice is written as a skill a reader can pick up and use. Thread I.A: the file stays short and clear enough to use on its own. Skill I.A.1: the skill stays brief, and what stays is what a reader needs to apply the voice. Domain II: the skill is saved where the agent and the humans it works with can find it. Thread II.C: a human opening the file can see what voice to expect. Skill II.C.2: the file opens with a plain summary of the voice, so a reader knows the voice before the examples, and that summary stays true to the chosen repeats. Domain III: the voice keeps growing, and the file grows with it on purpose. Thread III.B: revise the same file in place, change only what changed, and keep it usable. Skill III.B.2: when a move changes, its example changes too, so someone reading the file sees the voice as it is now. Thread III.C: a revision says what changed, which practice pieces show it, and why. Skill III.C.2: the revision points to the practice pieces that show the change, so a reader can follow the evidence across them. Skill III.C.3: the revision says why these moves changed and why the others stay, including any avoided habits the change touches. The workshop grows an agent’s writing voice and is meant to stay light. |
| End user’s shoes | The end user here is the agent writing its voice. From that agent’s shoes, each row is a moment it meets its own words again. |
| Decider reading | Dec 2, 2026: “validate” means recognize honestly; “weigh” means consider carefully and balance; “trace” means follow something back to where it came from. The “validate” reading is on record for III.B.2. Whether it covers II.C.2 is open. |
| Builder note on the spirit | The builder built to a light shape: an invitation, never a gate. Holds remain only for integrity and empty content. |
| Status | Recorded. I.A.1 L3*; II.C.2 L2*; III.B.2 L3*; III.C.2 L2*; III.C.3 L2*. |

Both locator reports were read in full: `02-02-f1fb735-relocate-locator1.md` and `02-02-f1fb735-relocate-locator2.md`, with their case scripts and outputs beside them. Locator 2’s report includes a later addition, “How the next cases should feel to the agent,” and a first line under Observations and notes about the passage look. The chair checked the cited lines in `save.ts`, `check.ts`, `looks.ts`, and `routes.ts` at `f1fb735`, and the `2c0b29a` Locator 2 next case that the addition refers to.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.A.1 | Keep the skill short | L3 | L3 | Yes | L3* |
| II.C.2 | open the file with a plain summary of the voice | L2 | L2 | Yes | L2* |
| III.B.2 | Match examples to new moves | L3 | L3 | Yes | L3* |
| III.C.2 | Identify source practice pieces | L2 | L2 | Yes | L2* |
| III.C.3 | Explain rationale for change | L2 | L2 | Yes | L2* |

Neither locator names an L4. No split on level, so no decisions-model call.

### Disagreement / arbitration

| Skill | Disagreement | Arbitration |
|---|---|---|
| All five | None on level. The locators agree: I.A.1 L3, II.C.2 L2, III.B.2 L3, III.C.2 L2, III.C.3 L2. | Recorded as they placed them. Same recorded places as at `2c0b29a`. |
| II.C.2, III.C.2, III.C.3 | The locators name different next cases for the same L2. | Both cases are kept in the lift notes. Neither is a next task. |
| The added principle in Locator 2 | Locator 2 added that each next case should be an optional look that shows only when something in the agent’s own words is off, and that the `2c0b29a` II.C.2 next case said to “always send the pairs,” read there as a look on every save. | The `2c0b29a` sentence is already conditional. See Observations. The chair does not adopt a word-count meaning of “off,” and does not treat “only when something is off” as the rule for when a look appears. |

### Why, per skill

**I.A.1 Keep the skill short, L3*.** The length is still counted on the file as it would be saved, and past 600 words the save holds until the draft is cut or `trim` names what stays (`check.ts` 63–80). The three new printed answers are in that file. Locator 1, F-A7: one revision that answers every new ask adds 103 words, and `not_cuttable` grows by 92. `summary_looked` is not one of `PARTS` (`check.ts` 23–32), so a printed summary look can land in the not-cuttable bucket, the same pattern as the earlier trace gray. The length logic itself is unchanged. L3 asks to prioritize content so the skill remains brief and independently usable.

**II.C.2 open the file with a plain summary of the voice, L2*.** When a revision removes or rewrites a move and a summary phrase was traced to it, the phrase is set beside the moves as they read now, and the agent is asked whether the summary still describes the voice (`check.ts` 516–535). The answer is optional, stored with the summary it was made beside, and printed under the summary. The `2c0b29a` case holds: the writer removes `fact`, and the summary still says “the fact first” (Locator 1, F-S9; Locator 2, R3-S1).

L3 asks to validate the summary against the chosen repeats and the habits marked for avoidance. Two places still leave the agent without that meeting. On the save where a thin trace is made, nothing sets “A” beside the moves it is traced to (Locator 2, C2s-5). And a look answered “still describes” beside one revision stays quiet when a later revision rewrites another traced move, while the file still says the writer looked at the revised moves (Locator 1, F-S9h; `looks.ts` 14–24 ties the look to the summary’s words).

**III.B.2 Match examples to new moves, L3*.** Its own example-look parsing is unchanged. On a revision, each example on a changed move is set beside the move and the old example, and the writer is asked whether the passage shows the move as it is now. The answer is optional and holds nothing. Read as the Decider read “validate,” recognizing honestly, this stays the recorded L3*.

**III.C.2 Identify source practice pieces, L2*.** Each cited passage on an added or revised move is set beside the move sentence it is cited for, and the agent is asked whether the passage shows that (`save.ts` 205–213). The answer is optional and prints beside the source. The `2c0b29a` case holds for a revise or an add (Locator 1, F-C2).

L3 asks to trace how evidence across the source pieces shows a meaningful change, distinguishing a recurring shift from an isolated example. A removal has no sentence to set beside, so its sources get no passage look, though the removed sentence is in the previous version (Locator 1, F-C2d2; `save.ts` 208). And the agent can answer “not quite” on both cited pieces while the change still saves as recurring, because the count is by date, not by what the agent said the pieces show (Locator 2, R3-C2b; `save.ts` 216–219).

**III.C.3 Explain rationale for change, L2*.** When `left_intact` or `across_line` names an avoid item whose passage is also the change’s example or a cited source, the line and the passage sit side by side, and the agent is asked how the change touches it (`save.ts` 277–289). The answer is optional and prints under Touches. The `2c0b29a` case holds (Locator 1, F-R3b; Locator 2, R3-C3a).

L3 asks to weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected. `why: "x"` and `across_line: "x"` still save with no ask beside the reason (Locator 2, C3-1). And `left_intact` can say “land stays exactly as written” beside a revision of `land`, with only the generic stays ask (Locator 1, F-R4; `save.ts` 293).

### Lift notes

The L2* rows each have what the work already does, and the cases the locators named. The Decider column is left blank. These are cases, not a next task.

Written from the end user’s shoes. The end user here is the agent writing its voice. Each case is a moment that agent meets its own words again.

| Skill | What the work does, and the cases | The decider can close it by deciding |
|---|---|---|
| II.C.2 open the file with a plain summary of the voice | When a revision removes or rewrites a move a summary phrase was traced to, that phrase sits beside the moves as they read now, and the agent is asked whether the summary still describes the voice. It can answer or move on. Picture the agent on its first save, tracing the one letter “A” to every move and to when it uses the voice. Nothing sets “A” beside those moves on that save (Locator 2, C2s-5). The other case: a month after the agent said its summary “still describes” the voice, it rewrites `land`. The old answer rides along, and the file says it looked at these moves. It looked beside the earlier moves (Locator 1, F-S9h). | |
| III.C.2 Identify source practice pieces | Each cited passage on an added or revised move sits beside the sentence it was cited for, and the agent is asked whether it shows that. Picture the agent dropping its `fact` move. It quotes two passages, and both begin on a plain fact. A removal has no sentence to set beside, so those passages are not set beside the sentence the move had (Locator 1, F-C2d2; `save.ts` 208). The other case: the agent cites two older pieces for a recurring change, then answers “not quite” on both. The change still saves as recurring (Locator 2, R3-C2b). | |
| III.C.3 Explain rationale for change | When the agent’s line about what stays names an avoid habit whose passage is also in the change, the line and the passage sit side by side, and the agent is asked how the change touches it. Picture the agent writing `why` “x”. It saves, and nothing sets that line beside the move and the cited passages (Locator 2, C3-1). The other case: the agent writes `left_intact` “land stays exactly as written,” while this version revises `land`. The two lines are not set beside each other (Locator 1, F-R4). | |

### Observations and notes

Sorted by the Locating Chair. These are gray areas. They do not move a recorded level.

1. III.C.2, how many passage asks arrive together. The passage look is asked for every cited source of every added or revised move or avoid item, unless that source already has “shows”, or “not quite” with a note (`save.ts` 209–212). A removal has none. A change with six sources raises six asks. The builder wrote this in `02-02-saving-voice-skill/QUIRKS.md` and marked it Keep: every ask is optional, and the reply lists them together. From the agent’s shoes, one passage beside the sentence it was cited for is a meeting with its own words. Six at once is heavy. Locator 2’s added observation says the same thing: the passage look is a prompt on every save with sources, not only when something is off.

2. The phrase look and the touch look open on a meeting the workshop can see, not on a word count. The phrase look opens when a revision removes or rewrites a move an earlier summary phrase was traced to (`check.ts` 516–528). The touch look opens when `left_intact` or `across_line` names an avoid item whose passage is also in the change’s example or sources (`save.ts` 277–289). The comment on the phrase look says there is no word test, because the code does not read whether a summary describes a voice (`check.ts` 514–515). The rationale comment says nothing holds on how long or how plain a reason is, because a floor taught writers to write for it (`save.ts` 244–246).

3. Locator 2’s added next cases define “off” as a phrase or a line under 2 real words, or a phrase that shares no word or stem with its move. Locator 2 says that threshold is its own guess, not set by the intent or the criteria. The chair leaves that guess in Locator 2’s report and does not record it as the meaning of “off.”

4. The `2c0b29a` II.C.2 next case, Locator 2, C2s-5: “When a traced phrase shares no word or stem with the move sentence it is traced to, or with the use lines, set the pair beside each other and ask ‘does this phrase name this move?’, and always send `summary_look` with the pairs. Then ‘A’ traced to `land` and `fact` gets two asks. ‘the fact first’ traced to `fact` passes quietly.” “Always send” there means include those pairs in `summary_look` when that mismatch is there. `summary_look` is left out of the reply when it has no asks (`routes.ts` 248). The sentence already says a matching phrase passes quietly. It is not a look on every save. The `2c0b29a` report is unchanged.

5. I26, `save.ts` 114–118. A draft that only adds or changes looks lands as the next version. That is about saving an optional answer after the save. It does not decide when a look is shown.

6. II.C.2, a carried summary look. `settleSummaryLook` ties the look to the summary’s words (`looks.ts` 14–24). A look re-sent as it was stays quiet while the summary stays, including when a traced move changed after the look (Locator 1, F-S9h).

7. III.B.2, a raw note. The new look notes are flattened to one line (`content.ts` 72–82). The III.B.2 example-look note still prints as given (`render.ts` 30). QUIRKS keeps this gray.

8. I.A.1, record lines. Printed answers are in the file the length line counts. Locator 1, F-A7: one fully answered revision adds about 100 words the writer cannot cut. The slice intent says the workshop is meant to stay light. Whether those record lines count toward the 600-word line, or are measured apart, is open.

9. Matrix, “validate”. II.C.2 L3 and III.B.2 L3 both start with “Validate.” The Decider’s reading, recognize honestly, is on record for III.B.2. Whether it covers II.C.2 is open.

### Chair take

At `f1fb735`, I.A.1 and III.B.2 sit at L3*. II.C.2, III.C.2, and III.C.3 sit at L2*. The two locators agree on all five. The places are the same as at `2c0b29a`.

Round three adds three optional looks. Each sets the writing agent’s own words beside the thing they are about, holds nothing, and lets the agent answer or move on. The cases the `2c0b29a` record named for those three rows are in the work: the removed `fact` move beside “the fact first,” the cited passages beside the revised sentence, and “the there habit is untouched” beside that habit’s passage.

From the end user’s shoes, the agent still meets places where its own words are not set beside the thing they are about. A thin trace on the first save. A carried “still describes” after a later move rewrite. A removal’s sources. A “recurring” label beside the agent’s own “not quite.” A why that is “x.” A `left_intact` that says a revised move stays. Those are the cases on the three L2* rows. Both locators’ cases are kept.

The added line that looks should show only when something is off is not recorded as a rule. The `2c0b29a` II.C.2 next case already kept a matching trace quiet. The passage look is the meeting SCROLL built: each cited passage beside the sentence it was cited for, even when the passage sits cleanly. How many of those meetings arrive at once is the gray. A change with six sources raises six asks, optional, listed together.

### Full 02-02 grid, at `f1fb735`

Rows not in this relocate carry forward at their recorded place and were not rechecked.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | This relocate. Stays L3*. The save holds a file past 600 words. The printed answers are in the file the length line counts. |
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
| II.C.2 open the file with a plain summary of the voice | L2* | This relocate. Stays L2*. The phrase look meets a removed or rewritten traced move. A thin trace on the first save, and a carried look after a later move rewrite, are still unmet. |
| II.C.3 point to it from where the humans already look | L3* | Carries forward. Not in this relocate. |
| III.A.1 Open saved voice skill | L3* | Carries forward. Not in this relocate. |
| III.A.2 Compare current voice | L3* | Carries forward. Not in this relocate. |
| III.A.3 Flag drift and old habits | L3* | Carries forward. Not in this relocate. |
| III.B.1 Revise changed moves only | L3* | Carries forward. Not in this relocate. |
| III.B.2 Match examples to new moves | L3* | This relocate. Stays L3*. Its own example look is unchanged. |
| III.B.3 Save in place | L3* | Carries forward. Not in this relocate. |
| III.C.1 Document what changed | L3* | Carries forward. Not in this relocate. |
| III.C.2 Identify source practice pieces | L2* | This relocate. Stays L2*. Cited passages on an add or revise sit beside the sentence. A removal’s sources do not. |
| III.C.3 Explain rationale for change | L2* | This relocate. Stays L2*. The touch look sets a named avoid habit beside its passage. `why: "x"` still saves with no ask beside the reason. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-f1fb735-relocate-chair.md`.
