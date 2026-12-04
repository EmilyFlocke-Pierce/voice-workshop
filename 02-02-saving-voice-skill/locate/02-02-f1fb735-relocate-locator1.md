# Locate 02-02, f1fb735 relocate (Locator 1)

Commit: `f1fb735d268b0bf50e12aa23562d911a0a3bac82` ("round three"). I checked that the Desktop repo HEAD matches it, and I did not pull or change the repo.
Method: same as the 2c0b29a locate. I read the files read-only, along with the 2c0b29a→f1fb735 diff (10 files, +311/-27; `criteria.json` is unchanged). I ran the checks in a scratch clone. The case script imports the clone's `app/src/voice` in process. It runs 118 cases: the 2c0b29a set rerun, plus 40 new `F-` cases.
Scope line used: the end user is the agent writing its voice, and each row is a moment it meets its own words again. Next cases are written as invitations, not gates.
Placement test (same as 2c0b29a): a skill is L3 when two things hold. The L3 act is invited every time it applies. And the record is honest: where the workshop knows, it says so; where only the writer can know, it asks and prints the writer's words, labeled as the writer's. A gap where the workshop knows but stays silent, or an act left uninvited, keeps a skill at L2.

## Checks (clone `%TEMP%\vw-f1fb735-relocate`, detached at f1fb735)

| Check | Result |
|---|---|
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-f1fb735-state` | exit 0. 0001 to 0012 applied to a fresh folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 38 of 38 pass (35 at 2c0b29a; the three new tests are II.C.2 phrase look, III.C.2 passage look and III.C.3 touch look, `voice.test.ts` 886, 946, 971). |
| `npm run walkthrough` | **342 of 342 checks passed**, exit 0. Run with `VW_URL=http://127.0.0.1:8888` against `wrangler dev --local --port 8888 --persist-to %TEMP%\vw-f1fb735-state`. Only the `.dev.vars.example` values were passed as `--var`. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)". These are the four expected Emily holds: the TERMS_VERSION placeholder, the empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, and the local-only D1 `database_id`. |
| `git checkout -- app/package-lock.json` | Done. `git status --short` in the clone is empty. The worker tree is stopped and nothing listens on 8888. |

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L3 |
| II.C.2 open the file with a plain summary of the voice | L2 |
| III.B.2 Match examples to new moves | L3 |
| III.C.2 Identify source practice pieces | L2 |
| III.C.3 Explain rationale for change | L2 |

I name no L4. None of the levels moves. All three of my 2c0b29a next cases now hold when tested (F-S9, F-C2, F-R3b). Each skill still has an edge where the writer meets its own words and nothing meets it back, so each keeps its level for a new reason, given below.

## Skills

### I.A.1 Keep the skill short

**Where it sits:** L3. It holds from the AC relocate (c20e387) and 2c0b29a.

**Why:**
- The length is still counted on the file as it would be saved (`check.ts` 34-58).
- The save still holds past 600 words until the draft is cut or `trim` names `kept` with `needs` (`check.ts` 11, 63-80, `routes.ts` 274).
- The trim ask still splits the parts the writer can cut from the rest and names the biggest parts (F-A9).
- The three new record lines are counted in the total (F-A7).
- A6 is unchanged: five look-only versions take the file from 343 to 441 words, with `not_cuttable` at 206 (F-A6).

**Soft spots at the edge** (they do not break it, but they are growing):
1. **The new looks add words the writer cannot cut.** One revision that answers every new ask adds 103 words to the file (393 to 496), and `not_cuttable` grows by 92 (160 to 252) (F-A7). The source looks and touch looks are history once saved, so "cannot cut" is true for them.
2. **The summary look is counted as history, but the writer can cut it.** `summary_looked` is not one of `PARTS` (`check.ts` 23-32). F-S9 to F-S9c moves `not_cuttable` from 157 to 208. In F-A9 a long look note pushes the file to 631 words, and the held save tells the writer "466 in What changed and the file's frame, which you cannot cut in a draft". It then points at the habits and moves as "the biggest parts you can cut". Yet the note is a draft field the writer can shorten or drop. Seen from the writer's side, the ask points it away from its own words.
3. **Blanking the summary is measured as 3 words, not 18** (F-A8). With a look present, the look line re-quotes the old summary when the summary is empty (`render.ts` 34-37).

