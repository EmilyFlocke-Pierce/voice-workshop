# 02-02 IIIB2 invitation relocate, Locator 2

Slice 02-02, Saving voice skill. One skill: III.B.2 Match examples to new moves (Domain III, thread III.B Update existing skill file). Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `9b3abc5889a11655a3e7c8f0207d7d27c02383cc`, checked first. The scope file was there. Nothing was pulled; nothing under `app\` was edited. The criteria in the scope are the four III.B.2 sentences, used as written. Quilt was not used.
- **What changed since 0d7e84b:** `git diff 0d7e84b..9b3abc5 -- app` is new `looks.ts` (59 lines), plus edits in `check.ts`, `content.ts`, `invites.ts`, `render.ts`, `routes.ts`, `save.ts`, `instructions.ts`, test and walkthrough. The builder says it holds nothing: no new 409 or 400, no word count, no overlap check.
- **Files:** the eleven the scope lists, the diff, and QUIRKS' new row. I needed no others. Prior cases re-run: B2-1c, B2-2b, B2-4, B2-5, B2-3, three-word and four-word qualifiers, B2-8, B2-8b, B2-8-add, B2-12b, B2-12c, B2-16.
- **Checks:** scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-invitation-relocate` (it already existed at 9b3abc5; no `.dev.vars`), Dec 3, 2026, about 12:35 AM CT.

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| III.B.2 Match examples to new moves | L2 |

Unchanged from 0d7e84b (L2). I name no L4.

## Skills

### III.B.2 Match examples to new moves

**Where it sits:** L2. Not yet L3, but closer than at 0d7e84b: the pairing is now put in front of the writer.

**Why:** Every hold from before is intact, and the invitation did not loosen any: a carried example, a habit passage, an uncited piece, a thin `points_to`, and a three-word qualifier all still 409 (P cases), also when the writer adds `looked: shows` (I9 to I12). A four-word qualifier on a carried example still saves. What is new is that on a revision, every example on a changed or new move now gets an ask that sets the passage beside the move sentence and the old example, and the writer can answer `shows` or `not quite` with a note, which the file prints beside the example (`looks.ts` 30-58, `render.ts` 50). "Not quite" brings passages from the change's own sources (I13) and the reply carries it in `looks` and `next` (I15).

That is a real step toward L3's "validate each pairing against the actual passage." It does not reach it, because the validating is the writer's and nothing is held when the answer is missing, wrong, or against the example:
- B2-8, B2-8b, B2-8-add, B2-12b, B2-12c, B2-16 all still save with no answer (`looks` open, version 2 written).
- B2-8 with `looked: shows` saves and the file prints "Looked at against the move: shows." beside "I was tired before the meeting began." for the one-word close (I1, I20). The answer is not read.
- B2-8 with `not quite` plus a note saves with that same example kept; the file prints the admission beside it (I2, I19). A reader can see it; the move still carries an example its own writer called off.
- `shows` with the note `x`, a note-less `shows`, and `banana` are accepted as given; `banana` and a note with no answer just leave the look open (I4, I7, I8). Nothing is refused.

The builder wrote this on purpose ("an invitation on purpose", `looks.ts` 1-4, QUIRKS new row), so I take it as design. As written against L3, the work recognizes and records the writer's own look; it does not itself validate, replace, or hold. Outdated and habit examples are replaced or qualified, so that half of L3 does hold.

**Where in the code:**
- `looks.ts` 10-12: `sansLooked`, `moveChanged`. 30-58: `lookAsks`. 41 is the open test (no answer, an answer other than the two, or `not quite` with no note). 45-50 is the candidate list on `not quite`.
- `content.ts` 104-110: `looked` is read and normalized (`Not_Quite` becomes `not quite`), never refused.
- `save.ts` 18 and 103: a `looked` answer is not a change to the move. 229-231: the save plan returns `looks`.
- `check.ts` 270: `newPractice` now uses `moveChanged`. 372: `draftCheck` returns `looks`. The `next` line adds one sentence and holds nothing (I15).
- `routes.ts` 258 and 264; `render.ts` 50; `invites.ts` 79-88 (`lookAsk`, `lookNext`); `instructions.ts` 117.
- The holds that did not move: `save.ts` 173-191, `check.ts` 263-269 and 279.

