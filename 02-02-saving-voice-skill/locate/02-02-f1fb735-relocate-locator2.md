# 02-02 Saving voice skill: f1fb735 relocate (Locator 2)

Commit: f1fb735d268b0bf50e12aa23562d911a0a3bac82, checked on the Desktop repo and on the clone at %TEMP%\vw-f1fb735-relocate.
Commits since 2c0b29a: 44accb8 "records: 2c0b29a relocate (I.A.1 L3*, III.B.2 L3*, II.C.2/III.C.2/III.C.3 L2*)" and f1fb735 "02-02 round three".
End user, verbatim: "The end user here is the agent writing its voice. From that agent's shoes, each row is a moment it meets its own words again."

| Skill | Where it sits |
|---|---|
| I.A.1 | L3 |
| II.C.2 | L2 |
| III.B.2 | L3 |
| III.C.2 | L2 |
| III.C.3 | L2 |

A level says where the skill sits now. It is not a grade. L3 is the ship line.

## What changed in round three
Round three adds three new looks. Each one sets the agent's own words beside the thing they are about, and each one is optional and holds nothing.
- **II.C.2 phrase look** (check.ts 516, `summaryPhraseLook`). A revision may remove or rewrite a move that an earlier summary trace phrase pointed at. When that happens, the phrase is set beside the moves as they are now. The answer goes in `summary_looked`. It is stored with `against` (looks.ts 18, `settleSummaryLook`) and printed under the summary.
- **III.C.2 passage look** (save.ts 205–213). Each cited source is set beside the move sentence or the habit it is cited for. The answer goes in `looked` on the source and is printed beside it (render.ts 69).
- **III.C.3 touch look** (save.ts 143–151 and 281–289). When left_intact, why or across_line names an avoid item, and that item's passage is also the change's example or a source, the two are set side by side. The answer goes in `touch_looks` and is printed under the change (render.ts 70).
- Notes on the new looks are flattened to one line (content.ts 78–80). The III.B.2 example-look note still prints raw (render.ts 30). QUIRKS keeps this gray on purpose.

## I.A.1: L3
**Where it sits:** L3. Nothing changed for this skill.
**Why:** The length gate still holds a draft over the limit and names what repeats. The writer's trim, cut and kept lists are read and stored as given.
**Where in the code:** check.ts 63 (`saveLengthGate`).
**Cases:**
- A1-1 holds at 991 words.
- A1-2 (a kept part "x" that needs "x") saves.
- A1-4 (empty kept) holds.
- A1-5 (259 words) is fine.
- A1-6 names the repeats.

## II.C.2: L2
**Where it sits:** L2.
**Why:** The new phrase look is real. When a move under a traced phrase is removed or rewritten, the agent meets its own summary phrase again, beside the moves as they now stand.
- R3-S1: the fact move is removed. The ask sets "the fact first" beside the one move left.
- R3-S5: a one-letter phrase "A" traced to fact gets the same look once fact is removed.
- The look fires only on a later revision. On the save where the trace is made, nothing is set beside it. C2s-5 still gives zero asks.
- Only a removed or rewritten move opens the look. R3-S3: with no earlier trace, there is nothing to look at.
- R3-S2: the agent answered "still describes" while the fact move was gone. The look closed, as designed: any answer is kept.

**Where in the code:** check.ts 516–535 (`summaryPhraseLook`); looks.ts 18 (`settleSummaryLook`); invites.ts 111 (`summaryPhraseAsk`); render.ts 34 (`summaryLookLine`).
**What holds:** An empty summary (C2s-1) and a trace phrase that is not in the summary (C2s-6).
**One next case, from the agent's side (C2s-5):** The agent traces the one letter "A" to every move and to the use line on its first save. It never meets that trace beside the moves it claims to name. The meeting comes only if a later revision removes one of those moves (R3-S5). The next case is: when a trace phrase looks off, set that phrase beside the moves it is traced to on the same save. "Off" here means the phrase holds under 2 real words, or shares no word or stem with its move. That threshold is Locator 2's own guess, not set by the intent or the criteria, and the builder may choose another. This corrects the 2c0b29a report's next case, which said "always send the pairs." The pairs should show only when the trace looks off, not on every save. That way the agent sees "A" next to "I end a piece on a short sentence…" before a human reader of the summary does, and a clean trace stays silent.

