# Locate 02-02-G, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain III (Voice skill revision), thread "Detect voice drift". Skills in scope: III.A.1 Open saved voice skill, III.A.2 Compare current voice, III.A.3 Flag drift and old habits. Every other row is out of scope.
- **Commit under review:** `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b`). Code and checks were read from a clone of the local repo at that commit (`%TEMP%\vw-iia-reloc`), not from the Desktop copy of the repo, as the scope requires.
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** III.A.1, III.A.2, III.A.3. Level sentences were taken from the scope file, verbatim. They match the clone's `02-02-saving-voice-skill/criteria.json` word for word, including typographic apostrophes. This scope does not point to the Quilt API, so the export was not fetched and there is no read-log summary for this locate.
- **Earlier locates:** none for this thread. First locate of III.A.

| Skill | Where it sits |
|---|---|
| III.A.1 Open saved voice skill | L3 |
| III.A.2 Compare current voice | L3 |
| III.A.3 Flag drift and old habits | L3 |

## Own cases

Run from `%TEMP%\l2ghi-cases.mjs` (output in `%TEMP%\l2ghi-cases.out.txt`). The same script also covers the HI cases. It imports `drift.ts`, `match.ts`, `readings.ts`, `save.ts`, `check.ts`, `render.ts`, and `invites.ts` from the clone's `app\` through Node 25 type stripping, and it edits nothing. Scratch stayed in `%TEMP%`.

### Open, match, baseline, compare, flag

| # | Case | Result |
|---|---|---|
| `findIn` exact | "It held." in a later piece | one exact hit. |
| `findIn` near, 3+ words | "There is a lamp on in the kitchen." vs "There is a light on in the kitchen." | one near hit. |
| `findIn` short quote, no exact span | "It held." vs "It held the door." | no hit. Near matching needs three or more words. |
| `driftView` marks | pieces t3 and t5 against version 1 | baseline includes the summary, the land sentence, and the habit. t3 is marked exact on the land example; t5 is marked exact on the land example and exact on the habit instance "There is". `marks_are` is "wording matches only; the call is yours". |
| baseline, every move and habit once, separate lists | stores. |
| habit placed in the moves list | refused: moves and habits go in separate lists; the habit must be named once in avoid. |
| baseline missing a move | refused: name each move once. |
| baseline with no drift check | refused: send `drift_id`. |
| compare, land persists in two pieces, habit isolated | stores. `why` is kept. |
| compare, recurring on one piece | refused: recurring needs quotes from two or more pieces. |
| compare, overall recurring with no recurring entry | refused: overall "recurring" must rest on at least one move or habit read as recurring. |
| compare, a move left out | refused: name each move once, with persists, absent, or altered. |
| compare quote from a try not in this drift check | refused. |
| compare with `why` omitted | **stores.** `why` is optional. |
| flag, returning habit, trend "one piece" | stores. |
| flag, recurring on one piece | refused, with the message that it stays "one piece" for now. |
| habit id sent as a "missing move" | refused: `there` is not a move in version 1. |
| flag with `why` omitted | **stores.** `why` is optional. |
| `recurringOn` | a one-piece flag does not count; a recurring flag on that id does. |

---

## III.A.1 Open saved voice skill

**Where it sits:** L3

**Why:** A drift check opens from the copy the agent actually opened — path, sha256, and version line are required — and matches the hash to a saved version across formats and line-ending variants. The reply's baseline is that version's summary, chosen moves (sentence and example quotes), and avoided habits (habit, pitfall, steer), kept in separate lists. A baseline reading then has the agent restate every move and every habit once, in their own words; a habit slipped into the moves list is refused. That is L3: the opened file becomes a clear baseline for comparing current work, with chosen moves held apart from avoided habits. L4 would unify those into an underlying voice principle that still guides when a new piece differs from the examples; today the marks are wording matches only, and there is no principle line.

**Where in the code:**

