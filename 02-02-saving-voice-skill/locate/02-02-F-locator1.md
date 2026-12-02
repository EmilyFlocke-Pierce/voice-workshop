# Locate 02-02-F: Locator 1

Slice 02-02 Saving voice skill. Domain II (Skill file saving), thread make file findable for humans. This locate covers three skills only: II.C.1, II.C.2, and II.C.3. Every other row is out of scope.

Code was read and the checks were run in a clone of `https://github.com/EmilyFlocke-Pierce/voice-workshop` at detached `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b`). The clone lived at `C:\Users\hellz\AppData\Local\Temp\vw-02-02-F`. The Desktop copy of the repo was not read or edited.

The scope did not point at the Quilt export, so the locator key was not used. Criteria below are copied from the scope; they match `02-02-saving-voice-skill/criteria.json` at `1a4c98b` verbatim (the scope only adds the `L1:` / `L2:` / `L3:` / `L4:` labels).

## Criteria (verbatim)

### II.C.1 tell the humans where the file is
- L1: Name the folder where the voice skill is saved so humans know where to start looking.
- L2: Specify the voice skill’s exact file name and saved path so humans can locate it without guesswork.
- L3: Provide the navigation or access details humans need to reach and open the saved voice skill on their own.
- L4: Maintain a dependable route to the current voice skill by updating its human-facing notice whenever the file is moved or its location changes.

### II.C.2 open the file with a plain summary of the voice
- L1: Describe the voice in a brief, plain summary at the start of the skill file. Name a recognizable quality without relying on workshop shorthand.
- L2: Compose a standalone summary that names the chosen voice moves and when to use them. Make the expected voice clear to human readers before they reach the examples.
- L3: Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.
- L4: Synthesize the chosen moves into a guiding principle that explains how they work together. Ground that principle in the selected voice so it guides new work without drifting into avoided habits.

### II.C.3 point to it from where the humans already look
- L1: Locate the established place where humans look for Voice Workshop materials and identify it as the place to point to the saved voice skill.
- L2: Link the saved voice skill from that place with a clear name, then verify that the link opens the file.
- L3: Publish a notice in the established human-facing place that points to the saved voice skill and briefly explains what it contains.
- L4: Design a durable discovery path that connects the human-facing entry point to the voice skill, keeping the pointer current as the skill changes and avoiding competing routes.

## Summary

| Skill | Level | One line |
|---|---|---|
| II.C.1 tell the humans where the file is | 3 | `GET /notice` drafts the folder-and-filename path and how to open the file, and invites access details. A notice reading will not store unless the text names that path (the filename, or the folder plus the basename). That is the L3 floor. Update-on-move is invited, not held. |
| II.C.2 open the file with a plain summary of the voice | 1 | When a summary is written, it sits at the start of the file, before When to use and Moves, and workshop shorthand in it holds `next` until the words are said plainly. An empty, one-word, or vague summary that never names a chosen move or when to use the voice still saves. Habit wording is diagnosed and does not hold the save. A summary reading can trace only some phrases and omit `unchosen`. Below the L3 ship line. |
| II.C.3 point to it from where the humans already look | 3 | A notice reading requires `place`, `link`, a path in the text, at least six words beside the filename about what the skill holds, `opens` as a boolean, and `checked_how`. A vague notice is refused. That is L3. `opens: false` still stores; stale or competing notices are listed, not blocked. |

I name no L4. None of the three skills matches its own level_4 sentence.

## II.C.1 tell the humans where the file is: Level 3

**Why.** After version 1 is saved, `next` includes the notice invitation (`routes.ts` 250-251; `invites.ts` 39, 72). `GET /voice-skills/:id/notice` drafts a human-facing note that names the saved path as `folder/filename` when a folder is on file, or the filename alone when it is not, says what the skill holds, and adds how to open it (plain Markdown, plain text, or JSON, "opens in any text editor") (`routes.ts` 303-308). The same reply invites access details in `access` ("where the folder is, what access they need, and how to open the file") and repeats `NOTICE_Q`. A notice reading then requires that the stored text name the path: it must include the filename, or, when a folder is set, both the folder and the basename (`readings.ts` 150-154). Own cases: filename in the text stores; folder plus `SKILL.md` without the combined filename string stores; folder named without the basename is refused; with no folder on file, the filename alone still names the path. That is L3: humans get the path and the navigation they need to reach and open the file on their own. L4 would hold a dependable route when the file is moved. Today a rename lists `notices_to_update` and asks the agent to post a new notice (`routes.ts` 299-300); `GET /notice` lists `pointing_to_old_path` (306-307); `GET /read` prints each notice and, when `points_to` no longer matches the filename, adds "the file is now …" (94-109). The stale pointer is named, not blocked, and a new notice is not required.

