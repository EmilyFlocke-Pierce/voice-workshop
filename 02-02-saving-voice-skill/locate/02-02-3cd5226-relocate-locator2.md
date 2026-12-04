# 02-02 Saving voice skill: 3cd5226 relocate, III.C.3 only (Locator 2)

Commit: 3cd5226935c9dd5de159526d50c52976e72a98d2, checked read-only on the Desktop repo. My scratch clone is at the same commit.
Commits since 96c9788: ffa032b "records: 96c9788 relocate (I.A.1, II.C.2, III.B.2, III.C.2 L3*; III.C.3 L2*)" and 3cd5226 "asks: 96c9788 two III.C.3 cases (stays line beside removals and revised avoid items; thin across_line look in the change block)".
End user, verbatim: "The end user here is the agent writing its voice. From that agent's shoes, each row is a moment it meets its own words again."

| Skill | Where it sits |
|---|---|
| III.C.3 Explain rationale for change | L3 |

A level is where the work sits now, not a grade. L3 is the ship line.

## What the work does well for the intent
The intent is "why these moves changed and why the others stay, including any avoided habits the change touches." The work answers each part of that sentence at the moment the agent meets its own words, and it stays quiet when the agent has said something real.

1. **The 96c9788 next case is built.** My R4-C3e case, across_line "x" saving silent, now gets a question in the change's block: `acrossLineAsk` (invites.ts 149), opened by `thinLine` (save.ts 246–248). It sets the line beside the passages, the change's recurring label, and the agent's own reason. The answer goes in `line_looked`, and the file prints it under the across line (render.ts 81). It is the same shape as the thin why, and the same line, `CLEAR_LINE_WORDS` (check.ts 88). The builder reused its own rule and added no new threshold.
2. **All three explaining lines now meet the agent in one place.** The reason (save.ts 240–243), the across line (save.ts 246–249) and left_intact (save.ts 346, `staysAsk`, with the touch asks) each open only when the line is thin or names nothing. They all ride in the change's one block (save.ts 350–355, `changeLookAsk`), so the agent reads one meeting per change. R5-A9: why "x" and across "x" together give one block with two questions.
3. **"Why the others stay" is held to what actually happened.** A left_intact line that says a move stays while this version removes it is set beside the sentence it had, and "this version removes it" (save.ts 337–343; R5-B1, invites.ts 146). The same goes for an avoid item removed (R5-B4) or reworded (R5-B5). The ask says plainly when only other parts of a move changed (R5-B8: "It reads … other parts of it changed in this version."). The answer prints as "against this removal" or "against this revision" (render.ts 85).
4. **"Avoided habits the change touches" are found and set beside the agent's own line.** The touch is found by overlap with the habit's passages (save.ts 296–310). Where the agent's line names the item, the line is set beside that passage (save.ts 316–327; R3-C3a). Where the agent's line does not name it, the agent is asked once (save.ts 328; C3-7). The file prints "Touches:" (render.ts 86). This is the strongest part of the row.
5. **Silence on a clean save.** R5-A1: a clean revision with a real why, a real across line, answered passages, and a left_intact that names nothing it revised opens no III.C.3 question. R5-N4 (a removal whose left_intact names others) counts 0 asks. The only 2 asks on the clean revision are the III.B.2 example looks, which belong to another row.
6. **A removed move still gets a rationale.** The removal's block shows the sentence the move had, the cited passages, and the reason (R4-C2h and R5-B1). Nothing is skipped because the sentence is gone from the draft.
7. **The agent's answers print as the agent's, in one line.** Each answer is flattened and labelled "by the writer" (content.ts 76–83, render.ts 79–85). R5-A8 and R5-E4: a `line_looked` note with a line break and "## What changed" prints as one line, so a note cannot open a heading in the file. Stray answers are dropped when the question did not apply (R5-A7).
8. **Three things still hold, and nothing else does.** An empty why or across_line returns 400 (C3-5). An empty left_intact returns 400 (C3-4, save.ts 286). Everything else is an optional ask. This matches "meant to stay light".

