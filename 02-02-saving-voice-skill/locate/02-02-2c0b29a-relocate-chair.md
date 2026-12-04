# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02 2c0b29a relocate

Newest run on top. This run covers five skills at `2c0b29a`: I.A.1, II.C.2, III.B.2, III.C.2, and III.C.3.

---

## Run 02-02 2c0b29a relocate · Dec 3, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Run | 02-02 2c0b29a relocate |
| Commit located | Desktop repo `C:\Users\hellz\Desktop\voice-workshop`, `main` at `2c0b29a5bdb59238960a063b8751bba770d4047c` (`2c0b29a`). Both locators confirmed this HEAD. Local, pending push. |
| Range since the last recorded locate | `9b3abc5..2c0b29a`. `c6f6df0` is the locate-records commit. `806a3fb` closes the III.B.2 grays. `2c0b29a` loosens II.C.2, III.C.2, and III.C.3 from holds to asks, and adds `preview`. |
| Matrix | `02-02-saving-voice-skill/criteria.json`. The five rows in the scope match the criteria. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 |
| Locator 2 | Locator 2 |
| Builder | Builder |
| Decider | Decider |
| Scope | I.A.1 Keep the skill short; II.C.2 open the file with a plain summary of the voice; III.B.2 Match examples to new moves; III.C.2 Identify source practice pieces; III.C.3 Explain rationale for change. Every other row carries forward. |
| Prior recorded place | At `9b3abc5`: I.A.1 L3*; II.C.2 L2*; III.B.2 L3*; III.C.2 L2*; III.C.3 L2*. Prior places are not used as evidence. |
| Intent | Confirmed by the builder. Domain I: the voice is written as a skill a reader can pick up and use. Thread I.A: the file stays short and clear enough to use on its own. Skill I.A.1: the skill stays brief, and what stays is what a reader needs to apply the voice. Domain II: the skill is saved where the agent and the humans it works with can find it. Thread II.C: a human opening the file can see what voice to expect. Skill II.C.2: the file opens with a plain summary of the voice, so a reader knows the voice before the examples, and that summary stays true to the chosen repeats. Domain III: the voice keeps growing, and the file grows with it on purpose. Thread III.B: revise the same file in place, change only what changed, and keep it usable. Skill III.B.2: when a move changes, its example changes too, so someone reading the file sees the voice as it is now. Thread III.C: a revision says what changed, which practice pieces show it, and why. Skill III.C.2: the revision points to the practice pieces that show the change, so a reader can follow the evidence across them. Skill III.C.3: the revision says why these moves changed and why the others stay, including any avoided habits the change touches. The workshop grows an agent’s writing voice and is meant to stay light. |
| Decider reading | Dec 2, 2026: “validate” means recognize honestly; “weigh” means consider carefully and balance; “trace” means follow something back to where it came from. The “validate” reading is on record for III.B.2. Whether it covers II.C.2 is open. |
| Builder note on the spirit | The builder built to a light shape: an invitation, never a gate. Holds remain only for integrity and empty content. |
| Status | Recorded. I.A.1 L3*; II.C.2 L2*; III.B.2 L3*; III.C.2 L2*; III.C.3 L2*. |

Both locator reports were read in full: `02-02-2c0b29a-relocate-locator1.md` and `02-02-2c0b29a-relocate-locator2.md`, with their case scripts and outputs beside them. The chair checked the cited lines in `save.ts`, `check.ts`, `routes.ts`, `render.ts`, `looks.ts`, and `content.ts` at `2c0b29a`, and the case outputs for S5, S9, A2, A6, G1c, G1d, C2, C3, R3b, C2-3, C2-5, C2s-5, C3-1, and I22.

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
| All five | None on level. The locators agree: I.A.1 L3, II.C.2 L2, III.B.2 L3, III.C.2 L2, III.C.3 L2. | Recorded as they placed them. III.B.2 was already L3* in the chair record at `9b3abc5`, so this run does not move it. |
| II.C.2, III.C.2, III.C.3 | The locators name different next cases for the same L2. | Both cases are kept in the lift notes. Neither is a next task. |

