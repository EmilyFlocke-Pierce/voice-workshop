# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-G

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-G: Domain III (Voice skill revision), thread Detect voice drift · III.A.1–3 · Dec 2, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | III, Voice skill revision, thread Detect voice drift (III.A.1–3) |
| Run | 02-02-G, run 1 |
| Commit located | GitHub `main` at `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (10:03:24 PM CST, Dec 1, 2026; parent `3349144`). Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `1a4c98b` (slice run 15bb1e71, v1, session `1925caee`). Level sentences in the scope match that file word for word, including typographic apostrophes. The scope adds only the `L1:` / `L2:` / `L3:` / `L4:` labels. This scope does not point locators at the Quilt export; neither locator fetched it. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | III.A.1 Open saved voice skill, III.A.2 Compare current voice, III.A.3 Flag drift and old habits. Every other row was out of scope. |
| Status | Final. III.A.1 L3* by agreement. III.A.2 L2* by Jev (jev-latest, model `jev-1.14.0`, decisive). III.A.3 L2* by Locating Chair arbitration after a Jev tie. |

Both locator reports were read in full from copies on the box: `02-02-G-locator1.md` and `02-02-G-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-G`, with own cases in `locate/02-02-G-locator1-cases.mjs` and `.out.txt`. Locator 2 ran from a clone at `%TEMP%\vw-iia-reloc`, with cases in `%TEMP%\l2ghi-cases.mjs` (not copied into the locate folder). The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones.

The Locating Chair checked the cited file:line ranges and the III.A behavior claims in `app/src/voice/` at `1a4c98b` in the box clone `/workspace/voice-workshop-gh` (read-only), including the optional compare `avoid` list, the flag piece-count, and `recurringOn`. The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. The chair did not run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 25 of 25; walkthrough **325 of 325**, including the III.A.1, III.A.2, and III.A.3 stand-in lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1’s walkthrough finished at 11:33 PM CT (America/Chicago) on Dec 1, 2026, on port 8822. Locator 2 used a shared persist folder `%TEMP%\vw-fghi-d1` on port 8788, run once to serve the F, G, and HI locates together.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| III.A.1 | Open saved voice skill | L3 | L3 | Yes | L3* |
| III.A.2 | Compare current voice | L2 | L3 | No | L2* |
| III.A.3 | Flag drift and old habits | L2 | L3 | No | L2* |

Why, per skill. Each row is held to 02-02’s own code at `1a4c98b` and its own level sentence. Prior recorded levels are not used as evidence.

- **III.A.1, L3*.** A drift check opens from the agent’s copy (`path`, `sha256`, `version_line`; `routes.ts` 324–368). A matching hash selects that saved version; an unmatched hash still opens on the current version. The baseline lists summary, moves, and avoid separately, and a baseline reading requires every move and every habit once in separate lists (`readings.ts` 160–169; `BASELINE_Q`, `invites.ts` 47). That is L3: the instructions become a clear baseline for comparing current work, with chosen moves kept distinct from avoided habits. Leftover gray, named by both locators and not a drop: the path is not verified on disk; an unmatched sha still opens; a compare or flag can be stored with no baseline first; `pitfall_patterns`, `lookalikes`, and `ambiguous` are omitted from `driftView`. Both locators agreed.

- **III.A.2, L2*.** The drift check marks exact and near wording matches to a move’s examples and a habit’s instances, piece by piece. A compare reading must name every chosen move once as persists, absent, or altered, with quotes from the drift pieces, and isolated or recurring on absent or altered moves (recurring needs quotes from two or more pieces). An overall recurring must rest on at least one such entry (`readings.ts` 170–196). The avoid list is optional: a compare with `avoid: []` still stores, even when the marks show a habit exact in a piece. The agent’s persists / altered / absent call is not checked against those marks. That is L2: the saved skill is compared with current work across pieces, and which chosen moves persist, are absent, or are altered can be named. It is not L3, because L3 asks the judgment to be supported with evidence from the pieces and the saved skill, including its chosen moves and avoided habits, and a compare can leave a marked habit unnamed. Locator 1 placed L2; Locator 2 placed L3. Jev chose `level_2` and was decisive (L2 0.75, L3 0.20, lead 0.55). The chair records L2*.

- **III.A.3, L2*.** A flag points at an exact passage in a drift piece and classifies it as a missing move, an altered move, or a returning habit, against a matching id (`readings.ts` 197–211). A recurring flag that names only one piece is refused. Extra passages in `passages` are checked only as sitting in the drift’s pieces, not as showing the flagged move or habit. A returning-habit flag on its one marked instance, with an unrelated line from a second piece in `passages` and `trend: recurring`, stores, and `recurringOn` (`readings.ts` 229–236) then treats it as recurring, so a revision can rest on that reading. The chair verified that behavior in the code. That is L2: each flagged passage is classified against the saved skill’s chosen moves and avoid list. It is not L3, because L3 asks each judgment to rest on specific passages, without treating one occurrence as a trend, and a decoy passage from a second piece lets one occurrence count as recurring. Locator 1 placed L2 and named that case. Locator 2 placed L3 on the one-piece refusal and did not name the decoy-passage case. Jev chose `level_2` and tied under the 0.50 / 0.20 line (L2 0.56, L3 0.38, lead 0.18). The chair records L2*.

### Arbitration

**Jev (jev-latest, model `jev-1.14.0`).** Two genuine boundary splits on the same executed evidence. The chair sent a short neutral framing and the four level sentences as `level_1`..`level_4`, with the instruction: "Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds." Raw files: `02-02-G-jev-III-A-2.json` / `.out.json` and `02-02-G-jev-III-A-3.json` / `.out.json`.

| Skill | Jev choice | Probabilities | Lead | Decisive? |
|---|---|---|---|---|
| III.A.2 | `level_2` | L1 0.05, L2 0.75, L3 0.20, L4 0.00 | 0.55 | Yes (top 0.75, lead 0.55) |
| III.A.3 | `level_2` | L1 0.05, L2 0.56, L3 0.38, L4 0.01 | 0.18 | No (top 0.56, lead 0.18) |

**Chair arbitration.** III.A.2 is recorded at L2* on Jev’s decisive pick, which matches Locator 1 and the optional `avoid` list when the marks already show a habit. III.A.3 is recorded at L2* after a Jev tie. The L3 sentence requires supporting each judgment with specific passages, without treating one occurrence as a trend. The executed case is a returning-habit flag on one marked instance plus a decoy passage from a second piece that does not show the habit; that stores as recurring, and `recurringOn` lets a revision rest on it. The two-piece gate counts pieces, not occurrences of the flagged thing. That is a clear case on the “one occurrence as a trend” side of the boundary, so L3 does not fully hold. Locator 2’s one-piece refusal is real, and it is not enough once the decoy-passage case is on the table.

The framings sent to Jev are kept below, as written.

#### Jev framing: III.A.2 Compare current voice

Both locators ran at 1a4c98b and agree on the executed behavior. The drift check marks exact and near wording matches to a move’s examples and a habit’s instances, piece by piece. A compare reading must name every chosen move once as persists, absent, or altered, with quotes from the drift pieces where the move persists or shows altered, and isolated or recurring on absent or altered moves (recurring needs quotes from two or more pieces). An overall recurring must rest on at least one such entry. The avoid list is optional: a compare with avoid: [] still stores, even when the marks show a habit exact in a piece. The agent’s persists, altered, or absent call is not checked against those marks. Locator 1 places this at level 2: the moves side and the two-piece recurring gate hold, but level 3 asks the judgment to be supported with evidence including avoided habits, and a compare can leave a marked habit unnamed. Locator 2 places this at level 3: differences are diagnosed as isolated or recurring and the judgment rests on passages; an optional why, and the call not being checked against the marks, sit as leftover gray.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Match a move in a current piece to the corresponding chosen move and example in the saved voice skill. Note whether the instance matches, differs, or uses a habit the skill says to avoid.
- Level 2: Compare the saved voice skill with current work across relevant pieces. Identify which chosen moves persist, are absent or altered, and where avoided habits appear.
- Level 3: Diagnose whether differences among pieces are isolated variations or recurring patterns. Support the judgment with evidence from the pieces and the saved skill, including its chosen moves and avoided habits.
- Level 4: Synthesize the comparisons to reveal the organizing principle of the saved voice and how current work relates to it. Determine whether the changes preserve that principle, develop a coherent new direction, or depart toward avoided habits.

#### Jev framing: III.A.3 Flag drift and old habits

Both locators ran at 1a4c98b. A flag points at an exact passage in a drift piece and classifies it as a missing move, an altered move, or a returning habit, against a matching id in the baseline. A recurring flag that names only one piece is refused. Extra passages in passages are checked only as sitting in the drift’s pieces, not as showing the flagged move or habit. A returning-habit flag on its one marked instance, with an unrelated line from a second piece in passages and trend recurring, stores, and recurringOn then treats it as recurring, so a revision can rest on that reading. Locator 1 places this at level 2: level 3 asks each judgment to rest on specific passages without treating one occurrence as a trend, and a decoy passage from a second piece lets one occurrence count as recurring. Locator 2 places this at level 3: a recurring flag that rests on one piece is refused, which is the matrix’s “without treating one occurrence as a trend”; leftover gray is that why is optional.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Detect a departure from a chosen voice move or a return of a habit the saved skill says to avoid. Point to the words or passage that prompted the flag.
- Level 2: Classify each flagged passage against the saved skill’s chosen moves and avoid list. Identify whether it shows a missing or altered move, or a returning old habit.
- Level 3: Diagnose whether flags across the current writing and available practice pieces indicate an isolated variation or a recurring change in the voice. Support each judgment with specific passages, without treating one occurrence as a trend.
- Level 4: Synthesize the evidence into a calibrated account of how the writing departs from the saved voice, connecting shifts in chosen moves with returns of old habits. Explain what the pattern indicates about the voice while distinguishing recurring drift from one-off departures.

### Lift notes

The two L2* rows each have what the work already does, and one next case. The Decider column is left blank.

| Skill | What the work does, and the one next case | The decider can close it by deciding |
|---|---|---|
| III.A.2 Compare current voice | A compare reading names every chosen move once as persists, absent, or altered, with quotes, and isolated or recurring (recurring needs two or more pieces). An overall recurring must rest on such an entry. The avoid list is optional: `avoid: []` stores even when the marks show a habit exact in a piece. Next case: a compare must account for each habit the marks show (name it, or say it does not appear), the way it already requires every chosen move. | |
| III.A.3 Flag drift and old habits | A flag points at an exact passage and classifies a missing or altered move, or a returning habit. A recurring flag on one piece is refused. Extra passages are not checked against the flagged wording, so a decoy second piece lets recurring store, and `recurringOn` can rest a revision on it. Next case: a returning-habit or move passage that carries none of the flagged wording should get a line and stay “one piece” until a second passage shows the habit or move. | |

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move any recorded level.

- After the II.A lift at this commit, `folderAsk` can precede fit, standalone, summary, notice, and check when a home reading is already stored and a split is open (`routes.ts` 413–416). `GET /voice-skills/:id` after a save uses `folderOpen` before `nx("drift")` (`routes.ts` 176). III.A’s own checks are unchanged. A drift reading that carries a `drift_id` keeps its own next.
- An unmatched sha still opens a drift check on the current version. The path in `opened` is not verified on disk.
- A compare or flag can be stored with no baseline reading first.
- `pitfall_patterns`, `lookalikes`, and `ambiguous` are omitted from `driftView`.
- On a compare, `why` is optional, and the persists / altered / absent call is not checked against the marks. Locator 2 treated those as leftover on an L3 reading; they remain leftover on the recorded L2*.
- On a flag, `why` is optional. A flag with `trend: recurring` on one piece is refused, as both locators say.

Citations checked at `1a4c98b`. The ranges both locators give for the drift open, baseline, compare, flag, and `recurringOn` match the code, including `readings.ts` 170–196, 197–211, and 229–236, and `routes.ts` 324–368. No citation slip moved a level. Locator 1’s heading style (“Where it sits.” with a period) is only a heading mark.

Housekeeping. Locator 1’s header is "Locate 02-02-G: Locator 1". Locator 2’s header is "Locate 02-02-G, run 1, Locator 2". Neither file self-names a persona. Both restored `app/package-lock.json` and report `check:deploy` exit 1 on the four expected holds. Locator 1 left case files in the slice locate folder; Locator 2 left scratch in `%TEMP%` (the shared clone, persist folder, case scripts, and check logs). The chair did not delete them.

### Chair take

III.A.1 sits at the ship line by agreement: the copy opens into a baseline that keeps moves and habits in separate lists. III.A.2 and III.A.3 sit at L2*. A compare can leave a marked habit unnamed, and a decoy second passage can make one occurrence count as a recurring flag. Those are the next cases.

### Final grid (02-02-G, at `1a4c98b`)

| Skill | Recorded |
|---|---|
| III.A.1 Open saved voice skill | L3* |
| III.A.2 Compare current voice | L2* |
| III.A.3 Flag drift and old habits | L2* |
