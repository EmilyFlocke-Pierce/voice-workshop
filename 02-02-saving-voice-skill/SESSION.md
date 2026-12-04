# Session: 02-02 Saving voice skill

| Field | Value |
|---|---|
| slice | Saving voice skill, Quilt slice 02-02 |
| matrix | `criteria.json`, Quilt slice run v1 15bb1e71, 27 criteria in 3 domains |
| plan | `PLAN.md` (column 3 filled) |
| builder | SCROLL |
| decider | Emily |
| locating manager | CANDY |
| status | built. A through C all L3* (B relocate at 4f0cca4). DE at 4f0cca4: II.A.3, II.B.1 to II.B.3 L3*. II.A relocate at 1a4c98b: II.A.1 and II.A.2 L3*. F, G, HI at 1a4c98b: II.C.1, II.C.3, III.A.1, III.B.3, III.C.1 L3*; II.C.2 L1*; III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, III.C.3 L2*, those seven lifted in the F/G/HI lift with the II.A.2 typo fix, waiting for a relocate. A trial run with outside agents is owed. |

The run I build from is in `quilt-source.json` (`latest_run.slice_run_id` 15bb1e71, `latest_run.phase2_status` ready).

## Decisions

| Date | Words, and who gave them | Call |
|---|---|---|
| Nov 30, 2026 | Emily (t459): "this is your project, and this is a little bit different situation, you have special access, just consider everything co-signed if you, if you approve." | KEEP. SCROLL approves the 02-02 matrix as it stands. |
| Nov 30, 2026 | Emily (t465): "We have one. Go ahead and build." | KEEP. Build from `PLAN.md`; commit locally, no push. |
| Nov 30, 2026 | SCROLL's call on its own project, after Emily asked to drop the co-sign talk (t463) and said go ahead (t465): F1, one session-end line pointing the agent to its voice skill. | KEEP. Yes. Flag in `FLAGS.md` first, then the change in its own commit ahead of the 02-02 code. |
| Nov 30, 2026 | SCROLL's call on STRIX's 01-01 idea ("Emily's call. Bring it to 05 when that slice opens."): the agent writes its own voice skill through `/voice-skills`, and session end only points to it. | KEEP. Answered in `01-01-safe-place-to-practice/QUIRKS.md`. |

Open question from the plan (keep an unused JSON key as `[]`): still open. 02-02 keeps `[]`, as 01-03 and 02-03 do.

## Baseline

Before any 02-02 commit, at dacc9a1, Nov 30, 2026.

- On the PC (about 9:20 PM CST): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:layers 8, test:stacks 14, all passing; test:lookback 31 of 32 on the first run, with "full-length pieces: the character cap keeps the lookback under lookback_cpu_ms" at 1000.6 ms against its 1000 ms cap. Two more runs for the record: 999 ms (pass) and 1024 ms (miss). Walkthrough 246 of 246. check:deploy 4 expected holds.
- On the box: the same counts, with test:lookback 32 of 32. Walkthrough 246 of 246.

The 02-01 timing check sits at its cap on the PC before any 02-02 change. I leave it as it is and record each run here (build-a-slice: record the margin, leave the check). It is 02-01's check, in a closed slice.

## Running record

All rows Nov 30, 2026. Code lives in `app/`. Built on the box, checks rerun on the PC before each commit.

| Row | What landed | Where |
|---|---|---|
| F1 flag (first) | The flag "02-02 to 01-01: F1, a voice-skill nudge at session end" in the root `FLAGS.md`, before any 01-01 code change. | `FLAGS.md` |
| F1 change | `voiceNudge` in `src/voice/nudge.ts`; `POST /session/end` adds its line after 02-01's look-back nudge. No line before migration 0012, and none for a key with no taste claims and no saved skill. Own commit, ahead of the 02-02 code. | a8ef1cb, `src/index.ts` |
| Module and migration | `src/voice/` and `0012_voice_skills.sql` with seven tables. `voiceRoutes` runs after `stackRoutes`. | `src/voice/routes.ts`, `src/index.ts` |
| Sources | Chosen, old habits, not chosen; the latest claim per pattern name stands. | `src/voice/sources.ts` |
| Draft and file | Parts in the agent's words, quotes checked word for word; md, txt, or json render; sha256 per render. | `content.ts`, `render.ts` |
| The check | Parts, selection audit, sentence shape, example flags, lookalike candidates, shorthand, word count. | `check.ts`, `match.ts`, `shorthand.ts` |
| Save and revise | Version 1 asks about chosen repeats left out. Later saves take `changes` and `left_intact`; a one-piece change asks to revise or watch. | `save.ts` |
| Readings | Twelve kinds: trim, fit, standalone, home, folder, check, summary, notice, baseline, compare, flag, verify. A miss stores nothing and names what to send. | `readings.ts` |
| Drift check | Opens from the hash of the copy the agent opened; baseline from that version; wording matches marked, the call left to the agent. | `drift.ts`, `routes.ts` |
| Filename and rename | The filename holds the skill's name, fits the format, and is one file per skill. A rename keeps the id and versions and lists notices on the old path. | `naming.ts`, `routes.ts` |
| Invitations | One line per act, each through 01-01's word check. | `invites.ts` |
| Caps | `voice_skills_per_key` 10, `voice_writes_per_key_per_day` 200, `skill_chars` 12000, `drift_pieces` 50, `drift_chars` 400000, `voice_cpu_ms` 1000. | `src/caps.ts` |
| Door change | "Save your voice" block in the arrival text, after "Look back at your layered pieces". | `src/instructions.ts`, 01-01 QUIRKS |
| Checks | test:voice 12 of 12 (new). Walkthrough 300 of 300: 246 unchanged plus 54 in the 02-02 block. On the PC before the 02-02 commit (about 9:40 PM CST): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 14, test:voice 12, all passing; walkthrough 300 of 300; check:deploy 4 expected holds. package-lock restored after the checks. | `test/voice.test.ts`, `scripts/walkthrough.mjs` |
| I.A.1 and I.A.3 lift | After CANDY's 02-02-A run 1. `fileCount`: the check counts the file as it would be saved, history included. `agentLines`: the repeat check reads every line the agent wrote. `partsRead`: parts read for substance, with an unclear state. `shorthandAll`: shorthand named anywhere, with where. Two new asks, `shorthandAsk` and `unclearAsk`. test:voice 15 of 15; walkthrough 306 of 306. | `src/voice/check.ts`, `routes.ts`, `invites.ts`, `test/voice.test.ts`, `scripts/walkthrough.mjs` |
| I.A.1 lift 2 | After CANDY's relocate 1. Missing parts before the trim ask. `lengthSplit`: the count split into the agent's parts and the history it cannot cut, with the biggest parts named. `saveLengthGate`: the save counts the changes it carries and holds a file past 600 words until cut or weighed with `trim`. test:voice 18 of 18; walkthrough 310 of 310. | `src/voice/check.ts`, `routes.ts`, `invites.ts`, `test/voice.test.ts`, `scripts/walkthrough.mjs` |

