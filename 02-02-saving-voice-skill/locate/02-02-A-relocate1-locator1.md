# Locator 1

Locate 02-02-A, relocate 1. Slice 02-02, thread Make the skill usable. HEAD and commit read: 004e435 (parent 08d500f), main. Run1 was at 35d3699 and is in 02-02-A-run1-locator1.md.
Skills located: I.A.1 and I.A.3. I checked both against criteria.json at 004e435, which has not changed since 08d500f.
Cases: 02-02-A-relocate1-locator1-cases.mjs, with output in 02-02-A-relocate1-locator1-cases.out.txt. This script re-runs run1's A and C cases and the run1 lifting case against 004e435, plus new boundary cases. The run1 files are untouched.

## Checks (from app\, in order)

| Check | Result |
|---|---|
| npm run typecheck | exit 0 |
| npm run test:voice | 15 of 15 pass, exit 0. Three are new: I.A.1 lift x2 and I.A.3 lift. |
| npm run walkthrough | 306 of 306 checks pass, exit 0. Six new lift lines pass. No keys_per_day. |
| npm run check:deploy | exit 1 with 4 HOLDs: TERMS_VERSION placeholder, NEON_AUTH_BASE_URL empty, verifyNeonJwt STUB, and D1 database_id local-only. These are the same holds as run1. |
| git checkout -- app/package-lock.json | done; `git status` shows nothing modified under app\ |

## Where each skill sits

### I.A.1 Keep the skill short
- **Level:** 2. Read the note on the call below.
- **Why:** The lift does what run1's lifting case asked. The check now counts the saved file with history (`fileCount`) and gives `trimAsk` with the real count. The repeat check now reads every line the agent wrote and says where each line sits. L3 needs the skill to stay brief and usable on its own, with reader needs weighed against what can go. Counting history broke that: once What changed alone passes 600 words, `next` is the trim ask for every draft, however short. A trim cannot get under 600, and the missing or unclear parts a reader needs never become the next step. The decider may read the next-step order as gray, as QUIRKS.md line 19 keeps it. In that case this sits at L3, with the case below as a matrix gap.
- **Evidence:**
  - check.ts 14-19 `fileCount` renders `[...h, next]` in the skill's own format. routes.ts 192-193 calls it.
  - check.ts 42-53 `agentLines` and 147-156 hold the repeat check. check.ts 164-166 sets the order: trim, then missing, then unclear.
  - Case A1: at v2-v8 the check counts 420/516/612/708/804/900/996. The saved files are 415/511/607/703/799/895/991, so the count is the saved file plus the next version line. At v8, next = "The file is 996 words. …".
  - A1b: v1 counts 319 and goes to save.
  - A1c: md 996, txt 975, json 1201.
  - A3: "Cut both." is named at avoid.maybe.steer and pitfall_patterns[0].steer.
  - A3b: use_when.work = steer_clear_when.work is named.
  - **A6 (new):** the base draft with its summary cut to "A plain voice." and no when parts, checked at version 9, counts 972 words. standalone shows when_to_use and when_to_steer_clear "missing", but next = "The file is 972 words. What does a reader need…, and what can go?".
  - A7: a thin use_when at version 9 also gets the trim ask, not the unclear ask.
  - A5: a trim reading that cuts "When to use it" is still accepted. readings.ts did not change.
- **Lifting case:** A6. At version 9, where the What changed history alone passes 600 words, `GET /voice-skills/:id/draft/check` on a short draft with no `use_when` and no `steer_clear_when` should give "Write the missing parts: when to use, when to steer clear." as next, not `trimAsk`. When the trim ask does come, it should say what part of the counted file the agent can cut.
- **What the work already does well:** the count is the real file, in the skill's own format. The `counted` line says exactly what was counted. Repeats now cover all 14 agent-written fields, including points_to, with where each sits. v1 still goes straight to save.

