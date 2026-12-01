# 02-02 A relocate1 Locator 2

- Slice: 02-02 Saving voice skill, A run, **relocate1**
- Commit under review: **004e435** (parent 08d500f), branch main, HEAD = 004e435
- Date: Nov 30 2026
- Locator: Locator 2
- Scope: I.A.1 Keep the skill short and I.A.3 Check standalone usability only. Level sentences confirmed word for word against criteria.json.

## Checks (run from app\, in order)

| Check | Result |
|---|---|
| npm run typecheck | exit 0 (tsc --noEmit clean) |
| npm run test:voice | exit 0, 15 of 15 pass (this includes the 3 new lift tests) |
| npm run walkthrough | 306 of 306 checks passed. No keys_per_day limit was hit. The 5 new "lift (stand-in)" checks all PASS. |
| npm run check:deploy | exit 1 with 4 HOLDs, all environment or content holds and none in the voice code: TERMS_VERSION is still the placeholder; NEON_AUTH_BASE_URL is empty; verifyNeonJwt is still the STUB; the D1 database_id is local-only. |
| git checkout -- app/package-lock.json (repo root) | Done. The lockfile showed no change before the restore. |

Own cases: I ran them from a temporary %TEMP% .mts script that imports app\src at 004e435. The fixture was copied from app\test\voice.test.ts lines 20-75. The script has been deleted. No file under app\ was edited.

Diff read in full: 08d500f..004e435.
- Changed: check.ts (fileCount, PLACEHOLDERS/realWords, partsRead, agentLines, shorthandAll, the repeat check across every line), invites.ts (shorthandAsk, unclearAsk), routes.ts (draftCheck gets fileCount), shorthand.ts (comment only), voice.test.ts (+3 tests), walkthrough.mjs (+5 checks), PLAN, MANIFEST, QUIRKS, SESSION.
- Unchanged: readings.ts, save.ts, render.ts, content.ts and drift.ts.

---

## I.A.1 Keep the skill short

**run1: L2 → relocate1: L3**

**Level: L3**

**Why.**
- The draft check now counts the file that a reader would actually open. `fileCount` (check.ts 14-19) renders `[...h, next]` in the skill's own format, so the What changed history is counted exactly once. The trim ask fires on the real count, and a short file still goes straight to save. That holds the boundary on clear cases on both sides.
- The repeat check now reads every line the agent wrote and names where each repeat sits. So the check weighs what a reader needs (`parts_a_reader_needs`) against what can go.
- For L4, the work would have to design a compact structure that keeps duplication to a minimum while staying easy to revise. Right now the file still carries a full What changed entry for every version and prints internal ids such as [land]. Nothing shapes the history to stay compact.

**Run1 lift case: now PASSES.**
- At v8 → v9, the saved v8 file is 1120 words. The v9 check counts 1125 words: "this draft as version 9, with What changed for versions 1 to 8". next = "The file is 1125 words. What does a reader need to use this voice, and what can go?"
- At v1, the count is 259 words and next = "Save the draft as the next version".
- Run1 reported 1452 and 255 words from my own counter. These numbers come from the app's `wordCount(render(...))`. The direction is the same.

**Evidence.**
- check.ts 14-19: `fileCount` builds the next VersionRec with `changes: []` and renders it with h. routes.ts calls `draftCheck(..., fileCount(skill, h, content, today))`. check.ts 107-108 takes `number | {words, counted}`.
- check.ts 147-156: repeats are found over `agentLines` and recorded with `where`. 164: the trim ask fires at more than `TRIM_FROM_WORDS`.
- History counted once: the check count minus the saved v8 file = **5 words**. That is the new version line, not a second history.
- Both sides of 600:
  - v3 file at 505 words → v4 check at 510 → save.
  - v8 → v9 at 1125 → trim ask.
  - v1 at 259 → save.
- Formats: txt at v9 is 1104 words → trim ask. json at v9 is 1304 words → trim ask. json at v1 is 291 words → save.
- E3b (fresh): "Cut the Maybe sentence." placed in both avoid.maybe.steer and pitfall_patterns[0].steer → `repeated` names it with `times: 2` and both locations. On the clean side, BODY has no repeats.
- test:voice "I.A.1 lift: the check counts the file as it would be saved..." and "...the repeat check reads every line..." both pass. The walkthrough has 3 I.A.1 stand-in checks; all pass.
- Trim still keeps the moves, examples, when-to-use and the avoid list in view. `length.parts_a_reader_needs` names them, and `standalone` still reports a dropped part as missing. Cutting is still only advised: the trim reading accepts `cut: [{part: "the when to use section", why: "short enough"}]` with `found {}`, and planSave still saves a v2 that drops use_when with `changes: []` (E6). These are logged gray cases. They are not this lift.

**Run1 cases rerun:**
- E1: v1 → save. Same as run1.
- E5: now reports the real count and the trim ask. Closed.
- E3: a paraphrase of the summary placed in steer_clear_when.why still gives `repeated: []`. Still exact-only; gray.
- E7: a long file missing use_when gets the trim ask first (`when_to_use: "missing"`). Order unchanged; gray.
- E6: planSave v2 with use_when and steer_clear_when dropped → ok, v2. Unchanged; gray.

---

## I.A.3 Check standalone usability

**run1: L2 → relocate1: L3**

**Level: L3**

