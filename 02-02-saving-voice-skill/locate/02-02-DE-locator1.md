# Locate 02-02-DE: Locator 1

Slice 02-02 Saving voice skill. Domain II (Skill file saving), threads select storage path and define file name and format. This locate covers six skills only: II.A.1, II.A.2, II.A.3, II.B.1, II.B.2, II.B.3. Every other row is out of scope.

Code was read and the checks were run in a clone of `https://github.com/EmilyFlocke-Pierce/voice-workshop` at detached `4f0cca486023a2bc03e4dc8dc94dba6e596238ae`. The clone lived at `C:\Users\hellz\AppData\Local\Temp\vw-de-loc1`. The Desktop copy of the repo was not read or edited.

## Criteria (from Quilt, verbatim)

The criteria were read from the Quilt matrices export for session `1925caee-ea41-428d-a7a3-be26d4708336`, slice run `15bb1e71-0ed2-443e-80a3-356b940c3a65` (session name "redo", version_label "v1"). HTTP status 200. That text is copied below, as written in the export, without the Recognize / Execute / Discriminate / Synthesize prefixes that appear in the scope file.

For these six rows, the export is identical to `02-02-saving-voice-skill/criteria.json` at `4f0cca4` (same `level_1` through `level_4` and the same labels). The scope file's only difference is those level-name prefixes.

### II.A.1 Choose persistent directory
- L1 Identify which available directories appear persistent and which may disappear between sessions, and flag uncertainty about a candidate location.
- L2 Choose a directory the agent can access again in later sessions, avoiding locations known to be temporary.
- L3 Validate the directory against session persistence, agent access, and the need to keep voice skills together; resolve conflicts before committing to the location.
- L4 Architect a storage approach around continuity across sessions, so the directory remains a dependable home for voice skills as access needs or storage constraints change.

### II.A.2 Keep skills together
- L1 Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- L2 Group related voice skill files in the designated skills folder, following its existing organization.
- L3 Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- L4 Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

### II.A.3 Verify path survives sessions
- L1 Identify the saved voice skill’s storage path and state whether its survival across sessions is confirmed, uncertain, or unknown.
- L2 Test the path by reopening the saved voice skill in a later session and confirming that the file is available and readable.
- L3 Diagnose persistence evidence across session boundaries, distinguishing durable storage from session-only access and reporting any failure or uncertainty.
- L4 Establish a repeatable verification standard for the voice skill’s availability in later work, using documented cross-session evidence to distinguish reliable persistence from access that may disappear.

### II.B.1 Set file naming convention
- L1 Identify the required parts of a voice-skill filename, such as its voice or skill name and file extension, from a stated naming convention.
- L2 Apply a stated naming convention to name the saved voice skill clearly, keeping its filename stable when the skill is revised.
- L3 Design a consistent naming convention that distinguishes voice-skill files, supports reliable lookup by the agent and humans, and preserves the same file identity across revisions.
- L4 Unify the naming convention with the voice-skill storage and discovery approach, so filenames make each skill’s identity clear and durable as the collection and its contents evolve.

### II.B.2 Choose file format
- L1 Identify a candidate file format for the voice skill and describe whether it is readable by people and loadable by the agent. Seek guidance when those needs are unclear.
- L2 Select a familiar format that supports the voice skill’s required content and can be read and reused in later work. Use the same format for the skill’s examples and revision notes.
- L3 Evaluate candidate formats against human readability, agent loading, and ongoing revision, then justify the choice by explaining the relevant tradeoffs. Keep the chosen format consistent with the skill’s intended use.
- L4 Design a format convention that brings human readability, reliable agent use, and future voice-skill revisions together without unnecessary complexity. Show how its structure supports the voice moves, examples, and change notes as one coherent skill file.

