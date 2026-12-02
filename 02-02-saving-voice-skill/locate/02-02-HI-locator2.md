# Locate 02-02-HI, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain III (Voice skill revision), threads "Update existing skill file" and "Document revision logic". Skills in scope: III.B.1 Revise changed moves only, III.B.2 Match examples to new moves, III.B.3 Save in place, III.C.1 Document what changed, III.C.2 Identify source practice pieces, III.C.3 Explain rationale for change. Every other row is out of scope.
- **Commit under review:** `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (`1a4c98b`). Code and checks were read from a clone of the local repo at that commit (`%TEMP%\vw-iia-reloc`), not from the Desktop copy of the repo, as the scope requires.
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** III.B.1–3 and III.C.1–3. Level sentences were taken from the scope file, verbatim. They match the clone's `02-02-saving-voice-skill/criteria.json` word for word, including typographic apostrophes. This scope does not point to the Quilt API, so the export was not fetched and there is no read-log summary for this locate.
- **Earlier locates:** none for these threads. First locate of III.B and III.C.

| Skill | Where it sits |
|---|---|
| III.B.1 Revise changed moves only | L3 |
| III.B.2 Match examples to new moves | L2 |
| III.B.3 Save in place | L3 |
| III.C.1 Document what changed | L3 |
| III.C.2 Identify source practice pieces | L3 |
| III.C.3 Explain rationale for change | L3 |

## Own cases

Run from `%TEMP%\l2ghi-cases.mjs` (output in `%TEMP%\l2ghi-cases.out.txt`), the same script as the G locate. It imports `save.ts`, `check.ts`, `readings.ts`, and `render.ts` from the clone's `app\` through Node 25 type stripping, and it edits nothing. Scratch stayed in `%TEMP%`.

### Revision save, examples, verify, file

| # | Case | Result |
|---|---|---|
| isolated, one source piece | **held**, 409. Ask is `ONE_PIECE_ASK`: revise on it, or watch for a second? The move would stay as in version 1 if watched. |
| "recurring" with one source piece and no drift reading | **held**, 409. Ask: recurring needs sources from two or more pieces, or a recurring reading on this drift check. |
| "recurring" with one source piece and a recurring drift reading on that target | saves as version 2. |
| watch only, with a `drift_id` that exists | saves nothing to the file (`rec` is null, watch length 1). Version stays 1, as in the walkthrough. |
| changed land left out of `changes` | **held**, 400. Missed: "Not in changes: land changed (revise)." |
| `changes` names land, but the draft is unchanged | 400: the draft is the same as version 1, so there is nothing new to save. |
| listed change, no `left_intact` | **held**, 400. Ask: `left_intact` says why the other moves stay as they are, and which avoid items the change touches and how. |
| `left_intact: "x"` with a two-piece recurring change | **saves** as version 2. The field must be present and non-empty; it is not length-checked or parsed. |
| `why: "x"` on the change, two pieces | **saves.** `c.text` only requires a non-empty string. |
| two-piece recurring, a real `left_intact` | saves version 2. `diffContent` keeps `avoid there` and the other parts; only `move land` is changed. |
| carried-over v1 example on a revised land sentence | check flags `carriedAsk` ("This example is from version 1; does it show the move as it is now?") and holds **next** (`flaggedAsk`). **The revision still saves.** |
| habit passage as the revised move's example | flags habit overlap and `OUTSIDE_FLAG`; next asks to replace or qualify. **The revision still saves.** `exampleGate` runs only on version 1; `holdsSave` flags do not hold a later save. |
| verify, version 2, landed true, kept as before | stores. `found` lists kept and changed. |
| verify, landed false and `kept_read_as_before: false` | **stores.** No rollback. |
| verify missing a landed entry | refused. |
| verify on version 1 | refused: a verify reading reads a revision, version 2 or later. |
| render of version 2 | file includes "revise move land (growth)", "Across the pieces (recurring)", "Left intact:", the source quote, and the version 2 line. |

---

## III.B.1 Revise changed moves only

**Where it sits:** L3

**Why:** `diffContent` names every move or avoid item that was kept, changed, added, or removed. A save that leaves a changed move out of `changes`, or that lists a move that did not change, is refused; the rest stays as it was. An isolated change, or a "recurring" change that still rests on one piece, is held with `ONE_PIECE_ASK` — revise on it, or watch for a second — and a watch does not bump the version. A revision goes through when it rests on two or more source pieces, or on a recurring reading from the drift check. That is L3: only a confirmed, sustained change is written; a one-off is watched, and unchanged moves stay untouched. L4 would reconcile confirmed changes across related moves so the revised voice stays coherent; there is no coherence check between moves that changed together, or that should have.

**Where in the code:**

- `app/src/voice/save.ts:14-36, 97-160` `diffContent`, unlisted/stray refusal, the recurring/isolated asks, watch (the watched part keeps its previous form), `left_intact`.
- `app/src/voice/invites.ts:41` `ONE_PIECE_ASK`.
- `app/src/voice/readings.ts:229-236` `recurringOn`.
- Walkthrough: `1318-1330`. Official test: `app/test/voice.test.ts:160-177`.

**What already holds, past L3:** L4 is not in the code.

---

## III.B.2 Match examples to new moves

**Where it sits:** L2

**Why:** Every move still has to carry an example, and that example has to be an exact quote from a practice piece. The change entry's `sources` also have to quote pieces word for word. The check validates a pairing against the passage: it flags an old habit's wording, a piece outside the pattern's instances, wording that does not carry the instance, and an example carried over from the previous version onto a revised sentence (`carriedAsk`). Next then asks to replace or qualify the flagged example. That is L2: each changed move is paired with a short, exact example from a piece. L3 would require those outdated, unclear, or habit-showing examples to be replaced (or qualified) before the revision is saved. On version 1, `exampleGate` already holds the save on `OUTSIDE_FLAG` and `NOT_INSTANCE_FLAG`. On a revision, the same flags — and the carried-over flag — hold next only. A habit passage, or the old example on a rewritten move, still saves as version 2.

**Where in the code:**

- `app/src/voice/check.ts:251-271, 278` `exampleFlags`, `holdsSave`, `carriedAsk`.
- `app/src/voice/save.ts:56-60` `exampleGate` runs only when there is no previous version. The comment at 56-57 says a revision's examples come from new pieces by design, so the flag holds next only.
- `app/src/voice/invites.ts:50, 61` `carriedAsk`, `flaggedAsk`.
- Walkthrough: `1327-1328` (the check asks about the carried-over example; the following save still goes through). Official test: `app/test/voice.test.ts:114-120, 517-519`.

**What already holds, and the one next case:** What already holds: exact quotes from pieces, required examples, the four flags, and next's replace-or-qualify ask. Next case: a carried-over example, or one that shows an avoided habit, on a revised move should hold the save until it is replaced or qualified — the way version 1 already waits on a flagged example, and the way the check already holds next.

---

## III.B.3 Save in place

**Where it sits:** L3

**Why:** A revision writes the next version under the same skill id and the same filename. Version 1 stays readable beside version 2 (`GET /file?version=1`); every version row reports that filename. Unchanged parts are kept by construction (`diffContent.kept`, and a watch restores the previous form of a watched part). After the save, next invites a verify reading: for each listed change, did it land, and do the kept parts read as before? `GET /diff` lists the same kept and changed sets, and `found` on the verify reading repeats them. That is L3: the in-place save can be checked for the intended revisions and the retained parts. A verify that says `landed: false` still stores and does not roll the file back. L4 would reconcile new practice with the established voice so the same file presents a coherent current skill; there is no coherence gate beyond what was listed and kept.

**Where in the code:**

- `app/src/voice/routes.ts:236-258, 262-280` the save writes a new version row with the same `skill.filename`; `GET /file` can name an earlier version; `GET /diff`.
- `app/src/voice/routes.ts:252` after version 2+, next is `VERIFY_Q`.
- `app/src/voice/readings.ts:212-223` the verify reading: `landed` required for each listed change, `kept_read_as_before` required; `found` from `diffContent`.
- `app/src/voice/save.ts:145-160` `left_intact` required when anything is listed; watch does not bump the version.
- Walkthrough: `1320, 1331-1336`. Official test: `app/test/voice.test.ts:160`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: a verify that reports the change did not land, or that a kept part no longer reads as before, still leaves the new version in place.

---

## III.C.1 Document what changed

**Where it sits:** L3

**Why:** Each listed change names the target, the action (add, revise, or remove), a `why`, a `kind` of growth, drift, or old habit, `sources` from practice pieces, and `across` / `across_line`. The saved file's "What changed" section prints those lines, with the source quotes and what was left intact. The save reply and `GET /diff` list kept, changed, added, and removed. That is L3: each documented change is explained, tied to evidence from the pieces, and classified as growth, drift, or an old habit. `kind` and a one-character `why` are accepted as given; they are not checked against the drift flags. L4 would synthesize the changes into an account of how the skill is evolving; `left_intact` is why the rest stays, not that account.

**Where in the code:**

- `app/src/voice/save.ts:101-116` required fields on each change.
- `app/src/voice/render.ts:20-35, 63` `changeLines` and the "What changed" heading.
- `app/src/voice/routes.ts:249-255, 273-280` the save reply and `GET /diff`.
- Walkthrough: `1330, 1335, 1337-1338`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `kind` is self-reported; `why` may be a single character.

---

## III.C.2 Identify source practice pieces

**Where it sits:** L3

**Why:** Every non-watch change must quote at least one practice piece (`sources`), word for word from a try under the key. The file prints each source as the quote plus the piece name (a distinctive opening, date, and style when the piece has no look-back label). Recurring needs sources from two or more pieces, or a recurring drift reading on that target; isolated stays a watch. `across_line` has to say how the pieces together show the change. That is L3: evidence across the source pieces is what distinguishes a recurring shift from an isolated example. L4 would synthesize those pieces into one account of the voice's development; `across_line` is still per change.

**Where in the code:**

- `app/src/voice/save.ts:111-115, 138-141` sources required; the two-or-more-pieces gate.
- `app/src/voice/content.ts:43-50` `Checker.ref`: exact quote in the named try.
- `app/src/voice/render.ts:18, 31` `Source: "quote" (piece)`.
- Walkthrough: `1324, 1330, 1335`.

**What already holds, past L3:** L4 is not in the code.

---

## III.C.3 Explain rationale for change

**Where it sits:** L3

**Why:** A change has to name the move or habit and give a reason (`why`), then link that reason to exact source passages and to an `across_line` about how the pieces together show it. When anything is listed, `left_intact` is required, and the hold message says what it is for: why the other moves stay as they are, and which avoid items the change touches and how. That is L3's weighing: these moves change, the rest stays, including the habits the change does or does not touch. Leftover gray: both `why` and `left_intact` are only required to be non-empty, so `left_intact: "x"` saves; the field is not parsed for moves or habits. L4 would synthesize the evidence into a broader account of how the voice is developing; that account is not required.

**Where in the code:**

- `app/src/voice/save.ts:115, 145-146` `why` via `c.text`; `left_intact` via `str`, required when listed changes exist.
- `app/src/voice/render.ts:29-33` why, across, sources, and "Left intact" in the file.
- `app/src/voice/invites.ts:49` `VERIFY_Q`, invited after the save, is a later read-back, not the rationale itself.
- Walkthrough: `1329-1335`. Official test: `app/test/voice.test.ts:175` (`noIntact`).

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `left_intact: "x"` and `why: "x"` both save.

---

## Checks

Run once from the clone's `app\` at `1a4c98b` (`%TEMP%\vw-iia-reloc`), after the F cases and before the G and HI reports were written, to serve all three locates together — all three scopes list the same four commands. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

The clone has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-fghi-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | **25/25** pass, 0 fail |
| `npm run walkthrough` | **325 of 325** checks passed, exit 0. The III.B.1, III.B.2, III.B.3, and III.C.1–III.C.3 stand-ins all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Observations and notes

- This scope names only III.B.1–3 and III.C.1–3. No other row was located here.
- The scope's level sentences match `criteria.json` word for word. The scope does not send locators to the Quilt API.
- No matrix sentence looks wrong as written. III.B.2 L3 ("replacing examples that are outdated, unclear, or show an avoided habit") describes work the check already names; the shortfall is that a revision save does not wait on those flags.
- `exampleGate` is deliberately version-1-only (`save.ts:56-57`). That is a design choice, and it is why III.B.2 sits at L2 rather than L3.
- `left_intact` is the one field that carries III.C.3's "leaving others intact, including any avoided habits affected." The hold message is exact; the stored value is not checked beyond non-empty.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `1a4c98b`).
- Scratch scripts and logs stayed in `%TEMP%` (`l2ghi-cases.mjs`, `l2ghi-cases.out.txt`, the shared check captures, the shared clone at `%TEMP%\vw-iia-reloc`, and the persist folder `%TEMP%\vw-fghi-d1`). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for these checks was stopped. Port 8788 is free.