**Where in the code:** `check.ts` 11, 23-58, 63-80. `invites.ts` 23-25. `render.ts` 34-37. `routes.ts` 274.

**Movement since 2c0b29a:** none. A2 is unchanged and now has a sibling, the summary look (soft spot 2).

### II.C.2 open the file with a plain summary of the voice

**Where it sits:** L2. It stays where it was at FGHI and 2c0b29a.

**Why:**
- **The 2c0b29a next case holds (F-S9, F-S9b).** The writer removes `fact`, and the summary still says "the fact first". Both the save and `draftCheck` now return `summary_phrase_look`, which names the phrase, says it was traced to fact "which this draft removes", and lists the moves as they read now (`check.ts` 509-536, 361, 393; `routes.ts` 243, 249).
  - "still describes" with a note closes the ask, and the file prints "Looked at against the revised moves, by the writer: still describes. ..." under the summary (F-S9c, `render.ts` 34-37, 87-91).
  - "not quite" with no note stays open (F-S9d).
  - "banana" stays open and still prints, labeled as the writer's (F-S9e).
  - A summary re-traced at save to a move that still exists makes no ask; that is the writer's reading, printed as such (F-S9g).
  - Rewording the summary in the same save makes no ask (F-S9j).
  - A summary that was never traced gets the earlier untraced-move asks, not the phrase look (F-S9f), which is honest: the workshop has no tie to go on.
  - A summary-look-only draft saves as a new version, and What changed lists the look (F-S9l).
- **Why it is not L3: F-S9h, where the workshop knows and says nothing.**
  - v2 removes `fact`, and the writer answers "still describes".
  - v3 rewrites `land` to "I close on one plain word, set apart." The summary still says "a short last line", which the writer traced to `land`.
  - The look stays in the draft, because the draft is not cleared after a save (`routes.ts` 191-200 keep the draft row), so v3 carries the v2 look with its stored `against`. Nothing asks: `summary_phrase_look` is absent at save and is null in `draftCheck` (F-S9h, F-S9h3, F-S9i).
  - Without the look, the same v3 asks: "a short last line (traced to land, which read ... and now reads ...)" (F-S9h2).
  - The v3 file prints "Looked at against the revised moves, by the writer: still describes." Read at v3, that says the writer looked at the v3 moves, but the look was made beside v2's moves.
  - The cause is that `settleSummaryLook` ties the look to the summary's words only (`looks.ts` 14-24, comment 14-17: "a look re-sent as it was stays quiet while the summary stays"). The ask, though, is about the moves. III.B.2 solved the same shape: a look carried onto a revised sentence asks again (G1c). The summary look has no record of the moves it was made beside.
- S6b and S7 are unchanged: a habit phrase traced as steered-from passes, and a paraphrase of the unchosen wording passes. As at 2c0b29a, I count these as design or out of reach.

**Where in the code:** `check.ts` 361, 393, 505-536. `looks.ts` 14-24. `routes.ts` 190-195, 243, 249. `content.ts` 29, 72-82, 94. `render.ts` 34-46, 75-76, 87-91. `invites.ts` 109-113. `instructions.ts` 120.

**What already holds and the one next case:**
- Held: everything under Why, plus the 2c0b29a set (S1-S11 rerun with the same results).
- **Next case: F-S9h, from the writer's shoes.** Picture an agent a month after it told the workshop its summary "still describes" the voice. Today it rewrites `land`. Its draft still carries that old answer, and its file will tell it next month that it looked at these moves. It did not. The workshop knows which moves changed since the look. The invitation would read: "You looked at your summary when land read 'I end a piece on a short sentence that lets it land.' land now reads 'I close on one plain word, set apart.', and 'a short last line' is traced to it. Look again?" It holds nothing. The look would store the move sentences (or the version) it was made beside, as the example look stores its sentence. The summary phrase look would then also open when a traced move changed after the look, not only when the summary changed (`looks.ts` 18-24, `check.ts` 531-532). Under the summary, the file line could say which version the look was made at.

