# 02-02 IIIB2 invitation relocate, Locator 1

Slice 02-02, Saving voice skill. One skill: III.B.2 Match examples to new moves (Domain III, thread III.B Update existing skill file). Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `9b3abc5889a11655a3e7c8f0207d7d27c02383cc`. The Desktop repo was read only; nothing was pulled or checked out.
- **Scope file:** `locate\SCOPE-02-02-IIIB2-invitation-relocate.md`. It lists `looks.ts`, new since my last locate. I did not open `paste-02-02-IIIB2-invitation-relocate.txt`, which is not in the file list. The earlier two IIIB2 reports were left as they are.
- **Change since my last position (0d7e84b to 9b3abc5):** 10 files, 173 added lines, 14 removed. The gate in `save.ts` is the same as at 0d7e84b (its line numbers moved to 176-194). The new parts are:
  - `looks.ts`, new, 59 lines.
  - `content.ts` 12-13 and 104-110: an example may carry `looked: {answer, note}`, kept as given and never refused.
  - `save.ts` 17-24 and 230-232: a `looked` answer alone is not a change to the move, and the save returns the open looks.
  - `check.ts` 270, 371-372, 390-391: `moveChanged` is shared, and `draftCheck` returns `looks` and a line in `next`.
  - `render.ts` 50: the look prints beside the example.
  - `invites.ts` 79-88, `routes.ts` 258 and 264, `instructions.ts` 117.
  - test:voice "III.B.2 invitation" (line 726) and four walkthrough lines (1349-1365).
- **Files:** I read the eleven files the scope lists and the diff. I needed no other file.
- **Checks:** run in the scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-invitation-relocate`, detached at 9b3abc5.

| Check | Result |
|---|---|
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-iiib2inv-state` | exit 0, 0001 to 0012 applied to a fresh folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 34 of 34 pass. |
| `npm run walkthrough` | **336 of 336 checks passed**, exit 0, against `VW_URL=http://127.0.0.1:8866`, a `wrangler dev --local --port 8866 --persist-to %TEMP%\vw-iiib2inv-state` started with the `.dev.vars.example` values as `--var`. No 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. The four expected holds; nothing else. |
| `git checkout -- app/package-lock.json` | Done; `git status --short` in the clone is empty. |

My cases are in `02-02-IIIB2-invitation-relocate-locator1-cases.mjs` (73 cases) with output in `02-02-IIIB2-invitation-relocate-locator1-cases.out.txt`, both beside this report. They run from `%TEMP%`, import the clone's `app/src/voice` read-only, and call `planSave`, `draftCheck`, `exampleFlags` and `render` in process. They do not call the HTTP routes, which I read in `routes.ts`. The first 40 are my 0d7e84b cases rerun (B2-1c to B2-23b). The new ones are K1 to K15, on the look. The fixture is the same as before: t1 to t4 built version 1 (Nov 28), t5 to t8 are new practice (Dec 1).

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| III.B.2 Match examples to new moves | L2 |

Unchanged from my position at 0d7e84b. I name no L4. I read this fresh against the four sentences and the code. That the next case I suggested was built is not evidence, and I did not count it as any.

## Skills

### III.B.2 Match examples to new moves

**Where it sits:** L2, with the invitation as the floor.

**Why:** The invitation is real and it works as described. When a move changes, the draft check and the save's reply set the move's sentence beside the chosen passage and the example it had before, and ask whether the passage shows the move as it is now (`looks.ts` 30-59, `invites.ts` 81-87). On "not quite" it lists passages from the change's own sources as candidates (`looks.ts` 45-50, K3, K4d). Nothing new blocks the save. A look on an unchanged move, or `looked` alone, is not a change (`looks.ts` 10-12, `save.ts` 17-24). The file prints the writer's look beside the example (`render.ts` 50). That is the invitation done well for an agent that is curious. It does not reach L3 yet, for four reasons that I tested, not assumed:

1. **The look validates nothing, and replaces nothing.** `looks.ts` reads the answer only to decide whether the ask is still open (line 41). It never compares the answer with the passage. An example that is a mismatch saves with no look (K1b: "I was tired before the meeting began." for "I close on one plain word, set apart."), with "shows" (K2) and even with "shows" beside a note that says it does not (K2b). With "not quite" and no replacement, the same passage stays in the file (K3, K3b). The only replacing that happens is still the unchanged gate (`save.ts` 176-194): carried, habit, uncited and thin `points_to`. Those clear with a four-word qualifier (K5b, K4b), and the look never touches them (K5, K5c, K5d, K5e: each still held with a look).
2. **The look can claim to have looked without looking.** The file prints "Looked at against the move: shows." in its own voice, with no mark that this is the writer's word. Any answer prints, including "banana" (K7). A one-letter note ("x") closes the ask (K3c). A "shows" prints beside a qualifier that says the passage is the old habit (K15).
3. **A stale look closes the ask.** A look made against an earlier sentence stays on the draft. When the move is revised again, the old "shows" closes the ask for the new sentence (K8), and the file prints it beside the new move. The same draft without the stale look is asked (K8b). `looks.ts` 39-42 keys the ask on whether any answer is present, not on what it was made against.
4. **After the save, a look has nowhere to go.** The reply and `next` say a look can be made "before or after the save" (`invites.ts` 88). After the save, a version 2 draft with only a `looked` added is refused with "the draft is the same as version 2" (K9), because a look is not a change (`save.ts` 17-24). So the invitation can be answered only on the draft before it is saved, or beside a later real change.

