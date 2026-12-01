# Locate 02-02-AC, relocate: Locator 1

Slice 02-02 Saving voice skill. Domain I (Voice skill authoring). The repo is on `main` at HEAD `c20e387`, which is also the commit to read. The working tree under `app/` matches HEAD, and every line number below is at `c20e387`. This relocate covers five skills: I.A.1 and I.A.3 (thread Make the skill usable) and I.C.1, I.C.2, I.C.3 (thread Record what to avoid).

I.A.1 is relocate 2 of the lift at `83f73d5` (after relocate 1 sat it at L2* at `004e435`). I.A.3 was already L3* at relocate 1; this is a recheck after the I.C lift. I.C.1 to I.C.3 are relocated after the I.C lift in `c20e387`. In run 1 I sat I.C.1 at L2 and I.C.2 and I.C.3 at L2; the other locator sat I.C.2 and I.C.3 at L1, and `MANIFEST.md` recorded those as L1*.

## Summary

| Skill | Where it sits |
|---|---|
| I.A.1 Keep the skill short | L3 |
| I.A.3 Check standalone usability | L3 |
| I.C.1 identify old habits to exclude | L3 |
| I.C.2 list voice pitfalls to steer away from | L3 |
| I.C.3 contrast chosen moves against avoided ones | L3 |

I name no L4. None of the five matches its own level_4 sentence.

---

## I.A.1 Keep the skill short

**Skill.** I.A.1 Keep the skill short.

**Where it sits.** L3.

**Why.** Lift 2, already in at `83f73d5` and still the work at `c20e387`, closes the case relocate 1 named. At version 9, with What changed alone past 600 words, a short draft missing `use_when` and `steer_clear_when` now gets "Write the missing parts: when to use, when to steer clear." and not the trim ask (own case A6: 844 words, 637 of them not cuttable). A complete draft at the same point gets the split trim ask: 215 words in the parts the agent wrote, 637 in history and the frame, and the three biggest cuttable parts with their words (A6b). A check sitting at 600 words still says Save, and a save whose `changes` would carry the file to 808 words is held until the draft is cut or the save carries `trim` with `kept` and `needs` (A1d). A short version 1 still goes straight to save (259 words, A1b). That is L3: the check prioritizes what a reader needs, then weighs what can be cut against what cannot. L4 would need a compact structure that stays easy to revise as history grows. Today the agent still cannot cut What changed, so once that history alone is past 600, every later save needs `trim` (the open quirk in `QUIRKS.md`). The I.C lift did not change this path; missing parts still come before the trim ask (`check.ts` lines 314-316).

**Where in the code.**
- `app/src/voice/check.ts` 10, 33-49: `TRIM_FROM_WORDS`, `lengthSplit`.
- `app/src/voice/check.ts` 52-56: `fileCount` counts the file as it would be saved, history included, and warns that `changes` at save add to it.
- `app/src/voice/check.ts` 62-78: `saveLengthGate`.
- `app/src/voice/check.ts` 108-119, 300: `agentLines` and the repeat check.
- `app/src/voice/check.ts` 314-316: missing parts before the trim ask; the trim ask uses `trimAskSplit`.
- `app/src/voice/invites.ts` 23-24: `trimAskSplit`.
- test:voice: the two "I.A.1 lift" tests and the three "I.A.1 lift 2" tests.
- Walkthrough: all five I.A.1 lift and lift 2 lines pass.

**What changed since relocate 1 (at `004e435`).** The lifting case A6 now holds, the trim ask splits cuttable parts from history, and a save that would pass 600 because of `changes` is held. I move this from L2 to L3.

---

## I.A.3 Check standalone usability

**Skill.** I.A.3 Check standalone usability.

**Where it sits.** L3.

