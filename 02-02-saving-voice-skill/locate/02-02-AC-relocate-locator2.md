# Locate 02-02-AC, relocate, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain I (Voice skill authoring). Threads "Make the skill usable" (I.A.1, I.A.3) and "Record what to avoid" (I.C.1, I.C.2, I.C.3).
- **Commit under review:** `c20e387` (HEAD of `main`). Working tree had no tracked changes under `app\`, so every file was read as it is at `c20e387`. Parent of the I.C lift is `83f73d5`. I.A.1 lift 2 landed in `83f73d5` itself and waits here for relocate 2.
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** I.A.1 Keep the skill short, I.A.3 Check standalone usability, I.C.1 identify old habits to exclude, I.C.2 list voice pitfalls to steer away from, I.C.3 contrast chosen moves against avoided ones. Codes, labels, and level sentences checked against `criteria.json` and the scope brief; they match word for word.
- **Earlier locates:** I.A relocate 1 at `004e435` (I called I.A.1 L3 and I.A.3 L3; Locator 1 called I.A.1 L2, which is why lift 2 exists). I.C run 1 at `83f73d5` (I called I.C.1 L2, I.C.2 L1, I.C.3 L1).

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L3 |
| I.A.3 Check standalone usability | L3 |
| I.C.1 identify old habits to exclude | L3 |
| I.C.2 list voice pitfalls to steer away from | L3 |
| I.C.3 contrast chosen moves against avoided ones | L3 |

## Own cases

Run from `%TEMP%\l2ac-cases.mjs` (output in `%TEMP%\l2ac-cases.out.txt` and a utf-8 copy `l2ac-cases.utf8.txt`). The script imports `content.ts`, `sources.ts`, `check.ts`, `render.ts`, and `save.ts` from `app\` through Node 25 type stripping, and it edits nothing. The fixture follows `test/voice.test.ts` 20-68, with `ct.function` set to "a habit, not a choice" so the function-as-said case can be tried. A third default claim `cs` (semicolon close, instance on t1) is added only for the no-shared-piece cases.

### I.C run-1 edges, retested

| # | Case | Now |
|---|---|---|
| C4 | `maybe` left out of avoid | **holds.** `habit_audit.missing: cm`. `next` and v1 save: "You named these as old habits, and they are not in avoid yet: maybe softening (cm)..." |
| C5+C7 | `said: "a"`, `as_pitfall: "x"` | **holds in the check.** `steer_away_from: unclear`. `next` names both as too little (1 real word / 0 real words). v1 save still goes through. |
| C5b | `said: "waiting"` | unclear, 1 real word. |
| D1 | both `shows_as: []` | **holds in the check.** both named unclear; `next` asks for a passage. v1 save still goes through. |
| D2b | `shows_as` "The bus was late again." (the fact move's instance) | **holds.** flagged "This passage is an instance of the move fact, not of the habit." `next` is `showsAsAsk`. |
| D2 | `shows_as` "The tea went cold while I read." | flagged `OUTSIDE_HABIT_FLAG`. |
| D7 | `avoid_ids: ["there", "there"]` | **holds.** refused: "each a different one" and "names each avoid item once." |
| D4 | `how_they_pull: "x"`, `steer: "y"` | both named unclear, `next` asks. |
| E3 | lookalike quotes swapped | **holds.** `swapped=true`. `next`: "The quotes look swapped: ... Which side does each quote belong to?" v1 save still goes through. The right-way pair stays clean and says save. |
| E2 | one lookalike (land/maybe) while fact/there and fact/maybe are still open | **holds.** `next` is still "These two share wording in try t2. Which one is this passage?" |
| E4 | habit instance "There is a crack in the cup." `traced_to: "fact"` | **holds.** `next`: "This passage holds ... from the habit there word for word, and is traced to the move fact." |
| E5 | "It held." traced to `maybe`, features not in the passage, `boundary: "x"` | **trace holds.** flagged as the land move, traced to the habit. `boundary: "x"` is also named unclear, behind the trace ask. |
| C1 | avoid citing a taste claim | still refused. |
| C0 | baseline | still `next` save, v1 saves. |

### New edges

| # | Case | Result |
|---|---|---|
| C6 | `said: "a habit, not a choice"` (the claim's `function`) | still clean, still saves. Four real words, and they sit in `said_texts`. |
| C8 | `as_pitfall` unrelated to `said` ("My sentences run too long...") | still clean. `pitfallCopies` only catches a pitfall made of the said words. |
| C3 | a second avoid item on `ct` named "Overusing semicolons." | still saves. `pitfall_candidates` now names the shared pieces; `next` is still save. |
| C-copy | `as_pitfall` "A waiting room." (repeats `said`) | named: "only repeats what you said". |
| C-said | `said: "the reader"` (a 2-word span of the interpretation) | clean, saves. |
| F1 | `habit: "x"` | unclear, `next` asks. |
| C-v2 | after v1, drop `maybe` in a revision with a proper `changes` entry | the **check** still names `cm` missing; **v2 saves**. The habit gate is version 1 only. |
| D3 | share pieces, no `pitfall_patterns` | `pitfall_candidates` names "maybe and there... Do they pull together?"; `next` is still save (the recorded quirk). |
| D6 | one-id pattern | still refused (two or more, each different). |
| D7b | the same group twice (`maybe, there`) | refused: "already a pattern". |
| D5 | a pattern over `there` + a new habit that shares no piece, `how_they_pull` "They always come together in the same piece." | the pattern is accepted. `pitfall_candidates` does not list that pair, because they do not share. |
| E6 | mid-piece "I was glad of the quiet." traced to the opening-fact move | still clean: no verbatim hit on either side, and features are not read against the passage. |
| E-oneside | `move_quote` is the habit, `habit_quote` stays the habit | not marked swapped; `sideFlag` names the move quote and `next` asks which side. |
| E-wrong-sentence | `move_quote` is "The tea went cold while I read." (same piece, not the move's instance) | `sideFlag`, not among the move's examples or instances. |
| F2 | right-way pair, `boundary: "x"` | unclear, `next` asks. |
| A6 | v9, history alone 637 words, draft with no use sections | **holds.** `next`: "Write the missing parts: when to use, when to steer clear." File is 854 words. |
| A-full | v9, complete draft | trim ask splits 869 as 232 written + 637 uncuttable, and names the three biggest cuttable parts. |
| A-v9 thin pitfall | same long file, `said: "a"` / `as_pitfall: "x"` | `steer_away_from` is already unclear, but `next` is the trim ask (trim still comes before unclear). |
| A-v9 missing habit | long file, `maybe` left out | habit ask still comes before trim. |
| A1d | check at 533 words says save; save with long `changes` would be 741 | **holds.** save is held with the split trim ask; a `trim` with `kept` goes through; a `trim` missing `kept`/`why` is named; v1 stays short and free of `trim`. |
| U1 / U2 / shorthand | I.A.3 relocate-1 cases | still hold: clean says save; "stuff"/"x" is unclear; P1 and "taste claim" are named where they sit. |
| U-empty shows_as | empty `shows_as` | `steer_away_from: unclear` (stronger than relocate 1). |
| A3-v1 no use | v1 with no use sections | check asks for the missing parts; v1 still saves (the recorded quirk). |

---

## I.A.1 Keep the skill short

- **Skill:** I.A.1 Keep the skill short
- **Where it sits:** L3
- **Why:** The two holes Locator 1 used to stay at L2 are closed, and they close cleanly on both sides. At version 9, with What changed alone past 600 words, a draft missing its use sections is asked to write those parts, not to trim (A6: history 637, `next` is the missing-parts line). A complete draft at the same point gets the split trim ask: 232 words the agent wrote, 637 it cannot cut, and the three biggest cuttable parts with their words (A-full). And a draft check that still sits under 600 no longer lets a save sneak past it: at 533 words the check says save, the save with long `changes` is 741 and is held until `trim` carries a real weighing (A1d). A short version 1 still goes straight to save. That is the L3 work: the check and the save now weigh what a reader needs against what can go, on the file a reader would actually open, including the history the agent cannot cut. L4 would still need a compact structure that keeps that history from becoming the file; once history alone passes 600, every complete draft needs `trim` (the recorded quirk). I called this L3 at relocate 1, before those two edges were built. They are built now, and it still sits here, with firmer ground.
- **Where in the code:** `check.ts` 12-50 (`lengthSplit`, `fileCount`), 59-79 (`saveLengthGate`), 314-316 (missing parts before the trim ask; split ask when a `split` is present). `invites.ts` 15-16 (`trimAskSplit`). `routes.ts` still counts through `fileCount` and holds the save through `saveLengthGate`. Walkthrough "I.A.1 lift 2" at 1409, 1410, 1415, 1418. test:voice the three "I.A.1 lift 2" tests (281, 290, 305).
- **What already holds / next case:** This is at L3, so no lift case. What already holds is above. The one gray edge I would not want lost: at v9 a thin `as_pitfall` is already `unclear` in `standalone`, but `next` is still the trim ask (A-v9 thin pitfall), and a `trim` at save will store that thin pitfall.

## I.A.3 Check standalone usability

- **Skill:** I.A.3 Check standalone usability
- **Where it sits:** L3
- **Why:** Still L3, and the I.C lift actually tightens the avoid side of the standalone read. Relocate-1 cases still hold: a complete draft comes back clean and says save (U1); "stuff"/"x" is unclear, not present (U2); shorthand is named in the move sentence and the steer (U-shorthand). Empty `shows_as`, thin `said`, and a pitfall that only repeats the said words now make `steer_away_from` unclear too (U-empty, C5, C-copy), which is exactly "note any missing or unclear element" on the habits a reader of the file alone would need. The standalone reading itself is unchanged: a piece written after the save, `file_only`, gaps by part. L4 would still need a single judgment that the use conditions, moves, examples, and exclusions form one coherent guide; the check still reports part by part. Version 1 can still save with the use sections missing (A3-v1).
- **Where in the code:** `check.ts` 123-151 (`partsRead`, now with the I.C real-words and empty-`shows_as` lines at 126-136, and `restThin` at 138-141), 155-156 (`shorthandAll`), 317 (`unclearAsk`). Walkthrough I.A.3 lift lines as in the manifest. test:voice "I.A.3 lift..." (327). Own cases U1, U2, U-shorthand, U-empty, A3-v1.

---

## I.C.1 identify old habits to exclude

- **Skill:** I.C.1 identify old habits to exclude
- **Where it sits:** L3 (was L2 at `83f73d5`)
- **Why:** Both lift cases hold. A named default claim left out of avoid is named before save, and version 1 waits for it or a `left_out` line (C4). And `said: "a"` with `as_pitfall: "x"` no longer reads as done: both are too little by the same real-words rule I.A.3 already uses, and a pitfall that only repeats the said words is named as a restatement (C5+C7, C-copy, F1). The claim guard is unchanged: only standing default claims enter. That is the L3 pair: the effect the agent said, turned into a specific pitfall, with inferred habits and hollow effects kept out of the "done" path. What is still soft, and worth keeping in view: the save itself does not hold on a thin said or pitfall (C5 still "ok v1"), the habit gate is version 1 only (C-v2 drops `maybe` and saves), `said` can still be the claim's `function` ("a habit, not a choice", C6) or a two-word span of the interpretation ("the reader", C-said), and an unrelated pitfall is not compared with `said` (C8). A second avoid item on the same claim can still carry a habit the agent never named (C3). Those are real edges; they do not undo the two cases that were keeping this at L2.
- **Where in the code:** `check.ts` 101-106 (`pitfallCopies`), 126-136 (real-words on `habit`, `said`, `as_pitfall`), 160-167 (`habitAudit`), 307 (`habitMissingAsk` in `next`, after flagged examples and before shows_as). `save.ts` 50-51 and 59-61 (`left_out` takes habits; v1 gate). `invites.ts` 13-14. `content.ts` 109-121 (the default-only guard and the word-for-word `said` check, still by `includes`). Walkthrough 1370, 1372. test:voice "I.C.1 lift..." (368).
- **What already holds:** only named old habits can be cited; each one is asked for at v1; `said` has to be the agent's own words and, with the pitfall, has to say enough to act on; a restated pitfall is named.
- **The one next case (gray, not a lift):** after version 1, a revision that removes the `maybe` avoid item, with a complete `changes` entry and no `left_out` for `cm`. The check already names the habit missing; `POST /voice-skills/:id/save` should wait for `left_out` (or for the item to be put back), the way version 1 does. Adding it back, or leaving it out with a why, should still go through.

## I.C.2 list voice pitfalls to steer away from

- **Skill:** I.C.2 list voice pitfalls to steer away from
- **Where it sits:** L3 (was L1 at `83f73d5`)
- **Why:** The L2 hole is closed, and the L3 scaffolding now holds its obvious edges. A `shows_as` that is the fact move's own instance is flagged as such, and `next` asks to swap it (D2b, the lift case). An empty `shows_as` is unclear (D1). A mid-piece line that is not the habit's instance is flagged too (D2). Combined pitfalls have a real home: `how_they_pull` and `steer` are read for substance (D4), repeated ids and the same group twice are refused (D7, D7b), and `shares_pieces_with` now reads claim instances, so two habits still share a piece when their `shows_as` have moved. Habits that share pieces with no pattern are named in `pitfall_candidates`. The one thing the lift deliberately does not do is put that candidate in `next` (D3, and the new quirk at QUIRKS.md 24), so the agent is not trapped with no way to say they do not pull together. That is a fair call. L4 would anticipate related drift; this slice stops at the habits the agent named. Two edges stay open and do not take the level back: a pattern can still claim that two habits "always come together" when they share no piece (D5), and a single habit that recurs across pieces still has no pattern home (D6, the same matrix wrinkle I noted in run 1).
- **Where in the code:** `check.ts` 135 (empty `shows_as`), 139 (`how_they_pull` and `steer`), 171-173 (`habitSide`), 234-255 (shows_as flags, `shares_pieces_with` from instances, `pitfall_candidates`), 308 (`showsAsAsk` in `next`). `content.ts` 131-140 (two or more distinct ids, no repeated group). `invites.ts` 16-18, 23. Walkthrough 1375, 1379. test:voice "I.C.2 lift..." (392).
- **What already holds:** each listed pitfall has a name, a passage that is read against the habit (and against the moves), and a steer; combined pitfalls can be written as a pattern with how they pull and how to steer clear; the cheap duplicates are refused.
- **The one next case (gray, not a lift):** a `pitfall_patterns` entry for `there` and a habit that shares no piece with it, with `how_they_pull`: "They always come together in the same piece." The check should name that the pattern claims a co-occurrence the pieces do not show, and `next` should ask to rewrite `how_they_pull` or drop the pattern. The walkthrough's There is + Maybe pattern, which does share pieces, should stay clean.

## I.C.3 contrast chosen moves against avoided ones

- **Skill:** I.C.3 contrast chosen moves against avoided ones
- **Where it sits:** L3 (was L1 at `83f73d5`)
- **Why:** The three run-1 holes are closed, and they close on both sides. A lookalike with the quotes swapped is flagged and `next` asks which side each quote belongs to; the right-way pair stays clean and says save (E3, E3b). One answered pair no longer quiets the others (E2). An ambiguous passage that holds a habit's instance word for word, traced to the move, is flagged; the other way around is flagged too (E4, E5). A one-sided mix-up is named with `sideFlag` even when it is not a full swap, and a quote from the right piece that is not the move's instance is named as well (E-oneside, E-wrong-sentence). Thin boundaries are now unclear (F2). That is the L3 work: the workshop diagnoses a passage that sits clearly on one side and is traced to the other, and it keeps each lookalike pair open until that pair is answered, with a boundary a reader can use. What it still leaves to the agent, on purpose, is a passage that sits on neither side verbatim (E6, and the walkthrough's "The sun found him first."). Features are still not read against the passage, and near matches in an ambiguous trace do not count (QUIRKS.md 26). The candidate ask still names a piece, "in try t2", not the passage (E2). And, as with I.C.1, the save does not hold on a swapped pair (E3 is "ok v1").
- **Where in the code:** `check.ts` 256-276 (`lookalike_sides`, `ambiguous_traces`, `wordForWord` at 175), 286 (`answered` per pair), 309-312 (`next`: sides, then traces, then unanswered candidates). `invites.ts` 19-22. `content.ts` 137-153 (lookalikes and ambiguous still take quotes, features, a trace, and a boundary). Walkthrough 1382, 1385. test:voice "I.C.3 lift..." (418).
- **What already holds:** move/habit pairs that share a piece or wording are found; each pair stays open until it is answered; each quote is read against its side; a verbatim habit (or move) traced the other way is named; the file still renders the pair, the passage, and the boundary.
- **The one next case (gray, not a lift):** an `ambiguous` entry whose `features` are "it opens with Maybe; it rhymes" on the passage "It held." (E5's features, with the trace already corrected to `land`). The check should name that those features are not in the passage, and `next` should ask to rewrite the features from what is actually there. A feature list that does match the passage should stay clean.

---

## Check results (from app\, in order)

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run test:voice` | pass: 21/21 |
| `npm run walkthrough` | pass: "316 of 316 checks passed." `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with the 4 expected HOLDs: `TERMS_VERSION` placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` still the STUB, local-only D1 `database_id` |