Both locators say III.B.2 is up from their own L2 at `9b3abc5`. The recorded place at `9b3abc5` was already L3*. This run stays at L3*.

### Why, per skill

**I.A.1 Keep the skill short, L3*.** The save reads the file it would write, history included, and past 600 words holds until the draft is cut or the save carries `trim` with what stays and what a reader needs it for (`check.ts` 63–80, `routes.ts` 259–261). The trim ask splits what the writer can cut from what it cannot, and names the biggest parts (`check.ts` 34–51). New here: the draft check counts the summary trace that would stand (`routes.ts` 205–208), and a preview reports the length when that length gate would hold (`routes.ts` 241–244). L3 asks to prioritize content so the skill remains brief and independently usable, weighing what readers need against details that can be removed. The length line and the split do that. The trace is counted in the total, and it lands in the not-cuttable bucket because `summary_trace` is not one of `PARTS` (`check.ts` 23–32, 45; Locator 1, A2: not-cuttable 44 becomes 74).

**II.C.2 open the file with a plain summary of the voice, L2*.** The summary opens the file, and the writer’s trace prints under it (`render.ts` 32–37, 75–77). An empty summary holds, and a `summary_reading` that does not match the draft holds (`check.ts` 499–503). Untraced moves, an untraced use, an untraced sentence, shorthand, a thin summary, and habit or unchosen wording each get an ask, and the save goes through (`check.ts` 467–498). That is the L2 floor: a standalone summary, asked to name the moves and when to use them, shown before the examples.

L3 asks to validate the summary against the chosen repeats and the habits marked for avoidance, and to keep it accurate to the selected moves. Once a trace exists, the asks stop, and the pairs are not sent back. A one-letter phrase “A” traced to every move and to the use gives no asks (Locator 1 S5; Locator 2 C2s-5; `routes.ts` 237 sends `summary_look` only when it has asks). A revision that removes `fact`, while the summary still says “the fact first,” prints `"the fact first" is traced to nothing yet` and makes no ask (Locator 1 S9; `check.ts` 443–453, `render.ts` 35). The file states the gap. The writer is not asked about it.

**III.B.2 Match examples to new moves, L3*.** On a revision, each example on a changed move is set beside the move and the old example, and the writer is asked whether the passage shows the move as it is now (`looks.ts` 30–62). The answer is optional and holds nothing. The file says the look is by the writer (`render.ts` 24–28). The three grays from the `9b3abc5` record are closed where the workshop can know them. A look carried with its stored `against` onto a revised sentence is asked again (`looks.ts` 41–44; Locator 1 G1c). A look-only draft after the save lands as the next version (`save.ts` 112–113; Locator 2 I26). The printed line says “by the writer.” The earlier holds are unchanged: a carried example, a habit passage, an uncited piece, or a thin `points_to` still holds (`save.ts` 197–215).

Read as the Decider read “validate” on Dec 2, recognizing honestly, the invitation sets the pairing beside the passage and records the writer’s look. That is the recorded L3*.

**III.C.2 Identify source practice pieces, L2*.** Each source prints under its change. Older, on-file, and other-side sources print with “Noted:” and an ask, and no longer return a 409 (`save.ts` 177–187, `render.ts` 60). The file shows how many of the change’s pieces were written since the version, when some were not (`save.ts` 188–193, `render.ts` 59). L2 holds: the pieces are named and connected to the move.

L3 asks to trace how evidence across the source pieces shows a meaningful change, distinguishing a recurring shift from an isolated example. The one-piece ask counts every source’s piece, old or new (`save.ts` 160–163). One new piece marked recurring is held with 409 (Locator 2 C2-5). Two version-1 pieces, with no new piece, save as recurring. The reply asks about the count, and the file prints “0 of 2 pieces written since the version before” under an `across_line` that says “both new pieces” (Locator 2 C2-3; Locator 1 C3). Two new-piece quotes that are the openings, and do not show the change, save with no source ask, because a source ask is made only when the workshop has a reason to note (Locator 1 C2; Locator 2 C2-7; `save.ts` 180–186).