**Why.** Relocate 1 sat this at L3, and the I.C lift does not move it. `partsRead` still gives each standalone part present, missing, or unclear, with the thin entry and why. A `use_when` of "stuff" / "x" reads as unclear (U2). A plain complete draft comes back clean and goes to Save (U1). A draft missing its when parts, even at a short file, gets "Write the missing parts: when to use, when to steer clear." (U-missing). The standalone reading is unchanged: `file_only`, a try written after the save, moves used, habits steered, and gaps by part. The I.C lift deepens the same substance read: `said`, `as_pitfall`, `habit`, empty `shows_as`, pitfall-pattern lines, lookalike boundaries, and ambiguous features now take the real-words rule too (`check.ts` lines 126-141). That helps I.C and does not weaken I.A.3. L4 would need a judgment that use conditions, moves, examples, and exclusions form one coherent guide. Nothing here gives that.

**Where in the code.**
- `app/src/voice/check.ts` 81-99, 123-151: `realWords`, `partsRead`.
- `app/src/voice/check.ts` 154-156: `shorthandAll`.
- `app/src/voice/readings.ts` 72-86: standalone reading.
- test:voice "I.A.3 lift: a thin part reads as unclear..." (line 327).
- Walkthrough: the three I.A.3 lift lines pass, and the standalone reading line is unchanged.

**What changed since relocate 1.** No drop. The substance read now also covers avoid, pitfall-pattern, lookalike, and ambiguous lines. I keep this at L3.

---

## I.C.1 identify old habits to exclude

**Skill.** I.C.1 identify old habits to exclude.

**Where it sits.** L3.

**Why.** The lift closes the run 1 next case. `habitAudit` reads standing default claims against avoid the way `audit` reads taste claims against moves (`check.ts` lines 160-166). A draft that cites only `ct` now names `cm` (maybe softening) as missing, `next` is `habitMissingAsk`, and version 1 returns 409 until the habit is added or `left_out` says why (own case 1f). `left_out` now takes an old habit as well as a taste claim (`save.ts` lines 50, 59-61). `said`, `as_pitfall`, and the habit name take the real-words rule, so said "a" and as_pitfall "x", or a one-word said such as "room", read as too little (1h, 1k). A pitfall made only of the said words is named: "only repeats what you said; name the pitfall it makes in your writing" (1i, `pitfallCopies` at `check.ts` lines 101-105). That is L3: each named habit is either interpreted as a specific pitfall or accounted for. L4 would need those habits synthesized into guidance for future work that protects the intended voice. `pitfall_patterns` belongs to I.C.2.

**Where in the code.**
- `app/src/voice/content.ts` 106-126: avoid items still take default claims only, and `said` is checked word for word.
- `app/src/voice/check.ts` 101-105, 126-133: `pitfallCopies` and the real-words read of habit, said, and as_pitfall.
- `app/src/voice/check.ts` 160-166, 233, 307: `habitAudit`, and the ask comes before save.
- `app/src/voice/save.ts` 7, 50, 59-61: version 1 gate; `left_out` takes a named habit.
- `app/src/voice/invites.ts` 13-14: `habitMissingAsk`.
- test:voice "I.C.1 lift: a named habit left out of avoid is named before save..." (line 368).
- Walkthrough: both "I.C.1 lift (stand-in)" lines pass, and the three earlier I.C.1 lines still pass.

**What already holds, and what changed since run 1.** Run 1's L2 guards still hold (default claims only, no inferred `said`). The lifting case 1f now holds, and thin or copied pitfalls are named. I move this from L2 to L3.

---

## I.C.2 list voice pitfalls to steer away from

**Skill.** I.C.2 list voice pitfalls to steer away from.

**Where it sits.** L3.