All match MANIFEST.md line 79 at `c20e387`. The checks left `app/package-lock.json` modified, and I restored it with `git checkout -- app/package-lock.json` from the repo root. `git status` then showed nothing tracked changed under `app\`. I started no process that is still running, and I did not open `app\.dev.vars` or any key. The cases script stayed in `%TEMP%`.

## Observations and notes:

- `save.ts` 56-61 gates missing habits only on version 1, so a v2 that removes `maybe` saves even while `habitAudit` still names `cm` (C-v2).
- `planSave` still does not hold on a thin `said` or `as_pitfall`, a flagged `shows_as`, a swapped lookalike, or a bad ambiguous trace: the check's `next` asks, and v1 is "ok" (C5, D2b, E3, E4).
- `check.ts` 314-317 keeps trim ahead of unclear, so at v9 a thin pitfall is already `steer_away_from: unclear` and `next` is still the trim ask (A-v9 thin pitfall).
- `sources.ts` 41 is unchanged: `function`, `future_intent`, and `qualifiers` still sit in `said_texts`, so "a habit, not a choice" can still render as what the habit does (C6).
- `content.ts` 121 still checks `said` with `includes`, so a two-word span such as "the reader" counts as the effect the agent said (C-said).
- `check.ts` 102-106 (`pitfallCopies`) only catches a pitfall made of the said words; an unrelated pitfall still reads clean (C8).
- Avoid items that share a claim still have no "may say the same thing" line, so a second item on `ct` can be named "Overusing semicolons." (C3).
- `check.ts` 255 names `pitfall_candidates` when habits share pieces, and `next` at 303-318 never uses them (D3; QUIRKS.md 24).
- `content.ts` 135-140 will take a pattern for two habits that share no piece, and `how_they_pull` is not set against the pieces (D5).
- A single recurring pitfall still has no pattern home: `avoid_ids` must be two or more distinct items (D6, `content.ts` 135).
- `invites.ts` `lookalikeAsk` still names a piece ("try t2"), not the passage (E2).
- `check.ts` 269-276 flags an ambiguous passage only on a word-for-word hit with the other side; features are never read against the passage (E6, E5).
- `render.ts` 61 is unchanged and still prints a doubled full stop when the move sentence already ends in one.
- `drift.ts` 16-19 is unchanged: the drift baseline still drops `pitfall_patterns` and `lookalikes`.
- QUIRKS.md 33-39 correctly closes the run-1 holes; 24-26 record the three calls I agree with (candidates not in `next`, no proposed passages, word-for-word only on traces).

**Matrix sentences that still read oddly:**

- I.C.1 L2 ("without adding inferred ones") and I.C.2 L4 ("anticipate related ways the writing could drift") still pull against each other. PLAN.md 200 already flags this; both rows are now at L3, which agrees: only named habits, and combinations of them.
- I.C.2 L1 still says "pitfalls the agent has already chosen to steer away from." 02-01 records no such choice, only `default` as "a habit that recurs without a deliberate choice." The code's reading (named as default) is still the only one available, and still not the sentence's.
- I.C.2 L3 still says "recurring or combined pitfalls", and the build still gives a home only to combined ones (D6). A single pitfall that recurs across pieces has nowhere to say how it pulls, except by squeezing that into `steer`.
- I.C.3 L3 still says "ambiguous examples." "Examples" elsewhere in this slice means a move's examples. The build still reads it as any passage, which is probably the intent.

**Line ranges for the Chair:** none. I read `check.ts`, `content.ts`, `save.ts`, `invites.ts`, and the I.C / I.A.1 lift tests in `test/voice.test.ts` in full. `render.ts`, `drift.ts`, `readings.ts`, `routes.ts`, and `shorthand.ts` were in the file list; the `83f73d5..c20e387` diff does not touch them, and I re-read the I.C-related lines in `render.ts` and `drift.ts` plus the walkthrough lift lines 1370-1418. Nothing was cut off.
