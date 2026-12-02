# Locate 02-02-IIA relocate: Locator 1

Slice 02-02 Saving voice skill. Domain II (Skill file saving), thread select storage path. This relocate covers two skills only: II.A.1 and II.A.2. Every other row, including II.A.3 and the F / G / HI scopes, is out of scope.

Code was read and the checks were run in a clone of `https://github.com/EmilyFlocke-Pierce/voice-workshop` at detached `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b 02-02 II.A lift after CANDY's DE locate`). The clone lived at `C:\Users\hellz\AppData\Local\Temp\vw-iia-relocate`. The Desktop copy of the repo was not read or edited.

Earlier locate for these skills: `02-02-DE-locator1.md` at `4f0cca4`. I sat both II.A.1 and II.A.2 at L3, with leftover edges: a home could still commit `lasts: no` or `unsure` with no conflict; `together` was not required; two folders on file did not force a folder reading or a problem if nothing was listed as scattered.

The scope did not point at the Quilt export, so the locator key was not used. Criteria below are copied from the scope; they match `02-02-saving-voice-skill/criteria.json` at `1a4c98b` verbatim (the scope only adds the `L1:` / `L2:` / `L3:` / `L4:` labels).

## Criteria (verbatim)

### II.A.1 Choose persistent directory
- L1: Identify which available directories appear persistent and which may disappear between sessions, and flag uncertainty about a candidate location.
- L2: Choose a directory the agent can access again in later sessions, avoiding locations known to be temporary.
- L3: Validate the directory against session persistence, agent access, and the need to keep voice skills together; resolve conflicts before committing to the location.
- L4: Architect a storage approach around continuity across sessions, so the directory remains a dependable home for voice skills as access needs or storage constraints change.

### II.A.2 Keep skills together
- L1: Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- L2: Group related voice skill files in the designated skills folder, following its existing organization.
- L3: Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- L4: Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

## Summary

| Skill | Level | One line |
|---|---|---|
| II.A.1 Choose persistent directory | 3 | A home reading now requires `together` (yes / no / first). A chosen `lasts` of no or unsure, `together: no`, or another skill already on file in a different folder holds the reading (400, folder unset) until a conflict is named and settled. `found.settled_against` keeps the reasons. Stays L3; the floor is tighter. |
| II.A.2 Keep skills together | 3 | While two folders sit on file, `next` leads with the folder ask until a folder reading follows the latest home reading. A folder reading with two folders on file must list what sits apart (with moved or problem) or give a problem. Stays L3; the floor is tighter. |

I name no L4. Neither skill matches its own level_4 sentence.

## II.A.1 Choose persistent directory: Level 3

**Why.** A home reading still weighs two or more folders with `lasts` yes / no / unsure, requires the three checks (sessions, access, skills together), and will not store a named conflict without `settled` (`readings.ts` 90-100). The lift adds a required `together` field of yes, no, or first (`TOGETHER_ASK`, `invites.ts` 36; `readings.ts` 99-100). A choice that lasts no or unsure, that leaves the skills apart (`together === "no"`), or that sits away from a skill already on file in a different folder, is collected as `holds` (101-107). If any hold is open and `conflicts` is empty, the reading is refused with `homeHoldAsk` (108; `invites.ts` 33): 400, nothing stored, the skill's folder stays unset. A settled conflict commits the chosen path (`routes.ts` 396) and `found.settled_against` keeps the reasons (109). Routes pass the agent's other skills into the reading (`routes.ts` 383-385). That is L3: the directory is validated against persistence, access, and keeping skills together, and what stands against the choice is settled before the location is committed. L4 would need a storage approach that can be redesigned as access or constraints change. Today the home is still a single chosen path.

**Where in the code.**
- `app/src/voice/readings.ts` 21-22, 90-110: `others` on the context; `together`; holds and `settled_against`.
- `app/src/voice/invites.ts` 32-36, 68: `homeHoldAsk`, `TOGETHER_ASK`.
- `app/src/voice/routes.ts` 383-385, 389, 396: others loaded; a failed home does not write `folder`.
- test:voice "II.A.1 lift: a home reading commits a folder only when what stands against it is settled..." (line 524).
- Walkthrough "II.A.1 (stand-in) (l)" (line 1265) and "(l, lift)" (line 1350).

**What moved since DE.** The DE leftover that a home could still commit `lasts: no` or `unsure` with no conflict is gone. Own cases: both now return `homeHoldAsk` and store nothing; a settled conflict commits and names the reason in `settled_against`. `together` is required (missing or invalid is refused). `together: no`, or `together: yes` when another skill sits in a different folder, holds until a conflict is settled. A lasting folder with `together: first` and no other skills, or `together: yes` with the other skill already in the chosen folder, still goes straight through. I stay at L3.

**Leftover gray.**
- A temporary or unsure folder can still be committed if a conflict is named and settled. That is the ship line (resolve before committing), not a miss.
- `together: first` still commits when another skill exists but has no folder yet (own case). The on-file hold only fires when `o.folder` is set and differs from the chosen path. `together: yes` vs `first` is not otherwise checked against how many other skills exist.
- The three check fields are still required as text and are not compared to the `lasts` flags. `lasts: no` is now held on its own, so that gap matters less.

