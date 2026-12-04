# Locate 02-02, 96c9788 relocate (Locator 1)

Commit: `96c9788579b5861e3dd796f3e1ca6a3bb56fcca4` ("asks: f1fb735 six looks ... and one grouped block per change"). `git rev-parse HEAD` in the Desktop repo printed exactly that commit. I did not pull or change the repo.

**How I worked**
- I read the starting files read-only, plus the 2 commits since f1fb735 (6b79e86 records, 96c9788 app). The app diff touches 10 files; `criteria.json` is unchanged.
- The code pointed me to `QUIRKS.md` (rows 54-67, 106-112), so I read it.
- I did not open the chair records, Locator 2's files, or anything in GO_AWAY beyond the empathy chart's SKILL.md.

**The case script**
- `02-02-96c9788-relocate-locator1-cases.mjs` imports the clone's `app/src/voice` in process.
- It reruns my f1fb735 set (`F-` and earlier) and adds 32 new `N-` cases, 150 cases in all.
- Its `route` helper follows `routes.ts` 223-299 in order: `planSave`, `summaryGate`, the trace, `summaryPhraseLook`, `change_looks`, the length gate, and render.

**Placement test** (unchanged from my last two locates)
- A row sits at L3 when the L3 act is invited every time it applies, and the record is honest:
  - where the workshop knows, it says so;
  - where only the writer can know, it asks, then prints the writer's words labeled as the writer's.
- A gap where the workshop knows and stays silent, or an act left uninvited in the normal case, keeps a row at L2.
- New this round, from the brief: a next case should be a cheap invitation, and should ask only when something changed under the writer's earlier words. I hold the asks themselves to that too.

**Empathy chart.** I read `GO_AWAY\.cursor\skills\empathy-chart\SKILL.md` and nothing else in that folder.
- I did not run the walk. It builds and runs a Rust binary from the GO_AWAY folder, and I was asked to read nothing else there. So there is no APPLY output, and I do not claim one.
- I used its "theirs" fields as plain questions for each edge, in the agent's shoes:
  - **Their positive:** the agent wants to keep growing a voice it can load and use.
  - **Their negative:** meeting the same question twice, being told it saw something it did not, or being asked to cut its voice to make room for its own answers.
  - **They need:** to be met once, when something actually moved under its words, and to have the record say what it did.
  - **Like me:** a careful reader of its own past words.
  - **Different:** it meets these asks as a JSON reply in the middle of a save, not as a page it can skim.

## Checks (clone `%TEMP%\vw-96c9788-relocate`, detached at 96c9788)

| Check | Result |
|---|---|
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-96c9788-state` | exit 0. Migrations 0001 to 0012 applied to a fresh folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 45 of 45 pass (38 at f1fb735). The seven new tests are at `voice.test.ts` 1005, 1030, 1059, 1071, 1090, 1106 and 1122. |
| `npm run walkthrough` | **346 of 346 checks passed**, exit 0. `VW_URL=http://127.0.0.1:8899`, against `wrangler dev --local --port 8899 --persist-to %TEMP%\vw-96c9788-state`. Only the `.dev.vars.example` values were passed as `--var`. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": the TERMS_VERSION placeholder, the empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, and the local-only D1 `database_id`. These are the four expected Emily holds. |
| `git checkout -- app/package-lock.json` | Done. `git status --short` in the clone is empty. The worker tree is stopped. Nothing listens on 8899, and no process names the clone. |

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L2 |
| II.C.2 open the file with a plain summary of the voice | L3 |
| III.B.2 Match examples to new moves | L3 |
| III.C.2 Identify source practice pieces | L3 |
| III.C.3 Explain rationale for change | L2 |

I name no L4. Three rows move:
- II.C.2 moves up to L3, and III.C.2 moves up to L3. Each was re-probed with fresh edges, not credited because its next case was built.
- I.A.1 moves down to L3 → L2, on a measured normal case (N-A12).

## Skills

### I.A.1 Keep the skill short

**Where it sits:** L2. It moves down from L3, my position at c20e387, 2c0b29a and f1fb735.

