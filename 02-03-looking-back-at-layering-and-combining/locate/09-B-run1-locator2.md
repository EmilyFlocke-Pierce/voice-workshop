# Locate 09-B, run 1, Locator 2

- **Slice:** 09, Looking back at layering and combining, domain II (`layer_notes`)
- **Change under review:** `e14b3a3` ("Slice 09: looking back at layering and combining...")
- **HEAD:** `e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9` on `main`
- **Date:** Nov 30, 2026
- **Locator:** Locator 2 (from the L3 edge)
- **Skills:** II.A.1 `extract_plan`, II.B.1 `compare_layer_notes`

Every other row in this slice is out of scope. Nothing under `app/` was edited. Keys, tokens, and `app/.dev.vars` were left unread. Own cases import `app/src/stacks/` read-only; the script and its dump sit beside this page.

I name no L4. Neither skill matches that skill's own level-4 sentence.

## Checks (from `app/`, in order)

| Check | Result |
|---|---|
| `npm install` | up to date, 82 packages, 0 vulnerabilities |
| `npm run db:local` | wrangler 4.166.0, "No migrations to apply!" (exit 0) |
| `npm run typecheck` | `tsc --noEmit`, no output, exit 0 |
| `npm run test:feedback` | 19 of 19 |
| `npm run test:prompts` | 8 of 8 |
| `npm run test:split` | 6 of 6 |
| `npm run test:terms` | 6 of 6 |
| `npm run test:styles` | 10 of 10 |
| `npm run test:lookback` | 32 of 32 |
| `npm run test:layers` | 8 of 8 |
| `npm run test:stacks` | 13 of 13. Cap look: 248 ms under `stack_cpu_ms` 1000 |
| `npm run walkthrough` | 246 of 246, including the two stand-in lines named below |
| `npm run check:deploy` | exit 1, 4 holds: TERMS placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` STUB, D1 `database_id` local-only |

The walkthrough starts `wrangler dev` (`walkthrough.mjs` `startDev`) and kills the tree with `taskkill /T /F` (`stopDev`). `stopDev` left no wrangler, workerd, or esbuild process running.

`git status` on `app/` shows `package-lock.json` modified (two insertions). This locate did not add to it.

The II.A.1 and II.B.1 walkthrough lines are marked `(stand-in)` in `MANIFEST.md` and `walkthrough.mjs`. I locate the workshop against the L3 sentences.

## Own cases

Script: `locate/09-B-run1-locator2-cases.mjs`. Dump: `locate/09-B-run1-locator2-cases.out.txt`. Fixture is the `seed()` from `test/stacks.test.ts`, plus L2 with no revisions, and a plain retry of the top layer for the reworked-top path.

| # | Case | Result |
|---|---|---|
| V0 | plan notes on L1 | Five kinds: order, count, foundation, aim, revision. All on `t2`, `about: "layering"`, `free_text: null`. Revision extra: `field` count, `before` 2, `after` 3, `reason`, `at_seq` 1, `at_stage` `layer:L1:1`. `planView.lines` empty (revisions present). `PLAN_Q` is the ask. |
| V1 | priority on `planrev:r1`, `shows_at` seq 2 | stored. Revision is at seq 1; the quote is seq 2. |
| V2 | `rests_on` `lnote:n1` | refused: name a plan note id |
| V3 | `rests_on` unknown id | refused |
| V4 | missing `shows_at` | refused |
| V5 | empty `priorities` | refused |
| V6 | missing `priority` wording | refused |
| V7 | `rests_on` `plan:L1:order` while a revision exists | stored |
| V8 | quote not in the named stage | refused, `missed` names the line |
| V9 | two priorities: foundation at seq 0 and revision at seq 2 | stored |
| V10 | L2, no revisions | `PLAN_KEPT` in `planView.lines`. Plan reading on `plan:L2:order` stored. |
| V11 | revision `at_seq` 1, `shows_at` seq 1 | stored |
| P0 | notes view reworked | Only seq 1. Three versions; v2 holds `lnote:n1`; each `below_then` is `t0`. `ask_reworks` is `PREDECESSOR_Q`. Seq 2 has one version. |
| P1 | match on toast v2, mismatch on v3, effect at seq 2 | stored, `seq` 1 |
| P2 | `seq: 2`, one version, effect on that same top version | **stored.** The 400 message names a reworked layer; the check is only `seq > 0`. |
| P3 | `seq: 0` | refused: name a reworked layer above the base |
| P4 | effect quoted from seq 1 | refused: `quote a later stage than 1.` |
| P5 | `note_id` on seq 2 while reading seq 1 | refused |
| P6 | one item, one version, effect at seq 2 | stored |
| P7 | `kind: "continues"` | refused: use `"match", "mismatch"` |
| P8 | no items | refused |
| P9 | missing effect | refused |
| P10 | layer quote from seq 0 | refused: quote a version of the second style |
| P11 | layer quote not in `t1c` | refused, `missed` names the line |
| P12a | plain retry of the top; effect on latest top `t2b` | stored |
| P12b | same, effect on superseded `t2` | refused: quote the latest version of the third style |
| P13 | `try:t1b:change_note` as `note_id` | stored |

---

## II.A.1 `extract_plan`

- **Level:** 3
- **Why:** L3 asks the work to interpret how revisions to the plan reveal the agent's priorities for combining styles across the stages of a piece. The workshop holds that edge. `planNotes` turns order, count, foundation, aim, and each `plan_revisions` row into reflections, with the revision's field, before, after, reason, and `at_seq`. `planView` sets those notes beside the stack's styles and asks `PLAN_Q`. Kind `plan` stores a `priority` in the agent's words only when it `rests_on` a plan note id from that stack and `shows_at` a checked quote from a stage (V1). The other side is held: a layer note is not a plan note (V2); an unknown id is refused (V3); missing wording, missing `shows_at`, or an empty list is refused (V4–V6); a quote that is not in the named text is refused and nothing is stored (V8). A revision written at seq 1 can be tied to a quote at seq 2 (V1), which is the "across the stages" reading. A plan with no revisions is named as kept as written, and can be read from its plan notes (V10). L4 would need plans from several pieces synthesized into a guiding principle for the saved voice. Kind `plan` is one `layering_id`. That is not L4.
- **Evidence:** `plan.ts` `planNotes` (30–46). `look.ts` `planView` (159–165). `readings.ts` kind `plan` (141–151). `invites.ts` `PLAN_Q` (6), `PLAN_KEPT` (11). test:stacks "fix 2: plan notes sit on the latest top layer as reflections, out of the misplaced check"; the `plan` body in "each reading kind takes checked quotes". Walkthrough: "fix 2: the plan notes sit with the stack, on its latest top layer"; "the plan view lists each revision with its reason and layer"; "II.A.1 (stand-in): a plan reading ties a priority to a revision and the stage where it shows". Own cases V0–V11.
- **Gray, does not move the level:** `rests_on` may be an order note while a revision exists (V7). One priority at one stage is enough (V1, V11). The stand-in is builder evidence.

## II.B.1 `compare_layer_notes`

- **Level:** 2
- **Why:** L3 asks the work to diagnose how matches and mismatches between notes and predecessor layers develop across reworks, and to use specific examples to explain the effect on later layers. The L3-shaped path on a reworked stage works: `notesView.reworked` lists each version with its notes and `below_then`; kind `predecessor` stores `match` / `mismatch` items with quotes from that stage and the stage below, plus an `effect` quoted from a later stage (P1). Seq 0 is refused (P3). An effect quoted from the same non-top stage is refused (P4). A note from another stage is refused (P5). A quote that is not in the named text is refused (P11). A reworked top layer must quote its latest version as the effect, not a superseded one (P12a, P12b). That is L2, solid, and it is the shape L3 wants when the agent picks a reworked seq. The L3 edge does not hold on the other side. `readings.ts` 155 accepts any `seq > 0` that the stack has. Seq 2 in the seed has one version. Kind `predecessor` on that seq stores, and because it is the top layer the effect may quote that same only version (P2). There are no reworks on that stage, and there is no later layer. The 400 message says "name a reworked layer"; `notesView` only lists stages with `versions.length > 1` and only then adds `PREDECESSOR_Q`. The store does not match that message. L3 is "across reworks" and "the effect on later layers." P2 is the case that must not store, and it does. L4 would need a general insight across the stack about planning notes and predecessor layers, with evidence from multiple stages. Kind `predecessor` is one seq and does not take plan notes. That is not L4.
- **Evidence:** `look.ts` `notesView` `reworked` / `belowAsOf` / `ask_reworks` (136–157). `readings.ts` kind `predecessor` (153–171), `MATCH` (12). `invites.ts` `PREDECESSOR_Q` (7). `versions.ts` `belowAsOf` (72–75). test:stacks "the notes view lists each version of a reworked stage with the stage below as it stood then"; the `predecessor` body in "each reading kind takes checked quotes". Walkthrough: "the notes view lists the toast's three versions with the base as it stood then"; "II.B.1 (stand-in): a predecessor reading follows a match and a mismatch across the toast's versions to a later stage". Own cases P0–P13.
- **Lift case:** `POST /stacks/:id/readings` with `kind: "predecessor"` and `seq` of a layer that has one version (seed seq 2, `lnote:n2`, one `match`, `effect.line` on that same top try) must be refused, with the message the route writes: `"seq": name a reworked layer above the base`. The check that matches `notesView`'s `reworked` filter is `stage.versions.length > 1`.
- **Work that is there:** Fix 1 puts the toast's plain retry in that stage's versions. The reworked list shows each version next to the stage below as it stood then. P1 stores a match on v2 and a mismatch on v3 with a quote from seq 2. P4 and P12b refuse an effect that is not on a stage after the one being read (or the latest top version). Quotes are checked word for word.

---

## Quirks

- Kind `predecessor` accepts a seq with one version (P2). The invitation does not; the store does.
- One `predecessor` item is enough (P6), though the error text says "across the versions."
- Kind `plan` does not require `rests_on` to be a `plan revision` when revisions exist (V7).
- A try `change_note` is a legal `predecessor` `note_id` (P13).
- Plan notes sit on the latest top layer and stay out of the misplaced check (`QUIRKS.md` / fix 2). Own case V0.

## Take

II.A.1 sits at 3: revisions are visible with their layer and reason, a priority must rest on a plan note and quote a stage, and the other side of that edge is refused. II.B.1 sits at 2: the reworked path is built and the stand-in uses it, and a predecessor reading on a layer with no reworks stores. The lift is one check: `versions.length > 1`. No L4. The person in charge says whether this round is finished.
