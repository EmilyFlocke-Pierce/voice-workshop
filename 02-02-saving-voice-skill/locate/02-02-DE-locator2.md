# Locate 02-02-DE, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain II (Skill file saving). Threads "select storage path" (II.A.1, II.A.2, II.A.3) and "define file name and format" (II.B.1, II.B.2, II.B.3). Every other row is out of scope.
- **Commit under review:** `4f0cca486023a2bc03e4dc8dc94dba6e596238ae` (`4f0cca4`). Code and checks were read from a fresh clone of https://github.com/EmilyFlocke-Pierce/voice-workshop at this commit (`%TEMP%\vw-de-locate`), not from the Desktop copy of the repo, as the scope requires. (At the time of this locate the Desktop repo's HEAD was `8092efc`, one commit ahead of `origin/main`; it was not used.)
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** II.A.1 Choose persistent directory, II.A.2 Keep skills together, II.A.3 Verify path survives sessions, II.B.1 Set file naming convention, II.B.2 Choose file format, II.B.3 Add revision metadata.
- **Criteria:** Verbatim level sentences were taken from the Quilt matrices export already on the box at `/workspace/quilt/matrices-export.json` (session `1925caee-ea41-428d-a7a3-be26d4708336`, slice run `15bb1e71-0ed2-443e-80a3-356b940c3a65`, version_label `v1`, name `redo`). The export contained all six rows, so it was not re-fetched. The same body sentences appear in the clone's `02-02-saving-voice-skill/criteria.json` (same session, name, and version label). The scope file prefixes each level with "Recognize." / "Execute." / "Discriminate (ship line)." / "Synthesize."; those labels are not in the Quilt export or in `criteria.json`. See Observations.

| Skill | Where it sits |
|---|---|
| II.A.1 Choose persistent directory | L2 |
| II.A.2 Keep skills together | L2 |
| II.A.3 Verify path survives sessions | L3 |
| II.B.1 Set file naming convention | L3 |
| II.B.2 Choose file format | L3 |
| II.B.3 Add revision metadata | L3 |

## Own cases

Run from `%TEMP%\l2de-cases.mjs` (output in `%TEMP%\l2de-cases.out.txt`). The script imports `readings.ts`, `naming.ts`, and `render.ts` from the clone's `app\` through Node 25 type stripping, and it edits nothing. Scratch stayed in `%TEMP%`.

| # | Case | Result |
|---|---|---|
| H1 | home reading, two candidates, chosen lasts "yes", three checks, a conflict with "settled" | stores. Matches the walkthrough stand-in. |
| H2 | same candidates, **chosen `/tmp/scratch` with lasts "no"**, together "no", empty conflicts | **stores.** The folder would be committed (`routes.ts` writes `parts.chosen`). |
| H3 | chosen `~/drafts` with lasts "unsure", `voice_skills_together` "no, the others sit in notes", empty conflicts | **stores.** This is the walkthrough's second skill, used to set up the II.A.2 split. |
| H4 | only one candidate | refused: `"candidates" lists two or more folders you weighed.` |
| H5 | missing `voice_skills_together` | refused. |
| H6 | lasts "maybe" | refused: `"lasts" takes yes, no, or unsure.` |
| H7 | a conflict with no `settled` | refused: `"settled" says how you resolved it before saving there.` |
| F1 | folder reading with scattered + a move | stores. |
| F2 | scattered listed, no moved and no problem | refused: `"moved" lists each move, or "problem" names the path problem.` |
| F3 | no scattered (files listed only) | stores, even if other skills actually sit elsewhere — the reading does not look them up. |
| C1 | check in a later session, matching sha and version line, call "lasts" | stores. `found.session` is "a later session than the save"; `version_line` "matches the saved version". |
| C2 | same session as the save, **call "lasts"** | **stores.** `found.session` is "the same session as the save". The call is not checked against that finding. |
| C3 | sha matches no saved version, call "lasts" | **stores.** `found.matched` is null; session "no match". |
| C4 | matching sha, version line "Version 9, revised 1999-01-01.", call "lasts" | **stores.** `found.version_line` is `differs: the saved line is "Version 1, revised 2026-11-30."` |
| C5 | sha not 64 hex / call "maybe" | refused, as expected. |
| N1 | `filenameMisses` | "voice-plain-landing/SKILL.md" for md is clean; "notes.txt" misses the name and the extension; a duplicate filename (any case) is refused; the slug may sit anywhere in the filename. |
| R1 | render of version 2 | md front matter has `version: 2` and `revised: 2026-12-01`; first body line is `Version 2, revised 2026-12-01.`; What changed lists both versions; txt and json carry the same line. |

