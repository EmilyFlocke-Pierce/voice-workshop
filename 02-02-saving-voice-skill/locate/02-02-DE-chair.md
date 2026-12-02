# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-DE

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-DE: Domain II (Skill file saving), threads select storage path and define file name and format · II.A.1–3 and II.B.1–3 · Dec 1, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | II, Skill file saving, threads select storage path (II.A.1–3) and define file name and format (II.B.1–3) |
| Run | 02-02-DE, run 1 |
| Commit located | GitHub `main` at `4f0cca486023a2bc03e4dc8dc94dba6e596238ae` (4:31:05 PM CST, Dec 1, 2026; parent `c20e387`). Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `4f0cca4` (slice run 15bb1e71, v1, session `1925caee`). The same six rows, word for word, are in the Quilt export (`/tmp/qexp.json`, same session and version label). |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | II.A.1 Choose persistent directory, II.A.2 Keep skills together, II.A.3 Verify path survives sessions, II.B.1 Set file naming convention, II.B.2 Choose file format, II.B.3 Add revision metadata. Every other row was out of scope. |
| Status | Final. II.A.1 L2* and II.A.2 L2* by Locating Chair arbitration after Jev ties (jev-latest, model `jev-1.14.0`). II.A.3 and II.B.1–3 L3* by agreement. |

Both locator reports were read in full from copies on the box: `02-02-saving-voice-skill/locate/02-02-DE-locator1.md` and `02-02-DE-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-de-loc1`, with own cases in `locate/02-02-DE-locator1-cases.mjs` and `.out.txt`. Locator 2 ran from a clone at `%TEMP%\vw-de-locate`, with cases in `%TEMP%\l2de-cases.mjs` and `l2de-cases.out.txt`. The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones. Locator 2 notes that the Desktop repo’s HEAD was `8092efc` at the time, one commit ahead of `origin/main`; it was not used.

The Locating Chair checked the cited file:line ranges and the II.A.1 / II.A.2 behavior claims in `app/src/voice/` at `4f0cca4` in the box clone `/workspace/voice-workshop-gh` (read-only). The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. On the box, `npm run test:voice` at this commit passed 23 of 23 (Node type stripping, no secrets, no install), from the earlier 02-02-B relocate chair pass at the same SHA. The chair did not run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 23 of 23; walkthrough **323 of 323**, including the II.A and II.B stand-in lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1’s walkthrough finished at 9:16 PM CT (America/Chicago) on port 8777. Locator 2 used port 8788.

An earlier locator summary paste said Locator 2’s walkthrough was 316 of 316. That figure is the official count at `c20e387` (the I.C lift, parent of this commit). `4f0cca4` adds seven I.B.2 / I.B.3 stand-in checks, and the commit message and the script at this SHA total 323. Locator 2’s full report, in both the own-cases intro and the checks table, says 323 of 323 from the clone at `4f0cca4`. The chair treats the full report as the record of which commit and script were run. The 316 figure does not appear in that report.

Quilt criteria-read log (America/Chicago), all on December 1, 2026, against session `1925caee` / slice run `15bb1e71`: an earlier agent read at 8:37:12 PM CT (not either locator on this run), Locator 2 (`LOCATOR_2`) at 8:42:49 PM CT, and Locator 1 (`LOCATOR_01`) at 9:12:35 PM CT. Locator 2 used the export already on the box and did not re-fetch it. Locator 1’s report is saved as `locator1`; the key recorded the read as `LOCATOR_01`.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| II.A.1 | Choose persistent directory | L3 | L2 | No | L2* |
| II.A.2 | Keep skills together | L3 | L2 | No | L2* |
| II.A.3 | Verify path survives sessions | L3 | L3 | Yes | L3* |
| II.B.1 | Set file naming convention | L3 | L3 | Yes | L3* |
| II.B.2 | Choose file format | L3 | L3 | Yes | L3* |
| II.B.3 | Add revision metadata | L3 | L3 | Yes | L3* |

Why, per skill. Each row is held to 02-02’s own code at `4f0cca4` and its own level sentence. Prior recorded levels are not used as evidence.