**III.C.3 Explain rationale for change, L2*.** Each change is shown beside its sources, the avoid items it touches, and what stays (`save.ts` 217–243, `render.ts` 57–65). A touched avoid item that `left_intact` does not name gets an ask, and the file prints “Touches:”. That was the FGHI next case, and it is in the work. An empty `why`, an empty `across_line`, or an empty `left_intact` still holds (`save.ts` 136, 225). L2 holds: the sources are linked to the change, and what stays is set beside it.

L3 asks to weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected. The word floors are gone, on purpose. `why: "x"` and `across_line: "x"` save with no ask, and the file prints “(growth): x” (Locator 2 C3-1). A `left_intact` that says “the there habit is untouched,” while the change’s example is that habit’s passage, names the habit, so the touch ask does not fire. The file prints both “Touches: the avoid item Opening with There is [there]” and “Left intact: … the there habit is untouched” (Locator 1 R3b; `save.ts` 231–232, 241).

### Lift notes

The L2* rows each have what the work already does, and the cases the locators named. The Decider column is left blank. These are cases, not a next task.

Written from the end user’s shoes. The end user here is the agent writing its voice. Each case is what that agent meets when it saves or opens the file.

| Skill | What the work does, and the cases | The decider can close it by deciding |
|---|---|---|
| II.C.2 open the file with a plain summary of the voice | The summary opens the file, and the writer’s trace prints under it. An untraced summary gets asks. Picture the agent a week later. It removes `fact`, and the opening still says “the fact first.” The file it loads says that phrase is traced to nothing yet. Nothing asks the agent whether the summary still describes the voice (Locator 1, S9). The other case: the agent traces the letter “A” to every move and to when it uses the voice. The pairs are not sent back, so the agent never sees “A” sitting beside those moves (Locator 2, C2s-5; `routes.ts` 237). | |
| III.C.2 Identify source practice pieces | Older, on-file, and other-side sources print with “Noted:” and an ask. The count of pieces written since the version prints when it is short. Picture the agent revising `land` on two new pieces. It quotes their openings, “I was tired before the meeting began” and “I missed her more than I expected,” while the move is about how the pieces end. The save goes through, and nothing sets those quotes beside the revised sentence (Locator 1, C2). The other case: the agent marks the change recurring and cites two pieces from version 1, none written since. It saves. The file says “0 of 2 pieces written since” right under an `across_line` that says “both new pieces,” so the agent meets both lines (Locator 2, C2-3). | |
| III.C.3 Explain rationale for change | The change is shown beside its sources, the avoid items it touches, and what stays. Touched avoid items are found and printed. Picture the agent writing “the there habit is untouched,” because it did not revise the `there` entry. Its example opens “There is a fog on the hill,” that habit’s own passage. The file prints both “Touches: the avoid item Opening with There is [there]” and “Left intact: … the there habit is untouched.” Nothing asks the agent how the change touches it (Locator 1, R3b). The other case: the agent’s reason is “x.” It saves, and the file prints “(growth): x,” with no ask beside it (Locator 2, C3-1). | |

### Observations and notes

Sorted by the Locating Chair. These are gray areas. They do not move a recorded level.