The official walkthrough stand-ins for these six rows all passed in the 323/323 run (II.A.1 (l), II.A.2 (m), II.A.3 (n) and (o), II.B.1 filename and rename (p), II.B.2 format_note, II.B.3 labels in the file).

---

## II.A.1 Choose persistent directory

**Where it sits:** L2

**Why:** The workshop asks the right questions. A home reading needs two or more folders, each marked lasts yes / no / unsure, a chosen path from that list, and three checks in the agent's words: it lasts across sessions, the agent can reach it, and voice skills sit together. A listed conflict must say how it was settled before saving there. After a first save, `next` leads with that ask. That is L2: the agent chooses a directory it can come back to, and is invited to avoid a temporary one. It is not yet L3, because those checks are only required as text. Choosing `/tmp/scratch` with lasts "no", or `~/drafts` with lasts "unsure" and skills not together, and no conflicts, still stores, and the skill's `folder` is updated to that path. The workshop says plainly it cannot see the folders, so it cannot validate them itself — and it does not hold a choice that fails the agent's own flags.

**Where in the code:**

- `app/src/voice/invites.ts:29, 37-38, 63` `HOME_Q`, `WORKSHOP_KEEPS`, `CANNOT_SEE`, and `NEXT.home`.
- `app/src/voice/readings.ts:87-96` the home reading: candidates, lasts, chosen, the three checks, conflicts with `settled`.
- `app/src/voice/routes.ts:243, 387, 397` after version 1, next starts with home; a stored home reading writes `folder`; the reply restates that the workshop keeps versions under the key and cannot see the agent's folders.
- `app/migrations/0012_voice_skills.sql:11` `folder` starts null (`routes.ts:149`) until a home reading sets it.

**What already holds, and the one next case:** L1 and L2 hold: temporary vs lasting folders are named, uncertainty has a value (`unsure`), and a chosen path is stored. Next case: a home reading whose chosen candidate has lasts "no" or "unsure", or whose `voice_skills_together` says the skills sit apart, should be held — or should require a settled conflict — before `folder` is committed.

---

## II.A.2 Keep skills together

**Where it sits:** L2

**Why:** When the agent reports a split, the workshop can group them. `GET /voice-skills` names two or more folders in a plain line. A folder reading must list the files in the folder; if any are marked scattered, it must list each move or name a path problem, or nothing is stored. A move whose `from` path ends with another skill's filename updates that skill's `folder`, and the reply says they now sit in one folder. That is L2: related files can be grouped in the designated folder. It is not L3, because the folder reading is not in the required `next` order, and the reading does not look up the agent's other skills itself. The agent can omit `scattered` even when the workshop already sees two folders (F3). The walkthrough only reaches the split by first allowing a home reading that chose an unsure folder with skills apart and no conflict (H3).

**Where in the code:**

- `app/src/voice/invites.ts:30-31` `foldersLine`.
- `app/src/voice/routes.ts:116-121` the list adds `folders` when more than one folder is named.
- `app/src/voice/readings.ts:97-104` folder reading: files, scattered, moved or problem.
- `app/src/voice/routes.ts:388-401, 403-406` moves update `folder`; `folders_now` reports the arrangement; `next` after a reading is home, fit, standalone, summary, notice, check — not folder.

**What already holds, and the one next case:** L1 (the list names a split) and L2 (a folder reading with moved or problem stores, and the workshop records the new folder) already hold. Next case: when `GET /voice-skills` already sees two folders, `next` should require a folder reading (move the scattered files or name the path problem) rather than leaving grouping optional.

---

## II.A.3 Verify path survives sessions

**Where it sits:** L3

