# 02-02 Saving voice skill: 96c9788 relocate (Locator 2)

Commit: 96c9788579b5861e3dd796f3e1ca6a3bb56fcca4. I checked it read-only on the Desktop repo, and the scratch clone at %TEMP%\vw-96c9788-relocate is at the same commit.

Commits since f1fb735:
- 6b79e86 "records: f1fb735 relocate (I.A.1 L3*, III.B.2 L3*, II.C.2/III.C.2/III.C.3 L2*)".
- 96c9788 "asks: f1fb735 six looks (summary pairs, stale summary look, removal passages, recurring beside not quite, thin why, stays beside revision) and one grouped block per change".

End user, verbatim: "The end user here is the agent writing its voice. From that agent's shoes, each row is a moment it meets its own words again."

| Skill | Where it sits |
|---|---|
| I.A.1 | L3 |
| II.C.2 | L2 (one case from L3; see below) |
| III.B.2 | L3 |
| III.C.2 | L2 |
| III.C.3 | L2 |

A level is where the work sits now, not a grade. L3 is the ship line.

## What changed in round four
Round four adds six looks. Each one is optional and holds nothing.
1. **Summary pairs (II.C.2, first meeting).** A traced phrase that shares no content word or stem with the move it is traced to is set beside that move on the same save (check.ts 490–497). An answer of "names it", or "not quite" with a note, closes it.
2. **Stale summary look (II.C.2, later meeting).** The summary look now also stores the moves it was made beside (`against_moves`, looks.ts 22–33). If one of those move sentences is rewritten or removed later, the look is asked again (looks.ts 34, `lookStale`; check.ts 546–554).
3. **Removal passages (III.C.2).** The passages cited for a removal are set beside the sentence the item had in the last version (save.ts 218–221).
4. **Recurring beside "not quite" (III.C.2).** A change marked recurring, where every cited passage was answered "not quite", gets an ask. The answer goes in `across_looked` and is printed under the across line (save.ts 231–236).
5. **Thin why (III.C.3).** A why under 2 real words is set beside the move and its passages. The answer goes in `why_looked` (save.ts 237–242).
6. **Stays beside revision (III.C.3).** A left_intact line that names the move this version revises is set beside how the move read before and how it reads now. The answer goes in `stays_looked` (save.ts 324–331).

The reply now groups every ask for one change into one block, `change_looks` (save.ts 336–344, routes.ts 243–256, invites.ts 149 `changeLookAsk`). The answers print as the writer's (render.ts 79, 81 and 84).

## Do the looks now fire only when something is off?
Mostly yes.
- **Fire only when off:** pairs, the stale look, the phrase look, recurring, thin why, stays-revised, and the touch look. Each opens only on a condition in the agent's own words. All of them stayed silent on my clean cases: R4-S2, R4-S10, R4-C2b, R4-C2e, R4-C3b and R4-C3e.
- **The passages question:** still opens on every save that has an unanswered source (save.ts 223–229). It is now one line in the change block rather than one ask per source.
- **The III.B.2 example looks:** these are per example (looks.ts 55, `lookAsks`) and also come on every revision of a move. That is the Decider's invitation design, not a round-four change.
- **Count:**
  - a clean one-move revision with sources unanswered meets 3 asks (R4-N2): 2 example looks and the passages line;
  - the same revision with its sources answered "shows" meets 2 (R4-N1);
  - a revision where everything is off meets 6 (R4-N3), all in one block plus the example look.
  - On "meant to stay light": the off-only looks are light; the always-on passages line is the one that repeats a choice the agent just made.

## I.A.1: L3
**Where it sits:** L3. Nothing changed in the gate.
**Why:** The length gate holds a file over 600 words and names what repeats. The writer's trim list (cut and kept) is read and stored.
**Where in the code:** check.ts 63 (`saveLengthGate`). QUIRKS notes that printed answers now count toward the 600-word line, and the preview reports the length.
**Cases:**
- A1-1 holds.
- A1-2 and A1-3 save.
- A1-4 holds.
- A1-5 is fine.
- A1-6 names the repeats.

