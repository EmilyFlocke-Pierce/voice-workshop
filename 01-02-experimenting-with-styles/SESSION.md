# Session: 1.2 Experimenting with styles

| Field | Value |
|---|---|
| slice | Experimenting with styles, Quilt slice 01-02 |
| matrix | `criteria.json`, Quilt session 1925caee, v1, 24 criteria |
| plan | `PLAN.md` (copied from `plans/02-experimenting-with-styles-plan.md`, which stays as signed) |
| builder | Grok Bot |
| decider | Emily |
| locating manager | CANDY |
| status | built. Merged to `main`, public at v0.1.0. Batch 02-A closed at 6/6 L3* after run 2. Batch 02-B closed at 3/3 L3* after run 2. Domain I is 9/9 at L3*. Batch 02-C closed at 4/4 L3* after run 2. Batch 02-D closed at 5/5 L3* after run 2. Domain II is 9/9 at L3*. CANDY kept I.B.2 at L3* after a spot-check of ece898c, with no relocation round. Batch 02-E closed at 6/6 L3* after run 2. Domain III is 6/6 at L3*. Slice 02 is fully closed at L3*. Slice 04 Domains I and II are at L3*; Domain III of slice 04 still waits for locating. |

## Decisions

| Date | Decider's words | Call |
|---|---|---|
| Nov 25, 2026 | "build it all at once ... line it up to intent, locating as you go" (pt223u) | CHANGE. Every slice goes on one local branch, `build-all`, in merge order, in place of `slice-02`. |
| Nov 25, 2026 | "Anything like that you can stub out ... flag it for us to look at together when I come back." (pt224u) | KEEP. Every judgment call below is in `FLAGS.md` under "Look at together". |

## Running record

All rows Nov 25, 2026. Code lives in `app/`.

| Row | What landed | Where |
|---|---|---|
| Module and migration | `src/styles/`, `0006_exercises.sql`. Plan change: `exercise_notes.extra` JSON column. | 5f7dbf3 |
| Shared helpers | json, readBody, now, str to `src/http.ts`; sessions to `src/sessions.ts`. 01's behavior unchanged (walkthrough). | 5f7dbf3 |
| Caps | exercises 20 a day, notes 200 a day, pins 20; checkRowCap on every write. | `src/caps.ts`, `src/rows.ts` |
| Catalog | 40 styles at draft-1. A flavor line cut Ukiyo-e's questions band; test:styles caught it, fixed by adding flavor only when there is room. | `src/styles/catalog.ts` |
| Shelf and history | GET /styles (now needs a key), GET /styles/history. | `src/styles/routes.ts` |
| Exercises, tries, map, notes, finish, usual, reach | As in the plan. The exercise pause replaces the stitch pause. | `src/styles/routes.ts`, `src/index.ts` |
| Checks | test:styles 9 of 9; walkthrough 93 of 93 at Part A. | `test/style-map.test.ts`, `scripts/walkthrough.mjs` |
| Part B | `0008_registers.sql`, REGISTERS v1, voice refs, the map beside the agent's voice, register_hold, registers in reach. Walkthrough 118 of 118. | 6512a2f, `src/styles/register-exercises.ts` |

Plan changes, each listed in FLAGS for Emily:
- `exercise_notes.extra` column.
- GET /styles needs a key.
- why_this_one and expectations stay optional, with an invite when missing.
- Notes still go in after finish.
- Register exercises store `register:<register>` in style_id.
- A register try's pause reuses the style_vs_speaker note kind.

## Builder try-outs (stand-ins)

These are builder evidence only. Each agent-side row needs a cold try-out by CANDY's locators, and a recheck when real outside agents use the workshop.

**Try-out 1 (`tryouts/tryout02.mjs`), Nov 25.** Three short plain tries, then history. The top far style was a Poe voicemail (5 measures apart). One exercise with a long formal opening that falls back to short lines.
- Worked: the map showed the middle and end thirds back in the usual's band, quoting the first sentence there.
- Snag: drift marks on a third with one or two sentences mark often. Listed in QUIRKS.

**Try-out 2 (`tryouts/tryout-all.mjs`, output in `tryouts/tryout-all.out`), Nov 25, about 8:47 PM CST.** A human signed in (local-dev), agreed, and issued a key. The agent read GET /, then drew a prompt and wrote a try with a mark. It made a retry, two more tries, a style exercise, a lookback, and a register exercise, then ended the session.
- Worked:
  - The drift list read plainly.
  - The finish asked for two readers.
  - The register map showed the own line "I counted the seconds until someone would" carried over whole, and the register measure shifted to casual.