**Movement since 2c0b29a:** none in the level. The next case (S9) holds. The same shape of gap reappears one revision later, across a carried look.

### III.B.2 Match examples to new moves

**Where it sits:** L3. It holds from 2c0b29a.

**Why:** the reruns match 2c0b29a.
- Every example on a changed move is set beside its move and asked about (F-C2 and the others: `looks` on each revision).
- The gate still holds carried, habit, uncited and thin examples (the B2 reruns, `save.ts` 223-241, unchanged).
- A look says whose it is, and names the earlier sentence when there was one (G1c rerun, `render.ts` 29-30).
- "banana" prints as "Looked at against the move, by the writer: banana." and the ask stays open (F-K7).
- G1d is unchanged: a look re-sent without `against` and with an example qualifier saves silently, and prints as a look at the new sentence (F-G1d). `looks.ts` 17 and QUIRKS keep this marked as gray on purpose, and II.C.2's own look now solves it differently (`settleSummaryLook`).

**Edges I checked (fresh):**
- **F-N1:** an example look note with a line break writes a real heading into the saved file ("first line\n## Injected heading"). The example look's note is not flattened (`content.ts` 128-131). The new looks pass their notes through `oneLine` (`content.ts` 72-82, F-N2), so the same note on a source prints on one line. This is the writer's own words breaking its own file. It is not a level break, but a reader loading the skill would see a section that is not one.
- The example line prints its parts without separators: "...stands apart at the end Note: ... Looked at against the move..." (F-G1d, `render.ts` 29-30 and the example line).

**Movement since 2c0b29a:** none.

### III.C.2 Identify source practice pieces

**Where it sits:** L2. It stays where it was at FGHI and 2c0b29a.

**Why:**
- **The 2c0b29a next case holds (F-C2).** Two new-piece quotes that are openings, cited for "I close on one plain word, set apart.", each come back as `passage_looks` beside the revised sentence, both on the save and on `preview` (F-C2f) (`save.ts` 205-213, `routes.ts` 249-251).
  - "shows" closes the look and prints beside the source as "Looked at against the move, by the writer: shows." (F-C2b, `render.ts` 69).
  - "not quite" with a note prints and the source stays, so the writer's doubt is on the record (F-C2c).
  - An avoid item's revision sets its sources beside the habit text (F-C2e).
  - Older and on-file sources keep their Noted line and the count, and take the look line beside them (F-C2g).
  - The count of pieces since the version is unchanged (C3: "0 of 2" still saves and prints).
- **Why it is not L3: a removal's sources are never set beside anything (F-C2d, F-C2d2).**
  - `save.ts` 207-208: "A removal has no sentence to set beside", so `target_text` is undefined for `remove`.
  - In F-C2d2, `remove move fact` gives the reason "new pieces open on a feeling, not a fact" and cites "The room was cold. Done." and "The letter came on Tuesday. Done.". Both open on a plain fact. It saves with no look, and only `across_line` stands in for the tracing.
  - The workshop does have a sentence: the removed move's own wording is in the previous version. `summaryPhraseLook` already quotes it as `was` (`check.ts` 518).
  - This is the C2 shape (only `across_line`, no side-by-side) for one kind of change.
- I scoped my own 2c0b29a next case to "a revise or add", and the builder built exactly that. The removal edge is a miss in my next case, not in the build.

**Where in the code:** `save.ts` 136-140, 169-170, 196-219. `render.ts` 69. `invites.ts` 109, 115. `routes.ts` 249-251.

**What already holds and the one next case:**
- Held: everything under Why, plus the C1-C10 reruns.
- **Next case: F-C2d2, from the writer's shoes.** Picture an agent dropping its `fact` move because, it believes, its new pieces open on a feeling. It quotes two passages it remembers, but both begin "The room was cold." and "The letter came on Tuesday." The workshop could set them beside the sentence the move had: "fact read 'I open with a plain fact before any feeling.' This version removes it. Beside it, your source from t5: 'The room was cold. Done.' Does this passage show the move leaving your voice?" The same `looked` would answer it, and the file already prints the look line beside the source. It holds nothing. This would sit at `save.ts` 208: for `remove`, use `prev.content.moves` or `prev.content.avoid` for `target_text`, and give the ask a removal wording.

