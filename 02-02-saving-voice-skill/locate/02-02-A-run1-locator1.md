# Locate 02-02-A, run 1: Locator 1

Slice 02-02 Saving voice skill. Domain I (Voice skill authoring), thread Make the skill usable. Repo `main` at HEAD `08d500f`. The commit under review is `35d3699`. `git diff --stat 35d3699 HEAD -- app` is empty, so the working tree's `app/` matches `35d3699`, and every line number below is at `35d3699`. This locate covers three skills only: I.A.1, I.A.2, I.A.3.

## Summary

| Skill | Level | One line |
|---|---|---|
| I.A.1 Keep the skill short | 2 | Repeated-sentence checks, the parts list, and the `trim` reading (`cut` beside `kept`) support trimming. But the check counts the draft without the file's "What changed" history, and it reads only some sections for repeats. So a saved file past 600 words gets "Save the draft", and the same sentence in two sections goes unnamed. |
| I.A.2 State when to use it | 3 | `use_when` needs a `cue` and `steer_clear_when` needs a `why`. A `fit` reading ties an assignment to the saved move and avoid ids, takes yes, partly, or no, and refuses ids that are not in the version. |
| I.A.3 Check standalone usability | 3 | The check marks each standalone part present or missing. A `standalone` reading needs `file_only`, a piece written after the save, the moves used, and gaps by part (part, unclear, needs). An older piece is refused. |

I name no L4. None of the three matches its own level_4 sentence.

## Checks (from `app/`, in order)