## II.A.2 Keep skills together: Level 3

**Why.** `GET /voice-skills` still names two or more folders with `foldersLine`. The lift adds `folderOpen` (`routes.ts` 34-39): while two folders sit on file, and the latest `home` reading is after the latest `folder` reading, `next` is `folderAsk` (`invites.ts` 34) on `GET /voice-skills`, on `GET /voice-skills/:id`, and on a reading reply after home (129, 176, 415-416). A folder reading still requires `files`, and scattered files still need `moved` or `problem` (`readings.ts` 111-117). With two folders on file and nothing listed as scattered, `problem` is now required (`splitStandsAsk`, 118-121; `invites.ts` 35). A stored move still updates the other skill's folder when `from` ends with that filename (`routes.ts` 397-401). That is L3: a split is diagnosed, `next` asks for a folder reading, and the reading must move what sits apart or say why the folders stand. L4 would need an organizing structure that groups skills by their relationships as the collection grows. Today the only structure is still one shared folder, or a named reason for leaving them apart.

**Where in the code.**
- `app/src/voice/readings.ts` 111-122: folder reading; `folders_on_file`; `splitStandsAsk` when two folders are silent.
- `app/src/voice/routes.ts` 34-39, 129, 176, 397-416: `folderOpen` leads `next` until a folder reading follows the latest home.
- `app/src/voice/invites.ts` 30-35: `foldersLine`, `folderAsk`, `splitStandsAsk`.
- test:voice "II.A.2 lift: with two folders on file, a folder reading names what sits apart or says why the folders stand" (line 552).
- Walkthrough "II.A.2 (stand-in) (m)" (line 1356) and "(m, lift)" (line 1357).

**What moved since DE.** A folder reading that listed files and said nothing about a split used to store. It is now refused with `splitStandsAsk` (own case). A problem alone, or scattered plus a move, still stores. While the split is open, `GET /voice-skills` and a reading's `next` lead with the folder ask; after a stored folder reading, `next` goes on (walkthrough 1357). The DE case of scattered with no move and no problem is still refused. I stay at L3.

**Leftover gray.** A typo in `moved.from` still stores the reading. The route only updates a skill when `from` ends with that skill's filename (`routes.ts` 400-401), so a typo moves nothing and can leave two folders on file. If that folder reading is the one that follows the latest home, `folderOpen` then goes quiet even though the split remains. The workshop still cannot see the agent's disk.

## Observations and notes

- I re-ran the DE II.A.1 and II.A.2 edges (temporary and unsure homes, missing settled, scattered with no move, empty files) and added fresh cases around `together`, on-file skills, a silent split, a problem-only reading, and a typo in `moved.from`. What moved is named above.
- The workshop still cannot see folders (`CANNOT_SEE`). It now holds a home or a silent split on what the agent reported and what it has on file, which is the right stand-in for L3.
- I did not name a next case below L3 for either skill.

## Checks (from the clone's `app/`, in the order the scope names)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 25 of 25 pass |
| `npm run walkthrough` | **325 of 325 checks passed**, including the II.A.1 and II.A.2 stand-in and lift lines. Run against a Worker started with `--local --persist-to C:\Users\hellz\AppData\Local\Temp\vw-iia-state --port 8765` and `VW_URL=http://127.0.0.1:8765`. The clone has no `.dev.vars` (none was read or written); the Worker was started with the local-dev values from `app/.dev.vars.example` (`OPEN_KEYS=true`, `HUMAN_AUTH_MODE=local-dev`, `ACCESS_MODE=local-dev`, `ADMIN_EMAIL=emily@example.com`). The walkthrough finished at 10:48 PM CT (America/Chicago). The Worker was stopped after the run. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. |

`npm install` in the fresh clone reported 3 high severity vulnerabilities. I did not change the lockfile to address them. After the checks I ran `git checkout -- app/package-lock.json` from the clone root.

My own cases are in `locate/02-02-IIA-relocate-locator1-cases.mjs`, and their output is in `locate/02-02-IIA-relocate-locator1-cases.out.txt`. The script was run from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone at `./vw-iia-relocate/app/src/voice/` (readings, invites) read-only. It writes nothing under `app\`.

## Line ranges from the Chair

None needed. Every named file was read in full at `1a4c98b` in the clone. No read was left unread.

## Housekeeping

- The checks ran in order from the clone's `app/`. The walkthrough used a fresh state folder outside the repo. I stopped the wrangler / workerd tree I started on port 8765. No process I started is still running.
- The clone's `app/` is unedited. After restoring `app/package-lock.json`, `git status` at `1a4c98b` was "nothing to commit, working tree clean".
- The Desktop repo, including its `app\`, was not read and not edited.
- Case scripts stayed outside `app\`.
- Keys, tokens, and `.dev.vars` were not read or printed. The Quilt locator key was not used for this relocate (the scope does not point at the export).