Does an optional look meet L3's "validate ... replacing"? If the Decider reads "validate" as "recognize honestly" (the builder's note), then optional is not what keeps it at L2. An invitation can be the floor and still reach L3 if what it records is honest. What keeps it at L2 is items 2 to 4: the record can say "looked" when it did not look, or when the look was for an earlier sentence, and it cannot be made after the save. Item 1 is the plain reading of L3's words: nothing is replaced or qualified because of the look. Under the builder's reading item 1 is a design choice, not a defect, and I count it as one.

**Where in the code:**
- `looks.ts` 10-12: `sansLooked` and `moveChanged`. 30-59: `lookAsks`. 41: `open` is "no answer, an answer that is not shows or not quite, or not quite with no note". 45-50: candidates on "not quite", from the change's sources, else from pieces written since the version (48). 51-55: the ask.
- `content.ts` 104-110: `looked` is kept as given (any answer, any note), never refused.
- `save.ts` 17-24: `bare`, so a `looked` is not a change. 176-194: the example gate, unchanged, with `NOT_SOURCE_FLAG` at 188 and the `points_to` floor at 189-191. 230-232: `lookAsks` on the new version.
- `check.ts` 270: `moveChanged`. 371-372: the ask in `draftCheck`. 390-391: `looks` and the line in `next`.
- `render.ts` 50: the print. `routes.ts` 258 and 264: the reply's `looks` and `next`. `invites.ts` 79-88: `lookAsk`, `lookNext`. `instructions.ts` 117: the line to the agent.

**What already holds and the one next case:**
- Held, rerun at 9b3abc5: every 0d7e84b case gives the same result as before. B2-1c, B2-2b, B2-4, B2-5, B2-11, B2-14b and B2-17 are held. B2-3/6, B2-7, B2-8, B2-9, B2-10, B2-11b, B2-12, B2-12b, B2-12c, B2-13c, B2-14 and B2-15b still save. B2-13 and B2-13b are still refused before the save. B2-18 (removal) and B2-19 (watch) still behave as before. Nothing regressed elsewhere in III.B.
- Held, new:
  - A skipped look saves, with the open look named in the reply (K1, K1b), and a bad answer is asked again with its right words ("answer" takes "shows" or "not quite", K7).
  - A look on an unchanged move alone is not a change (K6). Beside a real revision it saves and prints (K6b).
  - A removal and a watch are not touched: a removal saves with no look and a watch writes no version (K11, K11b).
  - Candidates are the change's own passages, and "Done." from the cited pieces is offered (K4d).
- Gaps: items 1 to 4 above, and these edges:
  - K4c: a habit passage in the change's sources, read with `reads_as`, is offered as a candidate.
  - K6b and K10: a look on an unchanged move, or on version 1, prints in the file where none was asked.
  - K12: two moves with the same passage and both "shows" print alike.
  - K4: a replacement from a non-source piece is still held, and with a qualifier it saves (K4b).