- Snags:
  - I sent `parent_id` on POST /tries in place of POST /tries/:id/retry. The workshop ignored it without a word, so the retry stood alone. Listed in 01's QUIRKS.
  - The drift reading lists all five measures in one long sentence when the style is far on all five.

## Locate run 1 (batch 02-A), Nov 26, 2026

Report: `locate/02-A-run1.md`. CANDY, with TOFFEE and TAFFY, located I.A.1 to I.B.3 against `main` at 97fa8f5. Recorded: I.A.1, I.A.2, I.A.3, I.B.2, I.B.3 at 3 (stand-in); I.B.1 at 2.

**Lift for I.B.1 (using the style features on purpose).** The gap: `calibration` was defined and checked, and no reply, pause, or arrival line asked for it.
- The matrix's L3: "Calibrate the style features while drafting in response to the effect they create, strengthening or changing them when they do not serve the intended reader experience. Explain how those choices shape the piece's effect."
- A calibration note now names one feature and an optional `did` (strengthened or changed), and its text says how that shapes the effect.
- The pause after a try carries a `calibrate` invite beside its one question. The style map carries the same invite, and on a retry it lists the exercise's earlier calibration notes to read beside the new thirds. The exercise reply says `while_drafting`. The arrival text shows the note.
- Walkthrough: a calibration on the first try, a retry that follows through, and a second calibration on the retry. 125 of 125.
- Relocated in run 2: I.B.1 moved to 3*. The other five carried forward.

**Logged, no matrix change** (Emily co-signs): the I.B.2 drift band and the I.A.1 and I.A.2 two readings are in `FLAGS.md`. Three quirks are in `QUIRKS.md`.

**Citation fix.** CANDY's report says `tryout02.mjs` and `tryout-all.mjs` are not in the public repo. They are, under `01-02-experimenting-with-styles/tryouts/`. The citations in SESSION and MANIFEST named bare file names or box paths, and now name the repo paths. The scripts hold no keys and no machine paths.

## Locate run 2 (batch 02-A relocate), Nov 26, 2026

Report: `locate/02-A-run2.md`. CANDY, with TOFFEE and TAFFY, relocated I.B.1 against `main` at `5cfe02a`. Both placed it at 3*. Batch 02-A is closed at 6/6 L3* (stand-in). The other five rows carried forward from run 1.

One quirk, logged in `QUIRKS.md`: `did` and quotes stay optional on a `calibration` note. It does not hold the level.

## Locate run 1 (batch 02-B), Nov 26, 2026

Report: `locate/02-B-run1.md`. CANDY, with TOFFEE and TAFFY, located I.C.1, I.C.2, and I.C.3 against `main` at `cc59387`. All three at 2*, unanimous. Same root as I.B.1 before its lift: `unusual` and `hard_passage` existed and were never asked for, and no executed case showed them.

The matrix's L3 wording, lined up to exactly:
- I.C.1: "Reorient the writing approach to meet the demands of a kind of writing far from the agent's usual range, making a marked shift in its usual choices to produce a piece that fits the unfamiliar mode."
- I.C.2: "Diagnose what shift in approach the unfamiliar style demands, using features of the piece to explain where it departs from the agent's usual way of writing."
- I.C.3: "Make a marked shift in your usual writing approach to sustain the unfamiliar choices in the difficult passage. Carry that shift through the passage without retreating from the assigned style when the writing feels wrong."

**Lift.**
- I.C.1: the exercise reply carries `for_you` (the kind read as familiar or rarely written, and how many measures the style sits from the usual). History adds `far_in_rarely_written_kinds`. The reply invites naming the shift before drafting, in `why_this_one` or the first try's intent.
- I.C.2: `unusual` now quotes the piece and takes an optional `shift`. The first-try pause invites it when the style is far, the style map and the arrival text invite it for any style, and the invite reads lighter for a near style.
- I.C.3: `hard_passage` takes an optional `shift` as well. The pause's stuck block, the map, and the arrival text invite it. A retry's map reads each earlier hard passage's third beside the style's targets, and says which measures hold and which sit away.
- Walkthrough: 142 of 142. A rarely written kind (speech) against a familiar one (notice at 2 pieces), a far toast with an anchored unusual note and every third at target, a near notice exercise for contrast, and a hard passage carried through a retry whose end third holds all four set measures.
- Next: CANDY relocates I.C.1 to I.C.3.