### II.B.3 Add revision metadata
- L1 Add a revision date and version identifier to the voice skill file so readers can tell when it was updated and which version they are using.
- L2 Maintain the date and version identifier whenever the file changes, following a consistent format and advancing the version in sequence.
- L3 Validate that the revision date and version accurately describe the saved file and are clearly labeled and readable to both the agent and its human collaborators.
- L4 Design a compact metadata convention that stays clear and reliable across repeated updates, helping readers distinguish versions without confusing metadata with the voice guidance itself.

## Quilt read log

GET `/criteria-reads` returned HTTP 200. My matrices-export read appears in `reads[]`:

- `call_sign`: **LOCATOR_01**
- `reader`: agent
- `acted_by`: d1e31b5d-df55-404b-92f8-4d51a343a318
- `occurred_at`: 2026-12-02T03:12:35.116593Z, which is **9:12:35 PM CT (America/Chicago)** on December 1, 2026
- `resource`: session:1925caee-ea41-428d-a7a3-be26d4708336/slice_run:15bb1e71-0ed2-443e-80a3-356b940c3a65

The same list also has CANDY at 8:37:12 PM CT and LOCATOR_2 at 8:42:49 PM CT, both on December 1, 2026, against the same resource. This report is saved as `locator1`, matching earlier locates; the key recorded the read as LOCATOR_01.

## Summary

| Skill | Level | One line |
|---|---|---|
| II.A.1 Choose persistent directory | 3 | A home reading weighs two or more folders (lasts yes / no / unsure), requires three checks (sessions, access, skills together), and will not store a named conflict until it is settled, then commits the chosen path as `folder`. |
| II.A.2 Keep skills together | 3 | Skills in two or more folders are named; a folder reading must move scattered files or name a path problem, and a move updates the other skill's folder. |
| II.A.3 Verify path survives sessions | 3 | A check reading stores the path, sha256, version line, and the agent's call (lasts / this session only / unsure). The workshop reports whether the bytes match a saved version, whether that save was this session or a later one, and whether the version line matches. |
| II.B.1 Set file naming convention | 3 | The agent states a convention. The filename must hold the skill's name, fit the format's extension, and be unique under the key. A rename keeps the skill and its versions and lists notices that still point to the old path. |
| II.B.2 Choose file format | 3 | The agent chooses md, txt, or json and must weigh two or more formats on human reading, agent loading, and revision, with tradeoffs, and name the chosen format. Examples and What changed render in the same file in every format. |
| II.B.3 Add revision metadata | 3 | Each file labels `Version N, revised YYYY-MM-DD` in the front matter (md) or the equivalent fields (txt, json) and again as the first body line. A check reading compares that line to the saved version. Version 1 stays readable beside later versions under the same filename. |

I name no L4. None of the six matches its own level_4 sentence.

## II.A.1 Choose persistent directory: Level 3

**Why.** After the first save, `next` asks `HOME_Q` and a reading of kind `home` (`invites.ts` 29, 63; `routes.ts` 242-243). `checkVoiceReading` for `home` (`readings.ts` 87-96) requires two or more candidate folders, each with a path, a why, and `lasts` of yes, no, or unsure, so temporary, lasting, and uncertain locations are named. The chosen path must be one of those candidates. Three checks are required, in the agent's words: `lasts_across_sessions`, `agent_can_reach`, and `voice_skills_together`. If a conflict is named, `settled` is required ("how you resolved it before saving there"). On a stored home reading, the skill's `folder` is set to the chosen path (`routes.ts` 387). The workshop says it cannot see folders and stores what the agent reports (`CANNOT_SEE`, `invites.ts` 38; `WORKSHOP_KEEPS`, line 37). That is L3: the directory is validated against persistence, access, and keeping skills together, and a named conflict is settled before the location is committed. L4 would need a storage approach that can be redesigned as access or constraints change. Today the home is a single chosen path.

**Where in the code.**
- `app/src/voice/readings.ts` 87-96: home reading.
- `app/src/voice/routes.ts` 149, 242-243, 387, 397: folder starts null; after version 1, home is invited; a home reading writes `folder`.
- `app/src/voice/invites.ts` 29, 37-38, 63.
- Walkthrough "II.A.1 (stand-in) (l)" (line 1265): sets aside `/tmp/scratch` (`lasts: no`), checks `~/notes/skills` three ways, settles a conflict, and stores that folder.
- Own cases: the happy path stores; one candidate, a chosen path not in the list, invalid `lasts`, a missing check, and a conflict with no `settled` are refused.