**Why.** The lift closes the run 1 next case and the empty-`shows_as` gap. `shares_pieces_with` now reads each habit's `shows_as` and its claim instances (`check.ts` lines 234-235, 252; `habitSide` at 173). With `there`'s passage in t2 and `maybe`'s in t4, the two still list each other, because both claims have instances in t2 and t4 (own case 2f). When they share pieces and no `pitfall_patterns` entry covers them, the check names a `pitfall_candidate`: "maybe and there show in the same pieces. Do they pull together? If so, name how in pitfall_patterns." (2i, line 255). Empty `shows_as` reads as unclear (2c). A move's own instance standing as the habit's appearance is flagged: "It held." as There is `shows_as` gets "This passage is an instance of the move land, not of the habit." (2d). A passage on neither side is flagged with `OUTSIDE_HABIT_FLAG`. `readDraft` refuses a repeated id or the same group twice (`content.ts` lines 135-138). How they pull and the steer take the real-words rule. A pattern that covers the pair renders as before, and the candidate list is then empty. That is L3: combined pitfalls are assessed from the pieces, and the agent can turn that into `how_they_pull` and `steer`. L4 would need a general principle that anticipates related future drift.

**Where in the code.**
- `app/src/voice/content.ts` 122, 131-140: `shows_as`, `pitfall_patterns` with distinct ids and unique groups.
- `app/src/voice/check.ts` 135, 234-255: empty `shows_as`, `shows_as` flags, `shares_pieces_with`, `pitfall_candidates`.
- `app/src/voice/invites.ts` 15-17, 22: `moveInstanceFlag`, `OUTSIDE_HABIT_FLAG`, `showsAsAsk`, `pitfallCandidateLine`.
- `app/src/voice/render.ts` 51-57: Steer away from, and the "Together, ..." line (unchanged).
- test:voice "I.C.2 lift: a move's instance standing as the habit's appearance is flagged..." (line 392).
- Walkthrough: both "I.C.2 lift (stand-in)" lines pass, and (g) still passes.

**What already holds, and what changed since run 1.** Run 1 already listed each pitfall by name, with checked quotes and a steer (I sat this at L2). The lifting case 2f now holds, empty `shows_as` and a move's instance are flagged, and shared pieces with no pattern are named. I move this from L2 to L3.

---

## I.C.3 contrast chosen moves against avoided ones

**Skill.** I.C.3 contrast chosen moves against avoided ones.

**Where it sits.** L3.

**Why.** The lift closes the run 1 next case and the swapped-quote gap. Each lookalike quote is read against its side: the move's examples and its claims' instances, or the habit's passages and its claims' instances (`moveSide` / `habitSide`, `check.ts` lines 171-173, 257-266). A pair with the quotes swapped is flagged and `next` asks "Which side does each quote belong to?" (own case 3c). The right-way pair (kettle and crack) stays clean and goes to Save. Candidates stay open per move and habit pair, so writing fact/there does not quiet plain/there or plain/maybe (3f, lines 286, 312). An ambiguous passage that holds a habit's instance word for word, with nothing from the move's side, is flagged when traced to the move: "Maybe it was always there." traced to `fact` gets "This passage holds "Maybe it was always there." from the habit maybe word for word, and is traced to the move fact. Which one is this passage?" (3d). The mirror case also holds: "The kettle boiled at six." traced to `there` is flagged (3e, via the instance, not via the listed features). "There is a dog asleep on the step." traced to `there` stays clean (3g). A passage that only shares a piece, and does not hold an instance word for word, is not flagged (3-same-piece). Boundaries and features take the real-words rule. That is L3: an ambiguous example is diagnosed by tracing what it holds to a move or a habit, and the boundary is asked for. L4 would need practical boundaries designed from the pieces so the skill directs both what to carry forward and what to avoid, as a general guide.

**Where in the code.**
- `app/src/voice/content.ts` 137-157: `lookalikes` and `ambiguous` (ids and quotes still checked).
- `app/src/voice/check.ts` 171-175, 257-276, 278-286, 309-312: sides, traces, candidates with `answered`, next-move order.
- `app/src/voice/invites.ts` 18-21, 28: `swapFlag`, `sideFlag`, `lookalikeSideAsk`, `ambiguousFlag`, `lookalikeAsk`.
- `app/src/voice/render.ts` 58-62: Lookalikes (unchanged).
- test:voice "I.C.3 lift: a swapped lookalike is flagged..." (line 418).
- Walkthrough: both "I.C.3 lift (stand-in)" lines pass, and the earlier candidate and render lines still pass.