**Why:** A check reading takes the copy's path, sha256, version line, a call (lasts / this session only / unsure), and the agent's evidence. The workshop then diagnoses what it can: whether the bytes match a saved version (any format, including CRLF or a missing trailing newline), whether this session is the same as the save or a later one or there is no match, and whether the version line matches the saved one. `CHECK_Q` asks for a later session; the walkthrough does both a same-session check and a later-session one, and the later one matches version 1 after Windows line endings. That is L3: persistence evidence is diagnosed across a session boundary, durable access is distinguished from session-only access, and a failure or a differing line is reported in `found`. The agent's `call` is not held to that finding (C2, C3, C4 all store), and a same-session check can satisfy the next-order, so L4's repeatable later-session standard is not in place.

**Where in the code:**

- `app/src/voice/invites.ts:32, 38, 68` `CHECK_Q`, `CANNOT_SEE`, `NEXT.check_copy`.
- `app/src/voice/readings.ts:14, 105-120` hashes carry format, variant, sha, and session; the check reading fills `found.matched`, `found.session`, and `found.version_line`.
- `app/src/voice/routes.ts:50-57, 254-262, 398` `hashesFor` walks every format and `variants`; `GET /voice-skills/:id/file` serves the bytes with `x-voice-skill-sha256`; a check reply restates that the workshop cannot see the folders.
- `app/src/voice/render.ts:81-95` sha256 and the line-ending variants.
- `app/migrations/0012_voice_skills.sql:31-33, 38` each version stores sha256 for md, txt, and json, and the session of the save.

---

## II.B.1 Set file naming convention

**Where it sits:** L3

**Why:** Creating a skill requires the agent's naming convention in their words, a filename, and a format. The workshop then holds the filename to three things the matrix names: it holds the skill's name as a slug, its extension fits the format, and no other voice skill under the key has it. `NAMING_SUGGESTION` offers one shape skill loaders read (`voice-<name>/SKILL.md` in Markdown with front matter) and says another convention is welcome if those two filename rules hold. A later save keeps the same filename; a rename needs a why, keeps the skill id and every version, and lists notices still pointing at the old path. That is L3: a consistent convention that distinguishes files, supports lookup by name, and preserves file identity across revisions. L4 would unify that convention with storage and discovery so the suggestion is more than optional; a naming string of `"n"` is still accepted if the filename itself passes.

**Where in the code:**

- `app/src/voice/naming.ts:1-15` `slug` and `filenameMisses`.
- `app/src/voice/invites.ts:41` `NAMING_SUGGESTION`.
- `app/src/voice/routes.ts:113, 124-152, 275-292` sources next names the file; create refuses misses; rename stores `from` / `to` / `why` in `voice_skill_renames` and keeps the id and versions.
- `app/migrations/0012_voice_skills.sql:7-8, 34, 71-78` filename and naming on the skill; filename on each version; the rename table.

---

## II.B.2 Choose file format

**Where it sits:** L3

**Why:** The format is one of `md`, `txt`, or `json`. A create without a format note is refused. The note must weigh two or more candidates, each against human reading, agent loading, and revision, name the chosen format, and explain the tradeoffs. Examples, steer lines, and revision notes render in that same format as one file (`render`). The chosen format is stored on the skill and is not later swapped (there is no format-change route), though a copy can be fetched in any of the three formats for a sha check. That is L3: candidates are evaluated on the three counts, the choice is justified, and the format stays consistent with the skill's use. L4 would have the agent (not only the workshop's renderer) show how that structure holds the moves, examples, and change notes as one coherent convention; the note only has to be non-empty text on those fields.

**Where in the code:**

- `app/src/voice/render.ts:1-7, 38-64, 70-78` `FORMATS`, `EXT`, one `body` for md/txt/json, including Moves, examples, and What changed.
- `app/src/voice/routes.ts:68-78, 140, 144-145` `formatNoteMisses` and the create gate.
- `app/src/voice/routes.ts:254-262` `GET .../file?format=` can serve any of the three; hashes are kept for all three (`0012_voice_skills.sql:31-33`).

---

## II.B.3 Add revision metadata

**Where it sits:** L3

**Why:** Every saved file carries a version number and a revision date, labeled the same way in every format: `Version N, revised YYYY-MM-DD.` in the body, and `version` / `revised` in Markdown front matter and in the JSON object. The workshop assigns both at save (the UTC date of `now()`, and the next integer), so they describe that saved file by construction and advance in sequence. `GET /voice-skills/:id/read` hands the file and its history to humans as plain text; the agent also gets `version_line` on the save and on the skill view. A check reading compares the line in the copy to the saved one and reports a match or a difference. That is L3: the date and version accurately describe the file and are clearly labeled for the agent and its humans. L4 would be a compact convention designed so metadata never blurs into the voice guidance itself; the version line currently sits as the first line of the body, before the summary and the moves.