**Leftover gray.** A chosen folder with `lasts: no` or `lasts: unsure` still stores, even when a lasting candidate sits beside it, and even when `conflicts` is empty (own cases A1 edges). The three checks are required as text, not compared to the `lasts` flags. The workshop cannot refuse a temporary home; it only records the agent's weighing.

## II.A.2 Keep skills together: Level 3

**Why.** `GET /voice-skills` lists each skill's folder and, when two or more folders are in use, adds `foldersLine` (`routes.ts` 116-121; `invites.ts` 30-31). A reading of kind `folder` (`readings.ts` 97-104) requires a skills folder and a list of the files in it. If any files are `scattered`, the agent must list each `moved` path or name a `problem`. On a stored folder reading, each `moved.from` that ends with another skill's filename updates that skill's folder to the named folder (`routes.ts` 388-393), and the reply reports whether the skills now sit in one folder or still in several (399-401). That is L3: the arrangement is diagnosed, and scattered files are moved or a path problem is raised. "Usable across sessions" is invited here and checked in II.A.3, not re-tested inside the folder reading. L4 would need an organizing structure that groups skills by their relationships as the collection grows. Today the only structure is one shared folder.

**Where in the code.**
- `app/src/voice/readings.ts` 97-104: folder reading; scattered requires `moved` or `problem`.
- `app/src/voice/routes.ts` 116-121, 388-401.
- Walkthrough "II.A.2 (stand-in) (m)" (line 1349): two skills in two folders are named, a folder reading moves the scattered one, they sit in one folder after, and a scattered list with no move and no problem is refused (400).
- Own cases: together with nothing scattered stores; scattered with no move and no problem is refused; a problem alone, or a move, stores; empty `files` is refused.

**Leftover gray.** A move only updates a skill when `from` ends with that skill's filename. A typo in `from` still stores the reading and moves nothing. The workshop cannot see the agent's disk.

## II.A.3 Verify path survives sessions: Level 3

**Why.** A check reading (`readings.ts` 105-120) requires the path of the agent's copy, a 64-hex sha256 of the bytes, the version line as written, a call of `lasts`, `this session only`, or `unsure`, and evidence for that call. The workshop compares the hash to every saved version in every format, including CRLF and trailing-newline variants (`routes.ts` 50-57; `render.ts` 81-94), and reports in `found`: whether it matched and which version and format; whether that save was "the same session as the save", "a later session than the save", or "no match"; and whether the version line matches the saved line or differs. `CHECK_Q` asks the agent to do this in a later session (`invites.ts` 32, 68). That is L3: persistence evidence is diagnosed across session boundaries, durable storage is distinguished from session-only access, and a failure (no match, differing line) or uncertainty (`unsure`) is reported. L4 would need a repeatable verification standard used as documented practice for later work, beyond a single check that can also be stored in the save's own session.

**Where in the code.**
- `app/src/voice/readings.ts` 105-120.
- `app/src/voice/routes.ts` 50-57, 375-378, 398: hashes for a check; `CANNOT_SEE` is returned with the reading.
- `app/src/voice/render.ts` 16, 81-94: `versionLine`, `sha256`, `variants`.
- test:voice "readings: check, standalone, notice..." (lines 184-192).
- Walkthrough "II.A.3 (stand-in) (n)" (line 1268) in the save's session, and "II.A.3 and II.B.3 (stand-in) (o)" (line 1285) in a later session after `/session/end`, matching version 1 on CRLF bytes.
- Own cases: later-session match with call `lasts` and a matching version line stores the later-session diagnosis; a bad sha, a bad call, or missing evidence is refused.

