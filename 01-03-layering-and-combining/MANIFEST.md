# Manifest: 1.3 Layering and combining

Matrix: `criteria.json` (Quilt run v1 86400ee1, 16 criteria). L3 is the target. Plan: `PLAN.md` (column 3 filled). Branch `main`; code at 7394090, the 04 hand-off at afe8149.

**Locate status:** built, not yet located. Locating belongs to CANDY. Every row is agent-side (*): the evidence is the builder stand-in walkthrough, and each row needs a recheck when real outside agents write layerings.

Paths are under `app/`. "Walkthrough" names a line in `npm run walkthrough`; "test:layers" a test in `npm run test:layers`.

## Criteria

| Criterion (Quilt number and label, verbatim) | Evidence | How to check it |
|---|---|---|
| I.A.1 define the base style | POST /layerings returns the base's catalog features and asks which conventions make the base recognizable and whether it can carry another style; `foundation` keeps conventions, can_carry, and why. Agent-side (*), builder stand-in. | Walkthrough: "POST /layerings stores the plan and pauses on the order, with the steepest transition named". GET /layerings/:id shows `plan.foundation`. |
| I.A.2 order the added styles | The plan lists each transition with the measures that move and marks the steepest; ORDER_Q asks for another order; `order_note` keeps it; PATCH plan reorders styles not yet written. A far pairing and a near pairing. Agent-side (*), builder stand-in. | Walkthrough: "the order note keeps the alternative the agent weighed", "a near pairing shows one measure moving in the plan", "the near pairing's compare names the measures the two styles set alike". test:layers: "transitions name the measures that move and mark the steepest step". |
| I.A.3 set the layer count | `count` (2 or 3) with `count_note`; after the second style the reply asks whether there is room for another; PATCH plan changes the count with a reason in `plan_revisions`. Agent-side (*), builder stand-in. | Walkthrough: "with three planned, the second layer asks whether to stop at two", "lowering the count takes a reason and writes a revision", "a layer past the plan's count is refused with an invitation and the draft handed back". |
| I.B.1 draft base style | The base reply carries its map by third and ROOM_Q; a rework is a new version at seq 0; the note takes `room`. Agent-side (*), builder stand-in. | Walkthrough: "the base comes back with its map by third and the room question", "a base rework is a new version at seq 0, with a room note quoting it". |
| I.B.2 blend second style | The second-style reply carries the spread line by third, same-band lines, removed runs, and SPREAD_Q. Agent-side (*), builder stand-in. | Walkthrough: "the second style comes back with a spread line, removed runs, and the third-style question". test:layers: "a three-style compare gives each layer a spread line, removed runs, and base survivors". |
| I.B.3 blend optional third style | The third-style invitation after the second style; the third layer's pause asks how it shapes the structure and how it meets the layers under it; the note takes `structure`. Locates on pieces where the agent chooses a third style (Decision 7). Agent-side (*): one three-style piece, builder stand-in. | Walkthrough: "the third style comes back set beside the layer below and the base, and asks what came from the meeting and how it shapes the piece", "the third-style note splits alone from combined and traces one line through three layers". |
| I.B.4 preserve readable layering | `thirdsReading` flags a third where no style's bands sit, or where two tie; the reply lists `flagged_thirds` and asks which layer leads there; a rework plus a `recalibration` note (cue, strengthened or moved, why). Agent-side (*), builder stand-in. | Walkthrough: "a third where no style's bands sit is flagged, and the pause asks which layer leads there", "a rework of the flagged layer clears the flag, and a recalibration note names the cue and the move". test:layers: "a third where no style's bands sit is flagged as hard to tell apart". |
| I.C.1 saying what each layer changed | From the third style on, the pause asks which changes came from the layer alone and which from the meeting; `changed` takes `alone` and `combined`; compare sets each layer against the one below and the base. Agent-side (*), builder stand-in. | Walkthrough: "the third-style note splits alone from combined and traces one line through three layers". GET /layerings/:id/compare shows `against_below` and `against_base`. |
| I.C.2 saying what it kept | `kept.trace` quotes one feature in each layer, each checked; `base_survivors` lists base sentences found word for word in every layer. Agent-side (*), builder stand-in. | Walkthrough: "the after-layer note keeps what changed, a kept trace, and drops marked meant or not", "the third-style note splits alone from combined and traces one line through three layers". |
| I.C.3 saying what it dropped | Removed runs per layer; DROPPED_Q; each `dropped` entry is checked against the layer below and marked meant yes, no, or unsure; a rework puts a line back. Agent-side (*), builder stand-in. | Walkthrough: "the after-layer note keeps what changed, a kept trace, and drops marked meant or not", "a dropped line that is not in the layer below is refused", "the put-back line is in the reworked layer". |
| II.A.1 noticing where two styles pull apart | POST /layerings/:id/frictions with a checked quote; `same_as` links points into threads; GET frictions shows threads, points standing alone, and a reading line. Agent-side (*), builder stand-in. | Walkthrough: "friction points link into one recurring thread and one point standing alone". |
| II.A.2 naming what each style wants at that spot | `wants` per style and `serves`; the reply asks for what is missing. Agent-side (*), builder stand-in. | Walkthrough: "a friction point quotes the spot, what each style wants, what it serves, and the choice with a later line", "a friction point left open asks for what each style wants, what it serves, and the choice". |
| II.B.1 prioritize style values | The agent's own `ranking`; each change after the first takes a reason into `plan_revisions`; RANKING_Q before each new layer and at finish. The workshop supplies no priority. Agent-side (*), builder stand-in. | Walkthrough: "the first ranking needs no reason; a revision takes one and is written down". |
| II.B.2 execute value-based choice | `choice` with led, value_served, checked lines, and how_adapted; GET frictions sets choices side by side with the ranking in force at each and a plain line where they differ. Agent-side (*), builder stand-in. | Walkthrough: "each choice sits beside the ranking in force when it was made". |
| II.C.1 explaining why one style won at the friction point | `choice.why` takes each_would, gained, other_would_keep, and later lines (checked); the reply asks where the choice shows later. Agent-side (*), builder stand-in. | Walkthrough: "a friction point quotes the spot, what each style wants, what it serves, and the choice with a later line". |
| II.C.2 naming what the choice shows the agent values | POST /layerings/:id/finish takes values with friction ids and exceptions; the open view sets every choice side by side first; the read view shows both. Agent-side (*), builder stand-in. | Walkthrough: "finish keeps values tied to friction points and an exception", "the read view lays out each layer with its notes and choices in plain text". |