## Level, why, and evidence
**L3.** The L3 sentence has three parts. The workshop meets the agent at each one.
- *Weigh evidence across practice pieces:* across_line is required. A recurring change with one piece is held for a second piece or a watch (C2-5, C2-6 return 409). A recurring label beside all-"not quite" passages is asked about (R4-C2c). A thin across line is asked about (R5-A2, R5-A3).
- *Justify why these moves change while others stay:* the reason is required, a thin one is asked about (R4-C3a, R4-C3c), and a left_intact that names no stayer is asked about (C3-2, C3-3). A line that names the revised or removed item is set beside what happened to it (R5-B1, R5-B4, R5-B5, R5-B7, R5-B8).
- *Including avoided habits affected:* touches are found and printed, and the agent's line is set beside the habit's passage (R3-C3a/b, C3-7).

At 96c9788 the reason this row sat at L2 was one silent place: across_line "x" (R4-C3e). That place is now met (R5-A2). I looked for another place where the agent's own words are off and the workshop says nothing, and found only the grays below. None of them is a place where a real explanation is missing from a normal save.

**Grays near the edge (they do not hold the level):**
- A two-word line that says little ("same pattern") passes silent (R5-A4), and a copied why and across_line also pass (R5-E1). The ask opens on a count of real words. The code cannot read whether a line is true. QUIRKS says the same ("no word floor"), and it is the right limit.
- An ordinary-word id brings a stays line by chance (R5-B10: left_intact "there is nothing else to change" while the `there` item is removed). It costs the agent one optional line. QUIRKS names it.
- A touch is found only from the habit's passages, so a habit named only in left_intact, with no passage in the change, has no touch look (save.ts 316–318). QUIRKS names it, and left_intact carries it.

**One thing I would not turn into a case.** The grays above are not worth a new look. Each would fire on a save where the agent wrote something plausible, which is the wall of prompts the slice is meant to avoid. If the builder wants one, the only one that opens on an off line and not on a clean save is copied lines (R5-E1: why and across_line word for word the same). That condition and the idea are Locator 2's own guess, not set by the intent or the criteria, and the builder may choose another or leave it.

**What holds:** An empty why, an empty across_line and an empty left_intact (400, C3-4, C3-5, save.ts 286). A recurring change on one piece (409).