- **Next case (K8, from the writer's shoes): a look belongs to what it was made against.** Picture an agent that revises "land" a second time, a week later. It looked at "Done." against "I close on one plain word, set apart." and said "shows". Now the move reads "I close on one plain word, then stop." and the draft still carries the old "shows". Today the reply says nothing open, and the file tells its future self that the example was looked at against the move as it is now. In the invitation, the workshop would notice the sentence changed since the look and ask again, in the same warm voice: "You looked at this when the move read '...'. It reads '...' now. Does the passage still show it?" The old answer is not discarded; it is shown. Then in the file the look reads as the writer's own words with what it was set beside, for example "Writer's look when the move read '...': shows", and an example never looked at reads "not looked at against the move" in place of silence, so a later reader (and the agent's later self loading it with no memory of the practice) can tell a look from a pass. A curious agent gets this for free; an agent that wants to get through still saves. It would sit at `looks.ts` 39-42 (key the answer to the move's sentence when it was made), `content.ts` 104-110 (keep that sentence with the answer), and `render.ts` 50 (the wording). The after-the-save gap (K9) is the same kind of fix: let a look made on a saved version be kept as a note on that version (a reading, as `summary` and `verify` are) instead of a refusal.

**Change from the prior position:** none in the level. The prior next case (ask the writer, show the move beside the passage, help pick a better passage, record the look in the file) is built, and the parts I proposed work: the ask, the side by side, the candidates and the print. What was not in my proposal, and is what holds L3 back now, is that the record is not tied to what the writer looked at (item 3), can be a bare or empty answer (item 2), and cannot be made after the save (item 4). I counted the praise and the fact that it was built as no evidence either way.

## Intent and criteria

- The skill intent ("when a move changes, its example changes too, so someone reading the file sees the voice as it is now") is met, as at 0d7e84b. I placed the skill on the four criteria sentences, not on this line.
- The intent and the L3 sentence pull apart where they did before, and a little less. The intent asks that a reader sees the voice as it is now. The file now shows "looked at" beside examples, which serves that. But the reader of K8's file, or K2b's, is told a look happened that did not hold for the move now. That serves the intent less than no line at all, because a reader trusts a printed look. So the honest record is the nearest thing to L3, not a gate.
- The slice intent says the workshop "is meant to stay light". The invitation is light: nothing blocks. I kept the next case an invitation for the same reason, and picture the end user meeting it as an agent that can ignore it and save.
- The L3 sentence says "replacing examples that are outdated, unclear, or show an avoided habit". In this design replacing is offered, not required (candidates, K3). I read that as how the builder reads "validate means recognize honestly", and I did not count it against the level by itself.
- End user, whole project: Voice Workshop grows an agent's own writing voice, and its skill file has to be trustworthy first to the writer's later self and then to humans. That is why the stale look (K8) is the next case: the file is the thing a later self trusts.

## Observations and notes:

1. `looks.ts` 41 decides a look is closed by whether an answer is present, not by what the answer says or what it was made against (K2, K2b, K7, K8).
2. `content.ts` 104-110 keeps any answer string and any note, so "banana" and "x" are stored and printed (K7, K3c).
3. `render.ts` 50 prints "Looked at against the move: shows." in the file's own voice, with no sign that it is the writer's word and no mention of which sentence the move read then.
4. `render.ts` 50 prints nothing for an example with no look, so a reader cannot tell an unlooked example from one that was fine (K1b, K14).
5. `render.ts` 50 prints a look on an unchanged move and on version 1, where the workshop asked nothing (K6b, K10).
6. `looks.ts` 39-42 and `check.ts` 270 let a look from an earlier sentence stand for the new sentence (K8).
7. `invites.ts` 88 says a look can be made "before or after the save", but `save.ts` 17-24 makes a look-only draft the same as the saved version, so the save refuses it (K9).
8. `looks.ts` 48 offers pieces written since the version when the change has no source quotes, and 47 offers the change's source quotes otherwise, which can include a habit passage read with `reads_as` (K4c).
9. `save.ts` 176-194 is the only place an example is held, and no answer in `looked` changes what it holds (K5, K5c, K5d, K5e).
10. `save.ts` 188-191 is unchanged from my earlier notes: a four-word qualifier clears a habit or uncited example (K4b, K5b), and `points_to` is read only for length (B2-9, B2-12, B2-12b).
11. `routes.ts` 258 and 264 return `looks` on the save reply for the version just saved, so the agent sees an open ask on a file that is already written (K1, K1b).
12. `instructions.ts` 117 tells the agent the look is optional and holds nothing, which matches the code.
13. test:voice (line 726) and walkthrough 1365 cover the look going through and printing, and none covers a stale look, a bare answer or an after-save look.

## Line ranges from the Chair

None needed. Every named file was read in full at 9b3abc5, paging where long.

## Housekeeping

- The Desktop repo's `app\` is unedited; `git status --short` there shows only untracked files in the locate folder.
- The clone's `app/` is unedited and clean after restoring `app/package-lock.json`.
- The `wrangler dev` tree on port 8866 is stopped: nothing listens on 8866.
- Keys, tokens and `.dev.vars` were not read or printed. Only `.dev.vars.example` was used, for the `--var` values. The Quilt key was not used.
- Locator 2's files were not opened, and neither earlier IIIB2 report of mine was edited.
- Temp items, mine and safe to delete, in `C:\Users\hellz\AppData\Local\Temp\`: `vw-iiib2-invitation-relocate\` (clone), `vw-iiib2inv-state\` (persist folder), `vw-iiib2inv-checks.log`, `vw-iiib2inv-wrangler.log`, `vw-iiib2inv-wrangler.pid`, `vw-iiib2inv-walkthrough.out.txt`, `vw-iiib2inv-src.diff`, `vw-iiib2inv-looks.ts`, `vw-iiib2inv-k.txt`, and working copies of `02-02-IIIB2-invitation-relocate-locator1-cases.mjs` and `.out.txt`.