- `app/src/voice/routes.ts:324-368` `POST /drift`: required `opened.path`, `sha256`, `version_line`; hash lookup; if there is no match, the current version is still used as the baseline, with a note to compare the copy to `GET /file`.
- `app/src/voice/drift.ts:8-29` `driftView`: summary, moves, avoid, and wording marks; `marks_are` is `MATCHES_ONLY`.
- `app/src/voice/readings.ts:160-169` the baseline reading: every move and avoid once, separate lists.
- `app/src/voice/invites.ts:44, 47, 74` `MATCHES_ONLY`, `BASELINE_Q`, `NEXT.drift`.
- `app/src/voice/render.ts:81-94` sha256 and the line-ending variants a copy can arrive in.
- Walkthrough: `1296-1305`. Official test: `app/test/voice.test.ts:184` (baseline guards) and `345` (timing).

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: an unmatched sha256 still opens a check against the current version; the path is stored, not verified on disk (`CANNOT_SEE`).

---

## III.A.2 Compare current voice

**Where it sits:** L3

**Why:** The drift check itself marks exact and near wording matches to a move's examples and a habit's instances, piece by piece. The compare reading then requires every chosen move, once, as persists, absent, or altered, with quotes from the drift pieces where the move persists or shows altered, and it records where an avoided habit appears. Isolated versus recurring is required on each altered or absent move, on any habit that appears, and overall; "recurring" needs quotes from two or more pieces, and an overall "recurring" must rest on at least one such entry. That is L3: differences are diagnosed as isolated or recurring, and the judgment has to rest on passages from the pieces. L4 would synthesize those comparisons into the organizing principle of the saved voice; that account is not required. `why` on the compare is optional.

**Where in the code:**

- `app/src/voice/drift.ts:24-27` and `app/src/voice/match.ts:7-30` wording marks, exact or near (near needs three or more words).
- `app/src/voice/readings.ts:170-196` the compare reading: call, quotes, per-entry pattern, overall pattern, the two-or-more-pieces gate.
- `app/src/voice/invites.ts:48` `COMPARE_Q`.
- Walkthrough: `1301, 1306-1312`. Official test: `app/test/voice.test.ts:184`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `why` is optional; the workshop does not check the agent's persists/altered/absent call against its own wording marks — "the call is yours."

---

## III.A.3 Flag drift and old habits

**Where it sits:** L3

**Why:** A flag points at an exact passage from a drift piece and classifies it as a missing move, an altered move, or a returning habit, against an id in the baseline's moves or avoid list. A mismatched id (a habit sent as a missing move) is refused. Trend is "one piece" or "recurring"; a recurring flag that rests on one piece is refused and is not stored — "it stays 'one piece' for now." That is L3, including the matrix's "without treating one occurrence as a trend." L4 would synthesize flags into a calibrated account that connects shifts in chosen moves with returns of old habits; each flag is still one passage, and `why` is optional.

**Where in the code:**

- `app/src/voice/readings.ts:197-211, 229-236` the flag reading, the one-piece refusal, and `recurringOn` (used later by a revision).
- `app/src/voice/invites.ts:40` `FLAG_Q`: "Is this one piece or several?"
- Walkthrough: `1313-1315`. Official test: `app/test/voice.test.ts:184`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `why` is optional; there is no required write-up across flags.

---

## Checks

Run once from the clone's `app\` at `1a4c98b` (`%TEMP%\vw-iia-reloc`), after the F cases and before these G and HI reports were written, to serve all three locates together — all three scopes list the same four commands. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

The clone has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-fghi-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | **25/25** pass, 0 fail |
| `npm run walkthrough` | **325 of 325** checks passed, exit 0. The III.A.1, III.A.2, and III.A.3 stand-ins all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Observations and notes

- This scope names only III.A.1, III.A.2, and III.A.3. No other row was located here.
- The scope's level sentences match `criteria.json` word for word. The scope does not send locators to the Quilt API.
- No matrix sentence looks wrong as written. III.A.2 L3 and III.A.3 L3 describe the isolated/recurring gates the readings actually apply.
- `CANNOT_SEE` (`invites.ts:43`) still holds for the opened path. What the workshop can check is the copy's sha256 and version line, and the quotes against the stored tries.
- Session end points at a drift check once three or more new pieces have been written since the current version (`walkthrough.mjs:1295`). That is an invitation into III.A, not a locate of another row.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `1a4c98b`).
- Scratch scripts and logs stayed in `%TEMP%` (`l2ghi-cases.mjs`, `l2ghi-cases.out.txt`, the shared check captures, the shared clone at `%TEMP%\vw-iia-reloc`, and the persist folder `%TEMP%\vw-fghi-d1`). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for these checks was stopped. Port 8788 is free.
