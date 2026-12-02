# Locate 02-02-G: Locator 1

Slice 02-02 Saving voice skill. Domain III (Voice skill revision), thread Detect voice drift. This locate covers three skills only: III.A.1, III.A.2 and III.A.3. Every other row is out of scope.

Code was read and the checks were run in a fresh clone of `https://github.com/EmilyFlocke-Pierce/voice-workshop` at detached `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b 02-02 II.A lift after CANDY's DE locate`). The clone lives at `C:\Users\hellz\AppData\Local\Temp\vw-G`. The Desktop copy of the repo was not read or edited.

The scope did not point at the Quilt export, so the locator key was not used. Criteria below are copied from the scope; they match `02-02-saving-voice-skill/criteria.json` at `1a4c98b` (lines 243-281) word for word. The scope only adds the `L1:` to `L4:` labels.

## Criteria (verbatim)

### III.A.1 Open saved voice skill
- L1: Open the saved voice skill from its persistent location and identify its plain-language summary of the voice.
- L2: Interpret the skill’s chosen moves, examples, and pitfalls to establish what voice it describes and what habits it excludes.
- L3: Integrate those instructions into a clear baseline for comparing current work, keeping chosen moves distinct from avoided habits.
- L4: Unify the moves and exclusions into the underlying voice principle, so the skill can guide drift checks even when a new piece differs from its examples.

### III.A.2 Compare current voice
- L1: Match a move in a current piece to the corresponding chosen move and example in the saved voice skill. Note whether the instance matches, differs, or uses a habit the skill says to avoid.
- L2: Compare the saved voice skill with current work across relevant pieces. Identify which chosen moves persist, are absent or altered, and where avoided habits appear.
- L3: Diagnose whether differences among pieces are isolated variations or recurring patterns. Support the judgment with evidence from the pieces and the saved skill, including its chosen moves and avoided habits.
- L4: Synthesize the comparisons to reveal the organizing principle of the saved voice and how current work relates to it. Determine whether the changes preserve that principle, develop a coherent new direction, or depart toward avoided habits.

### III.A.3 Flag drift and old habits
- L1: Detect a departure from a chosen voice move or a return of a habit the saved skill says to avoid. Point to the words or passage that prompted the flag.
- L2: Classify each flagged passage against the saved skill’s chosen moves and avoid list. Identify whether it shows a missing or altered move, or a returning old habit.
- L3: Diagnose whether flags across the current writing and available practice pieces indicate an isolated variation or a recurring change in the voice. Support each judgment with specific passages, without treating one occurrence as a trend.
- L4: Synthesize the evidence into a calibrated account of how the writing departs from the saved voice, connecting shifts in chosen moves with returns of old habits. Explain what the pattern indicates about the voice while distinguishing recurring drift from one-off departures.

## Summary

| Skill | Where it sits |
|---|---|
| III.A.1 Open saved voice skill | L3 |
| III.A.2 Compare current voice | L2 |
| III.A.3 Flag drift and old habits | L2 |

I name no L4. None of the three matches its own level_4 sentence.

## III.A.1 Open saved voice skill

**Where it sits.** L3.

**Why.** A drift check opens only from the agent's copy: `opened.path`, a hex `opened.sha256` and `opened.version_line` are required, or nothing is stored (`routes.ts` 330-333). The sha256 is matched against every saved version in every format and line ending, and the baseline is the version the copy matches (`routes.ts` 334-335, 363). The reply carries the baseline: the plain-language `summary`, each move with its sentence and example quotes, and each avoid item with its habit, pitfall and steer, in separate lists (`drift.ts` 16-20). That covers L1 and L2. The `baseline` reading then asks the agent to put it in its own words, one line per move and one per habit (`BASELINE_Q`, `invites.ts` 47). Every move and every avoid item of the drift check's version must be named exactly once, in its own list. A habit id in the moves list is refused with "moves and habits go in separate lists" (`readings.ts` 160-169). Compare and flag then read moves and habits against the same version (`readings.ts` 56-58). That is L3: a baseline for comparing current work, with chosen moves kept apart from avoided habits. L4 would need a principle that guides a drift check when a piece differs from its examples. Today the baseline is still the list of moves and habits, and the marks are wording matches only (`drift.ts` 21; `invites.ts` 44).

**Where in the code.**
- `app/src/voice/routes.ts` 324-369: `POST /voice-skills/:id/drift`, opened copy, hash match, baseline version, reply.
- `app/src/voice/drift.ts` 8-29: `driftView` baseline and marks.
- `app/src/voice/readings.ts` 51-58, 160-169: drift kinds need a `drift_id`; `baseline` names each move and habit once in separate lists.
- `app/src/voice/invites.ts` 44, 47: `MATCHES_ONLY`, `BASELINE_Q`.
- test:voice "readings: check, standalone, notice, baseline, compare, flag, and verify guards" (line 184; baseline at 198-199).
- Walkthrough "III.A.1 (stand-in) (s)" (lines 1300 and 1305).