**Why:**
- **What still holds (L2):**
  - The file is counted as it would be saved (`check.ts` 34-58).
  - Repeats are still named (A4 rerun).
  - Missing parts come before the trim ask.
  - The preview reports the length before anything is stored (`routes.ts` 258-262).
  - A save past 600 words is held until the draft is cut or `trim` names `kept` with `needs` (`check.ts` 63-80, `routes.ts` 277-278).
- **Why it is not L3: N-A12, a normal life.**
  - Setup: the same small two-move skill.
  - v1 traces its summary and answers the pairs ask.
  - v2 revises `land`, with one-line answers on each ask that opens: the summary look, the example look, two passage looks, the touch look, and the stays look.
  - v3 revises `fact` the same way.
  - The file goes 316 → 545 → **701 words**, and v3 is held.
  - The ask says: "211 in the parts you wrote, and 490 in What changed and the file's frame, which you cannot cut in a draft. The biggest parts you can cut: steer away from (100 words ...); moves (81 words ...)".
  - By the third version, 70% of the file is record a reader does not need to apply the voice. The only weighing the workshop invites is on the voice itself.
  - L3 reads "weighing what readers need to apply the voice against details that can be removed". The details that grow are the ones the writer cannot remove, so the act is not invited where it applies.
- **One fully answered revision now adds 150 words** of answer lines (N-A10: 392 → 542), and `not_cuttable` goes 159 → 325. The f1fb735 set (F-A7) still adds 103 words, but `not_cuttable` there now ends at 279 (it was 252).
- **The trim ask misstates the split in two places:**
  - The summary look still counts as "cannot cut in a draft", though it is a draft field (F-A9: 483 of 631 words).
  - With a summary look present, removing a move makes the look line re-quote it ("when land read ... (since removed)"), so a move is measured smaller than it is. `land` reads as 18 words instead of 35 (F-A8, F-A9; `check.ts` 40 with `render.ts` 41-50).
- A6 is unchanged: five look-only versions go 343 → 441 (F-A6).

**Where in the code:** `check.ts` 11, 23-58, 63-80. `render.ts` 41-50, 52-56, 69-93. `routes.ts` 258-262, 277-278. `invites.ts` 23-25. `QUIRKS.md` 20, 54, 67.

**What already holds and the one next case:**
- Held: everything under Why, plus the A-series reruns.
- **Next case: N-A12, from the writer's shoes.**
  - Picture the agent at its third revision. It answered every look in good faith, and now the workshop asks it to cut its habits or moves to make room.
  - The invitation sets the record beside the voice and lets the writer weigh its own lines: "Of 701 words, 490 are What changed, and 230 of those are your own answers from versions 2 and 3. A reader applying the voice reads the moves and habits. Keep your earlier answers in the file, or in the version record only (GET /voice-skills/:id/versions), with one line in the file saying they are there?"
  - It holds nothing.
  - One cheap shape: `trim.record: "latest"` renders only the current version's "by the writer" lines in full. Earlier versions keep a one-line count, and the full text stays in the stored versions (`render.ts` 69-93).
  - It opens only when the line is crossed, so only when the record actually moved the file.

**Movement since f1fb735:** L3 → L2.
- At f1fb735 I called these soft spots, "growing". The growth is now measured in a normal three-version life (N-A12), and the ask that meets it points at the voice parts.
- I checked the pull: this is the concern Nicki raised, and it could pull me toward a downgrade. N-A12 is the evidence, not the concern.

### II.C.2 open the file with a plain summary of the voice

**Where it sits:** L3. It moves up from L2 (FGHI, 2c0b29a, f1fb735).

**Why:** the summary is now set beside its moves each time something under it moves, and the file says what the writer saw.
- **The f1fb735 next case holds (N-S9h).**
  - v2 answers "still describes". v3 rewrites `land` with the summary unchanged, and the stored look is carried.
  - The ask comes back: "The moves you looked at the summary beside have changed since (you saw land: ...), so this asks again."
  - The file says "Looked at against the revised moves, by the writer, when land read "I end a piece on a short sentence that lets it land.": still describes." (`looks.ts` 22-37, `check.ts` 545-551, `render.ts` 41-48).
