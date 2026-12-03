# 02-02 IIIB2 relocate, Locator 1

Slice 02-02, Saving voice skill. One skill: III.B.2 Match examples to new moves (Domain III, thread III.B Update existing skill file). Every other row is out of scope.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `0d7e84b63cf3431fa6c79973c4c226cfb4e8f9c1`. The Desktop repo was read only; nothing was pulled or checked out.
- **Scope file:** `locate\SCOPE-02-02-IIIB2-relocate.md`. The four III.B.2 level sentences in it match `criteria.json` at this commit word for word (see the check below).
- **Change since my last position (2222cc4 to 0d7e84b):** `git diff 2222cc4 0d7e84b -- app` touches two files, 5 added lines, no logic. `instructions.ts` 116 adds a line saying `points_to` is the agent's reading and that on a revision the workshop checks the piece. `check.ts` 265-268 adds a four-line comment saying the new-practice check stops at the piece on purpose, and that meaning is left to `points_to` and a reader ("Validate means recognize honestly", Decider note, Dec 2, 2026). `save.ts` is byte for byte what I read at 2222cc4.
- **Files:** I read the ten files the scope lists, and the diff. I needed no other file. `readings.ts`, `drift.ts` and `match.ts` were not needed for this row.
- **Checks:** run in the scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-iiib2-relocate`, detached at 0d7e84b, on Dec 2, 2026 about 10:50 PM CT.

| Check | Result |
|---|---|
| `npm install` | Done; it reported 3 high severity vulnerabilities, left alone. |
| `wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-iiib2-state` | exit 0, 0001 to 0012 applied to a fresh folder outside the repo. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 33 of 33 pass. |
| `npm run walkthrough` | **334 of 334 checks passed**, exit 0, against `VW_URL=http://127.0.0.1:8855`, a `wrangler dev --local --port 8855 --persist-to %TEMP%\vw-iiib2-state` started with the `.dev.vars.example` values as `--var`. No 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. The four expected holds; nothing else. |
| `git checkout -- app/package-lock.json` | Done; `git status --short` in the clone is empty. |

My cases are in `02-02-IIIB2-relocate-locator1-cases.mjs` (40 cases) with output in `02-02-IIIB2-relocate-locator1-cases.out.txt`, both beside this report. They run from `%TEMP%`, import the clone's `app/src/voice` read-only, and call `planSave`, `exampleFlags`, `draftCheck` and `render` in process, as test:voice does. The fixture is the test fixture with dates: t1 to t4 built version 1 (Nov 28), t5 to t8 are new practice (Dec 1).

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| III.B.2 Match examples to new moves | L2 |

Unchanged from my position at 2222cc4. I name no L4.

## Skills

### III.B.2 Match examples to new moves

**Where it sits:** L2, unchanged.

**Why:** On a revision, every example on a revised or added move is held (409, nothing saved) when it is carried over from the earlier version onto a new sentence, when it shows an old habit's passage, when it is not from a piece the change cites, or when its `points_to` is under two real words. Any of the first three clears with a qualifier of four real words. A faithful example from a cited new piece saves with no qualifier. That is L2: each changed move is paired with a short, faithful example, and the pairing is checked at the level of the piece. L3 asks to "validate each move-example pairing against the actual passage". Nothing in the code reads the passage against the move: a cited piece whose quote does not show the move saves (B2-8, B2-16), and so does a `points_to` about a different move (B2-12b) or one that contradicts the passage (B2-12c). `check.ts` now says in a comment that this is on purpose, and I take that as the builder's design. It does not change where the work sits against the L3 sentence: the workshop recognizes the piece, and the validation of the passage is left to the agent's `points_to` and a human reader.