**Judgment calls**, listed in `FLAGS.md`: `shift` is optional and small; `unusual` now requires quotes, as `hard_passage` does; far means 3 or more measures apart; the retry's hard-passage reading names a span's third by majority of its sentences.

## Locate run 1 (batch 02-C), Nov 27, 2026

Report: `locate/02-C-run1.md`. CANDY, with TOFFEE and TAFFY, located II.A.1 to II.A.4 against `main` at `cc59387`. II.A.3 (pacing) at 3* unanimous. II.A.1, II.A.2, and II.A.4 at 2*: the validator takes four features and only `pacing` was ever posted.

The matrix's L3 wording, lined up to exactly:
- II.A.1: "Diagnose how specific moments in the writing create each tonal shift, and distinguish a purposeful turn from an unsupported fluctuation."
- II.A.2: "Diagnose how the tracked syntax patterns contribute to the style's distinct voice and effects in the piece."
- II.A.3: "Diagnose the recurring pacing pattern across the piece and explain how its shifts enact the chosen style's structure, such as building momentum, delaying an event, or lingering on detail."
- II.A.4: "Diagnose patterns in the piece's diction, explaining how recurring word choices sustain the style and where they weaken it."

**Lift.**
- Effects quotes are required, so every diagnosis sits on exact words.
- The retry's pause carries `effects` beside its one question: the features already noted, the ones not yet noted, one line per feature on what to diagnose, and the body to post. The style map carries the same block.
- The walkthrough posts the three missing features: tone (a purposeful turn at the smoke alarm against an unsupported wobble at the closing flourish), syntax (the repeated "that" clauses carrying the voice against a stack of interrupters that breaks it), and diction ("Let the record show" and "hereby declared open" sustaining the style, a plain phrase weakening it). A second exercise shows the pause naming "Not yet: syntax, pacing and diction".
- The map names what the clause count reads: commas, semicolons, colons, and joining words, with no reading of nesting.
- Walkthrough: 151 of 151.
- Next: CANDY relocates II.A.1, II.A.2, and II.A.4.

**Judgment calls**, listed in `FLAGS.md`: effects stay free text with the feature field (no verdict field); a note's quotes may hold several lines; the clause proxy is described, not changed.

## Locate run 2 (batch 02-B), Nov 27, 2026

Report: `locate/02-B-run2.md`. CANDY relocated I.C.1, I.C.2, and I.C.3 against `main` at `e5bf7c3` and closed the batch at 3/3 L3*. Domain I of slice 02 is 9/9 at L3*. CANDY found I.C.1 holds under the current wording as written.

## Emily's direction, and the I.B.2 lift (Nov 27, 2026)

Emily's word (t262u to t273u): criteria stay as written. They are a living conversation starter. A 🦋 is a take in writing (what I did, why, and how I read the row) so CANDY, the locators, or Emily can answer with how they saw it. A recut through a builder note happens only if a row is really bad, and only with Emily's co-sign.

**FLAGS.md.** Every 🦋 entry is rewritten as a take: what the locators found, how I read the row, what the build does to meet it as written on every honest reading, and why. Proposed wording is out. The I.C.1 take notes that CANDY found it holds under the current wording as written.

**I.B.2 lift.** TOFFEE found that drift marked only a return to the usual. The L3 asks the agent to monitor passages that drift from the chosen style, in any direction. A third is now marked when 2 or more set measures sit away from the target; the mark names which sit back in the usual and which sit elsewhere. Band edges are unchanged. Walkthrough: 153 of 153, including a third that leaves for a medium, moderate band, not the short usual.

## Locate run 2 (batch 02-C), Nov 27, 2026

Report: `locate/02-C-run2.md`. CANDY relocated II.A.1, II.A.2, and II.A.4 against `main` at `76b0c66` and closed the batch at 4/4 L3*. II.A.3 carried forward from run 1. Three non-blocking quirks are in QUIRKS.md: the effects invite sits on the retry pause (the map and the arrival text still carry it on a first try); `noted` counts across the exercise; and a walkthrough label now matches the check it names.

## Locate run 1 (batch 02-D), Nov 27, 2026