- **II.A.1, L2*.** A home reading (`readings.ts` 87–96) needs two or more candidate folders, each with a path, a why, and `lasts` of yes, no, or unsure; a chosen path from that list; and three checks in the agent’s words: `lasts_across_sessions`, `agent_can_reach`, and `voice_skills_together`. If a conflict is named, `settled` is required. Empty `conflicts` is allowed. After version 1, `next` leads with that ask (`routes.ts` 242–243; `invites.ts` 63). On a stored home reading, the skill’s `folder` is set to `parts.chosen` (`routes.ts` 387), including when the chosen candidate has `lasts` "no" or "unsure", or when `voice_skills_together` says the skills sit apart, and no conflict is named (Locator 2 H2, H3; Locator 1 leftover). The three checks are required as text and are not compared to those flags. The workshop says it cannot see the agent’s folders (`CANNOT_SEE`, `invites.ts` 38). That is L2: the agent can choose a directory it can come back to, and is invited to avoid a temporary one. It is not L3, because the home reading already holds the agent’s own lasts and together flags, yet a choice with lasts "no" or "unsure", or skills apart and no conflict, still commits `folder` (`routes.ts` 387), so "resolve conflicts before committing" is not met. Locator 1 placed L3; Locator 2 placed L2. Jev chose `level_2` and tied under the 0.50 / 0.20 line (L2 0.54, L3 0.39, lead 0.15). The chair records L2*.

- **II.A.2, L2*.** `GET /voice-skills` adds `foldersLine` when two or more folders are in use (`routes.ts` 116–121; `invites.ts` 30–31). A folder reading (`readings.ts` 97–104) must list the files; if any are marked `scattered`, it must list each move or name a path problem, or nothing is stored. A move whose `from` path ends with another skill’s filename updates that skill’s `folder` (`routes.ts` 388–393), and the reply reports whether the skills now sit in one folder (399–401). The required `next` order after a reading is home, fit, standalone, summary, notice, check — not folder (`routes.ts` 403–406). The agent can omit `scattered` even when the list already shows two folders (Locator 2 F3); the reading does not look up the other skills. The walkthrough reaches the split by first storing a home reading that chose `~/drafts` with `lasts` "unsure", skills not together, and no conflict (`walkthrough.mjs` 1345–1349). That is L2: related files can be grouped in the designated folder when the agent reports a split. It is not L3: the workshop names a split on `GET /voice-skills`, but `next` does not require a folder reading, so a known split can be left alone. This is the closer call. Locator 1 placed L3; Locator 2 placed L2. Jev chose `level_2` and tied (L2 0.47, L3 0.35, lead 0.12). The chair records L2*.

- **II.A.3, L3*.** A check reading (`readings.ts` 105–124) takes the copy’s path, a 64-hex sha256, the version line as written, a call of `lasts` / `this session only` / `unsure`, and evidence for that call. The workshop then reports in `found` whether the bytes match a saved version (every format, including CRLF and a missing trailing newline), whether this session is the same as the save, a later one, or no match, and whether the version line matches (`routes.ts` 50–57; `render.ts` 81–95). `CHECK_Q` asks for a later session. The walkthrough stores both a same-session check and a later-session match after `/session/end`, including CRLF bytes. That is L3: persistence evidence is diagnosed across a session boundary, durable access is distinguished from session-only access, and a failure or a differing line is reported. L4 would need a repeatable later-session standard; a same-session check can already satisfy `next`. The agent’s `call` is stored beside `found` and is not reconciled with it (Locator 1 leftover; Locator 2 C2, C3, C4). That stays gray. Both locators place L3. The chair records L3*.

- **II.B.1, L3*.** Creating a skill requires the agent’s naming convention in their words, a filename, and a format (`routes.ts` 133–145). `filenameMisses` (`naming.ts` 7–14) holds the filename to the skill’s name as a slug, the format’s extension, and uniqueness under the key. A later save keeps the same filename; a rename needs a why, keeps the skill id and every version, and lists notices that still point to the old path. That is L3: a consistent convention that distinguishes files, supports lookup by name, and preserves file identity across revisions. The free-text `naming` field is not checked against the filename; `"n"` is accepted if the filename itself passes (Locator 1 leftover; Locator 2). That stays gray. Both locators place L3. The chair records L3*.

- **II.B.2, L3*.** The format is `md`, `txt`, or `json`. `formatNoteMisses` (`routes.ts` 68–78) requires two or more candidates, each with human reading, agent loading, and revision, a `choice` that names the format being saved, and `tradeoffs`. Examples, steer lines, and What changed render in that same format as one file. There is no later route to change the format. That is L3: candidates are evaluated on those three counts, the choice is justified, and the format stays consistent with the skill’s use. The note fields are accepted as any non-empty string (Locator 1 leftover; Locator 2). That stays gray. Both locators place L3. The chair records L3*.

