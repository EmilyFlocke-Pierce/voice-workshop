# 02-02 2c0b29a relocate, Locator 2

Slice 02-02, Saving voice skill. Five skills: I.A.1, II.C.2, III.B.2, III.C.2, III.C.3. Every other row is out of scope. The scope came inline in Nicki's message; criteria and intent are used as given there.

- **Commit:** `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD` printed `2c0b29a5bdb59238960a063b8751bba770d4047c`, checked first. Nothing pulled; nothing under `app\` edited. Quilt not used.
- **What changed since 9b3abc5:** three commits. `c6f6df0` is the locate record (chair recorded III.B.2 L3* at 9b3abc5 on the Decider's Dec 2 reading that "validate" means recognize honestly). `806a3fb` closes the III.B.2 grays (a look-only draft after the save now lands as the next version; a look carries the sentence it was made against). `2c0b29a` loosens II.C.2, III.C.2, and III.C.3 from holds to asks: the summary, sources, and rationale are set beside what the workshop knows, gaps are asked about, and only empties and record mismatches hold. It also adds `preview: true` on the save.
- **Files:** the eleven named, plus the diffs, the QUIRKS rows, and the 9b3abc5 chair record. No range was cut off.
- **Checks:** scratch clone `C:\Users\hellz\AppData\Local\Temp\vw-2c0b29a-relocate` (it already existed at 2c0b29a with a modified `app/package-lock.json` and no `.dev.vars`), Dec 3, 2026, about 5:45 PM CT.
- **Cases:** `locate\02-02-2c0b29a-relocate-locator2-cases.mjs` and `.out.txt`, in process against the clone's `app/src/voice`, using the same fixture as before (t1-t4 built version 1 on Nov 28; t5-t8 are new pieces from Dec 1).

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L3 |
| II.C.2 open the file with a plain summary of the voice | L2 |
| III.B.2 Match examples to new moves | L3 |
| III.C.2 Identify source practice pieces | L2 |
| III.C.3 Explain rationale for change | L2 |

I name no L4.

## Skills

### I.A.1 Keep the skill short

**Where it sits:** L3, same as at c20e387.

**Why:** The save reads the file it would write, history and changes included. Past 600 words it holds (409) until the draft is cut or the save carries `trim` with what stays and what a reader needs it for. The trim ask splits the count into what the writer can cut, by part, and the history they cannot. A 991-word version 1 is held, and the ask names "moves (802 words, most in m0, 61)" (A1-1). An empty `trim.kept` is held (A1-4). The draft check names repeated moves (A1-6). The 259-word body goes straight through (A1-5). New at this commit, and helpful: the preview reports the length before the save, and the draft check counts the summary trace that would print (`routes.ts` 205-208, 242-244). That is weighing what a reader needs against what can go.

**Where in the code:** `check.ts` 34-51 (`lengthSplit`), 53-58 (`fileCount`), 63-80 (`saveLengthGate`); `routes.ts` 208, 243-244, 260-261.

### II.C.2 open the file with a plain summary of the voice

**Where it sits:** L2, same as the recorded L2* at 2222cc4. The level is the same but how it gets there is different: holds became asks.

**Why:** The file opens with the summary, and the writer's trace prints under it (`render.ts` 32, 76). An empty summary still holds, including `"x"`, which has 0 real words (C2s-1). A trace phrase that is not in the summary still holds (C2s-6). Everything else is now an ask, as the builder intends: a thin summary, an untraced move, an untraced use, an untraced sentence, habit wording, and unchosen wording all come back as asks and save (C2s-2, C2s-3, C2s-4; `check.ts` 473-494). The asks are real and well aimed: "I was glad of the quiet." (the unchosen aside) and "There is" (the habit) are both named. That is L2: a standalone summary, asked to name the moves and the use, shown before the examples.

L3 asks to validate the summary against the chosen repeats and the avoided habits, and to imply no unchosen ones. Once a trace exists, nothing is set beside it:
- A one-letter trace, "A", to every move and to use gives zero asks (C2s-5). `routes.ts` 237 sends `summary_look` only when it has asks, so the writer is not shown the pairs either.
- "Each line ends softly with Maybe, for notes." traced to `fact` gets only the untraced-`land` ask. The Maybe habit in different words is not seen (C2s-8; `check.ts` 413-421 finds habits by quote match only).

Under the Decider's III.B.2 reading of "validate" (recognize honestly), this would still fall short. The writer is never asked whether a traced phrase shows its move, which is the kind of ask the III.B.2 invitation makes.

**Where in the code:** `check.ts` 425-455 (`summaryReadingIn`), 467-498 (`summaryLook`), 499-504 (`summaryGate`; 500 is the empty hold); `routes.ts` 226-240; `render.ts` 32-38, 76-77.

**What already holds:** the empty summary and mismatched traces hold. Every untraced part and every habit or unchosen quote gets an ask. The trace prints in the file.

**Next case: C2s-5.** Keep it an ask. When a traced phrase shares no word or stem with the move sentence it is traced to, or with the use lines, set the pair beside each other and ask "does this phrase name this move?", and always send `summary_look` with the pairs. Then "A" traced to `land` and `fact` gets two asks. "the fact first" traced to `fact` passes quietly. Nothing holds.

### III.B.2 Match examples to new moves

**Where it sits:** L3. Up from my L2 at 9b3abc5, and the same as the recorded L3*.

**Why:** At 9b3abc5 I wrote that the row turned on whether the writer's own validating counts. The Decider's reading ("validate" means recognize honestly) is now on record (chair record at 9b3abc5), and I read L3 with it. On that reading, the invitation validates the pairing against the actual passage, and the holds still replace outdated or habit examples.
- Holds unchanged: a carried example, a habit passage, an uncited piece, a `points_to` of "ok", and a three-word qualifier on a carried example are all 409 (B2 P cases; `save.ts` 205-215). A four-word qualifier saves.
- B2-8 and B2-12b still save, and each leaves one look open (`looks: 1`). With `shows`, nothing is left open.
- **My 9b3abc5 next case (I26) now holds.** A look-only draft after v2 saves as v3 with no `changes`. The file prints "Looked at against the move, by the writer: not quite. this is the tired opening, not the close", and What changed lists the look (`save.ts` 112-113; `render.ts` 40, 64).
- A look made against "I close on one plain word, set apart." and carried onto a revised sentence asks again (`looks.ts` 43-44; `content.ts` 116-117).

**Where in the code:** `save.ts` 112-113, 205-215; `looks.ts` 30-60; `check.ts` 270; `render.ts` 27-28, 40, 64, 83.

**Gray (not a drop):** a look note still prints raw. `ok\n## What changed\n- fake line` puts a stray `## What changed` heading and bullet into Moves (I22; `render.ts` 28).

