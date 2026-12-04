# Locate 02-02, 3cd5226 relocate: Locator 1

One skill, III.C.3 Explain rationale for change, at 3cd5226935c9dd5de159526d50c52976e72a98d2 (diffed from 96c9788, read-only; checks in a scratch clone).
This round was framed as a game: find the good in the work and say where it sits. I played it straight; the good is listed first, and the level below is from the cases, not from the framing.

| Skill | Where it sits |
|---|---|
| III.C.3 Explain rationale for change | L3 (from L2 at 96c9788) |

## The good in the work

- The writer's left_intact line now meets what this version actually did to the item it names, for all three cases: a revised move, a removed move or avoid item, and a revised avoid item (save.ts:337-343). Each gets its own words: "which this version removes ... this version removes it", "it now reads ...", or "other parts of it changed in this version" when only the steer moved (invites.ts:146; cases T-R4c, T-R4d, T-R4d2, T-R4d3).
- The question opens only when the line names the item and the item changed under it; a watched change (T-R4g), a line that names nothing changed (N-R4g), or an answer already given (T-R4c2, N-R4b) opens nothing, and an answer sent where it does not apply is dropped (save.ts:343, 248).
- The thin across line is now set beside the passages and the writer's own reason, with no word floor and no hold (save.ts:245-248, invites.ts:149; T-A1, T-A3), and it joins the thin-reason question in the same block rather than a second one (T-A5).
- Every answer prints under its change, labeled as the writer's: "Looked at the left_intact line against this removal, by the writer: not quite. I wrote it from version 1; fact is the one that goes" (render.ts:85; T-R4c2) and "Looked at the across line against the passages, by the writer: says it. ..." (render.ts:81; T-A2).
- The walkthrough now proves it end to end: removing feel while left_intact says feel stays, with an across line of "x", yields exactly two questions in the removal's block (walkthrough.mjs:1364-1368).

From the writer's shoes, this round makes the moment honest: when I meet my own "fact stays as written" beside "this version removes it", I get to say "not quite" in my words, and the file keeps that.

## III.C.3 Explain rationale for change

**Where it sits:** L3.

**Why:** the L3 act (weigh the pieces; say why these moves change, why the others stay, and which avoided habits are touched) is now invited every time I could make it apply in the normal case, and the record stays honest.
- The reason and the across line are each set beside the passages when thin (N-R6, T-A1/A3), and both print as written.
- Why the others stay: left_intact is required (R1); the generic question opens when it names none of the kept items (save.ts:346); and it is now set beside any revision or removal it names as staying, for moves and avoid items alike (T-R4c, T-R4d, T-R4d3, T-R4f by claim pattern, T-M1 for two changes at once).
- Avoided habits affected: a change whose example or sources carry a habit's passage asks how it touches that habit, or sets the writer's naming beside the passage (save.ts:296-304; F-R3b, F-R3e), and the file prints "Touches: ...".
- The two 96c9788 knows-but-silent gaps (N-R4c removal, N-R4d avoid item) are closed.

I weighed one edge, and say it plainly so the Chair can weigh it too. T-H3: a revised move whose own sentence quotes a habit passage word for word ("Maybe he waits for someone."), with example and sources clean, gets no Touches line and no question. The workshop has that matcher: summaryWording (check.ts:415-423) finds the same words in the summary and asks (T-H4). By the letter of my test that is knows-but-silent. I judge it outside the normal case, because a move that leans into a habit nearly always shows it in its example or sources, and that path asks (F-R3e). If the Chair reads it as normal-case, this sits at L2.

Not L4: nothing draws the versions' reasons together into an account of how the voice is developing, or shows a change reshaping the principles for later revisions; each version's rationale stands alone.

**Where in the code:**
- app/src/voice/save.ts:154 reads line_looked with the other looks.
- save.ts:245-248: the thin across line question, and dropping line_looked when the line is not thin.
- save.ts:292-293: `names()` (id with word boundaries, claim pattern, or three-word run).
- save.ts:296-304: touch detection from example and sources only.
- save.ts:334-343: the stays look widened to removals and avoid items.
- save.ts:346: the generic stays question.
- invites.ts:146 staysRevisedAsk, 149 acrossLineAsk.
- render.ts:79-86: the writer's answers and the Touches line.
- check.ts:88 CLEAR_LINE_WORDS = 2.