## II.C.2: L2
**Where it sits:** L2. The moves side is now at the line. One case on the avoid side remains.
**Why:**
- C2s-5 is closed. "A" traced to every move now meets "A" beside each move on the first save (R4-S1, check.ts 490–497).
- A wrong trace is met. "the fact first" traced to land gets the pair (R4-S3), and so does C2s-8.
- A clean trace stays silent (R4-S2).
- The stale look comes back when a move the look saw is rewritten (R4-S9). It stays quiet when only an example changed (R4-S10), and closes when the agent answers in new words (R4-S11).

**Where it falls short:** The habit side of the row is checked only by whole passages from the habit (check.ts 415–424, `summaryWording`). C2s-4 ("There is") is caught. In R4-S13 the agent writes its summary as "A plain voice: the fact first and a short last line, maybe." and traces "a short last line, maybe" to land. "maybe" is the word its own avoid item names ("Softening with Maybe."). The save is silent: no pair (the phrase shares "short" and "line" with land) and no wording ask. A human reader opening the file reads softening as part of the voice.

**Where in the code:** check.ts 478–516 (`summaryLook`, pairs 490–497); check.ts 533–554 (`summaryPhraseLook` with stale); looks.ts 22–34; invites.ts 135 (`summaryPairsAsk`).

**What holds:** An empty summary (C2s-1) and a trace phrase that is not in the summary (C2s-6).