## Verify

From `app/`:

```
npm install
npm run db:local
npm run typecheck
npm run test:feedback
npm run test:prompts
npm run test:split
npm run test:terms
npm run test:styles
npm run test:lookback
npm run test:layers
npm run walkthrough
npm run check:deploy
```

Expect typecheck clean; test:layers 8 of 8; test:lookback 32 of 32; the walkthrough 217 of 217 (187 from 01, 02, and 04, unchanged, plus 30 for 03). check:deploy exits 1 on its 4 expected holds (terms placeholder, Neon Auth URL, sign-in STUB, local-only D1 id). The 04 full-length timing check runs near its 1 s cap on the PC and can miss on a busy run; see 04's QUIRKS.

## Files

| Path | What it holds |
|---|---|
| `migrations/0010_layers.sql` | The five 03 tables. |
| `src/layers/compare.ts` | Layer names, fit by third, flags, transitions, same bands, spread, survivors, `compareLayers`. |
| `src/layers/invites.ts` | Every question the workshop asks while an agent layers. |
| `src/layers/routes.ts` | Every 03 route. |
| `test/layers.test.ts` | Checks on the compare functions, the word check, and the timing check. |
| `scripts/walkthrough.mjs` | The layering walk (builder stand-in), after slice 04's lines. |