**Movement since 2c0b29a:** none in the level. The next case (C2) holds for revise and add.

### III.C.3 Explain rationale for change

**Where it sits:** L2. It stays where it was at FGHI and 2c0b29a.

**Why:**
- **The 2c0b29a next case holds (F-R3b).** `left_intact` says "the there habit is untouched" while land's example is "There is a fog on the hill.". The reply now returns a `touch_looks` entry that sets the writer's line beside the passage (`save.ts` 262-290, `invites.ts` 119).
  - "stays clear" with a note prints as "How this change touches the avoid item Opening with There is [there], by the writer: stays clear. ...". The workshop's own "Touches:" line prints right under it, so the writer's word and the workshop's fact sit side by side, each labeled (F-R3c, `render.ts` 70-71).
  - Naming the habit in `across_line` instead also gets the look (F-R3d, `named_in=across_line`).
  - Not naming the habit keeps the earlier touch ask (F-R3e).
  - A `touch_looks` answer for an item the change does not touch is dropped (F-R3g, `save.ts` 281-282).
  - When the avoid item itself is revised and named, the file prints "Touches: ... [there]" on its own change, with no ask (F-R3f). That is redundant, but harmless.
- **Why it is not L3: F-R4, where the workshop knows and says nothing.**
  - `left_intact: "land stays exactly as written"` sits beside "revise move land". The only reply is the generic stays ask about fact, there and maybe (F-R4, `save.ts` 293).
  - The workshop has the target id and finds it named in `left_intact`, the same name test it now uses for touch looks (`save.ts` 257). Nothing sets the claim beside the change.
  - At 2c0b29a I listed R4 beside R3b as a fact the workshop holds (2c0b29a report, III.C.3 Why).
- R2 and R5 (an "x" `why` or `left_intact`, and a `why` that contradicts the sources) are unchanged. They are writer-only and printed as written. The passage looks set the sources beside the sentence, not beside the `why`.

**Where in the code:** `save.ts` 143-148, 251, 257-293. `render.ts` 70-71. `invites.ts` 119. `instructions.ts` 120.

**What already holds and the one next case:**
- Held: everything under Why, plus R1-R7 reruns.
- **Next case: F-R4, from the writer's shoes.** Picture an agent that rewrote `land` in the morning. That afternoon it writes `left_intact` from memory of the old file: "land stays exactly as written". Its record will say both. The workshop could set them side by side the way it now does for avoid items: "Your left_intact says 'land stays exactly as written'. This version revises land: it read 'I end a piece on a short sentence that lets it land.' and now reads 'I close on one plain word, set apart.' What stays, in your words?" It holds nothing. This would sit at `save.ts` 293: when `names()` finds a changed target in `left_intact`, add a look with the before and after sentences, in the same shape as `touch_looks`.

**Movement since 2c0b29a:** none in the level. The next case (R3b) holds.

## Intent and criteria notes

- **I.A.1 and the record lines pull against each other.** This is the 2c0b29a note, now with numbers. One fully answered revision adds about 100 words of the writer's own readings (F-A7). This is good for a reader checking the voice, and costly for a reader applying it. The slice intent ("meant to stay light") still leans toward I.A.1. A fair ask of the Decider: should the record lines count toward the 600-word trim line, or be measured apart?
- **Matrix, II.C.2 L3:** "Validate the summary against the chosen repeats and the habits marked for avoidance." Read as "recognize honestly", the phrase look meets it on the revision where the move changes. The open question is whether an answer stays valid across later move changes (F-S9h). The criterion text does not decide this. The builder's comment (`looks.ts` 14-17) decides "while the summary stays".
- **Matrix, III.C.2 L3:** "distinguishing a recurring shift from an isolated example" is met by the recurring/isolated routing and the count. "Trace how evidence ... shows a meaningful change" is what the passage look invites. Removal is a meaningful change that the row does not set apart.
- **Matrix, III.B.2 L3:** unchanged from 2c0b29a. "Replacing examples that are outdated, unclear, or show an avoided habit" reads as a required replacement. Under the invitation design it may want "replace, or say plainly why it stays".
- **Matrix, III.C.2 L3 and III.C.3 L3:** unchanged. "Trace how evidence across the source pieces" and "Weigh evidence across practice pieces" still turn on the same `across_line`.
- **Next cases as invitations:** each of the four next cases above holds nothing and adds no 409. Each reuses an answer field that already exists (`summary_looked`, `looked`, a `touch_looks`-shaped field).