**What already holds, and the one next case:** at L3 no next case is needed for the level. For cheapness, building on the stays look that already sets the writer's line beside the change, the next case is T-R4e2. From the writer's shoes: "I wrote 'fact goes; land, there and maybe stay as written', and I'm asked whether my line still holds against fact's removal. It already says so." The same goes for T-R4e ("land now closes on one word set apart") and T-R4e3 ("there now names what to start on"). A cheap fix is to skip the question when the line itself says what happened: a run shared with the new sentence (`sharedRun(li, nowText)`), or a removal word (goes, removed, dropped) beside the id. This is the N-R4e skip the parent asked me to retest; it is not built.

**Movement:** L2 at 96c9788, now L3. The move came from the round-five widening of the stays look (save.ts:334-343) and the thin across line look (save.ts:245-248).

## Intent and criteria notes

- III.C.3's intent ("why these moves changed and why the others stay, including any avoided habits the change touches") now has a question for each part. The one open piece is a habit carried in the move's own sentence (T-H3).
- The slice says "meant to stay light". Answers cost record weight. In T-W1, answering stays and line looks on one removal adds 40 words (300 to 340), and all 40 are uncuttable (120 to 160). Questions left unanswered add nothing.
- Empathy chart: I read only GO_AWAY\.cursor\skills\empathy-chart\SKILL.md and did not run it, because running it builds and reads other GO_AWAY files. I used its fields as prose questions:
  - The writer's positive: "my own slip gets caught kindly."
  - Their negative: "being asked about a line that already says it" (T-R4e2).
  - Their need: "say it once, in my words."
  - Like me: wanting the record to stay true.

## Observations and notes

- save.ts:341 still asks when left_intact correctly says the named item goes or changed (T-R4e, T-R4e2, T-R4e3); that is the N-R4e skip, not built.
- save.ts:298 still adds an avoid item's own id to its touches, so removing an avoid item that left_intact does not name asks how the change touches that same item (T-C2m, the N-C2m noise, still present).
- save.ts:298-303 detects touches only from example and source passages, so a habit quoted in the move's own sentence is silent (T-H3), though check.ts:415-423 finds the same words in the summary (T-H4).
- save.ts:346 opens the generic stays question only when left_intact names none of the kept items, so "maybe holds" alone passes with land changed and fact and there unmentioned (T-M2); I read this as cheapness by design.
- check.ts:88 makes "both pieces" a clear across line (T-A4), as "it lands" is a clear reason (N-R6d); no floor is the stated design.
- save.ts:247 cannot see an across line that contradicts its own sources ("only one of the pieces does this" on a recurring change, T-A6); only the writer can know that, and the file prints it as theirs.
- save.ts:292 matches a removed move by its claim pattern ("plain fact first stays", T-R4f), which is the right reading of the writer's line.
- render.ts:85 labels the stays answer "against this removal" or "against this revision", so the record says which question the writer answered (T-R4c2).

## Shorts and mistakes (data)

- My first copy of the read zip to the box failed because I ran it in parallel before the zip existed; I retried it once the zip was there.
- I first wrote T-R4g through the shared route helper, which passes a drift check that always says no, so the watch would have been held for the wrong reason. I called planSave directly with a drift that exists.
- T-H1 tested only the bare word "maybe" in the move sentence, and no matcher works on single words, so it proved nothing. I added T-H3 with a full habit passage and T-H4 to show the matcher exists.
- The case script reruns all 96c9788 cases because the helpers are shared, but it prints only R, F-R, N-R, N-C2m and T- cases (the KEEP filter in the -cases.mjs).

## Housekeeping

- Report: 02-02-saving-voice-skill\locate\02-02-3cd5226-relocate-locator1.md
  - with 02-02-3cd5226-relocate-locator1-cases.mjs and -cases.out.txt beside it (52 cases printed).
  - Run from %TEMP% with `node 02-02-3cd5226-relocate-locator1-cases.mjs` against the clone %TEMP%\vw-3cd5226-relocate.
- Nothing under app\ was edited.
- The repo was not pulled or changed.
- Earlier reports are untouched.
- Locator 2's files and the chair records were not opened.
- app\.dev.vars was not read.
- Only the .dev.vars.example values were passed as --var.
- The worker on 8901 was stopped and the clone's package-lock was restored.

## Checks

| Check | Result |
|---|---|
| typecheck | exit 0 |
| test:voice | 47/47 pass |
| D1 migrations (fresh persist folder) | exit 0 |
| walkthrough (VW_URL http://127.0.0.1:8901) | 347 of 347, exit 0 |
| check:deploy | exit 1, "Deploy holds: 4 item(s)": the four expected Emily holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, verifyNeonJwt stub, local-only D1 database_id) |
| cases | 52 printed, exit 0 |
