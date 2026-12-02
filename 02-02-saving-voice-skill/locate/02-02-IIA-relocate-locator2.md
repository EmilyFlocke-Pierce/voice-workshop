# Locate 02-02-IIA, relocate, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain II (Skill file saving), thread "select storage path". Skills in scope: II.A.1 Choose persistent directory, II.A.2 Keep skills together. II.A.3 and every other row are out of scope.
- **Commit under review:** `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b`). Parent of this lift is `4f0cca4`. Code and checks were read from a clone of the local repo at that commit (`%TEMP%\vw-iia-reloc`), not from the Desktop copy of the repo, as the scope requires. (The Desktop repo was also at `1a4c98b`; it was used only as the clone source.)
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** II.A.1 Choose persistent directory, II.A.2 Keep skills together. Level sentences were taken from the scope file, verbatim. They match the clone's `02-02-saving-voice-skill/criteria.json` word for word. This scope does not point to the Quilt API, so the export was not fetched and there is no read-log summary for this locate.
- **Earlier locates:** 02-02-DE run 1 at `4f0cca4`. I called II.A.1 L2 and II.A.2 L2. Locator 1 called both L3, and flagged the same II.A.1 leftover gray (a chosen lasts of "no" or "unsure" still stored). Locator 1's leftover gray on II.A.2 was a typo in `moved.from` that stores and moves nothing.

| Skill | Where it sits | Since DE run 1 |
|---|---|---|
| II.A.1 Choose persistent directory | L3 | was L2 |
| II.A.2 Keep skills together | L3 | was L2 |

## Own cases

Run from `%TEMP%\l2iia-cases.mjs` (output in `%TEMP%\l2iia-cases.out.txt`). The script imports `readings.ts` and `invites.ts` from the clone's `app\` through Node 25 type stripping, and it edits nothing. Scratch stayed in `%TEMP%`.

### II.A.1 DE lift cases, retested

| # | Case | Now |
|---|---|---|
| H-clean | together "first", chosen lasts "yes", no conflicts | still stores. `settled_against` is `[]`. |
| H2 | chosen `/tmp/scratch` with lasts "no", no conflicts | **holds.** Nothing is stored. The ask is `homeHoldAsk`: the folder is not committed yet because it is marked "no" for still being there next session; name each conflict and how you settled it, or choose a folder that lasts. |
| H3 | chosen `~/drafts` with lasts "unsure" and together "no", no conflicts | **holds.** Nothing is stored. The ask names both reasons: marked "unsure", and "you say your other voice skills sit elsewhere." |
| together no | lasts "yes", together "no", no conflicts | **holds.** Same ask, reason: skills sit elsewhere. |
| other skill | together "yes", but another skill is on file in `~/drafts` | **holds.** The ask names `voice-short/SKILL.md sits in ~/drafts`. |
| H2 settled | lasts "no", with a named and settled conflict | stores. `found.settled_against` keeps the lasts-"no" reason. |
| H3 settled | unsure + together "no" + another skill in `~/notes/skills`, with a settled conflict | stores. `settled_against` keeps all three reasons. |
| together yes, same folder | another skill already in the chosen folder | stores, no hold. |

### II.A.1 new edges

| # | Case | Result |
|---|---|---|
| missing together / typo | `together` omitted or "maybe" | refused with `TOGETHER_ASK` (yes, no, or first). |
| together "first", others already in the same folder | stores. "first" is not itself a hold when the skills already sit together. |
| together "first", others in a different folder | **held** on the other skill's folder (the together label is not the reason). |
| together "first", other skill's folder is null | stores. A skill with no folder yet is not treated as sitting apart. |
| checks prose vs field | `voice_skills_together` says "no, they sit in drafts", but `together` is "yes" and the other skill is in the same folder | stores. The hold reads `together` and the folders on file, not the check's wording. |
| conflict without `settled` / one candidate | still refused, as at DE. |

### II.A.2 DE lift cases, retested

| # | Case | Now |
|---|---|---|
| leftAlone | two folders on file, files listed, no scattered and no problem | **holds.** Refused with `splitStandsAsk`: list the files that sit apart in "scattered", with "moved" or "problem", or say in "problem" why the folders stand. |
| scattered + move | a move from the other folder into the skills folder | stores. `found.folders_on_file` names both folders as they stood at the reading. |
| scattered, no move, no problem | still refused (the older gate). |
| problem alone | "why the folders stand" with no scattered list | stores. This is the new way to leave a split in place on purpose. |
| one folder / no others | files listed, nothing scattered | still clean. |

The required-`next` half of the lift is in the routes (`folderOpen`) and is confirmed by the walkthrough lift stand-in (325/325): with two folders on file, `GET /voice-skills` and a later reading's `next` lead with `folderAsk` until a folder reading follows the latest home reading; once the folder reading is stored, `next` goes on.

### II.A.2 new edges (including Locator 1's leftover gray)

| # | Case | Result |
|---|---|---|
| typo in `from` | scattered listed, `moved.from` does not end with the other skill's filename | **the reading still stores**, as Locator 1 flagged at DE. `checkVoiceReading` does not check `from` against `others`. In the routes, a typo updates no row. Because `folderOpen` treats any later folder reading as answering the ask, a typo reading would also clear `next` while the split is still on file. |
| others folder null | treated as one folder on file; a clean files-only reading stores. |
| empty `files` with a split on file | refused for empty files, and also for the unnamed split. |

---

## II.A.1 Choose persistent directory