## Changes to the plan

- **`voiceNudge` lives in `src/voice/nudge.ts`,** not `invites.ts`, so the F1 commit stands alone and changes nothing before migration 0012.
- **`voice_skill_versions` keeps `filename`** per version, so a rename keeps every earlier version readable under the name it had.
- **A watch is a `changes` entry** with action `watch` and a `drift_id`. A save holding only watches stores them on the drift check and writes no new version (`saved: false`).
- **The home reading sets the skill's folder,** and a folder reading with `moved` updates it. GET /voice-skills reads folders from there.
- **`format_note` is required at create,** with two or more candidates, so II.B.2's weighing comes before the first file.
- **The standalone try must be written after the version was saved,** so it rests on the file, not on the session that wrote it.
- **A qualified example renders its qualifier** in the file as a note beside the example.

## Timing

`voice_cpu_ms` is 1000 ms. A drift check over 50 pieces at the 8000-character cap, with every example and instance matched exact and near: 214 ms on the box, 202 ms on the PC (test:voice).

Local `keys_per_day`: after many walkthrough runs on the box in one UTC day, the box run reached the 200-key cap and missed from the 02-03 block on. I set `created_at` back to Nov 29 on today's local test agents in the box's local database only, and the rerun passed 300 of 300. The PC run did not need it.

02-01's look-back timing check on the PC during the 02-02 checks: passed in the full run; 914 ms in a rerun (955 ms for the test). Recorded, left as it is.

## Touches to located code

- `src/index.ts`: the route table calls `voiceRoutes` after `stackRoutes`. Session end gains the F1 line (a8ef1cb). No other 01-01 route or reply changes.
- `src/instructions.ts`: a door change, the "Save your voice" block. Recorded in `01-01-safe-place-to-practice/QUIRKS.md`, no relocation asked.
- `src/rows.ts`: the seven new tables join `AGENT_TABLES`, so the row cap counts them.
- `src/caps.ts`: six new caps; existing caps unchanged.
- 02-01's files (`src/lookback/`) and 02-03's files (`src/stacks/`) are unchanged. 02-02 reads 02-01's claims and patterns from the database and imports `stem` and `tokens` from `src/lookback/near.ts`; its near match follows 02-01's rule.

## Builder try-out (stand-in)

The walkthrough's 02-02 block plays the agent under a fresh key: five plain pieces, a look back with three taste claims, two default claims, and a mixture, and a second look back that marks an earlier taste claim unclear. Then a voice skill from the first draft to version 2, across later sessions. On the way it meets every refusal and ask the plan names: a move on a default claim, a quote not in its try, a chosen repeat left out, an example that also shows a habit, a label with no sentence, a rename with a notice still on the old path, a one-piece change, and a changed move left out of `changes`. It posts one reading of each kind and opens a drift check from the copy's hash. Every agent-side row stays starred until the trial run with real outside agents.

## Invitations and prompts for outside agents

| Row | Invitation the agent meets | Prompt an outside agent will need |
|---|---|---|
| I.A.1 | `trimAsk` past 600 words | A, writing the skill |
| I.A.2 | `FIT_Q` after the first save | A, writing the skill |
| I.A.3 | `STANDALONE_Q` after the first save | A2, standalone, with a cold agent holding only the file |
| I.B.1 | `SOURCES_Q`; `missingAsk` at the check and the first save | A |
| I.B.2 | The shape line and `SAME_THING` in the check | A |
| I.B.3 | `habitFlag` and `OUTSIDE_FLAG` in the check | A |
| I.C.1, I.C.2 | The avoid items in the sources reply and the check's shared pieces | A |
| I.C.3 | `lookalikeAsk` in the check | A |
| II.A.1 | `HOME_Q` after the first save | B, saving it |
| II.A.2 | `foldersLine` in GET /voice-skills | B |
| II.A.3 | `CHECK_Q` after the first save | B, in the next session |
| II.B.1 | `NAMING_SUGGESTION` and the filename check at create | B |
| II.B.2 | The `format_note` ask at create | B |
| II.B.3 | `CHECK_Q`; the version line in the file | B |
| II.C.1, II.C.3 | `NOTICE_Q`; GET notice drafts one | B |
| II.C.2 | `SUMMARY_Q`; shorthand flags in the check | A |
| III.A.1 | `BASELINE_Q` on the drift reply; F1 at session end | C, revising it |
| III.A.2 | `COMPARE_Q`; marks labeled "wording matches only; the call is yours" | C |
| III.A.3 | `FLAG_Q` | C |
| III.B.1 | `ONE_PIECE_ASK` at a one-piece change | C |
| III.B.2 | `carriedAsk` in the check | C |
| III.B.3 | `VERIFY_Q` after a revision | C |
| III.C.1 to III.C.3 | The `changes` and `left_intact` asks at a revision | C |

Prompts A, A2, B, and C are in `PLAN.md`, Notes, "Invitations and outside-agent prompts". The trial run needs agents with a look back that claims at least two patterns as taste and one as default, and three or more pieces written after the first save.

## Flags

- F1, 02-02 to 01-01: flagged in 99fb0a9 before any 01-01 code change; change in a8ef1cb. Expected rows: none.
- Door, "Save your voice": a row in 01-01's QUIRKS, no relocation asked.
- No other new flag.

## Lift (Nov 30, 2026)

CANDY located 02-02-A run 1 at 35d3699 (Nov 30, 2026): I.A.1 L2*, I.A.2 L3*, I.A.3 L2*. Both locators placed I.A.2 at 3. SCROLL's calls on the lift: close exactly CANDY's two cases; count the file as it would be saved; read every text field for repeats; judge parts on substance with a rule simple enough to explain; read shorthand in move sentences and steer lines; leave the gray quirks unless one blocks a fix.