### I.A.3 Check standalone usability
- **Level:** 3.
- **Why:**
  - The lift deepens L1/L3. `partsRead` gives each of the four parts present, missing or unclear, names the thin entries and the reason, and `shorthandAll` names workshop words wherever they sit.
  - The standalone reading (L2) is unchanged and still holds. It needs a piece after the save, file_only, and gaps by part.
  - There is no regression: C1-C7 match run1, and a clean draft comes back clean.
  - L4 needs an overall judgment that use conditions, moves, examples and exclusions form one coherent guide. Nothing here gives that.
- **Evidence:**
  - check.ts 21-39 (realWords, CLEAR_PAIR_WORDS 4, CLEAR_LINE_WORDS 2), 56-69 `partsRead`, 72-74 `shorthandAll`. invites.ts adds `shorthandAsk` and `unclearAsk`.
  - U1: clean, all present, next = save.
  - U2: "stuff"/"x" is unclear and names use_when[0].
  - U6: points_to "it" and steer "Cut." are unclear.
  - U7: a draft with a thin use_when and steer_clear_when missing gets "Write the missing parts: when to steer clear.", so missing comes before unclear.
  - S1: P1 in moves.land.sentence and "taste claim" in avoid.maybe.steer are named.
  - C1 ok. C2 refuses an older piece. C3 refuses a reading without file_only.
  - C6 shows "a move has no example" with next = save, and the save refuses. C7 names the missing when parts.

## What changed since run1

Closed:
- Gap: the word count excluded history. It now counts the file with history (A1, the run1 lifting case).
- Gap: the repeat check skipped pitfall_patterns, steer_clear_when, use_when.work and points_to. It now reads all of them (A3, A3b, A3c).
- Quirk: the test passed the word count directly. The new test checks `fileCount` against `render` at version 9. The older tests still pass `100`.

Still open:
- Gap: the agent cannot trim the history. This now matters more; see the A6 gap below.
- The trim ask comes before missing parts (A2, A6).
- parts_a_reader_needs lists 3 parts; standalone has 4 keys (A4).
- A move with no example gets next = save (C6).
- v1 saves without when parts.
- fit is accepted with no when parts (readings.ts unchanged).
- trim can cut "When to use it" (A5).
- standalone accepts a one-word no_gaps and an empty habits_steered (C4), and does not check moves_used (C5).
- check:deploy holds.

New: A6/A7, plus the quirks marked new below.

## Matrix gaps
- Once What changed alone passes 600 words, every draft check's next is the trim ask, so missing parts, unclear parts and "Save the draft" never come next again (A6, A7).
- The agent still has no way to trim or summarize the What changed history, which now makes up most of the counted file (A1: 96 words per version).
- `fileCount` cannot count the `changes` sent at save, so a save can carry the file from 516 words to 780 with no trim ask at that step (A1d).

## Quirks
- The trim ask still comes before "Write the missing parts", and the unclear ask comes after both (A2, U7).
- parts_a_reader_needs still lists 3 parts while standalone has 4 keys (A4).
- A move with no example still gets next = save, which the save then refuses (C6).
- A trim reading can still cut "When to use it" (A5).
- Standalone still accepts a one-word no_gaps, an empty habits_steered, and moves_used unchecked against the piece (C4, C5).
- New: the repeat list reports ambiguous[i].traced_to ids such as "land" as a repeated sentence, though the file prints a move name there (A3d).
- New: a short pair that a reader would understand reads as unclear: "toasts"/"a wedding" has 3 real words and "eulogies"/"grief" has 2 (U3, U4).
- New: filler outside the placeholder list reads as clear, for example "various kinds of writing"/"when it seems right" (U5). QUIRKS.md line 22 already records this.
- New: ordinary English on the shorthand list ("knot", "seam") is named as workshop shorthand, and that ask comes before trim (S2).
- New: the fixture's own `points_to` "it shows the move" on four examples is listed as a repeat, which is accurate but noisy (A3).
- check:deploy holds on the same 4 items.

## Line ranges needed from the Chair
None. Every read was complete.