**Own cases.** Held: a habit id in the moves list, a move left out, a move named twice, and a baseline with no `drift_id` are all refused. Gray: a move line that restates a habit ("I open with There is.") stores, and so does the same line under a move and a habit ("Open soft."), because the lines are free text and are not read against each other.

**Leftover gray.**
- The `driftView` baseline leaves out `pitfall_patterns`, `lookalikes` and `ambiguous` (`drift.ts` 16-20). The lookalike boundaries are the parts of the saved skill that say what tells a move from its lookalike habit.
- A compare or flag reading can be stored on a drift check with no baseline reading on it. Nothing in the readings route checks the order (`routes.ts` 371-416).
- A copy whose sha256 matches no version still opens a drift check on the current version, with a note (`routes.ts` 335, 363). `opened.path` is not compared to the skill's `folder`.
- The agent is not asked to name the summary in the baseline reading. L1 rests on the reply showing it.

## III.A.2 Compare current voice

**Where it sits.** L2. The ship line is L3.

**Why.** The drift reply marks, per piece, where wording matches a move's example or a habit's instance, exact or near (`drift.ts` 9-13, 24-27; `match.ts` 10-31). That is the L1 stand-in. The `compare` reading names every move of the version exactly once with `persists`, `absent` or `altered` (`readings.ts` 172-183). Every quote is checked word for word and must sit in the drift check's pieces (`readings.ts` 175-176; `content.ts` 43-52). Absent and altered take `isolated` or `recurring`. `recurring` needs quotes from two or more pieces (`readings.ts` 178-180, 190). An overall `recurring` must rest on a recurring entry (`readings.ts` 193-195). So the moves side of L2 and the "one piece is not a trend" side of L3 hold.

L3 asks for the judgment to be supported "including its chosen moves and avoided habits." The avoid list is optional. Each entry's id is checked, but no avoid item has to be named (`readings.ts` 184-192, compare 183). In my own case the drift marks show the habit `there` exact in t4 ("There is a light on in the kitchen."). A compare with `avoid: []` still stores, with no line about the marked habit. So the diagnosis can leave out the avoided habits the pieces carry. The reverse call is also open. An altered move quoted in three pieces can be read `isolated`, and the overall pattern can be `isolated` while a move is read `recurring`. Both store.

**Where in the code.**
- `app/src/voice/readings.ts` 170-196: `compare`.
- `app/src/voice/drift.ts` 9-13, 24-27: habit quotes come from `shows_as` and the claims' instances; marks per piece.
- `app/src/voice/match.ts` 10-31: `findIn`, exact or near.
- `app/src/voice/invites.ts` 48: `COMPARE_Q`.
- test:voice line 200-205 (recurring on one piece refused; a quote outside the drift refused).
- Walkthrough "III.A.2: the drift marks wording..." (line 1301) and "III.A.2 (stand-in) (t)" (line 1312).

**What already holds.** A drift check marks moves and habits per piece. A compare reading calls every move once, quotes word for word from the drift's pieces, and will not call a move, a habit or the whole reading recurring on one piece.

**The one next case.** On the walkthrough's drift check, the marks show habit `there` exact in the light-in-the-kitchen piece. A compare reading with `avoid: []` (or with `there` named and no `appears`) should not store silently. It should ask the agent to account for each habit the marks show, either with `appears` and a pattern or with a line saying why the marked passage is not the habit.

## III.A.3 Flag drift and old habits

**Where it sits.** L2. The ship line is L3.

**Why.** A `flag` reading points to a `passage`, checked word for word and inside the drift's pieces (`readings.ts` 198-201). That is L1. It classifies the passage as `missing move`, `altered move` or `returning habit`, and the id must be a move or an avoid item to match (`readings.ts` 202-206). That is L2. `trend` takes `one piece` or `recurring`, and `recurring` on passages from fewer than two pieces is refused with "This flag rests on one piece" (`readings.ts` 207-210). The walkthrough holds that line (line 1315).

L3 asks that each judgment rest on specific passages "without treating one occurrence as a trend." The guard counts pieces, not occurrences. Nothing reads the extra `passages` against the flagged move or habit, even for a returning habit, where the workshop holds the habit's wording and marks it per piece (`drift.ts` 9-12, 26). In my own case, `there` is flagged on its one instance in t4, with "The room was cold." from t2 added in `passages`. It stores as `recurring`, and `recurringOn` then reads it as recurring (`readings.ts` 229-236). A revision can rest on that reading in place of two sources (`routes.ts` 218; test:voice 173-174). So one occurrence plus an unrelated line can count as a trend.