1. I.A.1, the builder’s open gray: whether the summary trace should count toward the length line. The draft check counts the trace that would stand (`routes.ts` 205–208). The printed trace is in the total, and the split places it in “What changed and the file’s frame,” which the writer cannot cut in a draft (`check.ts` 23–32, 45; A2).
2. I.A.1, look-only versions: each look-only save adds a What changed line the writer cannot cut. Locator 1 A6 runs from version 2 at 343 words to version 7 at 441 words, with not-cuttable at 206. The record lines the other rows print (trace, look, Noted, the count, Touches) serve a reader checking the voice. The I.A.1 intent asks that what stays is what a reader needs to apply the voice.
3. III.B.2, a look re-sent without `against`: `content.ts` 116 fills `against` from the draft’s current sentence. A look carried with its stored `against` is asked again (G1c). A look re-sent in the shape `instructions.ts` 117 shows, without `against`, is not asked again (G1d).
4. III.B.2, a raw note: `render.ts` 28 prints a look’s note as given. A note with a newline and `##` puts a stray heading in the file (Locator 2 I22).
5. II.C.2, habit wording: a habit phrase traced with any `avoid_ids` counts as steered, even when the sentence recommends the habit (`check.ts` 492; Locator 1 S6b). Unchosen and habit wording is matched word for word (`check.ts` 413–422).
6. Matrix, “validate”: II.C.2 L3 and III.B.2 L3 both start with “Validate.” The Decider’s reading, recognize honestly, is on record for III.B.2. Whether it covers II.C.2 is open. Under that reading, II.C.2 still falls short of an ask beside a trace that exists.
7. Matrix, III.B.2 L3: “replacing examples that are outdated, unclear, or show an avoided habit instead” reads as a required replacement. Under the invitation, an unclear example can stay, with the writer’s “not quite” printed.
8. Matrix, III.C.2 and III.B.1: both turn on the piece count at `save.ts` 160–163. A change to that count would meet both rows. III.B.1 is out of this relocate and carries forward.
9. Matrix, III.C.3 L1: L1 asks to give a reason, and `why: "x"` saves with no ask. Locator 2 placed the row on what the file carries beside the reason.

### Chair take

At `2c0b29a`, I.A.1 and III.B.2 sit at L3*. II.C.2, III.C.2, and III.C.3 sit at L2*. The two locators agree on all five.

The loosened rows now ask beside what the workshop knows, and hold only an empty field or a reading that does not match the draft. The file prints the writer’s trace, the Noted lines, the count, and the Touches lines.

From the end user’s shoes, the agent writing the voice meets the file later. It can find “the fact first” printed as traced to nothing, a recurring change printed as “0 of 2 pieces written since,” or “the there habit is untouched” beside a Touches line for that habit. In each of those, the file states what the workshop saw, and no ask sits beside it for the agent to look at. Those are the cases on the three L2* rows.

III.B.2 stays at the recorded L3*. The three grays from `9b3abc5` are closed when the look keeps the sentence it was made against. A look re-sent without `against`, and a note printed raw, stay gray.

### Full 02-02 grid, at `2c0b29a`

Rows not in this relocate carry forward at their recorded place and were not rechecked.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | This relocate. Stays L3*. The save holds a file past 600 words. The draft check counts the standing summary trace. |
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
| II.C.2 open the file with a plain summary of the voice | L2* | This relocate. Stays L2*. Holds became asks. A trace that exists is not set beside its move. |
| II.C.3 point to it from where the humans already look | L3* | Carries forward. Not in this relocate. |
| III.A.1 Open saved voice skill | L3* | Carries forward. Not in this relocate. |
| III.A.2 Compare current voice | L3* | Carries forward. Not in this relocate. |
| III.A.3 Flag drift and old habits | L3* | Carries forward. Not in this relocate. |
| III.B.1 Revise changed moves only | L3* | Carries forward. Not in this relocate. |
| III.B.2 Match examples to new moves | L3* | This relocate. Stays L3*, the recorded place at `9b3abc5`. The look is tied to the sentence it was made against, the file says it is by the writer, and a look after the save lands as the next version. |
| III.B.3 Save in place | L3* | Carries forward. Not in this relocate. |
| III.C.1 Document what changed | L3* | Carries forward. Not in this relocate. |
| III.C.2 Identify source practice pieces | L2* | This relocate. Stays L2*. Older sources are noted and asked about. The two-piece count still counts them. |
| III.C.3 Explain rationale for change | L2* | This relocate. Stays L2*. Touched avoid items are printed and asked about when unnamed. `why: "x"` saves with no ask. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-2c0b29a-relocate-chair.md`.