**Where in the code.**
- `app/src/voice/routes.ts` 250-251, 303-308: after v1, `next` includes notice; the notice draft names path, contents, and how to open, and invites `access`.
- `app/src/voice/readings.ts` 150-159: `namesPath`; path required in the text.
- `app/src/voice/invites.ts` 39, 72: `NOTICE_Q` and `NEXT.notice`.
- `app/src/voice/routes.ts` 94-109, 283-300: `/read` lists notices and a stale "file is now"; rename lists `notices_to_update`.
- test:voice "readings: check, standalone, notice, …" (lines 195-196): a notice with no path is refused; a notice that names the filename stores.
- Walkthrough "II.C.1 (stand-in)" (line 1273) and the II.B.1 rename stand-in that lists the stale notice (line 1278).

**Leftover gray.**
- `access` is invited on the draft and is not a required stored field on the notice reading. The draft itself already includes how to open the file; folder and access details stay on the agent.
- If home has not yet set `folder`, the draft is the filename only (`routes.ts` 304). Version 1 `next` lists home before notice (250-251), so the usual order fills the folder first; a notice can still be posted earlier.
- A typo or partial path that includes neither the filename nor (folder + basename) is refused, which is the L3 path rule.

## II.C.2 open the file with a plain summary of the voice: Level 1

**Why.** The file format puts the summary immediately after the version line and before "When to use it" and "Moves" (`render.ts` 42-44, 77-78; the Markdown front matter `description` is the summary when one is present). Workshop shorthand in the summary is named at `draftCheck.summary.shorthand` and, through `shorthandAll` / `agentLines`, holds `next` with `shorthandAsk` until those words are said plainly (`check.ts` 109-111, 155-157, 340-341, 367; `shorthand.ts` 1-16; `invites.ts` 9-10). Own cases and test:voice (125-131, 327-342) and walkthrough 1223 confirm that. That is L1: a brief, plain summary can sit at the start of the file, and workshop shorthand is not allowed to stand as `next`.

L2 is not met. The criterion asks for a standalone summary that names the chosen voice moves and when to use them, so a reader sees the expected voice before the examples. Placement before the examples is there when a summary is written, but the text is not checked for moves or for when to use the voice. `partsRead.standalone` has no `summary` key — only `when_to_use`, `moves_with_examples`, `steer_away_from`, and `when_to_steer_clear` (`check.ts` 145-150). `readDraft` treats summary as an optional trim (`content.ts` 71). Own cases: an empty summary and a one-word summary ("Plain.") both leave `next` as Save, and `planSave` writes version 1; a summary that says only "A quiet way of writing." still renders at the top of the file and never names a move.

L3 is not met either. `draftCheck.summary.habit_wording` will name habit-instance wording that appears in the summary (`check.ts` 342), but that list does not enter the `next` chain (356-372) and does not gate `planSave`. After the save, a summary reading can be posted (`invites.ts` 38, 71; `routes.ts` 251). Each listed `traces` phrase must actually sit in the summary, and each `move_ids` entry must be a real move; `traces` must be non-empty (`readings.ts` 139-149). Own cases: a phrase not in the summary, empty traces, or a bad move id are refused; a single phrase traced to one of two moves stores; `unchosen` may be omitted (defaults to `[]`). The reading records what the agent traced. It does not require every phrase, every chosen move, or a reason for wording that implies an unchosen habit, and it does not rewrite the already-saved summary. L4 (a guiding principle that synthesizes the moves) is not present as a check or a required shape.

**Where in the code.**
- `app/src/voice/render.ts` 16, 42-44, 77-78: `versionLine`, then summary, then When to use / Moves; md `description` from the summary.
- `app/src/voice/content.ts` 17-18, 28, 71: `summary` is a string; empty is allowed.
- `app/src/voice/check.ts` 109-111, 145-157, 340-373: `agentLines` includes summary; `standalone` does not; `summary.shorthand` and `habit_wording`; only shorthand (via `shorthandAll`) holds `next`.
- `app/src/voice/shorthand.ts` 1-16; `app/src/voice/invites.ts` 9-10, 38, 71.
- `app/src/voice/readings.ts` 139-149: summary traces and optional `unchosen`.
- test:voice lines 125-135, 195-196 are notice/shorthand; shorthand-in-summary at 125-131 and 327-342.
- Walkthrough "II.C.2 (stand-in) (r)" (lines 1223 and 1271): shorthand in the summary; a summary reading traces phrases, and a phrase not in the summary is 400.

**Next case.** A draft whose summary is empty, one word, or a vague line that never names a chosen move or when to use the voice still has `next` as Save, and `planSave` writes version 1. A summary that holds habit-instance wording is listed in `habit_wording` and does not hold `next` or the save. A summary reading may trace only one phrase to one move and omit `unchosen`. Closing that case would need the check or the save to require a summary that names the chosen moves and when to use them (L2), and to hold wording that is inaccurate to those moves or that implies an unchosen habit (L3), rather than only recording optional traces after the file is already saved.