**Why.**
- The check now diagnoses which parts would leave a reader of the file alone without enough to go on. Each part reads as present, missing, or **unclear**, and each unclear entry comes with its reason (check.ts 56-69). Shorthand is now named anywhere the agent wrote, with where it sits (check.ts 72-74). So the next ask says exactly what to clarify.
- On clear cases it holds both sides:
  - Placeholder or two-word use sections read as unclear, and the BODY sections read as present.
  - The run1 shorthand lines are flagged in the move and the steer, while the plain BODY comes back clean.
  - Quoted examples and the claim's own words are left out of the shorthand check.
- For L4, the check would have to synthesize a whole judgment: do the use conditions, moves, examples and exclusions form one coherent voice? Right now it reports part by part. It also never sets a standalone reading against the piece it produced.

**Run1 lift case: now PASSES.**
- The move "I land it the way P1 does, as in my taste claim from the look back." → shorthand at `moves.land.sentence` = [look back, piece label (P1, P2, ...), taste claim].
- The steer "Do the stitch instead, as at the knot." → shorthand at `avoid.maybe.steer` = [stitch, knot].
- next = "A reader outside the workshop would not know these words: ...".
- Plain sentences (BODY) → shorthand [] and next = save.

**Evidence.**
- check.ts 22-39: PLACEHOLDERS, realWords, CLEAR_PAIR_WORDS = 4, CLEAR_LINE_WORDS = 2. 41-53: agentLines covers summary, use_when, steer_clear_when, move sentences, points_to and qualifier, avoid habit, as_pitfall and steer, pitfalls, lookalikes and ambiguous. 56-69: partsRead. 160-166: next order.
- G2 rerun: stuff/x and other/y → when_to_use "unclear", when_to_steer_clear "unclear", with the reasons "work holds no real words (stuff)" and "why holds no real words (y)". next = unclear ask. Run1 returned "present"; **closed**.
- Fresh cases on both sides:
  - "emails / always" → unclear (2 real words, fewer than 4).
  - "various / tbd misc" → unclear.
  - points_to "x" → moves_with_examples unclear.
  - BODY "short personal notes / a small moment" → present.
  - "general writing / any time" → present. This is filler that slips through; see Quirks.
- G3b: the same words in the summary are still flagged, both in `shorthand` and in `summary.shorthand`.
- Fresh cases on the clean side: "P.S." and lowercase "p1" are not flagged.
- test:voice "I.A.3 lift: a thin part reads as unclear..." passes. The 3 I.A.3 stand-in checks in the walkthrough pass.
- G4 rerun (readings.ts unchanged): try t9 opens "There is a fence…" and holds "Maybe the wind did it." A standalone reading on it with habits_steered [there, maybe] and a no_gaps string is stored ok with `found: {}`. driftView still marks the habit "there". The tool takes the self-report as given; it is now logged in QUIRKS as gray.
- G5 and G6: readings.ts is unchanged since run1, so I did not re-exercise them.

**Over-triggering check.** The shorthand list flags ordinary English as well as workshop words. Each of these went to the shorthand ask ahead of save:
- "I stitch two plain facts together before any feeling." → [stitch]
- "I name the knot in my stomach once, plainly." → [knot]
- use_when cue "a note where I look back on the day" → [look back]
- "sewing notes about a torn seam" → [seam]
- "no layering of feeling on top of the fact" → [layering]

I count these as gray rather than as a clear case below the line, for three reasons:
- These words are the workshop's own terms, so the same word sits on both sides by construction.
- The ask names where each word sits.
- Save is not held; the call stays with the agent.

The Chair may want to weigh this.

---

## Matrix gaps for FLAGS.md

- **Closed:** "No revised-file word count check." test:voice I.A.1 lift and walkthrough "a revised skill whose saved file is past 600 words..." now cover it.
- **Closed:** "No shorthand check outside the summary." test:voice I.A.3 lift and the walkthrough stand-in cover the move sentence and the steer line.
- **Open:** No case sets a standalone reading's habits_steered against the habits the piece actually shows (t9-style).
- **Open:** No case drops use_when or steer_clear_when in a revision save and expects a hold or a named warning.
- **Open (I.A.2, out of this scope; untouched):** No fit case on a steer_clear_when kind of work.
- **New:** No case with ordinary-sense "stitch", "knot", "look back", "seam" or "layering" that should stay clean.
- **New:** No case for a json-format skill near the 600-word line.

## Quirks

- **Closed:** "No 'unclear' state." partsRead adds it with reasons.
- Open, now in QUIRKS.md: repeats are exact-only, so a paraphrase gives `repeated: []` (E3).
- Open, now in QUIRKS.md: the trim ask still comes before "write the missing parts" (E7).
- Open, not in QUIRKS.md: a revision save that drops use_when goes through silently with `changes: []` (E6).
- Open, now in QUIRKS.md: v1 saves with no use sections.
- Open, now in QUIRKS.md: internal ids such as [land] print in the file.
- Open: trim parts are free text. A trim reading that cuts "the when to use section" is stored with `found {}`.
- Open: fit and standalone readings store `found {}`. A standalone self-report that contradicts the piece is stored (G4; now in QUIRKS.md).
- **New:** the shorthand word list flags ordinary-sense stitch, knot, look back, seam and layering (see above).
- **New:** a json skill counts its field names toward the length (v1 is 291 words in json against 259 in md), so its trim ask comes earlier.
- **New:** filler outside PLACEHOLDERS reads as clear ("general writing / any time"), and a two-word steer "Cut it." reads as present. SCROLL logged this as keep-short.