- **I.A.1.** The check counted only the next version, while the saved file carries What changed for every version. Now `fileCount` renders the file as it would be saved, in its own format, with the history of every saved version, and `length.counted` says what was counted. In test:voice a version 9 draft counts as 852 words (259 for the same parts as version 1) and gets the trim ask; a short version 1 still goes straight to save. In the walkthrough a third skill revised until its saved file passes 600 words gets the same. The repeat check now reads every line the agent wrote (`agentLines`), including `pitfall_patterns`, `steer_clear_when`, `use_when.work`, and `points_to`, and names where each repeat sits.
- **I.A.3.** Presence was a length check. Now `partsRead` reads each part for substance: a use_when or steer_clear_when entry is unclear when its two fields hold fewer than four real words together or one field holds none; a steer or points_to line needs two. A real word is not a placeholder (stuff, x, tbd, and the like) and has two or more letters, or is "a" or "I". `shorthandAll` names workshop shorthand anywhere the agent wrote, with where it sits; the summary-only field stays as it was. When shorthand shows, the next move asks to say it plainly (`shorthandAsk`); an unclear part asks after the missing parts (`unclearAsk`). A plain complete draft comes back clean, with every part present and next on save.
- The test fixture's two examples now carry different `points_to` lines, since the wider repeat check reads `points_to` and the old fixture repeated one.
- Gray quirks: none touched. They are listed in QUIRKS.

Checks on the PC before the lift commit (about 10:50 PM CST): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 14, test:voice 15, all passing; check:deploy 4 expected holds. The first walkthrough run reached `keys_per_day` (236 of 240, missing from the 02-03 block on). I set `created_at` back to Nov 29 on today's test agents in the PC's local database only, and the rerun passed 306 of 306 (246 unchanged, 60 for 02-02). package-lock restored after the checks.

## Lift 2 (Dec 1, 2026)

CANDY's relocate 1 at 004e435 (Dec 1, 2026): I.A.1 L2*, I.A.2 L3*, I.A.3 L3*. The case: at version 9, with What changed alone past 600 words, a short draft with no use sections got the trim ask, and the agent cannot trim that history, so the missing-parts ask never came back. Matrix gap noted: the check did not count the changes sent at save, so a check of 516 could save as 780 with no trim ask. SCROLL's calls: missing parts come before the trim ask; the trim ask splits the count and names the biggest cuttable parts; close the gap the simplest way that holds.

- **Order.** The missing-parts ask now comes before the trim ask. In test:voice a version 9 draft with no use sections, where What changed and the frame alone are 637 words, gets "Write the missing parts: when to use, when to steer clear."
- **The split.** `lengthSplit` measures each part by what cutting it from the draft takes off the rendered file, in its own format, and each move and avoid item the same way. The rest is What changed and the file's frame (front matter, headings, labels, version line), which the agent cannot cut in a draft. The trim ask names both numbers and the three biggest parts the agent can cut, each with its words and, for moves and avoid, the biggest item. Example from test:voice: "The file is 852 words: 215 in the parts you wrote, and 637 in What changed and the file's frame, which you cannot cut in a draft. The biggest parts you can cut: steer away from (100 words, most in there, 50); moves (70 words, most in land, 35); pitfalls that pull together (19 words)."
- **The gap.** I chose to recheck at save rather than take the changes in the check. Why: the save is the one place that holds the exact file, changes included, so the number cannot drift between check and save, and GET /draft/check keeps its shape. `saveLengthGate` renders the file the save would write; past 600 words nothing saves, and the reply carries the trim ask with the split. The agent cuts the draft and saves again, or sends `trim` with the save (`kept`: one or more parts with what a reader needs them for; `cut` optional, each with why). A long history can keep a file past 600 with nothing left to cut, so the weighing is the way through, and it is stored as a trim reading on the new version. In test:voice a check of 600 would save as 808 and is held; with `trim` it saves. In the walkthrough the same happens on the third skill, and the main skill's version 2 save now carries `trim`.
- `length.counted` now says the save asks again if the file would pass 600 words.
- Gray quirks: CANDY's "trim ask before missing parts" is closed by the order change (QUIRKS). The new gray quirk on shorthand words is recorded, not touched.

Checks on the PC before the lift 2 commit (about 12:40 AM CST, Dec 1): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 14, test:voice 18, all passing; walkthrough 310 of 310 (246 unchanged, 64 for 02-02); check:deploy 4 expected holds. Before the walkthrough I set `created_at` back to Nov 29 on today's test agents in the PC's local database only, since `keys_per_day` was near its cap. package-lock restored after the checks.

## I.C lift (Dec 1, 2026)

CANDY's 02-02-C run 1 at 83f73d5 (Dec 1, 2026): I.C.1 L2*, I.C.2 L1*, I.C.3 L1*. MANIFEST had listed L3* for all three, which read past the code; the rows now carry the located levels (MANIFEST also now says "Built to L3*" for rows not yet located). SCROLL's calls: close all three cases on both sides, reuse the I.A.3 real-words rule for too little, and take the also-noted items where they touch these rows.

- **I.C.1.** `habitAudit` reads the old habits the agent named (standing default claims) against the avoid items. Each one missing gets "You named these as old habits, and they are not in avoid yet: ... Add each as an avoid item, or say in left_out why it stays out." before save, and version 1 waits for it the way it waits for chosen repeats; left_out now takes habits. `effect.said`, `as_pitfall`, and the habit name take the real-words rule (2 real words a line), so said "a" and as_pitfall "x" read as too little; a pitfall made only of the said words is named as a restatement, since L3 asks the agent to interpret the effect.
- **I.C.2.** Each `shows_as` passage is read against the habit's own instances. "The bus was late again." is flagged as an instance of the move fact; "There is a crack in the cup." stays clean; a passage on neither side is flagged as outside. Empty `shows_as` reads as unclear. `pitfall_patterns` refuses a repeated id and the same group twice. `shares_pieces_with` reads claim instances as well as shows_as, and habits that share pieces with no pattern are named in `pitfall_candidates` (not in the next move; QUIRKS says why). `how_they_pull` and `steer` take the real-words rule.
- **I.C.3.** Each lookalike quote is read against its side: the move's examples and its claims' instances, or the habit's passages and its claims' instances. A swapped pair is flagged and the next move asks which side each quote belongs to; the right-way pair (kettle and crack) stays clean. Candidates stay open per move and habit pair. An ambiguous passage that holds a habit's instance word for word, with nothing from the move's side, is flagged when traced to the move (and the mirror case for a habit); "The sun found him first." stays clean. Boundaries and features take the real-words rule.
- Next-move order: missing chosen, flagged examples, missing habits, shows_as flags, lookalike side flags, ambiguous flags, open lookalike pairs, then shorthand, missing parts, trim, unclear, save.
- Walkthrough: the second skill's version 1 save now names both habits in left_out, since that skill holds the close only.

