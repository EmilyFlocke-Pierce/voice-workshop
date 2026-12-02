# Locate 02-02-F, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain II (Skill file saving), thread "make file findable for humans". Skills in scope: II.C.1 tell the humans where the file is, II.C.2 open the file with a plain summary of the voice, II.C.3 point to it from where the humans already look. Every other row is out of scope.
- **Commit under review:** `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b`). Code and checks were read from a clone of the local repo at that commit (`%TEMP%\vw-iia-reloc`), not from the Desktop copy of the repo, as the scope requires.
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** II.C.1, II.C.2, II.C.3. Level sentences were taken from the scope file, verbatim. They match the clone's `02-02-saving-voice-skill/criteria.json` word for word, including typographic apostrophes. This scope does not point to the Quilt API, so the export was not fetched and there is no read-log summary for this locate.
- **Earlier locates:** none for this thread. First locate of II.C.

| Skill | Where it sits |
|---|---|
| II.C.1 tell the humans where the file is | L3 |
| II.C.2 open the file with a plain summary of the voice | L1 |
| II.C.3 point to it from where the humans already look | L3 |

## Own cases

Run from `%TEMP%\l2f-cases.mjs` (output in `%TEMP%\l2f-cases.out.txt`). The script imports `content.ts`, `check.ts`, `save.ts`, `readings.ts`, `render.ts`, and `invites.ts` from the clone's `app\` through Node 25 type stripping, and it edits nothing. Scratch stayed in `%TEMP%`.

### II.C.2 summary

| # | Case | Result |
|---|---|---|
| clean summary | a plain summary, no shorthand, no habit wording | check `next` is save; `summary.shorthand` and `habit_wording` are empty; version 1 saves. |
| empty summary | `summary` is `""` | still saves as version 1. `next` is save. Standalone parts are present. The rendered file's front matter falls back to `description: "The voice plain landing."` and the body has no summary after the version line. |
| shorthand in summary | "A voice from my look back: a short landing." | check names `look back` in `summary.shorthand` and in `shorthand` (`where: "summary"`). `next` is `shorthandAsk`: say each word plainly in the file. **Version 1 still saves.** |
| habit wording in summary | summary holds "There is a crack in the cup." | `summary.habit_wording` names the habit quotes. `next` is still save. Version 1 still saves. |
| summary names no chosen move | "A warm and musical voice." | no flag, `next` is save. |
| summary reading, traces | a phrase in the summary, traced to a real move | stores. |
| phrase not in the summary | "a voice from my look back" | refused. |
| empty traces | `traces: []` | refused: traces take each phrase of the summary. |
| leftover phrase, no unchosen | traces cover one phrase only | **stores.** Untraced leftover phrases are not required. |
| unchosen missing why | refused. |

### II.C.1 and II.C.3 notice

| # | Case | Result |
|---|---|---|
| happy, names the filename | place, link, path in the text, six or more words beside it, `opens: true`, `checked_how` | stores. `found.names_path` is true; `points_to` is the filename. |
| folder + basename, not the full filename | text names `~/notes/skills` and `SKILL.md` separately | stores, `names_path` true, when a folder is on file. |
| no folder on file, same split path | folder in context is null | refused: the notice must name the filename itself. |
| no path in the text | refused. |
| fewer than six words beside the path | "File: voice-plain-landing/SKILL.md. Hi." | refused: the notice must say briefly what the skill holds, beside the path. |
| `opens: false`, otherwise complete | **stores.** The field is required as a boolean, not required to be true. |
| `opens` omitted | refused. |
| `place` empty | refused: place is where the humans already look. |
| `checked_how` empty | refused. |

---

## II.C.1 tell the humans where the file is

**Where it sits:** L3

**Why:** The notice draft names the folder and filename when a home folder is set (`folder/filename`, or the filename alone if it is not), and it says how to open the file for the chosen format ("plain Markdown; it opens in any text editor"). The stored notice must name that path (the filename, or the folder plus the basename) and record `checked_how`. That is the navigation a human needs to reach and open the file. Access details (where the folder actually is, what access a human needs) are invited in the draft — "Add what your humans need to reach it on their own" — but they are not a required field, and `opens: false` still stores. L4 would keep the human-facing notice current whenever the file moves; after a rename, stale notices are listed and next asks for an update, but the update is not required before other work, and the old notice stays on file.

**Where in the code:**

- `app/src/voice/routes.ts:303-307` `GET /notice` builds `draft` from folder + filename and the format's how-to-open line, plus `access`, and lists `pointing_to_old_path`.
- `app/src/voice/routes.ts:283-300` a rename lists `notices_to_update` and, if any remain, next asks to update the notice; it does not rewrite it.
- `app/src/voice/readings.ts:150-159` the notice reading: path rule, six words beside the path, `opens` as a boolean, `place`, `link`, `checked_how`.
- `app/src/voice/invites.ts:39, 72` `NOTICE_Q` and `NEXT.notice`.
- Walkthrough: `app/scripts/walkthrough.mjs:1272-1278` (draft names folder, filename, how to open, and asks for access; a notice with no path is refused; a rename lists the stale notice).

**What already holds, past L3:** L4 is invited, not required. Leftover gray beside L3: `opens: false` still stores a complete notice; folder access is a prompt, not a field; a typo-free notice update is not forced after a rename.