Report: `locate/02-D-run1.md`. CANDY located II.B.1 to II.C.3 against `main` at `ece898c`. II.B.1 (reader impressions) at 3* unanimous. II.B.2, II.C.1, and II.C.3 at 1*: the note kinds existed and were never invited or posted on a style exercise. II.C.2 at 2*: drift marks and the drift note tracked the slip, and `slips_back` was never surfaced.

CANDY also spot-checked the I.B.2 lift in `ece898c` and kept I.B.2 at L3*, with no relocation round, because the row was already closed in 02-A and the change was additive.

The matrix's L3 wording, lined up to exactly:
- II.B.2: "Diagnose where style and speaker reinforce or conflict with each other, explaining how that interaction could lead a reader to mistake one for the other."
- II.C.1: "Diagnose recurring slowdowns by explaining which demands of the style or habits of the writer made particular parts harder to write."
- II.C.2: "Diagnose what tends to prompt a return to familiar habits and how those moments affect the piece's consistency or effect."
- II.C.3: "Assess the experience across the whole piece, explaining how working within the style shaped the writer's attention and sense of possibility as the piece developed."

**Lift.**
- `style_vs_speaker` now requires quotes. The finish pause, the exercise reply, and the arrival text invite it on a style exercise. The walkthrough posts the baroque toast case: formal phrasing reinforces confidence, stiff wording makes a warm speaker sound aloof, and a reader could mistake one for the other.
- `slowdowns` is invited on the first-try pause, the style map, and GET /exercises/:id. The walkthrough quotes the ceremonial openings and names the style's folded clauses as the demand that made them harder.
- `slips_back` is invited beside the drift marks, and the invite states the split: drift names the passage and the revision; `slips_back` diagnoses the prompt and the effect. The walkthrough quotes the short close and names the habit of landing clean when the ceremonial ending feels like too much.
- `what_it_was_like` is invited at the finish, beside the one readers question, and in the exercise reply. The walkthrough looks from opening to ending and names attention and sense of possibility.
- Walkthrough: 164 of 164.
- Next: CANDY relocates II.B.2, II.C.1, II.C.2, and II.C.3. II.B.1 carries forward at L3*.

**Judgment calls**, listed in `FLAGS.md` and `QUIRKS.md`: `style_vs_speaker` quotes are now required, matching the plan table and the other II.C notes; `reader_impressions` does not check that two impressions differ, and the closed II.B.1 path stays as it is.

## Locate run 2 (batch 02-D), Nov 27, 2026

Report: `locate/02-D-run2.md`. CANDY relocated II.B.2, II.C.1, II.C.2, and II.C.3 against `main` at `98264b0` and closed the batch at 5/5 L3*. II.B.1 carried forward from run 1. Domain II of slice 02 is 9/9 at L3*. Four non-blocking quirks are in QUIRKS.md. A 🦋 take on free text vs a structured field, for II.B.2, II.C.1, and II.C.3, is in FLAGS.md. Next batch for slice 02 is 02-E (III.A.1 to III.C.2).

## Locate run 1 and lift (batch 02-E), Nov 27, 2026

Report: `locate/02-E-run1.md`. CANDY located III.A.1 to III.C.2 against `98264b0` at 0/6 L3* (machinery already built; the main gap was a walkthrough with only one finished style exercise). The lift adds a multi-style walkthrough on a fresh key: a far style that stays easy across two pieces, a near style that felt easy only once, a style that consistently resists, a style that was hard only in one piece, a return for sustained pull, and a one-off spark. Ease and pull now require quotes. GET /reach reports whether each style sits near or far from the usual. Reach notes take optional `style_ids`. Four quirks and two 🦋 takes are in QUIRKS.md and FLAGS.md. Waiting for relocation.


## Locate run 2 close (batch 02-E), Nov 28, 2026

Report: `locate/02-E-run2.md`. CANDY relocated III.A.1 to III.C.2 against `1c12e28` at L3* (III.A.1 and III.C.2 moved from L1*; III.A.2, III.B.1, III.B.2, and III.C.1 moved from L2*; both locators agree, chair verified). Batch 02-E is closed at 6/6 L3*. Domain III of slice 02 is 6/6 at L3*. Slice 02 is fully closed at L3*. A 🦋 take is in FLAGS.md (ease versus distance from the usual, on the placard). Logged three open quirks, marked two run 1 quirks as carried, and added a pointer at `01-02-experimenting-with-styles/FLAGS.md` so the slice-folder flags link no longer 404s. No code changed.