### III.C.2 Identify source practice pieces

**Where it sits:** L2, same as the recorded L2* at 2222cc4.

**Why:** Each source prints with its date, style, and opening. A source the workshop can say something about now prints with a note. "Noted: from a piece written before version 1; already on file for land" and "Noted: an old habit's passage" appear in the file and get an ask, but nothing holds (C2-1, C2-4; `save.ts` 177-185, `render.ts` 60). `reads_as` has no floor: "Read as: x" prints (C2-2). The file prints the count, "(1 of 2 pieces written since the version before.)" (`save.ts` 190-193, `render.ts` 59). That is L2: the pieces that support the change are named and connected to the move.

L3 asks to tell a recurring shift from an isolated example. The one-piece rule at `save.ts` 160-163 still counts every source's piece, old or new:
- One new piece is held (C2-5, C2-6).
- Two version-1 pieces already on file, with no new piece at all, save as "recurring". The file prints "0 of 2 pieces written since the version before" under an `across_line` that says "both new pieces end on a one-word line" (C2-3).

The workshop holds less new evidence (one new piece) and passes none (zero new pieces). The printed count is honest, but the recorded `recurring` sits on no new evidence.

**Where in the code:** `save.ts` 160-163 (the count), 177-193 (notes and the new-piece count), `render.ts` 59-60.

**What already holds:** one-piece and isolated changes get the one-piece ask with the watch route. Older, on-file, and other-side sources are named in the file. The new-piece count prints.

**Next case: C2-3.** Have the one-piece ask at `save.ts` 160-163 count `since` (pieces written since the version), not every piece. A change resting on zero or one new piece then gets the same "revise on it, or watch for a second?" ask that one new piece already gets. Older sources stay in the file with their notes as context. For the writer, this is the ask they already know from one-piece changes, not a new rule.

### III.C.3 Explain rationale for change

**Where it sits:** L2, same as the recorded L2* at 2222cc4. It is closer to L3 on touched avoid items, and has slipped on the reason itself.