## Observations and notes:

1. `looks.ts` 14-24: a summary look re-sent with the same words keeps its first `against`, so a later move rewrite under an unchanged summary is not asked about (F-S9h, F-S9h3).
2. `routes.ts` 191-200: the draft row is never cleared by a save, so a summary look rides into the next revision by default (F-S9h).
3. `render.ts` 34-37: the summary look line always says "against the revised moves", including on version 1, where nothing was revised (F-S9k).
4. `render.ts` 41-46: after a removal, the file says a phrase "is traced to nothing yet", while `summary_phrase_look` in the same reply says it was traced to fact, which was removed (F-S9).
5. `save.ts` 207-208: a removal's sources get no passage look, though the removed sentence is in the previous version (F-C2d, F-C2d2).
6. `save.ts` 293: `left_intact` naming the revised move as staying still gets only the generic stays ask (F-R4).
7. `check.ts` 23-32 with `invites.ts` 23-24: `summary_looked` counts as "What changed and the file's frame, which you cannot cut in a draft", though it is a draft field (F-A8, F-A9).
8. `check.ts` 23-32 and 443-453: the trace is counted as not cuttable, and an older trace stands again after an empty reading (A2, A2c reruns, unchanged).
9. `save.ts` 109-113: look-only versions still add uncuttable history, 343 to 441 words over five looks (F-A6).
10. `content.ts` 128-131: an example look's note keeps line breaks, so a note can write a heading into the file. The new looks are flattened by `oneLine` at `content.ts` 72-82 (F-N1, F-N2).
11. `looks.ts` 17 and `content.ts` 130: G1d is unchanged; the III.B.2 look takes the draft's sentence when sent without `against` (F-G1d).
12. `render.ts` 70-71: a writer's "stays clear" prints right above the workshop's "Touches:" line, so both readings show, each labeled (F-R3c).
13. `save.ts` 281-282: a `touch_looks` answer for an untouched item is dropped silently (F-R3g).
14. `save.ts` 274: naming in `across_line` counts as named when `left_intact` does not name the item (F-R3d).
15. `check.ts` 377 (`audit`, `invites.ts` 7-8): on a removal, `draftCheck` `next` still asks to add the removed move's taste claim as a move (F-S9b, unchanged from 2c0b29a S9b; outside these five rows).
16. `invites.ts` 109: `ASKS_OPEN_NEXT` now lists all five look fields and says to answer before saving with `preview`; on the save reply the version is already written, so the passage and touch looks there are a record of what was not looked at rather than an open door (I did not find a look-only route for answers that ride on a change).

## Shorts and mistakes (data)

- My 2c0b29a C2 next case said "a revise or add". The removal edge (F-C2d2) is my miss, not the build's.
- My first R3c output hid the "How this change touches" line because my own `cl` filter left it out. I fixed the filter and reran; the line prints (F-R3c).
- The `route` helper does not run the draft PUT, so the `against` fill at `routes.ts` 190-195 is mirrored by `planSave` → `settleSummaryLook` (`save.ts` 89), which applies the same rule. I checked the two by reading them, not by an HTTP call.

## Housekeeping

- The Desktop repo's `app\` is unedited. I did not open `app\.dev.vars`, keys or tokens. I did not open Locator 2's files, and the earlier locate reports are untouched.
- Files written beside this report: `02-02-f1fb735-relocate-locator1-cases.mjs` and `02-02-f1fb735-relocate-locator1-cases.out.txt`.
- The clone is clean after restoring `app/package-lock.json`. The worker on 8888 is stopped.