**Leftover gray.** The agent's call is stored beside `found` and is not reconciled with it. Own cases: call `lasts` still stores when the match is the same session as the save, and when the sha matches no saved version (`found.session` is "no match"). The evidence is reported; an inconsistent call is not refused.

## II.B.1 Set file naming convention: Level 3

**Why.** Creating a skill requires `name`, `filename`, `naming` (the agent's convention, in their words), and a format (`routes.ts` 133-145). `filenameMisses` (`naming.ts` 7-14) holds the filename to three things: it contains the skill's name as a slug, its extension fits the format, and no other voice skill under the key already has that filename (compared case-insensitively). A suggestion is offered, and the agent's own convention is welcome if those holds are met (`NAMING_SUGGESTION`, `invites.ts` 41). The filename stays on the skill across saves (`routes.ts` 233). A rename (`routes.ts` 275-292) is a separate act with a why; it keeps the skill id and every version, writes a rename row, and lists notices that still point to the old path. That is L3: the agent designs a convention, the workshop holds it to a consistent check that supports lookup by name and uniqueness, and file identity is preserved across revisions unless the agent renames it on purpose. L4 would unify naming with storage and discovery as the collection evolves, beyond uniqueness under one key and a suggested `voice-<name>/SKILL.md` shape.

**Where in the code.**
- `app/src/voice/naming.ts` 1-15.
- `app/src/voice/routes.ts` 124-152, 233, 275-292.
- `app/migrations/0012_voice_skills.sql` 7-8, 71-78: `filename`, `naming`, `voice_skill_renames`.
- test:voice "the filename check..." (lines 213-218).
- Walkthrough "II.B.1 (stand-in)" (line 1200) and "(p)" (line 1278).
- Own cases: `voice-plain-landing/SKILL.md` is clean; `notes.md`, a wrong extension, a case-insensitive duplicate, `SKILL.md` alone, and camelCase `PlainLanding.md` (the slug does not hold `plain-landing`) are named.

**Leftover gray.** The free-text `naming` field is not checked against the filename the agent actually sends, only that it is present. A convention can say one shape and a valid filename can be another, as long as the three holds pass.

## II.B.2 Choose file format: Level 3

**Why.** `format` takes `md`, `txt`, or `json` (`render.ts` 5-7). `formatNoteMisses` (`routes.ts` 68-78) requires two or more candidates, each with `format`, `human_reading`, `agent_loading`, and `revision`; `choice` must name the format being saved; and `tradeoffs` must explain what the chosen format gives and gives up. The same parts render in every format: moves with examples, steer-away lines, and What changed / history (`render.ts` 38-79). There is no later route to change the format, so the choice stays with the skill. That is L3: candidate formats are evaluated against human readability, agent loading, and revision, the choice is justified, and the format stays consistent with that use. L4 would be a designed format convention that shows how one structure serves moves, examples, and change notes without extra complexity. The three built-in formats already share one body; the agent does not design that convention, they pick among the three and write a note.

**Where in the code.**
- `app/src/voice/render.ts` 5-7, 38-79.
- `app/src/voice/routes.ts` 68-78, 136-144, 254-262: format_note at create; `GET /file` can render any of the three, defaulting to the chosen format.
- Walkthrough "II.B.2 (stand-in)" (line 1202): a missing note is refused; a stored note holds two candidates.
- Own cases: md has front matter and a version line; txt has no front matter and uppercase headings; json carries `version_line` and `history`; bytes are stable; examples and What changed are in each.

**Leftover gray.** `human_reading`, `agent_loading`, `revision`, and `tradeoffs` are accepted as any non-empty string. The workshop does not read them for substance.

## II.B.3 Add revision metadata: Level 3

**Why.** Every saved file is labeled `Version ${version}, revised ${revised_on}.` (`versionLine`, `render.ts` 16). In Markdown that line is in the front matter (`version`, `revised`) and again as the first line of the body (70-78). Plain text starts with the name and that line. JSON carries `version`, `revised`, and `version_line`. `revised_on` is the save's date (`routes.ts` 223), and the version number advances in sequence. What changed lists each version, with why, kind, sources, and what stayed intact (20-35, 63). A check reading compares the copy's version line to the saved line (`readings.ts` 110-118). `GET /file?version=1` keeps version 1 readable beside later versions under the same filename (`routes.ts` 254-262). Humans also get the labels in `/read` (`routes.ts` 86-102, 302-304). That is L3: the date and version describe the saved file, they are clearly labeled, and both the agent (check, file headers) and humans (the file itself) can read them. L4 would be a designed metadata convention whose job is to stay clear across many updates without mixing metadata into the voice guidance. The front matter and the first line already sit apart from the moves; the convention is the workshop's, not one the agent designs.

**Where in the code.**
- `app/src/voice/render.ts` 16, 20-35, 42, 70-78.
- `app/src/voice/readings.ts` 110-118.
- `app/src/voice/routes.ts` 223, 246, 254-262; file headers `x-voice-skill-version` and `x-voice-skill-sha256`.
- test:voice "render: the same parts render to the same bytes..." (lines 138-148).
- Walkthrough "II.B.3" (line 1249), "II.A.3 and II.B.3 (stand-in) (o)" (line 1285), and "II.B.3 and III.C.1 (z)" (line 1335).
- Own cases: version 2 updates the front matter and the first line, keeps version 1 in What changed, and records why, kind, and what stayed intact.

**Leftover gray.** A check whose version line differs from the saved line still stores; `found.version_line` reports the difference and does not refuse the reading (own case A3, and test:voice line 192). `revised_on` is the workshop clock's UTC date (`now().slice(0, 10)`), not a date the agent supplies or that is checked against the file in any other way.

## Observations and notes

- The workshop cannot see the agent's folders or copies (`CANNOT_SEE`). For II.A it stores the agent's report and checks what it can (hashes and sessions). That is by design, and it is why a temporary home or an inconsistent `call` can still be stored.
- Creating a skill leaves `folder` null until a home reading. Skills with no folder are not counted in `foldersLine`.
- I did not name a next case below L3 for any of these six. The leftover edges above are gray at L3, not a clear miss of the ship line.

## Checks (from the clone's `app/`, in the order the scope names)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 23 of 23 pass |
| `npm run walkthrough` | **323 of 323 checks passed**, including the II.A.1, II.A.2, II.A.3, II.B.1, II.B.2, and II.B.3 stand-in lines. Run against a Worker started with `--local --persist-to C:\Users\hellz\AppData\Local\Temp\vw-de-state1 --port 8777` and `VW_URL=http://127.0.0.1:8777`. The clone has no `.dev.vars` (none was read or written); the Worker was started with the local-dev values from `app/.dev.vars.example` (`OPEN_KEYS=true`, `HUMAN_AUTH_MODE=local-dev`, `ACCESS_MODE=local-dev`, `ADMIN_EMAIL=emily@example.com`). The walkthrough finished at 9:16 PM CT (America/Chicago). The Worker was stopped after the run. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. |

After the checks I ran `git checkout -- app/package-lock.json` from the clone root.

My own cases are in `locate/02-02-DE-locator1-cases.mjs`, and their output is in `locate/02-02-DE-locator1-cases.out.txt`. The script was run from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone at `./vw-de-loc1/app/src/voice/` (readings, naming, render) read-only. It writes nothing under `app\`.

## Line ranges from the Chair

None needed. Every named file was read in full at `4f0cca4` in the clone. No read was truncated in a way that left lines unread.

## Housekeeping

- The checks ran in order from the clone's `app/`. The walkthrough used a fresh state folder outside the repo. I stopped the wrangler / workerd tree I started on port 8777. No process I started is still running.
- The clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status` at `4f0cca4` was "nothing to commit, working tree clean".
- The Desktop repo, including its `app\`, was not read and not edited.
- Case scripts stayed outside `app\`.
- Keys, tokens, `.dev.vars`, and the Quilt locator key were not read from disk or printed, and they appear nowhere in this report or the case files.