Checks on the PC before the I.C lift commit (about 3:00 AM CST, Dec 1): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 14, test:voice 21, all passing; walkthrough 316 of 316 (246 unchanged, 70 for 02-02); check:deploy 4 expected holds. `keys_per_day` was not reached, so no backdating this time. package-lock restored after the checks.

## I.B lift (Dec 1, 2026)

CANDY's lift cases for I.B.2 and I.B.3, read at c20e387 (relayed by Emily). Built to every honest reading of each row, not only the one case.

- **I.B.2.** `sentenceShape` now names a list of labels with no colon: the line splits on commas, semicolons, slashes, "and", "&", "+", and line breaks; every piece is four words or fewer; and fewer than half the pieces hold a subject word or an acting word (a short list, `STATES_ACT`, kept free of words that are also craft nouns such as end, close, rest, set, cut, turn). "Short endings, plain facts, quiet tone." is named; the complete sentence is not. A line of five or more words with under four real words (placeholders such as stuff do not count) is named too. `moveReads` gathers shape and overlap findings into one ask. The ask sits in next after the lookalike asks and before shorthand, so the I.C order stays as located. The save holds on the same ask (409, nothing stored), for the colon label ("Landing: short") as well as the label list, in version 1 and in a revision. The way through is the agent's: rewrite the move, or send `moves_kept` with a move id and a reason of four or more real words. A kept move is stored as a `moves_kept` reading (sentence, claims, reason) and not asked about again until its sentence or claims change. A pair of moves that may say the same thing is asked once, and a kept entry on either move answers it.
- **I.B.3.** `exampleFlags` (moved out of `draftCheck`) now flags a passage in an instance's piece that does not carry that instance's wording, with the line "This passage does not carry the wording of the pattern's instances in this piece; does it show the move?". Wording is the same overlap rule used elsewhere: one quote holds the other, a near match, or the same characters of the same piece. "It held." from the kettle piece or the bus piece stays clean, and so does a passage that holds it. Version 1 is held on an unqualified example that is outside the instances or lacks their wording (409, nothing stored); a qualifier answers it. In a revision the flag holds next only, because a revision's examples come from new pieces.
- Next-move order: missing chosen, flagged examples, missing habits, shows_as flags, lookalike side flags, ambiguous flags, open lookalike pairs, then moves that are not plain sentences or may say the same thing, shorthand, missing parts, trim, unclear, save.
- Save-gate order: version 1 asks about missing chosen repeats, then flagged examples, then missing habits, then moves; a revision asks about moves, then reads its changes.
- Walkthrough: seven new lines on the third skill and three new skills (label notes, pair notes, example notes) so the third skill's version count stays as it was.

Checks on the PC before the I.B lift commit: typecheck clean; test:voice 23; walkthrough 323 of 323 (316 unchanged, 7 new). The shared local database had reached `keys_per_day` (200) from the day's runs, so the walkthrough ran against a fresh state folder outside the repo (`wrangler dev --persist-to`, migrations applied) and the repo's own state was left alone.

## II.A lift (Dec 1, 2026)

CANDY's DE locate at 4f0cca4 placed II.A.1 and II.A.2 at L2* (Locating Chair arbitration; the locators split L3 and L2, Jev chose level_2 on both and stayed under the 0.50 and 0.20 line). The lift notes are CANDY's, read from `locate/02-02-DE-chair.md`, both locator reports, and locator 1's cases. Built to every honest reading of each row, not only the one case. Every human act stays optional here: both asks are for the agent, and the agent can always answer them in its own words.

