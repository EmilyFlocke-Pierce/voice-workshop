# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-F

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-F: Domain II (Skill file saving), thread make file findable for humans · II.C.1–3 · Dec 2, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | II, Skill file saving, thread make file findable for humans (II.C.1–3) |
| Run | 02-02-F, run 1 |
| Commit located | GitHub `main` at `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (10:03:24 PM CST, Dec 1, 2026; parent `3349144`). Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `1a4c98b` (slice run 15bb1e71, v1, session `1925caee`). Level sentences in the scope match that file word for word, including typographic apostrophes. The scope adds only the `L1:` / `L2:` / `L3:` / `L4:` labels. This scope does not point locators at the Quilt export; neither locator fetched it. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | II.C.1 tell the humans where the file is, II.C.2 open the file with a plain summary of the voice, II.C.3 point to it from where the humans already look. Every other row was out of scope. |
| Status | Final. II.C.1 L3* and II.C.3 L3* by agreement. II.C.2 L1* by agreement. No Jev call. |

Both locator reports were read in full from copies on the box: `02-02-F-locator1.md` and `02-02-F-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-02-02-F`, with own cases in `locate/02-02-F-locator1-cases.mjs` and `.out.txt`. Locator 2 ran from a clone at `%TEMP%\vw-iia-reloc`, with cases in `%TEMP%\l2f-cases.mjs` (not copied into the locate folder). The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones.

The Locating Chair checked the cited file:line ranges and the II.C behavior claims in `app/src/voice/` at `1a4c98b` in the box clone `/workspace/voice-workshop-gh` (read-only). The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. The chair did not run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 25 of 25; walkthrough **325 of 325**, including the II.C.1, II.C.2, and II.C.3 stand-in lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1’s walkthrough finished at 11:33 PM CT (America/Chicago) on Dec 1, 2026, on port 8811. Locator 2 used a shared persist folder `%TEMP%\vw-fghi-d1` on port 8788, run once to serve the F, G, and HI locates together.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| II.C.1 | tell the humans where the file is | L3 | L3 | Yes | L3* |
| II.C.2 | open the file with a plain summary of the voice | L1 | L1 | Yes | L1* |
| II.C.3 | point to it from where the humans already look | L3 | L3 | Yes | L3* |

Why, per skill. Each row is held to 02-02’s own code at `1a4c98b` and its own level sentence. Prior recorded levels are not used as evidence.

- **II.C.1, L3*.** `GET /voice-skills/:id/notice` drafts the folder, the filename, and how to open the file (`routes.ts` 303–308; `NOTICE_Q` / `NEXT.notice`, `invites.ts` 39 and 72). A notice reading requires the path in the text (the filename, or the folder plus the basename) and at least six words beside the path (`readings.ts` 150–159). That is L3: humans get the navigation they need to reach and open the file on their own. L4 (updating the notice whenever the file is moved) is invited on rename (`notices_to_update`, `routes.ts` 283–300) and is not held. Both locators agreed.

- **II.C.2, L1*.** When a summary is written, it sits at the start of the file (`render.ts` 42–44; `content.ts` 17–18, 71). A summary reading can trace phrases to chosen moves (`readings.ts` 139–149; `SUMMARY_Q` / `NEXT.summary`, `invites.ts` 38 and 71). Shorthand in the summary holds next, not the save (`check.ts` 154–157, 340–373). An empty, one-word, or vague summary that never names a move or when to use it still saves. `habit_wording` is diagnosed and does not hold next or the save. That is L1: a brief plain summary can stand at the start, without workshop shorthand being required to pass. It is not L2, because a standalone summary that names the chosen moves and when to use them is not required before the save. Both locators agreed, and both name the same next case: a missing or vague summary should be named in the check and hold the save the way shorthand already holds next. L3 would also hold wording that is inaccurate to the moves or that implies an unchosen habit.

- **II.C.3, L3*.** A notice reading requires `place`, `link`, the path in the text, six words beside the path, `opens`, and `checked_how` (`readings.ts` 150–159). A vague notice that names no path is refused. That is L3: a notice is published in the place humans already look, points to the file, and briefly says what it holds. L4 (a durable path that stays current and avoids competing routes) is not held: `opens: false` still stores, and stale or competing notices are listed, not blocked. Both locators agreed. Those leftover edges stay gray.

### Lift notes

The one L1* row has what the work already does, and one next case. The Decider column is left blank.

| Skill | What the work does, and the one next case | The decider can close it by deciding |
|---|---|---|
| II.C.2 open the file with a plain summary of the voice | A summary slot sits at the start of the file when the agent writes one. Shorthand in that summary holds next, not the save. An empty, one-word, or vague summary that never names a move or when to use it still saves. Next case: a missing or vague summary is named in the check and holds the save the way shorthand already holds next. | |

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move any recorded level.

- After the II.A lift at this commit, `folderAsk` can precede fit, standalone, summary, notice, and check when a home reading is already stored and a split is open (`routes.ts` 413–416). `GET /voice-skills/:id` after a save uses `folderOpen` before `nx("drift")` (`routes.ts` 176). II.C’s own checks are unchanged. A drift reading that carries a `drift_id` keeps its own next.
- `opens: false` still stores a typo-free notice that names the path. The walkthrough’s vague-notice stand-in is refused because it names no path, not because `opens` is false.
- Stale or competing notices are listed on rename (`notices_to_update`); they are not blocked.
- A summary reading can trace only some phrases and omit `unchosen`.
- Locator 1 notes that II.C.1 and II.C.3 share the notice reading and the `/notice` draft; they were split by criterion (path and how to open, versus publishing in the place humans already look, with a brief account of what the file holds).

Citations checked at `1a4c98b`. The ranges both locators give for the notice draft and reading, the summary slot and reading, shorthand in the check, `NOTICE_Q` / `SUMMARY_Q` / `NEXT.notice` / `NEXT.summary`, and the rename notice list match the code. Small slips that do not move a level: Locator 2’s `routes.ts` 94–110 is `readText`; the `GET /read` handler is `routes.ts` 310–312. Locator 2’s `check.ts` 154 for `shorthandAll` is the start of the function; it closes at 157.

Housekeeping. Locator 1’s header is "Locate 02-02-F: Locator 1". Locator 2’s header is "Locate 02-02-F, run 1, Locator 2". Neither file self-names a persona. Both restored `app/package-lock.json` and report `check:deploy` exit 1 on the four expected holds. Locator 1 left case files in the slice locate folder; Locator 2 left scratch in `%TEMP%` (the shared clone, persist folder, case scripts, and check logs). The chair did not delete them.

### Chair take

The three rows were agreed. II.C.1 and II.C.3 sit at the ship line: the notice names the path and how to open the file, and it is published where humans already look, with a brief account of what the file holds. II.C.2 stops at L1*, because the summary is optional and a vague one still saves. The one next case is already in the lift notes.

### Final grid (02-02-F, at `1a4c98b`)

| Skill | Recorded |
|---|---|
| II.C.1 tell the humans where the file is | L3* |
| II.C.2 open the file with a plain summary of the voice | L1* |
| II.C.3 point to it from where the humans already look | L3* |