| Check | Result |
|---|---|
| `npm install` | up to date, 82 packages audited, 0 vulnerabilities |
| `npm run db:local` | No migrations to apply (exit 0) |
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:feedback` | 19 of 19 pass |
| `npm run test:prompts` | 8 of 8 pass |
| `npm run test:split` | 6 of 6 pass |
| `npm run test:terms` | 6 of 6 pass |
| `npm run test:styles` | 10 of 10 pass |
| `npm run test:lookback` | 32 of 32 pass |
| `npm run test:layers` | 8 of 8 pass |
| `npm run test:stacks` | 14 of 14 pass |
| `npm run test:voice` | 12 of 12 pass. The drift timing over 50 pieces ran at 200 ms. |
| `npm run walkthrough` | **300 of 300 checks passed**. One run; `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` STUB, local-only D1 `database_id`. These are deploy holds that wait on Emily, not code failures. |

After the checks I ran `git checkout -- app/package-lock.json` from the repo root, because `npm install` had marked it modified.

My own cases are in `locate/02-02-A-run1-locator1-cases.mjs`, and their output is in `locate/02-02-A-run1-locator1-cases.out.txt`. The script imports `app/src/voice/` content, sources, render, check, save, and readings read-only, using the fixture from `app/test/voice.test.ts` lines 20-68. It writes nothing under `app/`.

---

## I.A.1 Keep the skill short: Level 2

**Why.** The code supports trimming that keeps the parts a reader needs:
- `draftCheck` names repeated sentences, moves that may say the same thing, and the parts a reader needs (`check.ts` lines 52-56, 86-90).
- Past `TRIM_FROM_WORDS` (600) its next move is `trimAsk` (lines 10, 97).
- A `trim` reading needs `cut` (part, why) beside `kept` (part, needs) (`readings.ts` lines 57-61).

That is L2. L3 fails on two clear cases.
- The words counted are not the file's words. `routes.ts` line 193 counts `wordCount(render(skill, [next], "md"))`, the draft rendered alone as one version. The saved file is `render(skill, hist, ...)` (line 222), which carries every version's "What changed" lines with full quoted sources (`render.ts` lines 20-36, 63). So "brief" is measured on something the reader never opens, and `trimAsk` says "The file is N words" with the wrong N.
- The repeat check reads only the summary, move sentences, the avoid habit/pitfall/steer, and the `use_when` cue (`check.ts` line 86). It never reads `pitfall_patterns`, `steer_clear_when`, `use_when.work`, or `points_to`.

L4 would need a compact structure built to keep duplication low, for example history kept apart from the usable body, or quotes stated once and referenced.

**Evidence.**
- Own case A1. The content stays the same while revisions add history. The check counts 319 words at every version, while the file grows 415, 511, 607 (version 4), and 991 (version 8). At version 8 `draftCheck.next` is "Save the draft as the next version: POST /voice-skills/:id/save.", not the trim invitation.
- Own case A3. "Cut both." appears as the `maybe` avoid steer and again as the `pitfall_patterns` steer. `length.repeated` is `[]`.
- Positive side, from test:voice "sentence shape, overlap, shorthand, length, and the trim invitation" (`voice.test.ts` from line 125):
  - repeated sentences across agent sentences are named;
  - `SAME_THING` is named for overlapping moves;
  - `trimAsk` fires at 650 words.
  The test passes the word count in directly (lines 129, 133), so it never covers how `routes.ts` computes the count.
- Walkthrough "I.A.1 (stand-in) (i): a trim reading weighs what can go against what a reader needs" (line 1254) passes.
- Own case A4. A `trim` reading with `cut` only is refused. Gray (quirk): a `trim` reading that cuts "When to use it" is accepted; the weighing stays the agent's call.

**The one case that lifts it.** A saved skill at version 4 whose file passes 600 words, but whose draft alone does not, gets `trimAsk` with the file's real word count from `GET /voice-skills/:id/draft/check`. The same check also names a sentence that repeats between an avoid `steer` and a `pitfall_patterns` `steer`.

**What it already does well.**
- Every reader part is listed, and the check marks it present or missing.
- Moves citing the same claim or sharing most stems are named.
- The trim reading needs both sides of the weighing.
- `skill_chars` (12000) caps the full render, history included (`routes.ts` lines 178, 223).

## I.A.2 State when to use it: Level 3

**Why.**
- `readDraft` takes `use_when` with a `work` (kind of work or audience) and a `cue`, and `steer_clear_when` with a `work` and a `why` (`content.ts` lines 72-79). The file renders both, "When to use it" and "When to steer clear" (`render.ts` lines 44-45). That is L2.
- At L3, the `fit` reading assesses a new assignment against the version's own moves and pitfalls (`readings.ts` lines 62-71). `fits` takes yes, partly, or no. `moves_that_fit` and `pitfalls_in_play` must be ids in that version. Moves are needed unless the fit is "no". A pitfall is needed whenever the version has avoid items, and a `why` explains the call.

L4 would need a decision principle drawn from the voice's effects and boundaries that gets revised when practice changes the voice. Today `fit` readings are write-once and are not fed back into `use_when` (QUIRKS: readings are write-once).

**Evidence.**
- Own cases B2 to B7, both sides:
  - B2: yes with `land`, `fact`, and `there` stores.
  - B6: partly with `fact` and `maybe` stores.
  - B3: yes with no moves is refused ("moves_that_fit names the saved moves ...").
  - B4: no with no pitfall is refused.
  - B5: an avoid id (`there`) named as a move is refused ("there is not a move in version 1").
  - B7: "maybe" is not a value of `fits`.
- Walkthrough "I.A.2 (stand-in) (j): a fit reading ties an assignment to saved moves and pitfalls, one that fits and one that steers clear" (lines 1256-1259) passes. The "no" reading draws its assignment from `GET /prompt`.
- Gray (quirk, does not move the level), own cases B1 and B8:
  - `planSave` saves version 1 with no `use_when` and no `steer_clear_when` (`save.ts` lines 44-59 require moves and examples only), and the file reads "- (not written yet)" under both headings.
  - A `fit` reading on that version stores.
  - The check names both parts missing (C7), so the call stays the agent's.

## I.A.3 Check standalone usability: Level 3

**Why.**
- `draftCheck.standalone` names each standalone part as present or missing: `when_to_use`, `moves_with_examples` (or "a move has no example"), `steer_away_from`, and `when_to_steer_clear` (`check.ts` lines 46-51). That is L1. Applying the file to a new piece is L2.
- At L3, a `standalone` reading diagnoses where the file alone falls short (`readings.ts` lines 72-86). It needs:
  - `file_only: true`;
  - a try written after that version was saved, so a piece from before the file is refused;
  - `moves_used`, checked against the version's ids;
  - `gaps`, each a part, what was unclear, and what it needs, or `no_gaps`.

L4 would need the check turned into a judgment of whether the file works as a complete shared guide. Today nothing reads the gaps back into the next draft or the check.

**Evidence.**
- Own cases C1 to C3, both sides:
  - C1: a piece after the save, with two gaps by part, stores.
  - C2: piece `t1`, from before the save, is refused ("try t1 was written before version 1 was saved ...").
  - C3: a reading without `file_only` is refused.
- Own case C7: on a version saved without the "when" parts, the check names `when_to_use` and `when_to_steer_clear` as "missing".
- Walkthrough "I.A.3 (stand-in): the check lists each standalone part as present or missing" (line 1225) and "I.A.3 (stand-in) (k): a standalone reading rests on a piece written after the save, with two gaps by part; an older piece is refused" (lines 1261-1263) pass. test:voice "readings: check, standalone, ..." passes.
- Gray (quirks, do not move the level):
  - C4: `no_gaps: "none"` is accepted, though the line asks how each part was checked. `habits_steered` can be empty while the version has two avoid items.
  - C5: `moves_used: ["land"]` is accepted for a piece that ends "It stayed."; the piece is not matched against the moves.
  - `file_only` is the agent's own word. QUIRKS already names the cold-agent trial (A2) as the truer reading.

---

## Matrix gaps (one sentence each)

- I.A.1: the draft check counts words on the draft rendered alone (`routes.ts` line 193), while the saved file carries every version's "What changed" lines (`render.ts` lines 20-36), so the 600-word invitation misses files that grow through revisions and misstates the file's length.
- I.A.1: the repeated-sentence check (`check.ts` line 86) never reads `pitfall_patterns`, `steer_clear_when`, `use_when.work`, or `points_to`, so the same sentence in an avoid steer and a pitfall steer goes unnamed.
- I.A.1: the "What changed" history is part of the file but cannot be trimmed by the agent, so a trim reading can name it in `cut` and nothing changes.

## Quirks (one sentence each)

- A draft past 600 words that also lacks `use_when` gets the trim invitation as its one next move before "Write the missing parts" (`check.ts` lines 97-98, own case A2).
- `length.parts_a_reader_needs` lists three parts, while `standalone` checks four (it adds `when_to_steer_clear`) (`check.ts` lines 46-51, 90).
- A move with no example shows as "a move has no example" in `standalone`, but `next` says "Save the draft" and the save then refuses (own case C6; `check.ts` line 98 looks only for "missing").
- Version 1 saves with no `use_when` or `steer_clear_when`, and the file prints "- (not written yet)" (own case B1).
- A `fit` reading stores on a version that has no `use_when` or `steer_clear_when` (own case B8).
- A `trim` reading can cut "When to use it" with no word back (own case A4).
- A `standalone` reading accepts a one-word `no_gaps`, an empty `habits_steered`, and `moves_used` that the piece does not show (own cases C4, C5).
- test:voice passes the word count into `draftCheck` directly, so how `routes.ts` computes it is never covered.
- `check:deploy` exits 1 on four deploy holds (terms, Auth URL, JWT stub, local D1 id); that is the deploy gate, not 02-02 code.

## Level sentences

None seem off for these three. A reading note for I.A.1: the level_3 sentence's "brief" is about the skill a reader opens. I read that as the rendered file, history included, not the draft alone.

## Line ranges from the Chair

None needed. Every file was read in full at `35d3699` through `git show 35d3699:path`.

## Housekeeping

- The checks ran one at a time, and the walkthrough stopped its own dev server. My case script ran once and exited.
- `app/` is unedited, and `app/package-lock.json` was restored with `git checkout -- app/package-lock.json`.
- `git status --short` shows only untracked locate folders: this report's folder, plus earlier untracked locate files in `02-01-.../locate/` and `02-03-.../locate/` that were there before this run.
- Keys, tokens, and `app/.dev.vars` were not read.