- **II.B.3, L3*.** Every saved file is labeled `Version N, revised YYYY-MM-DD.` in the body, and with `version` / `revised` in Markdown front matter and in the JSON object (`render.ts` 16, 70–78). The workshop assigns both at save (the UTC date of `now()`, and the next integer). A check reading compares the copy’s line to the saved one and reports a match or a difference. Version 1 stays readable beside later versions under the same filename. That is L3: the date and version describe the saved file and are clearly labeled for the agent and its humans. A differing version line still stores; `found.version_line` reports the difference (Locator 1 leftover; Locator 2 C4; test:voice line 192). That stays gray. Both locators place L3. The chair records L3*.

### Disagreement / arbitration

II.A.1 and II.A.2 were genuine boundary splits. Both locators read the same executed evidence at `4f0cca4` and disagreed on the level. This was not a factual or code miss, and not an open criteria-wording question for the Decider, so Jev was called. The Locating Chair sent each framing below, plus that skill’s four level sentences, as a choice question, to typesafe `jev-latest` (the reply names the model `jev-1.14.0`). Jev chose `level_2` on both rows. Neither call cleared the decisive line (pick probability 0.50 or more, and a lead of 0.20 or more over the runner-up), so both are ties, and the Locating Chair arbitrates.

| Skill | Locator 1 | Locator 2 | Jev choice | Probabilities | Lead | 0.50 / 0.20 line | Recorded | Raw files |
|---|---|---|---|---|---|---|---|---|
| II.A.1 Choose persistent directory | L3 | L2 | `level_2` | L1 0.06, L2 0.54, L3 0.39, L4 0.01 | 0.15 over L3 | Tie (pick 0.54, lead 0.15) | L2* | Run: `02-02/DE/jev/II_A_1.json` and `II_A_1.out.json`. For the records commit: `locate/02-02-DE-jev-II-A-1.json` and `02-02-DE-jev-II-A-1.out.json`. |
| II.A.2 Keep skills together | L3 | L2 | `level_2` | L1 0.18, L2 0.47, L3 0.35, L4 0.00 | 0.12 over L3 | Tie (pick 0.47, lead 0.12) | L2* | Run: `02-02/DE/jev/II_A_2.json` and `II_A_2.out.json`. For the records commit: `locate/02-02-DE-jev-II-A-2.json` and `02-02-DE-jev-II-A-2.out.json`. |

**Chair arbitration.** II.A.1 is recorded at L2*. The home reading already holds the agent’s own lasts and together flags, yet a choice with lasts "no" or "unsure", or skills apart and no conflict, still commits `folder` (`routes.ts` 387), so "resolve conflicts before committing" is not met. Holding those flags does not ask the workshop to see the disk. That is a clear case on the other side of the ship line, not a gray file edge. II.A.2 is recorded at L2*. This is the closer call. The workshop names a split on `GET /voice-skills`, but `next` does not require a folder reading, so a known split can be left alone. Jev also leaned `level_2` on both, and tied on both.

The framings sent to Jev are kept below, as written.

#### Jev framing: II.A.1 Choose persistent directory

Both locators ran the same cases at `4f0cca4`. A home reading requires two or more candidate folders, each marked lasts yes / no / unsure, a chosen path from that list, and three checks in the agent’s words: it lasts across sessions, the agent can reach it, and voice skills sit together. A listed conflict must say how it was settled. A chosen path whose lasts is "no" or "unsure", or whose together check says the skills sit apart, still stores when conflicts is empty, and the skill’s folder is written to that path. The workshop says it cannot see the agent’s folders. Locator 1 places this at level 3: the form validates the directory against those three counts and settles a named conflict before the location is committed; a temporary choice that still stores is leftover gray, because the workshop records the agent’s weighing. Locator 2 places this at level 2: the questions are asked, and a lasting path can be chosen, but the checks are only required as text, so a choice that fails the agent’s own flags still commits. Level 3, on that reading, would hold that choice, or require a settled conflict, before the folder is committed.

Where does this work sit? Choose one of the four sentences below.