**What already holds, and what changed since run 1.** Run 1 already listed candidates, stored a right-way pair with a boundary, and rendered both (I sat this at L2). The lifting case 3d now holds, swapped quotes are flagged, and each pair stays open on its own. I move this from L2 to L3.

---

## Observations and notes:

- `app/src/voice/check.ts` line 160: `habitAudit` does not read a saved version's `left_out`, so after version 1 is saved with `cm` left out on purpose, a later check of the same draft still names `cm` as missing and repeats the ask (own case 1f-later). `planSave` only gates missing habits on the first save (`save.ts` line 56), the same pattern as chosen repeats.
- `app/src/voice/content.ts` line 121 still uses `claims.some`, so one avoid item can cite `ct` and `cm` with a `said` from `ct` only; both count as included, and `cm`'s effect is never written (own case 1g).
- `app/src/voice/content.ts` line 121 still checks `said` as a substring, so "the reader" (two real words from the claim, not the whole effect) is stored and reads as clear (own case 1j).
- `app/src/voice/check.ts` line 255 names `pitfall_candidates` when two habits share pieces and no pattern covers them, but that line never becomes `next`; with a clean draft, `next` is still "Save the draft..." (own case 2i).
- `app/src/voice/content.ts` line 135 still needs two or more different avoid ids, so one pitfall that recurs across pieces cannot be written as a pattern (own case 2h).
- `app/src/voice/check.ts` does not read a `how_they_pull` line against `shares_pieces_with`. In own case 2g the pattern can say they come in the same piece, and because the claims' instances do share pieces the candidate is quiet, with no further check of the wording.
- `app/src/voice/content.ts` line 149 still does not read `features` against the passage. Wrong-side traces of an instance are now flagged (own case 3e was caught that way). A feature list that does not describe a correctly traced passage, or a passage on neither side, is still stored without a line about the features.
- `app/src/voice/check.ts` line 175: "word for word" in an ambiguous passage means one quote holds the other. A passage that only shares a piece with a habit, and does not hold the instance, is not flagged when traced to a move (own case 3-same-piece). `QUIRKS.md` already records that near matches do not count there.
- `app/src/voice/check.ts` line 301: `parts_a_reader_needs` still lists three parts, while `standalone` has four keys, leaving "when to steer clear" out of the list (same as relocate 1).
- Version 1 can still save with no use sections. The check names them missing; the save does not hold on them (unchanged since run 1).

## Checks (from `app/`, in the order the scope names)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:voice` | 21 of 21 pass |
| `npm run walkthrough` | **316 of 316 checks passed**, including the I.A.1 lift 2 lines, the three I.A.3 lift lines, and all six I.C lift lines. `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. |

Afterwards I ran `git checkout -- app/package-lock.json` from the repo root. The lockfile had not changed.

My own cases are in `locate/02-02-AC-relocate-locator1-cases.mjs`, and their output is in `locate/02-02-AC-relocate-locator1-cases.out.txt`. The script imports `app/src/voice/` content, sources, check, save, and render read-only, and writes nothing under `app/`. It uses the fixture from `app/test/voice.test.ts` lines 20-68, and it re-runs run 1's next cases (1f, 1g, 2f, 3d), relocate 1's I.A.1 lifting cases (A6, A1d), and fresh edges. It ran on this computer (node v25) against `c20e387`.

## Line ranges from the Chair

None needed. Every listed file was read in full at `c20e387`.

## Housekeeping

- The checks ran one at a time. The walkthrough stopped its own dev server, and afterwards no wrangler or workerd process was running. My case script ran and exited.
- `app/` is unedited, and `git status --short -- app` is empty. `app/package-lock.json` was restored.
- The new files are this report and its two case files in `02-02-saving-voice-skill/locate/`, beside the earlier 02-02-A, 02-02-B, and 02-02-C reports. Untracked locate files in 02-01 and 02-03 were there before this run.
- Keys, tokens, and `app/.dev.vars` were not read.