- **Fresh edges:**
  - N-S9p: two rewrites later, the file still names the sentence the writer actually saw.
  - N-S9q: a v1 look with no trace at all is asked again when `land` changes ("The summary reads ...").
  - N-S9r: a change to an example only (the sentence is the same) does not re-ask, which is what QUIRKS 64 says.
  - N-S9n: a new note closes the ask, and the file prints it.
- **Pairs (the first meeting):**
  - A phrase traced to a move it shares no word with is set beside it (N-P1).
  - "not quite" with a note closes it, and the file prints it beside the trace (N-P3).
  - A phrase that shares a word by chance ("A plain voice" traced to `fact`, sharing "plain") passes (N-P2). That is the writer's trace, printed as the writer's.
- S1-S11 rerun as before. S6b (a habit phrase traced as steered-from) and S7 (a paraphrase of the unchosen wording) are unchanged. I count them as design and out of reach, as before.

Soft spots. Each is about the cost of an ask; none leaves the record dishonest:
1. **A re-look in the same words reads as the old look (N-S9m).**
   - The writer is asked again, looks at the new `land`, and answers in the same words. The answer is taken as the carried look: still stale, asked again, and the file still says "when land read <old sentence>".
   - Only new words (N-S9n), or an `against_moves` field that the instructions do not mention (N-S9o), close it.
   - The workshop cannot tell a re-look from a carry, but the ask does not tell the writer this (`looks.ts` 26-30, `invites.ts` 111-112).
2. **One phrase, two asks in one reply (N-S9h, N-S9m, N-S9p).**
   - After `land` is rewritten, "a short last line" comes back as `summary_phrase_look` ("traced to land, which read ... and now reads ...").
   - It also comes back in `summary_look` as a pairs ask ("Beside each other: "a short last line" and the move land ..."): the same phrase, the same move, the same moment.
3. **The pairs ask repeats with nothing changed (N-P4).**
   - "a quiet close" traced to `land` is asked at v1 and left. At v2 only `fact` changes, and the same pair is asked again, though `land` reads as before.
   - `instructions.ts` 120 says "on the first save". In fact the ask opens on every save while it is unanswered (`check.ts` 490-497, `routes.ts` 246).

**Where in the code:** `looks.ts` 13-37. `check.ts` 463-499 (pairs), 533-555 (phrase and stale look). `content.ts` 11-17, 22-26, 78-86. `render.ts` 36-56. `routes.ts` 188-198, 243-251. `invites.ts` 111-113, 135-136, 151. `instructions.ts` 120.