**Where it sits:** L3 (was L2)

**Why:** The DE cases that kept this at L2 now hold through the store. A home reading still weighs two or more folders (lasts yes / no / unsure) and requires the three checks plus a new `together` field (yes, no, or first). A chosen lasts of "no" or "unsure", together "no", or another skill already on file in a different folder, is not committed: nothing is stored, `folder` stays unset, and `homeHoldAsk` names the reasons, until each conflict is named and settled — or the agent chooses a folder that lasts and holds the other skills. A clean first skill, or a lasting folder with the skills together, still goes straight through. `found.settled_against` keeps the reasons when a conflict is settled. That is L3: the directory is validated against session persistence, agent access, and keeping voice skills together, and conflicts are resolved before the location is committed. L4 would architect a storage approach that can change as access or constraints change; today the home is still one chosen path, committed once.

**Where in the code:**

- `app/src/voice/invites.ts:33, 36` `homeHoldAsk` and `TOGETHER_ASK`.
- `app/src/voice/readings.ts:90-110` the home reading: `together`; holds from lasts ≠ "yes", together "no", and other skills in a different folder; refused when those holds have no conflicts; `found.settled_against`.
- `app/src/voice/routes.ts:157, 250-251, 383-406` folder starts null; after version 1, home is invited; `others` are passed into the reading; a stored home reading writes `folder`.
- Official tests: `app/test/voice.test.ts:524-550`. Walkthrough: `1264-1265` (happy path) and `1345-1350` (the lift).

**What already holds, past L3:** L4 is not in the code. Leftover gray sits beside L3, not below it: `together: "first"` is allowed even when another skill is already on file in the same folder; the check wording is not compared to the `together` field.

---

## II.A.2 Keep skills together

**Where it sits:** L3 (was L2)

**Why:** The DE gap is closed. While two folders sit on file, `GET /voice-skills`, `GET /voice-skills/:id` (once saved), and a reading reply after home all lead with `folderAsk` — "Which files sit apart, and where do they belong?" — until a folder reading follows the latest home reading. A folder reading that sees two folders on file must list what sits apart (with moved or problem) or give a problem saying why the folders stand; leaving the split unnamed is refused. A move still updates the other skill's `folder`, and the reply reports one folder or several. That is L3: the arrangement is diagnosed, guidance is asked for when files sit apart, and scattered files are moved or a path problem is raised. L4 would design a structure that groups skills by their relationships as the collection grows; today the only structure is one shared folder, or a split left standing with a problem note.

**Where in the code:**

- `app/src/voice/invites.ts:30-35` `foldersLine`, `folderAsk`, `splitStandsAsk`.
- `app/src/voice/routes.ts:34-39, 124-129, 176, 415-416` `folderOpen`: two or more folders, and the latest home is after the latest folder reading, produce the folder ask, used on the list, the skill, and reading replies after home.
- `app/src/voice/readings.ts:111-122` folder reading: the older scattered gate, plus `splitStandsAsk` when two folders are on file and nothing is named apart; `found.folders_on_file`.
- `app/src/voice/routes.ts:397-410` moves update `folder`; `folders_now` reports the arrangement after the store.
- Official tests: `app/test/voice.test.ts:552-566`. Walkthrough: `1351-1357` (group, and the lift on `next` and `leftAlone`).

**What already holds, past L3:** L4 is not in the code. Locator 1's typo-in-`from` gray is still true, and it now also clears `folderOpen`'s ask, because any stored folder reading after the latest home counts as answering it, even if no skill actually moved.

---

## Checks

Run from the clone's `app\` at `1a4c98b` (`%TEMP%\vw-iia-reloc`). `node_modules` was copied from an earlier clone of a parent commit, then the checks ran against this commit's sources. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

The clone has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-iia-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | **25/25** pass, 0 fail (was 23 at DE; the two new tests are the II.A.1 and II.A.2 lifts) |
| `npm run walkthrough` | **325 of 325** checks passed, exit 0 (was 323 at DE). The II.A.1 and II.A.2 lift stand-ins both passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Observations and notes

- This scope names only II.A.1 and II.A.2. II.A.3 was not relocated.
- The scope's level sentences match `criteria.json`. The scope does not use the Recognize / Execute prefixes that the DE scope file had, and it does not send locators to the Quilt API.
- No matrix sentence looks wrong as written. II.A.1 L3 and II.A.2 L3 now describe what the store-gates actually do.
- `CANNOT_SEE` (`invites.ts:43`) still holds: the workshop cannot see the agent's disk. The lift holds the agent's own lasts / together flags and the folders already on file, which is the validation it can do.
- `folderOpen` (`routes.ts:35-39`) looks at every `home` and `folder` reading under the key, not only the current skill. That is why a folder reading on the first skill answers the ask after a second skill's home, which is the walkthrough's path.
- A folder reading whose `moved.from` is a typo still stores (`readings.ts` does not match `from` to `others`) and would clear the folder ask while the split remains. That is the live leftover next to L3, not a failed lift.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `1a4c98b`). On the Desktop repo, `git status -- app` is clean (HEAD `1a4c98b`). SCOPE-02-02-F.md, G.md, and HI.md were left alone.
- Scratch scripts and logs stayed in `%TEMP%` (`l2iia-cases.mjs`, `l2iia-cases.out.txt`, `l2iia-checks.log`, walkthrough and deploy captures, the clone at `%TEMP%\vw-iia-reloc`, and the persist folder). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for this locate was stopped. Port 8788 is free.