## Cases tried
Script: 02-02-3cd5226-relocate-locator2-cases.mjs; output: 02-02-3cd5226-relocate-locator2-cases.out.txt. It re-runs the earlier III.C.3 cases (C3-1 to C3-8, R3-C3, R4-C3) and adds round five.
- R5-A1 clean: 0 III.C.3 questions. R5-A2 across "x": across_line question. R5-A3 "ok": question. R5-A4 "same pattern": silent.
- R5-A5 "x" answered with "says it": closes, and the file prints the answer. R5-A6 an empty `line_looked`: stays open. R5-A7 a stray `line_looked` with a full line: dropped. R5-A8: flattened.
- R5-A9 why "x" and across "x": one block, two questions. R5-A10 one piece: 409, as before. R5-A11 across "x" on an avoid item removal: across_line question plus the touch question.
- R5-B1 removing fact with "fact stays": stays question. R5-B2 left_intact naming others: silent. R5-B3 answered "not quite": printed "against this removal".
- R5-B4 removing the avoid item maybe: stays question. R5-B5 rewording the avoid item there: stays question. R5-B6 left_intact naming others: silent (the item's passages still bring source, passages and touch questions, which belong to III.C.2 and the touch look).
- R5-B7 and R5-B8 revising land: stays question, and the "other parts changed" wording when only examples change. R5-B9: "the land around the close" does not name fact, silent.
- R5-B10 ordinary-word id: stays question by chance.
- R5-E1 copied lines: silent. R5-E2 two changes, all four lines thin: two blocks, 7 asks in total (4 block questions and 3 example looks).
- R5-N1 clean 2 (example looks only); R5-N2 why "x" and across "x" 4; R5-N3 removal with left_intact naming fact 1; R5-N4 removal with left_intact naming others 0.

## Observations and notes:
- save.ts 246–248 opens the across_line question on under two real words, the same line as the thin why at save.ts 240–243. That is the builder's own threshold.
- save.ts 248 drops a stray `line_looked` when the line is not thin, and render.ts 81 prints it only when it was kept (R5-A7).
- save.ts 337–343 handles removals and revised avoid items with the same matching as before, so the answer prints "against this removal" at render.ts 85.
- save.ts 292–293 matches an item by id, claim pattern or a three-word run, so an id that is an ordinary word ("there") can match by chance (R5-B10).
- save.ts 316–318 skips the touch look when no passage of the habit is in the change, so a habit named only in left_intact has no touch look.
- save.ts 346 opens the stays question only when left_intact names no stayer at all, so one named item closes it for the rest.
- invites.ts 149 reads the across_line question to the agent beside "this change is marked recurring", which is how a thin line meets its own label.
- render.ts 79–85 prints every III.C.3 answer as "by the writer", and content.ts 76–83 flattens each answer.
- Nothing under QUIRKS contradicts what I found. The two grays above (ordinary-word id, no touch without a passage) are already named there.

## Matrix sentences that seem off
- III.C.3 L3 says "weigh evidence across practice pieces". With the agent as end user, the weighing is its own across_line and its answers on the passages. The code checks that the line is not empty or thin, and sets it beside the passages. It cannot read whether the weighing is sound. The sentence does not say whether setting the agent's words beside its evidence is enough.
- III.C.3 L2 and L3 both ask for evidence linked to moves, but that link is also III.C.2's row. The two rows share the cited passages, so one gap in the passages (for example a source answered "not quite") reads as a gap in both.

## Check results
- typecheck: exit 0.
- test:voice: 47/47. This includes "III.C.3 stays look, round five" and "III.C.3 across line look" (voice.test.ts 1143 and 1177).
- Case script: exit 0.
- Walkthrough: 347 of 347, on a fresh persist-to at %TEMP%\vw-3cd5226-l2-d1 (15 migrations), with wrangler on 127.0.0.1:8862 and the --var flags from .dev.vars.example. The III.C.3 round-five check passes.
- check:deploy: exit 1, with the same 4 HOLDs (TERMS_VERSION placeholder, NEON_AUTH_BASE_URL empty, verifyNeonJwt STUB, D1 database_id local-only). No change.

## The empathy chart
I read it and walked it (been-there no) from a read-only copy on my box; nothing in GO_AWAY was written. It made me ask what the agent needs from this row: "to be asked once, where its own explanation and its own evidence disagree, and to be left alone when it has said something real." It kept me from turning the grays into new looks, since each one would meet a plausible line with a prompt.

## Housekeeping
- A folder %TEMP%\vw-3cd5226-relocate already existed with a fresh timestamp, mid-clone and with a half-written index, so I did not touch it. I made my own clone at %TEMP%\vw-3cd5226-relocate-l2 at the same commit. Its app\node_modules is a junction to the 96c9788 clone's node_modules, which is unchanged (package files did not change between the two commits).
- After the checks I ran `git checkout -- app/package-lock.json` in my clone, which is clean at 3cd5226.
- The Desktop repo is at 3cd5226 and app\ is clean. Nothing was pulled or changed. The only new files are this report and the case script and output in the locate folder.
- No keys, tokens or app\.dev.vars were read. I read only variable names from .dev.vars.example.
- The wrangler I started (PID 21332) is stopped, and port 8862 is not listening.
- Left in place: %TEMP%\vw-3cd5226-l2-d1, my scratch files in %TEMP% (vw3cd, vw3cd.tar), and /tmp files on the box. Nothing was deleted. Earlier reports are untouched.