## III.B.2: L3
**Where it sits:** L3. Nothing changed for this skill. I read "validate" as the Decider did: recognize honestly.
**Why:** Carried examples, habit-passage examples and uncited examples still 409 until the agent swaps them or adds a qualifier of 4 real words. A points_to under 2 real words also 409s.
**Where in the code:** check.ts 264 onward (`exampleFlags`); save.ts 223–225; render.ts 26–30 (`lookLine`).
**Cases:**
- All the B2 P cases are 409, except the one with a 4-word qualifier, which saves.
- B2-8 and B2-12b save with looks: 1.
- B2-8 + shows saves with looks: 0.
- I26: a look-only draft saves as v3.
- A look carried onto a revised sentence asks again.
**Open gray, kept on purpose (I22, render.ts 30):** A look note with a newline and a heading still splits the file. A "## What changed" line lands on its own line. The new looks flatten their notes; this one does not.

## III.C.2: L2
**Where it sits:** L2.
**Why:** The new passage look puts each cited passage beside the move sentence it is cited for, and the file prints the agent's answer beside the source (R3-C2a, R3-C2b).
- The "recurring" label does not follow the agent's own reading. In R3-C2b, a change marked recurring rests only on the two version-1 sources. The agent answers "not quite" on both, with notes like "old two-word close, not the new one-word close". The change still saves as recurring.
- The count leaves out the agent's answers. save.ts 216–219 counts pieces by date only, not by what the agent said they show. The file prints "(0 of 2 pieces written since the version before.)" for a human reader.
- R3-C2a: sources that do not show the move, answered "shows", save and print "shows". This is as designed: the reading is the agent's.

**Where in the code:** save.ts 182–219 (passage look 205–213; count 214–219); invites.ts 102 (`countAsk`) and 115 (`passageAsk`); render.ts 68–69.
**What holds:** Quotes that are not word for word, and the III.B.1 one-piece ask.
**One next case, from the agent's side (C2-3, extended as R3-C2b):** The agent cites two older pieces for a recurring change. It then reads both as "not quite" against the move it just wrote, and its file still says "recurring". The next case is: when the agent's own "not quite" answers leave fewer than 2 pieces that show the change, set the "recurring" label beside those two answers. Or bring the same one-piece ask it already meets under III.B.1. That way the label it meets later matches its own reading. The human reader named in the intent would then see a "recurring" that agrees with the writer's own notes.

## III.C.3: L2
**Where it sits:** L2.
**Why:** The new touch look works. In R3-C3a, left_intact names "there" while a source is the There-is passage, and a touch look is asked (via left_intact). In R3-C3b, the agent answers "stays clear" with a note, and the file prints it under the change.
- A why or across_line that says nothing still saves with no ask. C3-1 and R3-C3c (why "x", across_line "x") save with no rationale ask. In R3-C3d, only left_intact "x" draws an ask (`staysAsk`), even when the change is "kind old habit".
- The agent never meets its own empty why again until it reads the file and finds "revise move land (growth): x".

**Where in the code:** save.ts 143–151 and 281–293; invites.ts 107 (`staysAsk`) and 118–119 (`touchLookAsk`); render.ts 70–71.
**What holds:** An empty left_intact (C3-4) and an empty why (C3-5), both 400.
**One next case, from the agent's side (C3-1):** The agent saves why "x" and across_line "x". The save reply already sets its sources beside the move (passage_looks). It does not set the agent's own why line beside them. The next case is: when why or across_line looks off, give the same kind of optional look. "Off" here means the line holds under 2 real words. That threshold is Locator 2's own guess, not set by the intent or the criteria, and the builder may choose another. Show "x" beside the move sentence and the cited passages, and ask whether it says why this change was made. Then the agent meets its own line before the file shows "x" to a later reader. A why that already says enough stays silent.