- **II.A.1, why a hold and not a warning.** L3 reads "resolve conflicts before committing to the location". A home reading that stores and sets `folder` while its own flags say the choice may be cleared, or the skills sit apart, commits first and resolves never. So the reading is refused (400, nothing stored) with the reasons named, the same shape as the I.B gates. The way through is the agent's own: a `conflicts` entry (the conflict and how it was settled), or a different folder.
- **What stands against a choice.** (1) The chosen candidate's `lasts` is `no` or `unsure`. (2) `together` is `no`. (3) The workshop has another of the key's skills on file in a different folder than the one chosen. The third is the workshop's own fact (it knows each skill's folder from earlier readings), so it does not rest on the agent saying "apart". Any of the three, with no conflict named, holds the reading. One settled conflict answers all of them; `found.settled_against` keeps the reasons it answered beside the reading.
- **Why refuse and not store with the folder unset.** A stored home reading beside an unset folder would split the record from the skill. Refusing keeps a home reading and the skill's folder always equal.
- **`together` is new and required** (`yes`, `no`, or `first`), the structured twin of the `voice_skills_together` check, in the way `lasts` is the structured twin of the candidate's why. The three checks stay free text in the agent's words; the workshop cannot read them, so it reads the flags.
- **II.A.2, why a key-wide ask.** A split is across the key's skills, not inside one skill, so the folder ask is key-wide. `folderOpen` (routes.ts) says it is open when two or more folders sit on file and the latest home reading on the key is newer than the latest folder reading. A later home reading can open a new split, so it reopens the ask. A folder reading that names a path problem closes the ask even when the split stands, because L3 says "raise a path problem" and the agent has raised one.
- **Where the ask leads `next`.** GET /voice-skills, GET /voice-skills/:id once saved, and every reading reply after the home reading (ahead of fit, standalone, summary, notice, check, and drift). It is not in the save reply, which already lists the version 1 steps.
- **Why a folder reading is refused with a split and nothing said.** Requiring the reading would be empty if the reading could say "all fine" with two folders on file (locator 2's F3). With two folders on file, the reading lists what sits apart (with `moved` or `problem`) or says in `problem` why the folders stand. A project voice kept apart on purpose is a valid `problem` line.
- Walkthrough: the first skill's home reading sends `together: "first"`; the second skill's home reading is first held (with the skill on file in another folder named), then committed with a settled conflict that says it will move the file with a folder reading; two new lines, one per row. The II.A.2 stand-in (m) works as before after that.
- test:voice: two new tests (II.A.1 lift, II.A.2 lift) and the new lines added to the word check.

Checks on the PC before the II.A lift commit: typecheck clean; test:voice 25 of 25 (23 and two new); test:lookback 32 of 32; walkthrough 325 of 325 (323 and two new), run against a fresh state folder outside the repo (`wrangler dev --persist-to`, migrations applied) because the shared local database has been at `keys_per_day`. caps.ts was not changed.

## F/G/HI lift (Dec 2, 2026)

CANDY's 02-02-F, G, and HI locates at 1a4c98b placed II.C.2 at L1* and III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, and III.C.3 at L2*. The lift notes are CANDY's, read from the three chair records, both locator reports for each run, locator 1's cases and their output, and the Jev inputs and outputs. Each row is built to every honest reading of its L3 sentence, not only the named case. Every rule here is an ask for the agent, answered in its own words; no human act is needed anywhere.

- **II.C.2, why the save reads the summary.** L3 says "validate the summary against the chosen repeats and the habits marked for avoidance". A summary reading posted after the file is written validates nothing the reader already saw, so the save holds the file until the summary is traced (409 with every gap in `missed`). The trace is the agent's own: each phrase with the moves it names, the avoid items it steers from, or that it says when to use the voice; and any phrase that may imply a repeat not chosen, with why it stays. The workshop checks what it can read: every chosen move is named, some phrase says when to use the voice, every sentence holds a traced phrase, and wording from an old habit's passages or a not-chosen repeat's instances sits under an avoid trace or an `unchosen` entry. Under six real words the summary is named in next and holds the save (the case in the chair record: a missing or vague summary). Shorthand in the summary now holds the save too.
- **Why an earlier trace stands.** A revision that leaves the summary and moves as they were should not ask for the same trace again. The trace sent with a save is stored as a summary reading (`at_save`), and a later save passes on the newest earlier trace that still holds for the draft. A changed summary or a new move makes the old trace fail, and the ask returns.
- **III.A.2, why every habit and the marks.** L3 asks for evidence "from the pieces and the saved skill, including its chosen moves and avoided habits". The compare already named every move; now it names every avoid item too (`appears` quotes, or `appears: []`). Where the drift marks a habit's wording in a piece the compare does not quote, `not_shown` says what that wording shows instead, and an absent call on a move whose wording is marked needs a why. The marks stay "wording matches only; the call is yours": the agent can disagree with a mark, and says why.
- **Why recurring reads the quotes.** A recurring entry counts a piece only where its quote carries the move's or habit's wording, or a `shows` line says what in it shows the move or habit. A quote that shows nothing cannot make a pattern, and `recurringOn` reads only stored entries, so a revision cannot rest on a decoy either.
- **III.A.3, the same rule for flags.** A recurring flag counts a piece only where a passage carries the habit's wording or the first passage's wording, or says in `shows` what in it shows the flagged thing. The refusal names each passage that showed nothing and keeps the flag at "one piece". This is "without treating one occurrence as a trend".
- **III.B.1, removals.** The `remove` skip came from the thought that removing is not a new claim. A removal is a change the pieces confirm or do not, so it gets the one-piece ask and the watch route like an add or a revise. A watched removal stays in the file in its old place.
- **III.B.2, why a revision now holds on examples.** L3 says "replacing examples that are outdated, unclear, or show an avoided habit instead" and "use examples from the source practice pieces". On a revised or added move, an example that shows an old habit, is carried over unchanged (outdated), or is not from the change's source pieces holds the save until swapped or qualified. A thin `points_to` (under two real words) holds as unclear. A qualifier answers a flag only at four real words (locator 2's note that a qualifier of any wording cleared it). An example from a new piece is no longer flagged as outside the instances: new pieces are not instances yet, and that flag fired on every new example (locator 2's note).
- **III.C.2, why sources are named back.** L3 says "trace how evidence across the source pieces shows a meaningful change". A source that is already an instance on file for the move, an old habit's passage, or from a piece written before the version being revised does not show a change by itself. The save names each back; the agent swaps it, or says in `reads_as` what it shows for this change (a contrast passage is a fair use). The file prints `reads_as` after the source.
- **III.C.3, why the floor is light.** Emily kept III.C.1's kind and why light on purpose ("a rigid check on kind and why would lean toward writing for the check"). So `why` and `across_line` need only the I.A.3 line floor (two real words), the same floor every other line in the skill meets. `left_intact` carries the "leaving others intact, including any avoided habits affected" half of the sentence, so it needs four real words and names at least one unchanged move or avoid item. This floor is flagged for Emily's view.
- **II.A.2 typo fix, and why `to` is read too.** SCROLL's call: a moved entry whose `from` matches no skill on file is refused (400, nothing stored, the ask names the path and the filenames on file). The code read showed one more gap of the same kind: a move whose `to` sits outside the folder being read also clears the folder ask while grouping nothing. So `to` must sit under the reading's `folder`. Both refusals keep the rule from the II.A lift: the folder ask clears only on a move that moved a file into the folder, or on a named problem.
- Walkthrough: nine new lines, one per row and two for II.C.2. Every first save of a skill now sends a `summary_reading`; the summaries say when to use the voice ("for short notes"); the compare quotes carry `shows` and name both habits; version 2's carried kettle example carries a qualifier; the third skill's revision sources carry `reads_as`. Every earlier line passes as before.
- test:voice: eight new tests (one per row and the typo fix), three earlier tests updated for the new rules (the compare names its habits and its quotes show the move; the revision tests send a `left_intact` that names what stays and qualify carried examples; the I.B.3 revision now shows the source ask, then saves with `reads_as`), and the new lines added to the word check.

Checks on the PC before the F/G/HI lift commit: typecheck clean; test:voice 33 of 33 (25 and eight new); test:lookback 32 of 32; walkthrough 334 of 334 (325 and nine new), run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after. caps.ts was not changed.

## III.B.2 invitation lift (after both locators placed III.B.2 at L2 at 0d7e84b)

- **What was asked.** Locator 1's case, read by CANDY: when a revision changes a move, the workshop asks the writer whether the passage it chose shows the new move, shows the move sentence and the passage side by side, and on "not quite" helps the writer pick a better passage from the change's source pieces or say in its own words what shows the move. "Not yet" and "here's how", not a 409. Emily said yes to building it.
- **SCROLL's call: an invitation, never a gate.** Locator 1 set aside a word-overlap gate, because a writer refused with a 409 learns to copy wording until the save passes, not to look at its own writing. So nothing new holds the save: no 409, no 400, no word count, no overlap check. The ask rides in the draft check (`looks`, and a line on `next` after the save line) and in the save reply (`looks`, and a line in `next`). The earlier holds stay as they were: a carried-over example, a habit passage, an uncited piece, or a thin `points_to` is held until swapped or qualified, and a faithful example from a cited new piece saves.
- **What the writer sees.** For each example on a changed or new move: the move sentence, the quoted passage and its piece, the old example for that move, and the question. The writer may add `looked` on the example: `{"answer": "shows"}` or `{"answer": "not quite", "note": "..."}`. On "not quite" the reply lists candidate passages (the change's own sources at save; the pieces written since the version being revised in the draft check). A note, in any words, closes the ask; so does "shows". An answer the workshop does not know is kept as given and named back.
- **In the file.** `render.ts` prints `Looked at against the move: <answer>.` and the note beside the example, so a later reader sees the example was looked at against the move. An example with no answer renders as before, byte for byte.
- **Where.** `looks.ts` (new: the changed-move test, which now `exampleFlags` uses too, and the ask), `invites.ts` (the ask lines), `content.ts` (the optional `looked` on an example; no key is stored when the writer sends none), `check.ts`, `save.ts`, `routes.ts`, `render.ts`, and one instructions line. `diffContent` ignores a `looked` answer, so answering on an unchanged move is not a change that needs its own entry in `changes`.
- **Why a code comment says so.** Per Emily's standing permission to explain intent in the work: the ask builder in `looks.ts` says it is an invitation on purpose, and QUIRKS names that the ask is not read or scored.
- Walkthrough: two new lines (the draft check's ask with candidates on "not quite", and a save with a looked answer whose file prints it). test:voice: one new test.

Checks on the PC before the III.B.2 invitation lift commit: typecheck clean; test:voice 34 of 34 (33 and one new); test:lookback 32 of 32; walkthrough 336 of 336 (334 and two new), run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after. caps.ts was not changed.

## III.B.2 grays (after the invitation relocate at 9b3abc5, recorded L3*)

Emily asked that every change carry a short reason in the code where it lives, a SESSION entry, and QUIRKS rows. The chair recorded four grays on III.B.2 that move no level. SCROLL's calls:

- **A look-only draft after the save (fixed).** The reply said a look can come before or after the save, and the save refused a look-only draft as "the same as version n". It now saves as the next version. Why a new version and not an edit of the saved one: each version's sha256 names its exact bytes and a copy is matched to it, so editing a saved version would break that. The version carries no entry in `changes` (as a summary-only version does), and What changed lists the looks. A draft that differs nowhere is still the same version.
- **A look not tied to its sentence (light fix).** `looked.against` holds the move sentence the look was made beside. The workshop fills it from the draft when the writer sends none, so the writer does nothing extra. A look carried onto a revised sentence shows as made against the older one: the draft check and the save reply ask again (an ask only, nothing holds), and the file prints the sentence it was made against. Chosen over a prev-version comparison because a look repeated with the same words would never read as answered.
- **Whose look (light fix).** The file prints "Looked at against the move, by the writer". One clause, no new field.
- **An example with no look prints as before (kept, explained).** Looking is optional, and an absent line claims nothing either way. A comment in `render.ts` says so and QUIRKS keeps it open for the trial run with outside agents.
- Also noted in QUIRKS and left as is: on the draft check the "not quite" candidates can include a habit's passage when no change sources are known yet (chair gray 6).
- Walkthrough: one new line (a look-only draft after the save lands as version 3 and the file says the look is the writer's); one earlier line updated for the new printed wording. test:voice: one new test, and the earlier invitation test updated for the printed wording and `against`.

Checks on the PC before the III.B.2 grays commit: typecheck clean; test:voice 35 of 35 (34 and one new); test:lookback 32 of 32; walkthrough 337 of 337 (336 and one new), run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after. caps.ts was not changed.

## II.C.2, III.C.2, III.C.3 loosened (after the III.B.2 grays commit)

Emily's note on the III.B.2 invitation was that a hold teaches writing for the check, and she asked that the same light touch reach the three rows still at L2*, with every change documented ("Good idea, just make sure you document it somewhere, please."). The code cannot tell whether a phrase shows its move, whether a reason is true, or whether a source reads the way the writer says, so a floor on any of them only taught writers to attach filler. Each hold below turned into an ask beside what the workshop knows, and the file prints the writer's answer or the workshop's note where a later reader benefits. A short comment in the code says the same where each change lives.

- **II.C.2, the summary.** The check and the save set the summary beside each chosen move, each avoid item, and when to use the voice, list the phrase the writer traced to each, and ask where a part is not traced yet (`summary_look`). The asks ride after the save line in `next`; they no longer replace it. Gone as holds: the six-word floor, the shorthand hold, an untraced move, no phrase for when to use it, an untraced sentence, unsteered habit wording, unchosen wording without a trace, and the four-word `unchosen` why. They are asks now (a thin or shorthand summary gets its own ask). Kept as holds: an empty summary, and a `summary_reading` that does not match the draft (a phrase not in the summary as written, an id not in the draft, an `unchosen` entry with an empty why). Those guard the record. The trace is stored on the version (`summary_trace`, absent when none) and the file prints it under the summary as the writer's reading.
- **III.C.2, the sources.** Every source gets its note from what the workshop saw: written before the version, already on file for the item, or from the other side. The note is printed in the file (`Noted: ...`), a source without a `reads_as` gets an ask beside the change, and nothing holds. The old 409 and the four-word `reads_as` floor are gone, so a `reads_as` of any length is kept as given. The workshop also counts how many of the change's pieces were written since the version, asks when the change claims "recurring" and fewer than two are new, and prints "(k of m pieces written since the version before.)" in the file. The III.B.1 one-piece and watch asks are unchanged.
- **III.C.3, the rationale.** The reply sets each change beside its sources, the avoid items its example or sources carry a habit's passage for (`touches`, printed in the file), and what stays, and asks where `left_intact` names no kept item or does not mention a touched avoid item. Gone as holds: the two-word floors on `why` and `across_line`, and the four-word and names-a-kept-item floors on `left_intact`. Kept: an empty `left_intact`, and an empty `why` or `across_line` (required structure).
- **The preview.** The asks come with the save, and a saved version cannot be edited (its sha256 names its bytes), so a writer who wants to answer first sends the same body with `preview: true`. It returns every ask, says where the file stands against the I.A.1 trim line, and writes nothing. It counts as a write for the day's cap.
- **The trim line.** The printed trace counts toward I.A.1's length line like any other word. The draft check now counts the trace that would stand, so its count matches the file, and the preview reports the length. A file near the line can reach the trim ask by answering the summary ask; the ask is the existing one (weigh the parts or cut).
- `instructions.ts` says what holds, what is asked, that every answer is optional, the `summary_reading` format, `reads_as`, and `preview`.
- Tests: three tests rewritten for the new behavior (II.C.2, III.C.2, III.C.3), the I.B.3 test updated for a flagged source that now saves with a note, and the word-check sample list takes the new lines. Walkthrough: the old hold lines became invitation lines, one integrity line and one length line added.

Checks on the PC before this commit: typecheck clean; test:voice 35 of 35; test:lookback 32 of 32; walkthrough 339 of 339, run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after. caps.ts was not changed.

## Round three: the three asks CANDY's cases name (after the 2c0b29a relocate)

CANDY recorded the relocate at 2c0b29a: I.A.1 L3*, II.C.2 L2*, III.B.2 L3* (unchanged), III.C.2 L2*, III.C.3 L2* (records committed as 44accb8). The chair wrote one case per row from the writer's seat: the file states what the workshop saw, and no ask sits beside it for the writer to look at its own words. Emily's note stands ("Good idea, just make sure you document it somewhere, please.") and the pattern is the III.B.2 look: show the writer its own words beside the thing they describe, ask, keep the answer optional, print it in the file as the writer's, and hold nothing new. Each ask carries a short reason in the code where it lives.

- **II.C.2, a summary phrase traced to a move that is gone (`summaryPhraseLook`, check.ts).** When a revision removes or rewrites a move and a phrase the writer traced to it is still in the summary, the draft check, the save reply, and a preview set that phrase beside the moves as they read now and ask whether the summary still describes the voice. The writer answers in the draft with `summary_looked` ({answer: "still describes" or "not quite", note}). It is stored with the summary it was made beside (`against`), the file prints it under the summary as the writer's, and it asks again when the summary changes. It reads the writer's own earlier trace, so a summary never traced has nothing to set a phrase beside. A version that only adds the look saves as the next version, as a III.B.2 look does.
- **III.C.2, each cited passage beside the sentence it is cited for (`passage_looks`, save.ts).** Every source of an added or revised move (or avoid item) is set beside that sentence and the writer is asked whether the passage shows it. The writer answers on the source with `looked` ({answer: "shows" or "not quite", note}); the file prints it beside the source as the writer's. "not quite" waits for a note, as in III.B.2. A `reads_as` is shown in the ask and is kept apart from the answer. A removal has no sentence to set beside.
- **III.C.3, the writer's line about a habit beside that habit's passage (`touch_looks`, save.ts).** When `left_intact` or `across_line` names an avoid item and a passage of that item is also the change's example or a cited source, the line and the passage are set side by side and the writer is asked how the change touches it. The writer answers on the change with `touch_looks` ([{avoid_id, answer, note}]); any words close it; the file prints it under Touches as the writer's. An item the writer's lines do not name keeps the earlier ask.
- **Where each ask appears.** All three come with the save reply (`summary_phrase_look`, `passage_looks`, `touch_looks`, and a line in next) and with `preview: true`. Only the summary phrase look also comes with GET draft/check, because the other two need the change's sources and lines, which exist only in the save body (QUIRKS keeps this open).
- **Notes are flattened.** A note on any of the three new looks is stored on one line, so a line break and a heading mark cannot open a heading in the file (the chair's gray at 2c0b29a on a raw note). The III.B.2 note is left as it was; QUIRKS keeps it.
- **Kept holds, unchanged:** an empty summary, a `summary_reading` that does not match the draft, an empty `left_intact`, an empty `why` or `across_line`, quotes and paths, the III.B.1 one-piece asks, and the III.B.2 holds. Nothing new holds.
- `instructions.ts` has one added passage naming the three asks, their answers, and where each arrives. caps.ts, criteria.json, and framework.json are untouched.
- Tests: three new tests (II.C.2 phrase look, III.C.2 passage look, III.C.3 touch look) and the word-check list takes the new lines. Walkthrough: three new lines (the phrase look in the check and preview, its answer and re-ask, the passage look through a real save).

Checks on the PC before this commit: typecheck clean; test:voice 38 of 38; test:lookback 32 of 32; walkthrough 342 of 342, run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after.

## Round four: the six looks CANDY's cases name, and the volume gray (after the f1fb735 relocate)

CANDY recorded the relocate at f1fb735: I.A.1 L3*, II.C.2 L2*, III.B.2 L3*, III.C.2 L2*, III.C.3 L2* (records committed as 6b79e86; record file `locate/02-02-f1fb735-relocate-chair.md`). Emily's note stands ("Good idea, just make sure you document it somewhere, please."). The chair named six moments where the writer's own words sit unlooked-at, and a seventh gray (volume). Same pattern as rounds one to three: an invitation, never a gate. The agent's own words are set beside the thing they are about, the answer is optional, the file prints it as the writer's, and no new hold is added.

- **II.C.2, case 1: a summary trace beside its moves on the first save (`summaryLook.pairs`, check.ts).** A traced phrase that shares no content word with the move it is traced to ("A" traced to every move is the plain case) is set beside that move, one grouped ask in `summary_look.asks` (`summaryPairsAsk`). The writer answers on the trace with `looked` ({answer: "names it" or "not quite", note}); "not quite" waits for a note. The printed trace carries the answer. Moves only: a phrase traced to an avoid item usually quotes the habit's own wording, so a shared word is not what ties them (the avoid trace keeps its steering check). It comes with the draft check, the save reply, the preview, and a line in next on the first save.
- **II.C.2, case 2: a stored summary look goes stale when its moves are rewritten (`against_moves`, looks.ts `lookStale`).** `summary_looked` now also stores the moves it was made beside (id and the sentence each read). The same words sent again stay beside the moves they saw; new words are beside the moves as they read now. When a move it was made beside is rewritten or removed later, the phrase ask comes back and names what the writer saw ("you saw fact: ..."), even when no phrase traces to that move, and the file prints "when fact read ..." so it no longer claims a look at moves the writer did not see. PUT draft now settles the look through `settleSummaryLook` (the inline code in routes.ts is gone).
- **III.C.2, case 3: a removal's passages beside the sentence the move had.** Passages cited for a removal are set beside the sentence from the last version, asking whether they show why it goes (`passageAsk` with `removed`; the same optional `looked` on each source).
- **III.B.1, case 4: recurring beside "not quite" on every source.** When every cited source is answered "not quite" and the change still says recurring, the two statements are set side by side (`recurringAsk`). The change still saves as recurring. The writer answers on the change with `across_looked` ({answer: "still recurring" or "isolated", note}); the file prints it under the across line as the writer's.
- **III.C.3, case 5: a thin reason.** When `why` holds fewer than two real words (a bare "x"; the same line `points_to` uses), the line is set beside the move and its passages (`whyAsk`). The two-word line only opens the ask. No word floor holds. The writer says it in `why`, or in `why_looked` (printed under the change as the writer's).
- **III.C.3, case 6: a left_intact line that names a move this version revises.** "land stays exactly as written" while land is revised: the line is set beside the move as it read and as it reads now (`staysRevisedAsk`). The writer answers with `stays_looked` ({answer: "still holds" or "not quite", note}), printed under the change.
- **The volume gray: one grouped meeting per change (`change_looks`, save.ts `ChangeLook`).** Every ask for a change (source notes, passages, the count, recurring, thin why, stays, touches) comes in one block: the sentence the change is about (the last version's for a removal), the cited passages listed once with their notes, then numbered questions. Six sources read as one look. Answers stay per item: a source's `looked`, a `touch_looks` entry, `across_looked`, `why_looked`, `stays_looked`. The save reply and the preview now carry `change_looks` and `stays_look` (the version-level left_intact ask) in place of `source_looks`, `passage_looks`, `touch_looks`, and `rationale_look`. `planSave` still returns the per-item arrays for tests.
- **Answers only print where the ask applies.** An `across_looked`, `why_looked`, or `stays_looked` sent where the ask did not apply at that save is dropped, so the file never prints an answer to a question the workshop did not ask.
- **Where each ask appears.** The two summary asks (pairs, stale look) come with GET draft/check, the save reply, and the preview. The change blocks need the changes body, so they come with the save reply and the preview (QUIRKS keeps this open).
- **I.A.1.** Printed answers count toward the 600-word line (the chair's gray). The preview already reports the length; the new answers print in the same places as the old ones.
- **Kept holds, unchanged:** an empty summary, a `summary_reading` that does not match the draft, an empty `left_intact`, an empty `why` or `across_line`, quotes and paths, the III.B.1 one-piece asks, and the III.B.2 holds. Nothing new holds.
- `instructions.ts` has the round-four passage (the block, and one line per new answer). caps.ts, criteria.json, and framework.json are untouched.
- Tests: seven new tests (II.C.2 pairs, II.C.2 stale look, III.C.2 removal look, III.B.1 recurring look, III.C.3 thin reason look, III.C.3 stays look, round-four grouping). Walkthrough: four new lines (pairs on the first save, stale look in the check, removal block, the three-question block), and three existing lines now read the grouped block.

Checks on the PC before this commit: typecheck clean; test:voice 45 of 45; test:lookback 32 of 32; walkthrough 346 of 346, run against a fresh state folder outside the repo (`wrangler d1 migrations apply --persist-to`, then `wrangler dev --persist-to` that folder, `VW_URL`), and the dev server stopped after.

## Locate results

- 02-02-A run 1 (CANDY, at 35d3699): I.A.1 Keep the skill short: L2*, lifted, waiting for a relocate. I.A.2 State when to use it: L3*. I.A.3 Check standalone usability: L2*, lifted, waiting for a relocate.
- Relocate 1 (CANDY, at 004e435): I.A.1 L2*, lifted again (lift 2), waiting for relocate 2. I.A.2 L3*. I.A.3 L3*.
- I.B.2 and I.B.3: CANDY's lift cases (read at c20e387) lifted in the I.B lift commit; both wait for a relocate. The levels in MANIFEST for these two rows carry no located level until that relocate reports.
- 02-02-C run 1 (CANDY, at 83f73d5): I.C.1 L2*, I.C.2 L1*, I.C.3 L1*. All three lifted, waiting for a relocate. MANIFEST rows corrected to the located levels.

- B relocate (CANDY, at 4f0cca4): I.B.2 L3*, I.B.3 L3* (both locators agree). A through C all sit at L3*.
- 02-02-DE (CANDY, at 4f0cca4): II.A.3 L3*, II.B.1 L3*, II.B.2 L3*, II.B.3 L3*. II.A.1 L2* and II.A.2 L2* (the locators split L3 and L2; Jev chose level_2 on both, under the 0.50 and 0.20 line; the Locating Chair arbitrated). Both lifted in the II.A lift commit, waiting for a relocate.
- II.A relocate (CANDY, at 1a4c98b): II.A.1 L3*, II.A.2 L3* (both locators agree). CANDY noted a typo in `moved.from` still stored and quieted the folder ask; fixed in the F/G/HI lift.
- 02-02-F (CANDY, at 1a4c98b): II.C.1 L3*, II.C.3 L3*, II.C.2 L1* (all by agreement). Lifted in the F/G/HI lift, waiting for a relocate.
- 02-02-G (CANDY, at 1a4c98b): III.A.1 L3* (agreement), III.A.2 L2* (Jev decisive), III.A.3 L2* (Locating Chair after a Jev tie). Lifted in the F/G/HI lift, waiting for a relocate.
- III.B.2 invitation relocate (CANDY, at 9b3abc5): III.B.2 L3* (both locators placed it at L2; the chair recorded L3*). Four grays, none moving the level: a look not tied to its sentence, the printed line not saying whose look it is, a look-only draft refused after the save, and an unlooked example printing as before. The first three are fixed in the III.B.2 grays commit; the fourth is kept and explained.
- 02-02-HI (CANDY, at 1a4c98b): III.B.3 L3* (agreement), III.C.1 L3* (Jev decisive), III.B.2 L2* (agreement), III.C.2 L2* (Jev decisive), III.B.1 L2* and III.C.3 L2* (Locating Chair after Jev ties). Lifted in the F/G/HI lift, waiting for a relocate.
- II.C.2, III.C.2, III.C.3 (loosened after the III.B.2 grays commit, from the chair's L2* records): the holds became asks and printed notes; levels stay as recorded until a relocate.
- 02-02 2c0b29a relocate (CANDY): I.A.1 L3*, II.C.2 L2*, III.B.2 L3* (unchanged), III.C.2 L2*, III.C.3 L2*. Records committed as 44accb8. The three asks the chair's cases name are built in the commit after it; levels stay as recorded until a relocate.
- 02-02 f1fb735 relocate (CANDY): I.A.1 L3*, II.C.2 L2*, III.B.2 L3*, III.C.2 L2*, III.C.3 L2*. Records committed as 6b79e86. The six looks and the grouped meeting are built in the commit after it; levels stay as recorded until a relocate.