- Level 1: Identify which available directories appear persistent and which may disappear between sessions, and flag uncertainty about a candidate location.
- Level 2: Choose a directory the agent can access again in later sessions, avoiding locations known to be temporary.
- Level 3: Validate the directory against session persistence, agent access, and the need to keep voice skills together; resolve conflicts before committing to the location.
- Level 4: Architect a storage approach around continuity across sessions, so the directory remains a dependable home for voice skills as access needs or storage constraints change.

#### Jev framing: II.A.2 Keep skills together

Both locators ran the same cases at `4f0cca4`. `GET /voice-skills` names a split when two or more folders are in use. A folder reading must list the files in the folder; if any are marked scattered, it must list each move or name a path problem, or nothing is stored. A move whose `from` path ends with another skill’s filename updates that skill’s folder, and the reply says whether they now sit in one folder. The folder reading is not in the required `next` order (home, fit, standalone, summary, notice, check). The agent can omit scattered even when the list already shows two folders. The official walkthrough reaches the split by first storing a home reading that chose an unsure folder with skills apart and no conflict. Locator 1 places this at level 3: the arrangement is diagnosed, and scattered files are moved or a path problem is raised when the agent files that reading. Locator 2 places this at level 2: related files can be grouped when the agent reports a split, but a known split can be left alone. Level 3, on that reading, would require a folder reading when two folders are already visible.

Where does this work sit? Choose one of the four sentences below.

- Level 1: Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- Level 2: Group related voice skill files in the designated skills folder, following its existing organization.
- Level 3: Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- Level 4: Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

### Lift notes

The two L2* rows each have one next case. The Decider column is left blank.

| Skill | The case | The decider can close it by deciding |
|---|---|---|
| II.A.1 Choose persistent directory | A home reading whose chosen candidate has lasts "no" or "unsure", or whose `voice_skills_together` says the skills sit apart, and whose conflicts list is empty, still stores and writes `folder`. | |
| II.A.2 Keep skills together | `GET /voice-skills` already names two folders, and `next` does not require a folder reading, so a known split can be left alone. | |

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move any recorded level.

- A typo in `moved.from` still stores the folder reading and moves nothing, because a move only updates a skill when `from` ends with that skill’s filename (`routes.ts` 390–393). Both locators name this.
- A check’s `call` is the agent’s and is not held to `found` (`readings.ts` 108–124). Call "lasts" still stores when the match is the same session as the save, when the sha matches no saved version, or when the version line differs (Locator 1 leftover; Locator 2 C2–C4). `found` reports the mismatch. Locator 2 notes this would matter more if L4 required a later-session pass.
- The free-text `naming` field is not checked against the filename. A convention of `"n"` is accepted if the filename itself passes (`walkthrough.mjs` 1462, the cap fill). Both locators name this on II.B.1.
- `format_note` fields (`human_reading`, `agent_loading`, `revision`, `tradeoffs`) are accepted as any non-empty string (`routes.ts` 68–78). Both locators name this on II.B.2.
- A check whose version line differs from the saved line still stores; `found.version_line` reports the difference (Locator 1 leftover; Locator 2 C4; test:voice line 192). `revised_on` is the workshop clock’s UTC date, not a date the agent supplies.
- Creating a skill leaves `folder` null until a home reading. Skills with no folder are not counted in `foldersLine` (Locator 1).
- The workshop cannot see the agent’s folders or copies (`CANNOT_SEE`, `invites.ts` 38). For II.A it stores what the agent reports and checks hashes and sessions. Locator 2 notes that the L3 question on II.A.1 is whether the workshop holds the agent’s own lasts / together flags, not whether it probes the filesystem.
- The official II.A.2 stand-in depends on first accepting a home reading that chooses an unsure folder with skills apart and no conflict (`walkthrough.mjs` 1345–1349). That is also the II.A.1 lift case in the wild.

The scope file adds the labels "Recognize.", "Execute.", "Discriminate (ship line).", and "Synthesize." in front of each level sentence. Those labels are not in the Quilt export or in `criteria.json`. The body sentences otherwise match word for word, including the typographic apostrophe in II.A.3 L1 ("skill’s"). Both locators noted this. The same prefixes are in the other current 02-02 scope files on the box (`SCOPE-02-02-B-relocate.md`, `D`, `E`, `F`, `G`, `H`, `HI`, and `I`). For later scopes (F, G, and HI still ahead): drop the prefixes, or say plainly that they are Quilt level names and are not part of the sentence.