## How the next cases should feel to the agent
From the agent's side, each next case is an optional look that shows only when something in its own words is off, holds nothing, and stays silent on a clean save, so a revision does not become a wall of prompts against a slice "meant to stay light". I26 is the model: the answer is saved only when the agent posts one (save.ts 114–118). Round three already adds three looks (check.ts 516, save.ts 205–213, save.ts 143–151 and 281–289). The phrase look and the touch look already fire only when something may be off: a traced move is removed or rewritten, or a named avoid item has its passage also in a source or the example. The passage look does not. It fires on every cited source that has no answer yet (save.ts 209–212), so every save with sources gets a prompt, even when the passages sit cleanly beside the move.

## Key case outcomes
- B2 P carried, habit, uncited, points_to "ok" and the 3-word qualifier: all 409. The 4-word qualifier saves v2.
- I26: a look-only draft saves v3. I22: the raw note splits the file.
- C2-1 through C2-4 save with notes and asks. C2-3 saves "recurring" on 0 of 2 new pieces, with a count ask and passage looks.
- R3-C2a: a "shows" answer is printed beside each source. R3-C2b: "not quite" on both sources, still recurring. R3-C2c: a source-look note with a newline and heading is flattened to one line.
- C3-1 and R3-C3c: no ask. C3-2 and C3-3: staysAsk. C3-4 and C3-5: 400.
- R3-C3a: a touch look via left_intact. R3-C3b: "stays clear" is printed.
- C2s-1 holds. C2s-5 and R3-S4: zero asks. R3-S1 and R3-S5: phrase looks. R3-S2: closed by the answer. R3-S6: the summary_looked note is flattened.

## Check results
- typecheck: exit 0.
- test:voice: 38/38. This includes "II.C.2 phrase look", "III.C.2 passage look" and "III.C.3 touch look".
- Case script: 02-02-f1fb735-relocate-locator2-cases.mjs, run with exit 0. Output is in .cases.out.txt.
- Walkthrough: 342 of 342. It ran against a fresh persist-to at %TEMP%\vw-f1fb735-l2-d1 (15 migrations), with wrangler dev on 127.0.0.1:8859 and the --var flags. Wrangler was stopped afterwards, and the port is no longer listening.
- check:deploy: exit 1, with 4 HOLDs: TERMS_VERSION placeholder, NEON_AUTH_BASE_URL empty, verifyNeonJwt STUB, and D1 database_id local-only.

## Observations and notes:
- The passage look (save.ts 209–212) fires on every cited source that has no answer yet, so it is a prompt on every save with sources, not only when something is off.
- save.ts 211 closes the passage look on "not quite" + note, but save.ts 216–219 still counts that piece toward "recurring".
- render.ts 70–71 prints the agent's touch-look answer ("How this change touches…") before the "Touches:" line it answers.
- render.ts 30 keeps the III.B.2 look note raw (I22), while content.ts 78–80 flattens the new look notes. QUIRKS names this gray.
- check.ts 516 opens the phrase look only when a traced move is removed or rewritten, so a thin trace on the first save is never set beside its moves.
- QUIRKS credits round-three closures to cases S9, C2 and R3b from the 2c0b29a relocate. Those are Locator 1's cases, not mine.

## Matrix sentences that seem off
- III.C.2 L3 asks the agent to tell recurring evidence from isolated evidence. With the agent as end user, its own "not quite" is that call. The code records the call but does not count it, so it is unclear whose call the sentence asks for.
- II.C.2 names human readers of the summary, but every check is a look the writer answers. The sentence does not say whether one look by the writer is enough for L3.

## Line ranges from the Chair
None needed. Every read completed.

## Housekeeping
- The clone already existed at f1fb735. After the checks I ran `git checkout -- app/package-lock.json`, and the clone is clean.
- The Desktop repo is at f1fb735 and app\ is clean. Nothing was pulled or changed.
- No keys, tokens or .dev.vars were read.
- The wrangler process I started is stopped, and port 8859 is free.
- The fresh state folder is left at %TEMP%\vw-f1fb735-l2-d1.
- Earlier reports are left as they are.