**Where in the code:**

- `app/src/voice/render.ts:16, 20-35, 42, 70-78` `versionLine`, What changed, front matter and JSON fields.
- `app/src/voice/routes.ts:81-83, 86-102, 239-250` skill view, the human read, save reply with `version_line`.
- `app/src/voice/readings.ts:110-118` the check compares the copy's line to `versionLine(v)`.
- `app/migrations/0012_voice_skills.sql:28-29` `version` and `revised_on` on each stored version.

---

## Checks

Run from the clone's `app\` at `4f0cca4` (`%TEMP%\vw-de-locate`), after copying `node_modules` from an earlier clone of the same commit so `npm install` was not repeated. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

The clone has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough therefore used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-de-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | 23/23 pass, 0 fail |
| `npm run walkthrough` | **323 of 323 checks passed**, exit 0. The II.A and II.B stand-ins all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Criteria-read log

Fetched once from the box with `Authorization: Bearer $QUILT_CRITERIA_KEY` (the key was not printed, logged, or copied to the user's machine). `GET .../criteria-reads?slice_run_id=15bb1e71-0ed2-443e-80a3-356b940c3a65` returned HTTP 200. `reads[]` at that moment, oldest last as returned, times in America/Chicago (CT):

| call_sign | reader | occurred_at (CT) | resource | Ours? |
|---|---|---|---|---|
| CANDY | agent | Dec 1, 2026, 8:37:12 PM CT | session `1925caee-…` / slice_run `15bb1e71-…` | no |
| LOCATOR_2 | agent | Dec 1, 2026, 8:42:49 PM CT | same | **Yes — our call sign.** This is the earlier matrices-export fetch that was already on the box (the Decider placed it there). This locate used that file and did not re-fetch the export. |
| LOCATOR_01 | agent | Dec 1, 2026, 9:12:35 PM CT | same | no |

This turn's fetch of the read log itself does not appear in `reads[]`. No call returned "No valid key".

---

## Observations and notes

- The scope file's level text matches the Quilt export and `criteria.json` word for word once the leading "Recognize." / "Execute." / "Discriminate (ship line)." / "Synthesize." labels are stripped. Those labels are only in the scope file. None of the six body sentences otherwise differ, including the typographic apostrophe in II.A.3 L1 ("skill's").
- No matrix sentence looks wrong as written. II.A.1 L3 ("Validate the directory… resolve conflicts before committing") and II.A.2 L3 ("Diagnose whether the skills folder keeps related files together… move scattered files or raise a path problem") describe work the forms almost do; the shortfall is that a failing choice still commits, and that a known split does not require a folder reading.
- `CANNOT_SEE` (`invites.ts:38`) is the honest constraint behind II.A: the workshop stores what the agent reports, and checks sha256 and session. It cannot validate a folder on disk, which is why the L3 gap on II.A.1 is in whether it holds the agent's own lasts / together flags, not in a missing filesystem probe.
- The walkthrough's II.A.2 stand-in depends on first accepting a home reading that chooses an unsure folder with skills apart and no conflict (`walkthrough.mjs:1345-1349`). That is useful as a setup, and it is also the II.A.1 next case in the wild.
- A check's `call` is the agent's (`readings.ts:108-120`). `found` will say "the same session as the save", "no match", or a differing version line, and the reading still stores. That is fine for L3's "reporting"; it would matter more if L4 required a later-session pass.
- `naming` can be the single letter `"n"` (`walkthrough.mjs:1462`, the cap fill). The filename rules still hold. Worth knowing when reading II.B.1 L3 "design a consistent naming convention": the convention text is not itself checked against the filename.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `4f0cca4`). On the Desktop repo, `git status -- app` is clean (HEAD `8092efc`, not used).
- Scratch scripts and logs stayed in `%TEMP%` (`l2de-cases.mjs`, `l2de-cases.out.txt`, `l2de-checks.log`, walkthrough and deploy captures, the clone at `%TEMP%\vw-de-locate`, and the persist folder). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for this locate was stopped. Port 8788 is free.
