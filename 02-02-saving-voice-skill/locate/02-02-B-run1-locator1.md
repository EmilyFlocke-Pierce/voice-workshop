# Locate 02-02-B, run 1: Locator 1

Slice 02-02 Saving voice skill. Domain I (Voice skill authoring), thread Write chosen moves with examples. The repo is on `main` at HEAD `08d500f`, and the commit under review is `35d3699`. `git diff --stat 35d3699 HEAD -- app` is empty, so every line number below is at `35d3699`. This locate covers three skills only: I.B.1, I.B.2, I.B.3.

## Summary

| Skill | Level | One line |
|---|---|---|
| I.B.1 pick chosen repeats only | 3 | Moves take standing taste claims only: default, unclear, and superseded claims are refused, and an avoid item takes default claims only. The audit names what is included, missing, and untraceable. The first save refuses a missing chosen repeat unless `left_out` says why. |
| I.B.2 write each move as a plain sentence | 3 | `sentenceShape` names a label, a fragment with no sentence end, and a move under five words. Moves citing the same claim, or sharing most stems, are named as possibly the same thing. Unchosen repeats cannot enter a move. |
| I.B.3 attach an example from a piece | 2 | Quotes are checked word for word, `points_to` is required, and the check flags an old habit's passage (exact or near) and a piece outside the pattern's instances. But a passage from an instance piece that does not show the move, such as another move's instance, passes with no flag. |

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
| `npm run test:voice` | 12 of 12 pass |
| `npm run walkthrough` | **300 of 300 checks passed**. This was the second run today, and `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with "Deploy holds: 4 item(s)": the TERMS_VERSION placeholder, an empty NEON_AUTH_BASE_URL, the `verifyNeonJwt` stub, and a local-only D1 `database_id`. These are deploy holds that wait on Emily, not code failures. |

After the checks I ran `git checkout -- app/package-lock.json` from the repo root.

My own cases are in `locate/02-02-B-run1-locator1-cases.mjs`, and their output is in `locate/02-02-B-run1-locator1-cases.out.txt`. The script imports `app/src/voice/` content, sources, check, and save read-only. It uses the fixture from `app/test/voice.test.ts` lines 20-68, with later claims added where a case says so. It writes nothing under `app/`.

---

## I.B.1 pick chosen repeats only: Level 3

**Why.** `buildSources` sorts the latest claim per pattern name into three groups (`sources.ts` lines 44-74):
- chosen (`taste`)
- old habits (`default`)
- not chosen (every other kind)

`sourcesView` shows all three, plus which claims were overridden.

`readDraft` enforces the selection:
- A move must cite claims, and only standing taste claims (`content.ts` lines 90-97).
- An avoid item takes default claims only (lines 109-117).

`audit` then checks the selection against the stated choices (`check.ts` lines 12-25):
- `included`, with the moves each claim sits in
- `missing`, chosen repeats with no move
- `untraceable`, a move naming no claim, or a claim that no longer stands

`planSave` refuses a first save with a chosen repeat missing, unless `left_out` gives a why (`save.ts` lines 56-59). That is L3. L4 would need the boundary for ambiguous or overlapping patterns derived from the stated choices. Today an overridden name is settled only by "latest claim stands" (lines 44-58), and nothing weighs two differently named patterns that cover the same move.

**Evidence.**
- Own case 1a: chosen is `cl` and `cf`; old habits are `ct` and `cm`; not chosen is `co2` (unclear). `co` was overridden by `co2` on "One-word ending".
- Own case 1b. Each of these drafts is refused with its own line:
  - a move citing `ct` (default)
  - a move citing `co` (an earlier claim)
  - a move citing `co2` (unclear)
  - a move citing `cl` plus `ct`
  - an avoid item citing `cl`
- Own case 1c: the audit names `cf` "plain fact first" as missing when the fact move is left out.
- Own case 1d: save v1 returns a 409 asking for `cf`. With `left_out` and a why, it saves v1 and keeps the reason.
- Own case 1g: after a later look back re-claims "Short landing" as default (`cl2`), the saved move `land` is `untraceable` ("cl is no longer a standing taste claim"), and a redraft citing `cl` is refused.
- test:voice:
  - "sources: taste is chosen, default is an old habit, and the latest claim per pattern name stands" (line 77)
  - "guards on the draft ..." (line 87)
  - "the selection audit: included, missing, and untraceable" (line 102)
  - "the save: version 1 asks about a chosen repeat left out, and takes left_out with why" (line 151)
- Walkthrough lines 1214, 1222, 1232, and 1239 pass.
- Gray (quirks, do not move the level):
  - 1e: after v1 saved `cf` in `left_out`, the check still names `cf` as missing and repeats the add-or-say-why ask as its next move. It never reads the version's `left_out`.
  - 1f: a taste claim made after v1 (`cq`) is named missing by the check, but a v2 save goes through with no ask. `save.ts` only asks about missing chosen repeats on the first save.

## I.B.2 write each move as a plain sentence: Level 3

**Why.** `sentenceShape` names three problems (`check.ts` lines 27-33):
- a move that does not end as a sentence
- a move under five words
- a "Label: ..." form

`draftCheck` names two moves as "These two may say the same thing." when they cite the same claim or share at least 70% of their stems (lines 35-41, 52-56). Unchosen repeats cannot enter a move (I.B.1 guards). Moves render one per line with their id (`render.ts` lines 46-50). That is L3: distinct behaviors are told apart on clear cases, and only chosen repeats are written. L4 would need the sentences organized into an account of how the moves work together. The summary is free text, with only a shorthand check and a `summary` reading.

**Evidence.**
- Own case 2a:
  - "Short landing." is named as under five words.
  - "Landing: short last line." is named as a label and under five words.
  - "Ends short" is named as not a sentence and under five words.
  - "I end a piece on a short sentence that lets it land." passes.
- Own case 2b: `fact` ("... before the feeling.") and `fact2` ("... before any feeling.", same claim) are each named as overlapping the other.
- test:voice "sentence shape, overlap, shorthand, length, and the trim invitation" (line 125) and walkthrough line 1226 ("each move sentence is read for shape: a label with no sentence is named") pass.
- Gray (quirks, do not move the level):
  - 2a: "Short sentences at the very end." has no verb and passes, because the shape rule is surface only.
  - 2c: a paraphrase of `land` ("Every piece closes on a brief line of a few words.") written under the fact claim `cf` is not named as overlapping. The audit counts `cf` as included.
  - 2d: one sentence carrying two chosen repeats (`cl`, `cf`) passes, and the audit counts both as included.
  - 2e: with a label-shaped move, the check's `next` is still "Save the draft as the next version", and the save stores it. Shape flags never become the next move.

## I.B.3 attach an example from a piece: Level 2

**Why.** Each example is checked as follows:
- Its `quote` must be in its try word for word, and `points_to` is required (`content.ts` lines 42-52, 98-103).
- The check flags an example that overlaps an old habit's passage, exact or near, from both the default claims' instances and the avoid items' `shows_as` (`check.ts` lines 57-64; `match.ts` lines 10-45).
- It flags an example from a piece outside the move's claim instances (`check.ts` lines 65-66), and asks about an example carried onto a revised move (line 68).
- `next` asks to replace or qualify an unqualified flagged example (line 95). A `qualifier` keeps the flag in the check and renders as "Note:" in the file (`render.ts` line 49).

That is L2, with much of L3 in place. L3 is not held on one clear case on the incidental-feature side. The outside check compares only the try id. It never compares the example's words with the instance quotes it already holds (`w.sources.byId.get(id).instances[].quote`). So a passage from an instance piece that shows a different feature passes unflagged.

**Evidence.**
- Own case 3b, the clear case: `land` (short last line, instance "It held." in t1 and t3) gets the example "The kettle boiled at six." from t1, with `points_to` "the piece lands". The flags come back `[]`. That passage is the `cf` (plain fact first) instance in the same piece, so it shows another move.
- Own cases on the side that holds:
  - 3a: `land` with "It held." from t1 has no flag.
  - 3c: "It held." from t5 gets "This piece is not one of the pattern's instances; is the move here?".
  - 3d: `fact` with "There is a crack in the cup." gets the habit flags and the outside flag.
  - 3e: "Maybe he waits for someone." gets "This passage also shows the habit maybe softening.".
  - 3f: a quote not in the try, and an example with no `points_to`, are refused.
  - 3g: a qualified flagged example keeps its flags beside the qualifier, and `next` moves on to the lookalike ask.
- test:voice "example flags: an old habit's passage, a piece outside the instances, and an example carried over onto a revised move" (line 114) passes. Walkthrough lines 1221 and 1237 pass ("the check flags an example that also shows an old habit and sits outside the pattern's instances"; "the replaced example carries no flag; the qualified example keeps its flag beside the agent's qualifier").

**The one case that lifts it.** For the move `land` (claim `cl`, instances "It held." in t1 and t3), an example quoting "The kettle boiled at six." from t1 comes back from `GET /voice-skills/:id/draft/check` with a flag asking whether the move is in this passage. For example, the flag would apply when the quote neither overlaps nor near-matches any instance quote of the move's claims.

**What it already does well.**
- Every passage is the agent's own words, checked as written.
- An old habit's passage is caught exact or near.
- A piece outside the instances is flagged.
- A carried-over example on a revised move is asked about.
- A qualifier keeps both the flag and the reader's note.

---

## Matrix gaps (one sentence each)

- I.B.3: the outside check compares try ids only (`check.ts` lines 65-66), so a passage from an instance piece that shows another feature, or another move's instance, is never flagged.
- I.B.1: `draftCheck`'s audit never reads the saved version's `left_out`, so a chosen repeat left out on purpose, with a why, stays "missing", and its ask stays the next move on every later check.
- I.B.1: `planSave` checks for a missing chosen repeat only on the first save (`save.ts` line 56), so a taste claim made after version 1 can stay out of every later version without a `left_out` reason.

## Quirks (one sentence each)

- `sentenceShape` reads surface form only, so a five-word fragment that ends in a period ("Short sentences at the very end.") passes.
- A paraphrase of one move written under another chosen claim is not named as overlapping, because overlap needs a shared claim or 70% shared stems.
- One move sentence can carry two chosen repeats, and the audit counts both as included.
- Shape flags and "may say the same thing" never become the check's next move, and the save stores a label-shaped move.
- A habit's passage is flagged twice, once under the claim's pattern name and once under the avoid item's `habit`. The second reads "Opening with There is.." with a doubled period, because `habitFlag` adds a period after a habit that already ends in one.
- Because the next move checks for missing repeats first, a flagged example on a draft whose only missing repeat was left out on purpose is never surfaced as the next move (own case 3h).

## Level sentences

None seem off for these three. A reading note for I.B.3: "an incidental feature" is read here as a passage that does not carry the chosen repeat's wording or feature, even when it sits in a piece where the repeat occurs.

## Line ranges from the Chair

None needed. Every file was read in full at `35d3699` through `git show 35d3699:path`.

## Housekeeping

- The checks ran one at a time, and the walkthrough stopped its own dev server. My case script ran once and exited.
- `app/` is unedited, and `app/package-lock.json` was restored.
- `git status --short` shows only untracked locate folders. The new files are this report and its case files in `02-02-saving-voice-skill/locate/`, beside the 02-02-A files from earlier tonight. Untracked files in `02-01-.../locate/` and `02-03-.../locate/` were there before this run.
- Keys, tokens, and `app/.dev.vars` were not read.