---

## II.C.2 open the file with a plain summary of the voice

**Where it sits:** L1

**Why:** When a summary is written, it sits at the start of the file (after the version line in the body, and as the Markdown front-matter description). Workshop shorthand in it is named, with where it sits, and it holds next (`shorthandAsk`: say each word plainly in the file). That is L1's plain summary at the start, without relying on shorthand — as an invitation. It is not yet a requirement: an empty summary still saves as version 1; shorthand in the summary does not hold the save; a summary that names no chosen move, and habit wording inside the summary, both go through with `next` still pointing at save. The optional summary reading, invited after save, traces phrases to moves, but it does not have to cover every phrase, and it does not ask when to use the voice. L2's standalone summary that names the chosen moves and when to use them is not checked.

**Where in the code:**

- `app/src/voice/render.ts:42-44, 77-78` body starts with the version line, then the summary if it is non-empty; empty summary falls back to `The voice ${name}.` in front matter.
- `app/src/voice/content.ts:18, 28, 71` `summary` may be an empty string.
- `app/src/voice/shorthand.ts:1-16` and `app/src/voice/check.ts:154-156, 340-342, 367` shorthand is collected from the summary; `habit_wording` is reported; only shorthand holds next, and `planSave` does not gate on either.
- `app/src/voice/readings.ts:139-149` the summary reading: traces must appear in the summary and name real moves; `unchosen.why` is required when unchosen is sent; leftover untraced phrases are allowed.
- `app/src/voice/invites.ts:38, 71` `SUMMARY_Q` / `NEXT.summary`, invited after version 1 (`routes.ts:251`).
- Walkthrough: `1223, 1269-1271`. Official test: `app/test/voice.test.ts:125-135, 327-340`.

**What already holds, and the one next case:** What already holds: placement at the start of the file when a summary is present; shorthand named, and held in next; a phrase that is not in the summary is refused in the later reading. Next case: a missing summary, or one that does not name the chosen voice moves and when to use them, should be named in the check and should hold the save — the way shorthand in the summary already holds next.

---

## II.C.3 point to it from where the humans already look

**Where it sits:** L3

**Why:** A notice has to name the place the humans already look, carry a link, name the path to the file, and say briefly what the skill holds (six or more words beside the path). `opens` and `checked_how` record that the agent followed the link. A vague notice with no path is refused. That is L3: a published notice in the established place, pointing at the file and saying what it contains. Leftover gray: `opens: false` still stores, so a pointer that did not open can sit as a published notice. L4's durable path — keep the pointer current, avoid competing routes — is only invited: after a rename, stale notices are listed and next asks for an update; they are not rewritten, and more than one notice may sit at once.

**Where in the code:**

- `app/src/voice/readings.ts:150-159` place, link, path, six-word rule, `opens`, `checked_how`; `found.points_to`.
- `app/src/voice/invites.ts:39` `NOTICE_Q`: "Where do your humans already look for your work?"
- `app/src/voice/routes.ts:94-110, 310-312` `GET /read` lists notices and, when `points_to` is no longer the current filename, adds "the file is now …".
- `app/src/voice/routes.ts:283-300, 306-307` stale notices after rename, and on the notice draft.
- Walkthrough: `1274-1278`. Official test: `app/test/voice.test.ts:195-196`.

**What already holds, past L3:** L4 is not required. Leftover gray beside L3: a complete notice with `opens: false` stores; multiple notices are allowed; a stale pointer is flagged, not removed or held.

---

## Checks

Run once from the clone's `app\` at `1a4c98b` (`%TEMP%\vw-iia-reloc`), to serve this locate and the G and HI locates together — all three scopes list the same four commands. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

The clone has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-fghi-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | **25/25** pass, 0 fail |
| `npm run walkthrough` | **325 of 325** checks passed, exit 0. The II.C.1, II.C.2, and II.C.3 stand-ins all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Observations and notes

- This scope names only II.C.1, II.C.2, and II.C.3. No other row was located here.
- The scope's level sentences match `criteria.json` word for word. The scope does not send locators to the Quilt API.
- No matrix sentence looks wrong as written. II.C.2 L1–L3 describe work the file format and the optional summary reading almost do; the shortfall is that a summary is not required, and shorthand in it holds next but not the save.
- `planSave` (`save.ts`) has no shorthand gate and no summary gate. `habit_wording` is reported on the check and never enters `next`. Worth knowing when reading II.C.2 L3 "validate the summary against the chosen repeats and the habits marked for avoidance."
- The walkthrough's vague-notice stand-in (`walkthrough.mjs:1275-1276`) is refused because it names no path, not because `opens` is false. A typo-free notice with `opens: false` is a different case, and it stores.
- `CANNOT_SEE` (`invites.ts:43`) still holds: the workshop cannot see the agent's disk or a human's folder access. The L3 work it can do is the path in the draft and in the notice, the how-to-open line, and `checked_how`.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `1a4c98b`).
- Scratch scripts and logs stayed in `%TEMP%` (`l2f-cases.mjs`, `l2f-cases.out.txt`, typecheck / test / walkthrough / deploy captures, the shared clone at `%TEMP%\vw-iia-reloc`, and the persist folder `%TEMP%\vw-fghi-d1`). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for these checks was stopped. Port 8788 is free.