**Why:**
- **New and on target:** the change now sits beside the avoid items its example or sources carry. "Touches: the avoid item Opening with There is [there]." prints, and when `left_intact` does not name the item there is an ask that holds nothing (C3-7, C3-8; `save.ts` 230-243, `render.ts` 61). That was the FGHI next case for this row, and it holds now.
- Empty `left_intact` and empty `why` still hold (400; C3-4, C3-5; `save.ts` 225, 136). `left_intact: "x"` or `"fine"` saves with an ask that lists what stays (C3-2, C3-3; `save.ts` 243). That is L2: sources are linked to the change, and what stays is set beside it.

L3 asks to justify why these moves change and others stay. The word floors are gone (on purpose, QUIRKS), and nothing asks about the reason in their place:
- `why: "x"` and `across_line: "x"` save with no ask at all. The file prints "revise move land (growth): x" and "Across the pieces (recurring): x" (C3-1). That is the same as at 1a4c98b, before the HI lift.
- `kind: "old habit"` with no avoid item named, and sources that carry no habit passage, gets no ask (C3-6).

**Where in the code:** `save.ts` 136 (non-empty `why`), 216-243 (the rationale look; 225 is the empty `left_intact` hold, 241 and 243 are the asks), `render.ts` 57-65.

**What already holds:** an empty `why`, `across_line`, or `left_intact` holds. Touched avoid items are found, printed, and asked about. A `left_intact` that names nothing that stays is asked about.

**Next case: C3-1.** Keep it an ask, beside the touches and stays asks the rationale look already makes. When `why` or `across_line` has no real words (`realWords` already exists; "x" counts 0), set it beside the change and its sources and ask "what made you change this move?" Nothing holds, and the file still prints what was given. A writer who means "x" can leave it; one who forgot gets a second look.

## Check results

From `C:\Users\hellz\AppData\Local\Temp\vw-2c0b29a-relocate\app`:

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 35 of 35 pass. These include "II.C.2 invitation", "III.C.2 invitation", "III.C.3 invitation", and "III.B.2 grays". |
| `npm run walkthrough` | **339 of 339 checks passed**, exit 0, against `VW_URL=http://127.0.0.1:8858`. The Worker ran `wrangler dev --local --ip 127.0.0.1 --port 8858 --persist-to C:\Users\hellz\AppData\Local\Temp\vw-2c0b29a-l2-d1` with `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`, after migrations 0001-0012 on that fresh folder. No 403 or 429. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds. |
| `git checkout -- app/package-lock.json` | Done. Clone `git status --short` is empty at `2c0b29a5bdb59238960a063b8751bba770d4047c`. |

## Observations and notes:

1. `save.ts` 160-163 counts every source's piece for the one-piece ask, so two old on-file pieces save as "recurring" while one new piece is held (C2-3 against C2-5).
2. `save.ts` 136 and 216-243 hold only an empty `why` or `across_line`, and no ask reads them, so "x" prints as the reason (C3-1).
3. `check.ts` 467-498 asks only about untraced parts, and `routes.ts` 237 omits `summary_look` when it has no asks, so a one-letter trace to every move is never shown back (C2s-5).
4. `check.ts` 413-421 finds habit wording by quote, so "ends softly with Maybe" in a summary is not seen as the Maybe habit (C2s-8).
5. `render.ts` 28 prints a look's note raw, so a note with a newline and `##` adds a heading to the file (I22).
6. `check.ts` 74-76 accepts `trim.kept` of part "x" needs "x" and saves a 991-word file (A1-2). That is consistent with the workshop's no-floor stance, and it is the same as at c20e387.
7. `render.ts` 59 prints the new-piece count only when it is short, which is the right place for it, beside an `across_line` that may say otherwise (C2-3).
8. Matrix: II.C.2 L3 and III.B.2 L3 both start with "Validate". The Decider's "recognize honestly" reading is recorded for III.B.2 only. Whether it covers II.C.2 changes how the loosened II.C.2 reads.
9. Matrix: III.C.2 L3 ("distinguishing a recurring shift from an isolated example") and III.B.1's two-piece count turn on the same line, `save.ts` 160-163, so the next case above would move both rows.
10. Matrix: III.C.3 L1 asks to "give a reason", and the workshop now takes "x" with no ask. A reader might ask whether a reason the workshop never looks at meets even L1. I placed the row on what the file carries beside it: sources, touches, and stays.

## Line ranges from the Chair

None needed.

## Housekeeping

- The Desktop repo is at `2c0b29a`. `app\` is unedited; `git status --short` shows only untracked files in the locate folder.
- The clone is clean after restoring `app/package-lock.json`.
- The `wrangler dev` tree on port 8858 is stopped; nothing listens on 8858.
- Keys, tokens, and `.dev.vars` were not read or printed. Quilt was not used.