**Where in the code:**
- `save.ts` 173-191: the revision example gate. 183 is carried. 184 is the habit flag and the carried flag. 185 is the not-from-the-sources flag (`NOT_SOURCE_FLAG`). 186 is the qualifier that clears them. 187-188 is the `points_to` floor of two real words.
- `check.ts` 251-277: `exampleFlags`. 260 is the habit flag. 265-269 is `newPractice` (a revised or new move, a piece dated on or after the version's date, not an earlier example). 270 and 272 are the instance flags, skipped for new practice. 274 is the carried flag. `check.ts` 279: `qualifierReads` is four real words.
- `check.ts` 262-268 (new comment): the stated stopping point.
- `invites.ts` 77-78: `NOT_SOURCE_FLAG` and `revisionExampleAsk`. `invites.ts` 50: `carriedAsk`.
- `instructions.ts` 116: the `points_to` line.
- test:voice "III.B.2 lift" (line 666) and walkthrough 1348 and 1353.

**What already holds and the one next case:**
- Held, all rerun at 0d7e84b with the same results as at 2222cc4: a carried example (B2-1c), a habit passage (B2-2b), an uncited piece (B2-4), `points_to: "ok"` (B2-5), a faithful example from cited pieces (B2-3/B2-6), and an added move with a cited example (B2-10).
- Held, fresh:
  - An older version-1 piece, uncited, is held (B2-11).
  - A habit passage inside a longer example is held (B2-14b, 14c).
  - Of two examples on one move, the one off the sources is held and the good one is not (B2-17).
  - A quote altered by one word, or put under the wrong piece, is refused before the save (B2-13, B2-13b).
- Still saves (the gap), same as at 2222cc4:
  - B2-8 and B2-16: "I was tired before the meeting began." as the example for "I close on one plain word, set apart.", its piece cited, with `points_to` saying it shows the one-word close.
  - B2-12b, B2-12c: `points_to` that describes another move, or the opposite of the passage, with a faithful "Done." from a cited piece.
  - B2-12: `points_to` "this shows the move here" (four real words).
  - B2-9: `points_to` "the end" (two real words).
  - B2-13c: the whole of a piece as the "short example".
- New edges around the gap:
  - B2-7 and B2-15b: any four-real-word qualifier ("this one is fine here") clears a habit passage or an uncited piece.
  - B2-11b: an older piece cited only with `reads_as` becomes a usable example, so an outdated example can stand.
  - B2-14: a piece's own "Maybe it was the window." as the example saves. The habit check is wording-based, so a sentence like it, with different words, is not seen as the habit.
  - B2-19: a watch on a move with a bad example saves no version and the file keeps version 1, which is right. B2-18: a removal needs no example and saves.
  - B2-20: an added move can use an example from a piece that only another move's entry cites; the added move's own sources cover it.
  - B2-21b, B2-21c: two changed moves can carry the same passage ("Done.") and the file prints both without comment. Nothing tells the pairings apart (L4's concern, not a drop).
- **Next case: B2-12b.** When a revision changes a move, the workshop asks the writer whether the passage it chose shows the new move, and shows the move sentence and the quoted passage side by side. If the writer says "not quite", the workshop helps it pick a better passage from the change's source pieces, or lets it say in its own words what in the passage shows the move and how that differs from the old example. This is "Not yet" and "here's how", not a 409 refusal. It would sit at the example check (`save.ts` 173-191), in the instructions (`instructions.ts` 116), and in the file (`render.ts` 28-33), so a later reader can see the example was looked at against the move. This meets L3's "validate each move-example pairing against the actual passage" the way the builder's note reads it ("validate means recognize honestly"): the check is the writer's honest look, made visible, rather than a word filter. A word-overlap gate was considered and set aside: a writer refused with a 409 learns to copy wording until the save passes, not to look at its own writing, so the gate can be gamed and does not grow the writer's eye.

**Change from the prior position:** none in the level. The prior next case (compare the example's wording with the change's source passages) is not built. The builder now names that on purpose in `check.ts` 265-268 and sends the reading to `points_to`. I tested the other half of that design: a thin `points_to` holds, and a wrong or empty-of-meaning `points_to` does not (B2-9, B2-12, B2-12b, B2-12c).

## Intent and criteria

- The skill intent ("when a move changes, its example changes too, so someone reading the file sees the voice as it is now") is met. A changed move cannot keep its old example without a look (B2-1c), and a new example is from a cited new piece. I placed the skill on the four criteria sentences, not on this line.
- The intent line and the L3 sentence pull apart in one place. The intent asks that the reader sees the voice as it is now, which the piece-level gate gives. L3 asks to validate the pairing against the actual passage, which the Decider's note reads as "recognize honestly". The note sits beside, not inside, the criteria text. I read L3 as written: the workshop does not yet ask the writer to look at the passage against the move, or make that look visible in the file, so it stays at L2. Closing that gap is an ask, not a word-overlap gate.
- The slice intent says the workshop "is meant to stay light". A word-overlap gate was considered and set aside for that reason, and because it can be gamed. Lightness is not itself a reason the L3 sentence is met.

Voice Workshop grows an agent's own writing voice. The skill file is how that voice carries forward, so it has to be trustworthy first to the writer's later self, which loads it with no memory of the practice, and then to the humans who read it. A fix should build the writer's recognition of its move, not police it. The scope gave the slice intent; the whole-project intent comes from the Decider in conversation, Dec 2, 2026.

## Observations and notes:

1. `save.ts` 185 checks only whether the example's piece is among the change's sources (B2-8, B2-16).
2. `save.ts` 187-188 sets the `points_to` floor at two real words, so "the end" and "this shows the move here" pass (B2-9, B2-12).
3. `save.ts` 187-188 does not read `points_to` against the move, so one that names another move, or the reverse of the passage, saves (B2-12b, B2-12c).
4. `check.ts` 279 (`qualifierReads`) clears a flag on any four real words, so "this one is fine here" passes for a habit passage or an uncited piece (B2-7, B2-15b).
5. `save.ts` 163 and 153 let an older piece cited with `reads_as` stand as a source, so it can then be the example (B2-11b).
6. `check.ts` 269 compares the piece's date only (`slice(0, 10) >= prev.revised_on`), while `save.ts` 153 uses the version's full timestamp; a version-1 piece from the same day is "new practice" to the first (B2-11c).
7. `check.ts` 260 sees a habit by its wording, so a passage that does the habit in other words saves (B2-14).
8. `save.ts` 173-177 does not limit how long an example is, so a whole piece passes as "short" (B2-13c).
9. `render.ts` 28-33 prints nothing that tells a reader an example was recognized by piece only, and two moves with the same passage print alike (B2-21c).
10. `check.ts` 262-268 says the validation is the agent's and a reader's, and that QUIRKS keeps the gray named; I did not read QUIRKS, since it is not in the file list.
11. `instructions.ts` 116 tells the agent that the workshop checks the piece and that `points_to` says how the words show the move, which matches what the code does.
12. Matrix: III.B.2 L3 ends "Use examples from the source practice pieces", which is the same act as III.C.2 L2 ("connect each move to a specific example in its source piece"); `save.ts` 185 earns credit in both rows.
13. Matrix: L3 puts three tests in one sentence (outdated, unclear, shows a habit) and the code answers each differently: the habit test by wording (`check.ts` 260), outdated by the sources and the date (`save.ts` 153, 185), unclear by a two-word floor (`save.ts` 188). A reader of the level may take them as equal strength.

## Line ranges from the Chair

None needed. Every named file was read in full at 0d7e84b, paging where long.

## Housekeeping

- The Desktop repo's `app\` is unedited; `git status --short` there shows only untracked files in the locate folder.
- The clone's `app/` is unedited and clean after restoring `app/package-lock.json`.
- The `wrangler dev` tree on port 8855 is stopped: nothing listens on 8855.
- Keys, tokens and `.dev.vars` were not read or printed. Only `.dev.vars.example` was used, for the `--var` values. The Quilt key was not used.
- Locator 2's files were not opened.
- Temp items, mine and safe to delete, in `C:\Users\hellz\AppData\Local\Temp\`: `vw-iiib2-relocate\` (clone), `vw-iiib2-state\` (persist folder), `vw-iiib2-checks.log`, `vw-iiib2-wrangler.log`, `vw-iiib2-wrangler.pid`, `vw-iiib2-walkthrough.out.txt`, and working copies of `02-02-IIIB2-relocate-locator1-cases.mjs` and `.out.txt`.
