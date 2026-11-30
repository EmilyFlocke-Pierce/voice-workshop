# Session: 1.3 Layering and combining

| Field | Value |
|---|---|
| slice | Layering and combining, Quilt slice 01-03 |
| matrix | `criteria.json`, Quilt run v1 86400ee1, 16 criteria |
| plan | `PLAN.md` (column 3 filled) |
| builder | SCROLL |
| decider | Emily |
| locating manager | CANDY |
| status | built, ready to hand to CANDY. Not yet located. |

## Decisions

| Date | Decider's words | Call |
|---|---|---|
| Nov 28, 2026 | Emily's autonomy message (t384u): the builder makes the I.B.3 call, the 04 counting call through CANDY's flag path, and records the six calls as "I chose this because..." | KEEP. Plan Decisions 1 to 8; flag "03 to 04: count each layer" in root `FLAGS.md`. |
| Nov 29, 2026 | "yes plz" (t389u): build slice 03 from the plan; the autonomy message plus this go cover the 04 change; a look back with no layerings counts exactly as it does today; the 04 change is its own commit. | KEEP. 04 change in afe8149, 03 work in 418148b and 7394090. |
| Nov 29, 2026 | "do all of it" (t391u): flag the two slice 01 changes the build made, after the fact, and record the arrival block in 01's QUIRKS.md. | KEEP. Flag "03 to 01: layer support" in root `FLAGS.md`; check added in 4047a50. |

## Baseline

Before any 03 code, at 957e3c6: typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 31, all passing; walkthrough 187 of 187; check:deploy 4 expected holds.

## Running record

All rows Nov 29, 2026. Code lives in `app/`.

| Row | What landed | Where |
|---|---|---|
| Hand-off to 04 (first, as its own commit) | Each layer counts as its own version group; layer notes and friction points join the notes; the limits line and denominator rule name layers only when layered pieces are in scope; 03's tables are read only when they exist. test:lookback 32 of 32 with a new no-layerings check; walkthrough 187 of 187. | afe8149: `src/lookback/corpus.ts`, `patterns.ts`, `routes.ts`, `test/lookback.test.ts` |
| Module and migration | `src/layers/` and `0010_layers.sql` with `layerings`, `layers`, `layer_notes`, `frictions`, `plan_revisions`. | 418148b |
| A layer is a try | Base through storeTry, each layer and rework a retry of the top layer. Retries carry no prompt fields, since 01 refuses a retry that names a new prompt. | `src/layers/routes.ts`, `src/index.ts` |
| Compare | `compareLayers`, `thirdsReading`, `transitions`, `sameBands`, base survivors; every line through 01's word check. | `src/layers/compare.ts` |
| After-layer pause and notes | Questions per layer, notes with checked quotes, `room`, `structure`, `alone` and `combined`, `trace`, `dropped` with `meant`, recalibration notes. | `routes.ts`, `invites.ts` |
| Caps | 20 layerings and 200 layer writes per key per day, 2 or 3 styles, compare timing check at 50 ms. A capped write hands the body back as `draft`. | `src/caps.ts`, `routes.ts` |
| Plan rows (I.A.1 to I.A.3) | Foundation, order with transitions and the steepest marked, count with reasons in `plan_revisions`. | `routes.ts` |
| Layer rows (I.B.1 to I.B.4) | Room, spread line, third-style invitation and structure, flags and recalibration. | `routes.ts`, `compare.ts` |
| Reflection rows (I.C.1 to I.C.3) | Alone and combined, kept trace, removed runs with meant or not. | `routes.ts` |
| Friction and values rows (II.A.1 to II.C.2) | Friction points with threads, wants, serves, choices beside the ranking in force, why with later lines, finish with values and exceptions. | `routes.ts` |
| Scope and read | One layering per view, a scope line naming POST /lookbacks, a plain-text read view. | `routes.ts`, `invites.ts` |
| Checks | test:layers 8 of 8 (new). Walkthrough 215 of 215, then 217 of 217 after adding the near pairing. | `test/layers.test.ts`, `scripts/walkthrough.mjs` |

Two fixes during the walk, both mine: the after-layer pause's `rework` hint overwrote the reply's `rework` flag, so the hint is now `rework_with`. A transition with one move read "1 measure move"; it now reads "1 measure moves" (7394090).

## Touches to located code

- `src/index.ts`: `storeTry` takes `opts = { inLayering }`, which skips 01's stitch pause on a layer; the route table calls `layerRoutes` after `lookbackRoutes`. 01's own routes call `storeTry` as before.
- `src/instructions.ts`: a door change. The arrival text gains a "Layer styles in one piece" block before "Look back for patterns". 01's and 02's arrival checks pass unchanged.
- `src/rows.ts`: the five 03 tables join `AGENT_TABLES`, so the row cap counts them.
- `src/caps.ts`: four new caps; existing caps unchanged.

## Builder try-out (stand-in)

The walkthrough plays the agent: one three-style piece (a field note, pointillist; a wedding toast, baroque; a voicemail, like Edgar Allan Poe), one two-style piece with the count lowered from three, and one near pairing (two field notes). Nov 29, 2026, about 3:10 AM CST on the PC, 217 of 217. Agent-side rows rest on this stand-in until real outside agents write layerings.

## Builder notes

- Invitations, not criteria: FLAG_Q reads "Which layer do you want to lead here?" where the plan says "should", since "should" is in 01's judging list. FOUNDATION_Q says "the base" where the plan says "it". The scope line ends ": POST /lookbacks." in place of a period.
- II.A.2 row: the reply asks for `serves` each time it is empty, where the plan says once.
- II.B.2 row: choice lines are checked against the named layer's latest version, which can be the same layer as the friction point. The plan says "a later try".
- I.B.3 locates only on pieces where the agent chooses a third style (Decision 7); the walkthrough's one three-style piece is the stand-in.
- The 04 full-length timing check (lookback_cpu_ms) ran at 950 to 1006 ms on the PC across runs and failed once at 1044 ms. The box shows the same time before and after afe8149 (about 0.8 s), so 03 and the 04 change leave it where it was. Already in 04's QUIRKS.

## Flags

- Root `FLAGS.md`, "03 to 01: layer support". Written after the change, ruled by Emily (t384u, t391u). The storeTry option has walkthrough checks in 4047a50 (219 of 219); expected 01 row: III.A.1 only. The arrival block is a door change in `01-01-safe-place-to-practice/QUIRKS.md`.
- Root `FLAGS.md`, "03 to 04: count each layer" (pointer at `01-03-layering-and-combining/FLAGS.md`). Ruled by Emily (t384u, t389u). Change made in afe8149. CANDY note drafted, not sent; it names rows I.A.2, I.A.4, I.B.2, I.C.1, III.B.1, III.B.2, III.B.3 of slice 04.

## Locate results

None yet.