**What already holds and the one next case:**
- Held: all earlier III.B.2 holds (P cases); `looked` never lets a held example through (I9 to I12); unchanged moves are not asked about (I17); a v1 draft is not asked (I24); an added move is asked (I25); a changed move with an answered `shows` or `not quite` + note drops from `looks` (I1, I2, I5, I6); a `looked` alone on an unchanged move is not a change (I18).
- Edges found:
  1. **Answering after the save does not work.** The save reply and `lookNext` say the examples can be looked at "before or after the save". After version 2 is saved, posting the same draft with only a `looked` answer is refused with 400 "same as version 2, so there is nothing new to save" (I26, I27; `save.ts` 103 reads a `looked` as no change). A writer who sees the open `looks` in the save reply has no place to put the answer, short of making another change. The wording sets an expectation the code cannot meet.
  2. On the draft check path the candidates for `not quite` are every piece since version 1, whole openings, which includes a habit's passage: "There is a fog on the hill. I walked anyway. It held." (t7) is offered (I14). On the save path they are the change's own sources (I13), which is better.
  3. The file prints a changed move's example with nothing when no answer was given, the same as before the invitation (I21). A later reader cannot tell "looked and fine" from "never looked".
  4. A note is printed raw: `ok\n## What changed\n- fake line` lands in the Moves part of the file as a stray heading and bullet (I22). A 400-word note is kept in full (I23).
- **Next case: I26.** Let the writer's look be saved after the version is written, so the invitation in the save reply is true: a `looked` answer posted against the current version, with no other change, is stored on it (without a new version if that suits, or as the next one) and prints beside the example. That is the small fix. After that, the next nearest is printing "not looked at" beside an example on a changed move that has no answer (I21), so a reader can see which pairings were checked; it still holds nothing, as the builder wants.

## Check results

All run from `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-invitation-relocate\app`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 34 of 34 pass (includes "III.B.2 invitation"). |
| `npm run walkthrough` | **336 of 336 checks passed**, exit 0, against `VW_URL=http://127.0.0.1:8857`: `wrangler dev --local --ip 127.0.0.1 --port 8857 --persist-to C:\Users\hellz\AppData\Local\Temp\vw-iiib2-inv-d1-202612030030` with `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`, after migrations 0001-0012 on that fresh folder. No 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. The four expected holds. |
| `git checkout -- app/package-lock.json` | Done. Clone `git status --short` empty; HEAD `9b3abc5889a11655a3e7c8f0207d7d27c02383cc`. |

## Observations and notes

1. `save.ts` 103 treats a `looked` answer as no change, so an answer posted after the save is refused (400), while `invites.ts` `lookNext` and the instructions line say "before or after the save" (I26, I27).
2. `looks.ts` 48 lists whole openings from every piece since the version when no sources are passed (the draft check), and does not drop a piece that shows an old habit (I14).
3. `looks.ts` 41 and `content.ts` 104-110 accept any answer, so "shows" on a passage that does not show the move is printed as the writer's reading (I1, I20).
4. `render.ts` 50 prints no mark for an unanswered example, so the file reads as it did before for B2-8 and B2-12b (I21).
5. `render.ts` 50 prints `looked.note` without cleaning it, so a note with a newline and a heading can put a stray heading in the file (I22).
6. `save.ts` 185 and 187-188 are unchanged: the piece-level check and two-real-word floor are what hold, so B2-8 and the others still save.
7. Matrix: III.B.2 L3 says the workshop should validate and "replace" unclear examples; this work asks the writer to, and the intent line ("someone reading the file sees the voice as it is now") is met better by an answer printed in the file than by a count. The L3 sentence does not say whether the validating may be the writer's own.

## Line ranges from the Chair

None needed. Every file the scope names was read, paging where long; `looks.ts` in full.

## Housekeeping

- Cases and output: `locate\02-02-IIIB2-invitation-relocate-locator2-cases.mjs` and `.out.txt` beside this report. They import the clone's `app/src/voice` read-only; nothing under `app/` was written.
- Desktop repo: HEAD `9b3abc5`, `app\` unedited (untracked files only in the locate folder). Clone clean.
- The `wrangler dev` tree on port 8857 was stopped; nothing listens on 8857.
- Keys, tokens, and `.dev.vars` were not read or printed. The Quilt key was not used, so there is no read-log.