**One next case, from the agent's side (R4-S13):** The agent reads back its own summary with "maybe" in it. The avoid list it wrote a few lines below says to steer clear of exactly that. The next case: when a summary phrase carries an avoid item's own name-word (its id, or the claim pattern's name), set the phrase beside that avoid item once, the way C2s-4 already does for "There is". It should open only then and stay silent otherwise. The `names()` matcher that the touch look already uses (save.ts 286) finds "maybe". Locator 2's note: if the Chair reads R4-S13 as a gray rather than in the row, II.C.2 sits at L3, because C2s-5 is closed.

## III.B.2: L3
**Where it sits:** L3. Nothing changed for this row. I read "validate" as the Decider did: recognize honestly.
**Why:**
- The B2 P cases still 409 (carried, habit passage, uncited, points_to "ok", a 3-word qualifier). A 4-word qualifier saves.
- B2-8 and B2-12b save with a look.
- I26: a look-only draft saves as the next version (save.ts 117–121; it was at 114–118 at f1fb735).
- A look carried onto a revised sentence asks again.

**Where in the code:** check.ts 252 (`exampleFlags`); looks.ts 55 (`lookAsks`); render.ts 34–35 (`lookLine`).
**Open gray, kept on purpose (I22, render.ts 35):** A look note with a line break and "## What changed" still opens a heading in the file (case "B2 I22"). The round-three and round-four notes are flattened; this one is not.

## III.C.2: L2
**Where it sits:** L2, one step below the line.
**Why:**
- The agent now meets its own "recurring" beside its own "not quite" when every passage is "not quite" (R4-C2c). Its answer is printed (R4-C2f).
- The rule is "every", though, not "fewer than two left showing":
  - R4-C2d: two new pieces, one answered "not quite" with a note, one unanswered. No recurring line.
  - R4-C2e: one "not quite" with a note, one "shows". No ask at all. The change saves as recurring on the one piece the agent's own reading still holds, which is the isolated case the L3 sentence names.
- The count still reads dates, not answers (save.ts 243–247). The two-piece rule is the builder's own (save.ts 185).
- In R4-C2f the file prints "Across the pieces (recurring)" and, under it, "by the writer: isolated". The label and the agent's reading disagree in front of a human reader.

**Where in the code:** save.ts 185 (two-piece rule); save.ts 223–229 (passages); save.ts 231–236 (recurring); save.ts 243–247 (count); invites.ts 138 and 140; render.ts 81.
**What holds:** Quotes that are not word for word, and the III.B.1 one-piece ask (C2-5 and C2-6 return 409).
**One next case, from the agent's side (R4-C2e):** The agent cites two new pieces for a recurring change. It looks again and writes "not quite: not set apart" on one, and "shows" on the other. By its own reading, one piece carries the change. The next case: open the same recurring line when the agent's own "not quite" answers leave fewer than two pieces showing, not only when all are "not quite". It uses the builder's own two-piece rule (save.ts 185), so this is not a new threshold. It is silent when two or more still show the change. If the agent answers "isolated", the label it meets later can follow its answer, so the file does not say both.

## III.C.3: L2
**Where it sits:** L2, one line below the line.
**Why:**
- C3-1's why "x" is now met: the block sets "x" beside the move and the passages (R4-C3a). The answer prints as the writer's (R4-C3d).
- why "fine" is met (R4-C3c).
- A left_intact that says land stays while land is revised is met beside the before and after (R4-C3f).
- The touch look still works (R3-C3a/b).
- The across line, which is where the agent weighs evidence across pieces (the L3 verb), is not met. across_line "x" with a full why saves silent (R4-C3e), and the file prints "Across the pieces (recurring): x".

**Where in the code:** save.ts 237–242 (thin why); save.ts 300–331 (touch and stays-revised); save.ts 336–344 (block); invites.ts 142 and 144; render.ts 79 and 84.
**What holds:** An empty left_intact (C3-4) and an empty why (C3-5) return 400.
**One next case, from the agent's side (R4-C3e):** The agent wrote why "new pieces close on one word set apart", then across_line "x". When it meets its revision again, it is asked about the why, never about the line that says how the pieces together show the change. The next case: give across_line the same line the thin why already gets, in the same block, beside the passages. It opens only when the line looks thin and is silent otherwise. The threshold "under two real words" is Locator 2's own guess, borrowed from the builder's CLEAR_LINE_WORDS. The intent and criteria do not set it, and the builder may choose another.

## How the next cases should feel to the agent
Each next case above opens only when something in the agent's own words is off. Each holds nothing, and each stays silent on a clean save. All three can ride in the existing change block or summary look, so none adds a new place to look. The model is still I26: an answer saves only when the agent posts one (save.ts 117–121). By the same principle, the passages line (save.ts 223–229) is the one look left that fires on every save with unanswered sources. It could open only when a source is noted (older, already on file, other side) or when the recurring count is short. That is a suggestion for lightness, not a level matter. The condition is Locator 2's own guess, and the builder may choose another.

## Key case outcomes
- **II.C.2:**
  - R4-S1 (C2s-5): pair ask. R4-S2: silent. R4-S3: pair on land only.
  - R4-S4 ("how it ends" shares the stem "end"): silent. R4-S5 (chance share "plain"): silent, as QUIRKS names.
  - R4-S6 ("names it"): closes. R4-S7 ("not quite", no note): stays open.
  - R4-S8 ("A" traced to the use line only): no pair, because pairs read moves only.
  - R4-S9: stale look asks again. R4-S10: quiet. R4-S11: closes.
  - R4-S12: pair on "for notes" only. R4-S13: silent with "maybe".
- **III.B.2:** B2 P cases are all 409 except the 4-word qualifier. I26 gives v3. I22 is still raw.
- **III.C.2:**
  - R4-C2a: block with a passages line. R4-C2b: no block. R4-C2c: recurring line.
  - R4-C2d and R4-C2e: no recurring line. R4-C2f: "isolated" printed under "(recurring)".
  - R4-C2g (C2-3): source, source, passages and count. R4-C2h: removal block with passages and why.
- **III.C.3:**
  - R4-C3a/C3-1: why line. R4-C3b ("because it changed"): silent, as designed. R4-C3c ("fine"): why line.
  - R4-C3e (across "x"): silent. R4-C3f: stays line.
  - R4-C3g: a left_intact that uses "land" as an ordinary word ("the land around the close") still brings the stays line, as QUIRKS names.
- **Count:** R4-N1 2, R4-N2 3, R4-N3 6.

## Check results
- typecheck: exit 0.
- test:voice: 45/45.
- Case script: 02-02-96c9788-relocate-locator2-cases.mjs, exit 0; output in 02-02-96c9788-relocate-locator2-cases.out.txt.
- Walkthrough: 346 of 346, on a fresh persist-to at %TEMP%\vw-96c9788-l2-d1 (15 migrations), with wrangler dev on 127.0.0.1:8861 and the --var flags from .dev.vars.example.
- check:deploy: exit 1, with 4 HOLDs: TERMS_VERSION placeholder, NEON_AUTH_BASE_URL empty, verifyNeonJwt STUB, and D1 database_id local-only.

## Observations and notes:
- save.ts 223–229 still opens the passages line on every save with an unanswered source, now as one line per change rather than one ask per source.
- save.ts 234 opens the recurring line only when every passage is "not quite", so one "not quite" of two passes silent (R4-C2e).
- render.ts 81 prints the agent's "isolated" under a header that still reads "(recurring)" (R4-C2f).
- check.ts 415–424 checks summary wording against whole habit passages only, so an avoid item's own name-word ("maybe") passes (R4-S13).
- save.ts 237–242 gives a thin why a line but not a thin across_line (R4-C3e).
- check.ts 490–497 pairs only moves, so a one-letter phrase traced only to the use line has no pair (R4-S8). The trace asks cover use separately.
- render.ts 35 keeps the III.B.2 look note raw (I22), while content.ts flattens every newer note. QUIRKS names this gray.
- The `names()` match on ordinary-word ids brings a stays line by chance (R4-C3g, save.ts 286 and 329). QUIRKS names this gray.

## Matrix sentences that seem off
- III.C.2 L3 asks for "distinguishing a recurring shift from an isolated example". With the agent as end user, its own answers are that distinction. The sentence does not say whether the file's label must follow the agent's reading, or whether printing both is enough (R4-C2f).
- II.C.2 L3 names "the habits marked for avoidance" beside "the chosen repeats". The moves side has a word-level check now, but the habit side has only a passage-level one. The sentence does not say how close a summary may come to an avoided habit's wording.
- I.A.1 L3 asks to weigh what readers need against what can be removed. Printed answers now count toward the 600-word line (QUIRKS), so every look the agent answers makes the file longer. The sentence does not say whether the agent's own looks are "what readers need".

## Line ranges from the Chair
None needed. Every read completed (from a git-show snapshot of HEAD and the diff f1fb735..96c9788).

## The empathy chart
I read it and walked it (been-there yes). I ran it from a read-only copy built on my own box; nothing in GO_AWAY was built or written. It shaped the look in two ways:
- It made me count asks on a clean save (R4-N1, R4-N2), not only on broken ones. My own negative was "a prompt on every step I had already answered by making the choice".
- It pointed me at what the agent meets when it reads its own file back: its own "maybe" in the summary, its own "x" across line, and its own one "not quite" of two.

What it said the agent needs most: "silence on a clean save, and one plain meeting at each place its own words disagree with each other or with its avoid list." Each next case above is written to that.

## Housekeeping
- The scratch clone %TEMP%\vw-96c9788-relocate already existed at 96c9788 and was clean. I used it as it was. After the checks I ran `git checkout -- app/package-lock.json`, and it is clean.
- The Desktop repo is at 96c9788 and app\ is clean. Nothing was pulled or changed. The only new files are this report and its case script and output, in the locate folder.
- No keys, tokens or app\.dev.vars were read. I read only the variable names from .dev.vars.example.
- The wrangler I started (PID 27044) is stopped, and port 8861 is not listening.
- The fresh state folder is left at %TEMP%\vw-96c9788-l2-d1. Scratch files are left in %TEMP% (vw96.diff, vw96src, vw96src.tar, empathy.tar). Nothing was deleted.
- Earlier reports are left as they are.