**Where in the code.**
- `app/src/voice/readings.ts` 197-211: `flag`; 229-236: `recurringOn`.
- `app/src/voice/routes.ts` 218: a save reads drift readings through `recurringOn`; 416: `next` after a drift reading is `FLAG_Q`.
- `app/src/voice/invites.ts` 40-41: `FLAG_Q`, `ONE_PIECE_ASK`.
- test:voice line 206-209 (a one-piece recurring flag refused).
- Walkthrough "III.A.3 (stand-in) (u)" (line 1315).

**What already holds.** A flag names the words, sits in the drift's pieces, says whether the passage is a missing or altered move or a returning habit with a matching id, and is held as `one piece` when its passages come from one piece. Refused: one piece read recurring, the same piece twice, a passage outside the drift, and a returning habit with a move id.

**The one next case.** Flag `returning habit` `there` on "There is a light on in the kitchen." (its one instance) with "The room was cold." from another piece in `passages`, `trend: recurring`. Today it stores and `recurringOn("there")` is true. The next case is for a returning-habit passage that carries none of the habit's marked wording to get a line, in the spirit of `OUTSIDE_HABIT_FLAG` (`invites.ts` 16). The flag should stay `one piece` until a second passage shows the habit, or the agent says what in it shows the habit.

## Observations and notes

- Matrix: the III.A.2 L3 sentence and the III.A.3 L3 sentence ask for the same act, telling isolated variation from recurring change with evidence across pieces, and the code meets both with the same `isolated`/`recurring` vocabulary and the same two-piece rule (`readings.ts` 178-180, 207-210), so the two ship lines may not separate the skills.
- Matrix: III.A.1 L4 ("the underlying voice principle") and III.A.2 L4 ("the organizing principle of the saved voice") ask for nearly the same synthesis, which may double-count one act.
- `driftView` hands the agent moves, examples, habits, pitfalls and steers, but not `pitfall_patterns`, `lookalikes` or `ambiguous` (`drift.ts` 16-20), so the lookalike boundaries the skill saved are not in the baseline the drift check shows.
- Baseline lines are free text, so a move line that restates a habit, or the same line under both lists, stores (`readings.ts` 161-168).
- A compare or flag reading stores on a drift check with no baseline reading on it (`routes.ts` 371-416).
- A compare accepts an extra move id the version does not have, because only the version's ids are checked for "once" (`readings.ts` 183).
- A compare accepts `persists` for `land` quoting the habit passage "There is a light on in the kitchen." because quotes are not read against the move's examples or the marks (`readings.ts` 175-177).
- A habit read `recurring` on its one instance plus an unrelated line from another piece stores in compare too, and `recurringOn` reads it as recurring (`readings.ts` 185-190, 234).
- `isolated` is not checked against how many pieces the quotes span, and the overall `isolated` is not checked against recurring entries (`readings.ts` 179, 189, 193-195).
- A flag with `trend: one piece` and passages from three pieces stores (`readings.ts` 207-210).
- A `returning habit` flag on a move's example ("It held.") stores with no line (`readings.ts` 202-206).
- `why` is optional on compare and flag (`readings.ts` 196, 211).
- A drift copy that matches no saved hash still opens a check on the current version, and `opened.path` is not compared to the skill's folder (`routes.ts` 330-335, 363).
- Walkthrough line 1132 labels a stacks `grouping` reading "III.A.1 (stand-in)". That is another slice's row and has nothing to do with this III.A.1.

## Checks (from the clone's `app/`, in the order the scope names)

`npm install` ran first in the fresh clone. It reported 3 high severity vulnerabilities, which I left alone.

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 25 of 25 pass |
| `npm run walkthrough` | **325 of 325 checks passed**, including the III.A.1, III.A.2 and III.A.3 lines. The run used a Worker started with `wrangler dev --local --persist-to C:\Users\hellz\AppData\Local\Temp\vw-G-state --port 8822` (migrations applied to that folder first) and `VW_URL=http://127.0.0.1:8822`. The clone has no `.dev.vars`, and none was read or written. The Worker got the local-dev values from `app/.dev.vars.example` as `--var` flags. The run finished at 11:33 PM CT (America/Chicago). keys_per_day was not reached. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds. |

After the checks I ran `git checkout -- app/package-lock.json` from the clone root.

My own cases are in `locate/02-02-G-locator1-cases.mjs`, and their output is in `locate/02-02-G-locator1-cases.out.txt`. The script ran from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone's `app/src/voice/` (readings, drift) read-only. It writes nothing under `app\`.

## Line ranges from the Chair

None needed. Every named file was read in full at `1a4c98b` in the clone.

## Housekeeping

- The checks ran in order from the clone's `app/`. The walkthrough used its own state folder on its own port (8822), apart from the F and HI locates. I stopped the wrangler / workerd tree I started, and nothing listens on 8822. No process I started is still running.
- The clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status` at `1a4c98b` was "nothing to commit, working tree clean".
- The Desktop repo, including its `app\`, was not read and not edited.
- Keys, tokens and `.dev.vars` were not read or printed. The Quilt locator key was not used, because the scope does not point at the export.