**Leftover gray.**
- Shorthand holds `next` on the check, but `planSave` is not itself gated on `shorthand` or `habit_wording`. An agent that follows `next` will not be told to save while shorthand remains; one that posts `/save` anyway is not stopped by those fields.
- The summary reading's prompt text says `traces` "takes each phrase of the summary with the moves it comes from," but the guard is only `traces.length > 0` plus per-entry checks. Partial traces store.
- `lineUnclear` is not run on the summary, so a one-word summary is not "unclear."

## II.C.3 point to it from where the humans already look: Level 3

**Why.** The notice invitation asks where the humans already look, and to leave a note there with the file's path and what it holds (`invites.ts` 39, 72). The reading requires `place` ("where your humans already look for your work"), `link`, `text` that names the path (the II.C.1 rule), at least six words in that text besides the filename so the notice says briefly what the skill holds, `opens` as a boolean, and `checked_how` (`readings.ts` 150-159). Own cases and walkthrough 1274-1276: a notice in the README that names the path, says what the skill holds, and records that the file opened stores with `found.names_path`; a vague notice with no path is refused; missing `place`, missing `checked_how`, a missing `opens`, or fewer than six words beside the filename are refused; six words beside the path stores. That is L3: a notice is published in the established human-facing place, points to the saved skill, and briefly explains what it contains. L2's "verify that the link opens" is recorded (`opens` plus `checked_how`) but not required to be true: own case, `opens: false` still stores. L4 would need a durable path that stays current and avoids competing routes. Today more than one notice can be stored; a rename lists stale pointers and `/read` annotates "the file is now," but a stale or competing notice is not refused or replaced.

**Where in the code.**
- `app/src/voice/readings.ts` 150-159: `place`, `link`, path in `text`, six-word rule, `opens`, `checked_how`.
- `app/src/voice/invites.ts` 39, 72; `app/src/voice/routes.ts` 94-109, 250-251, 303-308, 283-300.
- test:voice lines 195-196.
- Walkthrough "II.C.3 (stand-in) (q)" (lines 1274-1276).

**Leftover gray.**
- `opens: false` is a valid boolean and stores. Verification is recorded, not enforced as "the link opened."
- The six-word count strips only the first copy of `filename` (`text.replace`, not every copy, and not a folder-plus-basename wording). Path words in a folder + basename notice can count toward the six.
- Multiple notices, including ones that point at an old path after a rename, can stand at the same time. They are listed (`notices_to_update`, `pointing_to_old_path`, `/read`), not held.

## Observations and notes

- II.C.1 and II.C.3 share the notice reading and the `/notice` draft. I split them by criterion: C.1 is the path and how to open; C.3 is publishing that notice in the place humans already look, with a brief account of what the file holds. The path rule is the same code.
- The scope's L3 ship line is met for C.1 and C.3. C.2 stops at L1 because the summary slot and the shorthand hold are in place, but neither the composition of the summary nor its validation against chosen moves and avoided habits is required before (or after) the save.
- I did not use Quilt. No read log.

## Checks (from the clone's `app/`, in the order the scope names)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 25 of 25 pass |
| `npm run walkthrough` | **325 of 325 checks passed**, including the II.C.1, II.C.2, and II.C.3 stand-in lines (1223, 1271, 1273, 1276, and the rename stale-notice line at 1278). Run against a Worker started with `--local --persist-to C:\Users\hellz\AppData\Local\Temp\vw-F-state --port 8811` and `VW_URL=http://127.0.0.1:8811`. The clone has no `.dev.vars` (none was read or written); the Worker was started with the local-dev values from `app/.dev.vars.example` (`OPEN_KEYS=true`, `HUMAN_AUTH_MODE=local-dev`, `ACCESS_MODE=local-dev`, `ADMIN_EMAIL=emily@example.com`). The walkthrough finished at 11:33 PM CT (America/Chicago) on Dec 1, 2026, exit 0. It did not hit `keys_per_day` or 429. The Worker was stopped after the run. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. Finished at 11:33 PM CT (America/Chicago). |

`npm install` in the fresh clone reported 3 high severity vulnerabilities. I did not change the lockfile to address them. After the checks I ran `git checkout -- app/package-lock.json` from the clone root.

My own cases are in `locate/02-02-F-locator1-cases.mjs`, and their output is in `locate/02-02-F-locator1-cases.out.txt`. The script was run from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone at `./vw-02-02-F/app/src/voice/` (readings, check, save, render, content, shorthand, sources, invites) read-only. It writes nothing under `app\`.

## Line ranges from the Chair

None needed. Every named file was read in full at `1a4c98b` in the clone. No read was left unread.

## Housekeeping

- The checks ran in order from the clone's `app/`. The walkthrough used a fresh state folder outside the repo, on port 8811 only. I stopped the wrangler / workerd tree I started on port 8811 (listener gone; only TIME_WAIT leftovers). No process I started is still running. I did not touch other ports.
- The clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status` at `1a4c98b` was "nothing to commit, working tree clean".
- The Desktop repo, including its `app\`, was not read and not edited.
- Case scripts stayed outside `app\`.
- Keys, tokens, and `.dev.vars` were not read or printed. The Quilt locator key was not used (the scope does not point at the export).