**Next cases (cheap, from the writer's shoes; L3 does not need them):**
- For soft spot 1, the stale ask could end: "If you looked again and your words are the same, send them with "looked_again": true." The file would then say what the writer saw.
- For soft spots 2 and 3, open a pair only on the save that made it (a new trace, or a move rewrite), and fold it into `summary_phrase_look` when both name the same phrase and move. That way the writer meets the phrase once, when something moved.

**Movement since f1fb735:** L2 → L3. The next case (F-S9h) holds, and the fresh edges hold the record honest. What is left costs the writer an extra meeting. It does not leave the writer unmet.

### III.B.2 Match examples to new moves

**Where it sits:** L3. It holds from 2c0b29a.

**Why:**
- The reruns match f1fb735: every example on a changed move is set beside it, and the gate still holds carried, habit, uncited and thin examples (B2 reruns).
- "banana" prints labeled as the writer's and stays open (F-K7).
- G1d is unchanged; it is marked gray on purpose (F-G1d, QUIRKS).
- The example look did not move in this commit.

**Note still open, F-N1:**
- An example-look note with a line break writes `## Injected heading` as a real heading into the saved file. The example look's note is read with `.trim()`, not `oneLine` (`content.ts` 131-135).
- The source look (F-N2), the summary look and the new change answers go through `readLook`/`oneLine` (`content.ts` 78-86), so they stay on one line.
- The example line still runs its parts together with no separators ("... at the end Note: ... Looked at against the move ...", F-G1d, `render.ts` 111).

**Where in the code:** `looks.ts` 39-90. `content.ts` 129-135. `save.ts` 252-272. `render.ts` 35-36, 111.

**Movement since f1fb735:** none.

### III.C.2 Identify source practice pieces

**Where it sits:** L3. It moves up from L2 (FGHI, 2c0b29a, f1fb735).

**Why:** each change of every kind now sets its passages beside the sentence they are cited for, and the recurring claim is set beside the writer's own answers.
- **The f1fb735 next case holds (N-C2d2).**
  - `remove move fact` cites two closes ("The room was cold. Done.", "The letter came on Tuesday. Done.").
  - The block now reads: "fact (remove the move; the sentence it had in version 1, now removed): "I open with a plain fact before any feeling." ... do they show why it goes?" (`save.ts` 216-229).
- **Fresh edges:**
  - A removal answered "shows" closes, and the file prints it (N-C2i).
  - An avoid item's removal is set beside the habit it had (N-C2m).
  - A revise with every source "not quite" while it says recurring gets the recurring question (N-C2j).
  - `across_looked: "isolated"` prints under the across line, and the change header still says "(recurring)". Both are labeled, and nothing holds (N-C2k, `save.ts` 230-237, `render.ts` 81).
  - One "shows" plus one "not quite" with a note: no recurring question (N-C2l).
  - `across_looked` sent where it does not apply is dropped, as QUIRKS 66 says (N-C2n).
  - The count ("0 of 2"), Noted, and Read as are unchanged (C-series reruns).
- **Recurring versus isolated:** distinguished by the routing (isolated goes to watch), the count, and now the writer's own "not quite" answers set beside the recurring claim.

Small notes, none level-holding:
- A removal's source answer prints as "Looked at against the move, by the writer: shows.", while the question was "does it show why it goes?" (`render.ts` 82).
- `voice.test.ts` 1071 files the recurring look under III.B.1, while QUIRKS 109 files it under III.C.2.

**Where in the code:** `save.ts` 196-250, 336-345. `render.ts` 76-83. `invites.ts` 115-116, 138-141, 146-150.

**Movement since f1fb735:** L2 → L3. My f1fb735 next case holds, and fresh edges near it found nothing the workshop knows and leaves silent.

### III.C.3 Explain rationale for change

**Where it sits:** L2. It holds from FGHI, 2c0b29a and f1fb735.

**Why:**
- **The f1fb735 next case holds for a revised move (N-R4).**
  - "land stays exactly as written" beside "revise move land" now gets a stays question in land's block, with the move as it read and as it reads now.
  - "not quite" with a note prints under the change (N-R4b, `save.ts` 322-333, `render.ts` 84).
  - A run of the old words is caught too (N-R4f).
  - `stays_looked` where it does not apply is dropped (N-R4g).
- **Thin reason:**
  - "x" and "shorter" get the thin-reason question (N-R6, N-R6c). `why_looked` prints under the reason (N-R6b).
  - "it lands" (two words) passes; it is the writer's, printed as written (N-R6d).
- **Touch looks:** unchanged from f1fb735 (the R3 reruns).
- **Why it is not L3: N-R4c and N-R4d, where the workshop knows and is silent.**
  - N-R4c: `left_intact: "fact stays as written; land, there and maybe hold"` beside `remove move fact` gets no stays question. Only the passages question opens.
  - N-R4d: `left_intact: "there stays exactly as it is"` beside `revise avoid there` gets none either.
  - The stays look opens only for `x.part === "move" && x.action === "revise"` (`save.ts` 328). The workshop holds the same facts in both cases: the id is named, and the item changed.
  - My f1fb735 next case said "a changed target". The build took the revised-move case only.
- **Two asks that cost without a change under the writer's words:**
  - N-R4e: `left_intact: "land now closes on one word set apart; ..."` already describes the revision, and still gets "does the line still hold?" The line shares a run with the new sentence ("word set apart"), so the workshop could see that it speaks of the change.
  - N-C2m: removing the avoid item `maybe` gets "maybe touches the avoid item maybe ... Say how the change touches it". That asks how a removal touches itself (`save.ts` 292, 322-323).

**Where in the code:** `save.ts` 240-243, 284-335. `render.ts` 79, 83-85. `invites.ts` 106-108, 119, 142-145.

**What already holds and the one next case:**
- Held: everything under Why, plus the R-series reruns.
- **Next case: N-R4c, from the writer's shoes.**
  - Picture the agent removing `fact`. It writes left_intact from the version it remembers ("fact stays as written"), and its record will say both.
  - The same block that already asks "do they show why it goes?" could add one line: "Your left_intact says "fact stays as written". This version removes fact; it read "I open with a plain fact before any feeling." Does the line still hold?"
  - The answer is the existing `stays_looked`. It holds nothing.
  - The same line works for a revised or removed avoid item (N-R4d).
  - Where the line already shares a run with the new sentence (N-R4e), skip the question: the writer has already said what changed.
  - Where: `save.ts` 328, widen `wasMove` to `remove` and to `part === "avoid"` (the old habit text), and check `sharedRun(li, item.sentence)` before asking.

**Movement since f1fb735:** none in the level. The next case holds for its main case (a revised move). The same gap remains for removals and avoid items.

## How the record-weight concern landed (raised with Nicki at 6:51 PM CT)

- **What this commit did: it made the asks lighter to meet, not the file lighter to carry.**
  - "One block per change" (`save.ts` 50-52, 336-345; QUIRKS 112) gathers the asks for one change, so six sources are one look. The reply no longer carries `passage_looks`, `touch_looks`, `source_looks` or `rationale_look` (QUIRKS 60).
  - For the writer this is a real gain at the moment of meeting.
- **What it kept:**
  - QUIRKS 67: "Printed answers count toward I.A.1's 600-word line ... Keep. The preview reports the length."
  - QUIRKS 20 still says "the weighing is the act", with "a later slice could let the file keep only recent history".
- **What it added:** four new answer kinds that print in the file: trace looks, `across_looked`, `why_looked` and `stays_looked` (`render.ts` 56, 79, 81, 84). The stale summary look line also grows to quote what the writer saw (N-A11: 38 words).
- **Numbers:**
  - One fully answered revision adds 150 words (N-A10). The f1fb735 set still adds 103 (F-A7).
  - In a normal three-version life the file reaches 701 words, with 490 of them uncuttable record (N-A12).
- **Where it lands:**
  - This pulls against "meant to stay light", and against I.A.1 L3, as raised. That is why I.A.1 sits at L2 here.
  - The cheap next case is to let the writer weigh its own record lines (I.A.1 above), not to stop recording them. It keeps the invitations, and asks only once the record has moved the file past the line.

## Intent and criteria notes

- **I.A.1 L3 against the slice intent:** "weighing what readers need to apply the voice against details that can be removed". The record lines serve a reader checking the voice, not one applying it. Whether they count as "details that can be removed" is the Decider's call. I read them as such, and the builder (QUIRKS 20, 67) does not. The row text does not settle this; the slice intent ("meant to stay light") leans my way.
- **Matrix, II.C.2 L3:** "Validate the summary against the chosen repeats and the habits marked for avoidance" is met here as "set beside, and the record says what the writer saw". The avoid side is checked by wording (`summaryWording`), and pairs skip avoid traces on purpose (`check.ts` 491-493). I find no gap there in these cases.
- **Matrix, III.B.2 L3:** "replacing examples that are outdated, unclear, or show an avoided habit" still reads as a required replacement. This is unchanged from 2c0b29a.
- **Matrix, III.C.2 L3 and III.C.3 L3:** "Trace how evidence across the source pieces" and "Weigh evidence across practice pieces" still turn on the same `across_line`, now with the same `across_looked`.
- **Test naming:** `voice.test.ts` 1071 labels the recurring look "III.B.1", and `QUIRKS.md` 109 labels it III.C.2. Since III.B.1 is out of scope, I note the label only.
- **Cheapness rule:** three of the new asks open without anything changing under the writer's earlier words: the pair re-asked (N-P4), the phrase and pair double (N-S9h), and the stays question on a line that already describes the change (N-R4e). Each is one line, but the brief's rule ("ask only when something actually changed under the writer's earlier words") would drop them.

## Observations and notes:

1. `looks.ts` 26-30: a summary look re-sent in the same words keeps its first `against_moves`. A real re-look in the same words stays stale and is printed "when land read <old>" (N-S9m).
2. `invites.ts` 111-112: the stale ask does not say that the same words read as the old look, or how to mark a re-look (N-S9m, N-S9o).
3. `check.ts` 490-497 with `routes.ts` 243-251: one rewritten move can raise both `summary_phrase_look` and a pairs ask on the same phrase in one reply (N-S9h).
4. `check.ts` 490-497: an unanswered pair is asked on every save, including one where its move did not change (N-P4), while `instructions.ts` 120 says "on the first save".
5. `check.ts` 473-476: a phrase that shares a word by chance with its move passes the pairs check ("plain", N-P2), as QUIRKS 63 says.
6. `looks.ts` 34-37: the stale test reads sentences only, so an example-only change does not re-ask (N-S9r), as QUIRKS 64 says.
7. `save.ts` 328: the stays question opens only for a revised move, so a removed move (N-R4c) or a revised avoid item (N-R4d) named as staying is not asked about.
8. `save.ts` 328-330: the stays question opens even when `left_intact` already describes the revision in the new sentence's words (N-R4e).
9. `save.ts` 292, 322-323: removing an avoid item asks how the change touches that same item (N-C2m).
10. `render.ts` 82: a removal's source answer prints as "Looked at against the move", though its question asked whether the passage shows why the move goes (N-C2i).
11. `check.ts` 23-32 with `invites.ts` 23-24: `summary_looked` still counts as "cannot cut in a draft" (F-A9: 483 of 631).
12. `check.ts` 40 with `render.ts` 41-50: with a summary look present, removing a move in `lengthSplit` makes the look line re-quote it, so moves are measured smaller (35 → 18 words, F-A8).
13. `render.ts` 56, 79, 81, 84: four new answer kinds print in the file and count toward 600 (N-A10: +150 words for one revision; N-A12: 701 at v3, 490 uncuttable).
14. `content.ts` 131-135: an example look's note is not flattened, so it can write a heading into the file (F-N1). The new answers are flattened (`content.ts` 78-86).
15. `routes.ts` 243-251: the reply now carries `change_looks` and `stays_look` in place of four per-item arrays. `planSave` still returns those arrays (`save.ts` 361).
16. `save.ts` 240-243: the thin-reason line is two real words (`CLEAR_LINE_WORDS`, `check.ts` 88). "shorter" gets the question and "it lands" does not (N-R6c, N-R6d).

## Shorts and mistakes (data)

- My first run stopped at N-C2m. Removing `maybe` left `pitfall_patterns` naming only one avoid item, which the draft refuses. I set `pitfall_patterns: []` for that case and reran.
- My first N-P4 picked "how it ends" for `land`, which shares "end" with land's sentence, so no pair opened. I changed it to "a quiet close" and reran.
- At f1fb735 I wrote my R4 next case as "a changed target". The build read it as a revised move. The narrower read is fair, and I should have named removals and avoid items outright.
- The `route` helper does not make HTTP calls. The draft PUT's `settleSummaryLook` (`routes.ts` 193-198) is followed through `planSave` (`save.ts` 92), which applies the same rule; I compared the two by reading them.
- After the final run I changed only the header comment in the `.mjs` (a line range). The copy in the locate folder is the rerun one.

## Housekeeping

- The Desktop repo's `app\` is unedited. `app\.dev.vars`, keys and tokens were not read.
- Locator 2's files and the earlier reports were not opened or changed. In GO_AWAY I read only the empathy chart SKILL.md.
- Files beside this report: `02-02-96c9788-relocate-locator1-cases.mjs` and `02-02-96c9788-relocate-locator1-cases.out.txt`.