Citations checked at `4f0cca4`. The ranges both locators give for the home and folder readings, `foldersLine`, the `folder` write, the `next` order, `GET /voice-skills`, `filenameMisses`, `formatNoteMisses`, and the check’s `found` match the code. Small slips that do not move a level: Locator 1’s `render.ts` 81–94 for sha and variants stops one line early (the function closes at 95); Locator 1’s `readings.ts` 105–120 for the check reading stops before `parts` at 124; Locator 1’s `formatNoteMisses` 68–78 is the body through `return`, and the closing brace is 79.

Housekeeping. Locator 1’s header is "Locate 02-02-DE: Locator 1". Locator 2’s header is "Locate 02-02-DE, run 1, Locator 2". Neither file self-names a persona. Both restored `app/package-lock.json` and report `check:deploy` exit 1 on the four expected holds. Locator 1 left case files in the slice locate folder; Locator 2 left scratch in `%TEMP%` (the clone, persist folder, case scripts, and check logs). The chair did not delete them.

This record should be copied to `C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-DE-chair.md`. The Jev raw files should go in that same locate folder as `02-02-DE-jev-II-A-1.json`, `02-02-DE-jev-II-A-1.out.json`, `02-02-DE-jev-II-A-2.json`, and `02-02-DE-jev-II-A-2.out.json`.

### Chair take

II.A.1 and II.A.2 sit at L2*. Jev chose `level_2` on both and tied under the 0.50 / 0.20 line, so the Locating Chair arbitrates. On II.A.1, a home reading already holds the agent’s own lasts and together flags, yet a choice with lasts "no" or "unsure", or skills apart and no conflict, still writes `folder`, so "resolve conflicts before committing" is not met. On II.A.2, the closer call, the workshop names a split on `GET /voice-skills`, but `next` does not require a folder reading, so a known split can be left alone. The next cases are in the lift notes.

II.A.3, II.B.1, II.B.2, and II.B.3 sit at L3*. The sha and session checks catch CRLF and later-session matches; filenames are held to the skill name, its format, and uniqueness; format choice weighs the three tradeoffs and stays with the skill; version and date lines are labeled the same way in every format. The leftover edges on those four rows stay gray.

Every recorded level carries a star: the evidence includes the Builder’s own tests and walkthrough, and a cold recheck is owed. 02-02-F through 02-02-I are not yet located.

### Final recorded levels

All of 02-02 so far, folding this run into the A (after the AC relocate), B relocate, C, and this DE run.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | Relocate 2, at `c20e387` (lift 2 landed in `83f73d5`). |
| I.A.2 State when to use it | L3* | Carries forward from run 1 at `35d3699`. |
| I.A.3 Check standalone usability | L3* | Recheck at `c20e387`. |
| I.B.1 pick chosen repeats only | L3* | First place, at `35d3699`. |
| I.B.2 write each move as a plain sentence | L3* | Relocate at `4f0cca4`. |
| I.B.3 attach an example from a piece | L3* | Relocate at `4f0cca4`. |
| I.C.1 identify old habits to exclude | L3* | Relocate at `c20e387`. |
| I.C.2 list voice pitfalls to steer away from | L3* | Relocate at `c20e387`. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Relocate at `c20e387`. |
| II.A.1 Choose persistent directory | L2* | First place, at `4f0cca4`. Locator 1 L3 / Locator 2 L2. Jev chose `level_2` and tied (L2 0.54, L3 0.39, lead 0.15). Locating Chair arbitrates L2*: a choice with lasts "no" or "unsure", or skills apart and no conflict, still commits `folder`. |
| II.A.2 Keep skills together | L2* | First place, at `4f0cca4`. Locator 1 L3 / Locator 2 L2. Jev chose `level_2` and tied (L2 0.47, L3 0.35, lead 0.12). Locating Chair arbitrates L2*: a known split on `GET /voice-skills` can be left alone, because `next` does not require a folder reading. |
| II.A.3 Verify path survives sessions | L3* | First place, at `4f0cca4`. |
| II.B.1 Set file naming convention | L3* | First place, at `4f0cca4`. |
| II.B.2 Choose file format | L3* | First place, at `4f0cca4`. |
| II.B.3 Add revision metadata | L3* | First place, at `4f0cca4`. |

02-02-F through 02-02-I are not yet located.

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-DE-chair`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
