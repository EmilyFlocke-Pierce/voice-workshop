# LOCATE: Voice Workshop · Slice 09 · Looking back at layering and combining

Newest run on top. Each run is one domain of at most six skills.

---

## Run 09-B run 1: Domain II (`layer_notes`) · Nov 30, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 09, Looking back at layering and combining |
| Domain | II, `layer_notes` |
| Run | 09-B run 1 |
| Commit located | local `main` at `e14b3a3` (`e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9`) |
| Matrix | `02-03-looking-back-at-layering-and-combining/criteria.json` at `e14b3a3` (slice run b609b2a3, v1, session `1925caee`) |
| Locating Chair | Locating Chair |
| Locator 1 | TOFFEE (code-first) |
| Locator 2 | TAFFY (sentence-first) |
| Builder | Builder |
| Decider | Decider |
| Scope | II.A.1 extract_plan, II.B.1 compare_layer_notes |
| Carried forward | Domain I from 09-A run 1: I.A.1, I.B.1, and I.C.1 at L3*. Domain III waits in 09-C. |

Both locator files are on disk: `02-03-looking-back-at-layering-and-combining/locate/09-B-run1-locator1.md` (2:02 PM CST) and `09-B-run1-locator2.md` (2:05 PM CST). Locator 2 also saved `09-B-run1-locator2-cases.mjs` and `09-B-run1-locator2-cases.out.txt`. There is no Locator 1 cases file. HEAD is still `e14b3a3`. `app\` was left unedited.

The Locating Chair read both reports and traced the cited functions in `app/src/stacks/`. The chair ran no tests.

Both locators' checks, from `app/`: typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 13 of 13; walkthrough 246 of 246; check:deploy exit 1 on 4 expected holds.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| II.A.1 | extract_plan | L3 | L3 | Yes | L3* |
| II.B.1 | compare_layer_notes | L3 | L2 | No | L2* |

Why, per skill. Each row is held to 09's own code and its own level sentence, not to I.B.1's `note_check` path.

- **II.A.1, L3\*.** L3 asks the work to interpret how revisions to the plan reveal the agent's priorities for combining styles across the stages of a piece. `planNotes` (`plan.ts` 30–46) turns order, count, foundation, aim, and each `plan_revisions` row into reflections on the latest top layer, with the revision's field, before, after, reason, and `at_seq` (`stacks.test.ts` 49, 80–88; walkthrough 1094). `planView` (`look.ts` 160–164) sets those notes beside the stack's styles and asks `PLAN_Q` (`invites.ts` 6). Kind `plan` (`readings.ts` 141–151) stores a `priority` in the agent's words only when it `rests_on` a plan note id from that stack and `shows_at` a checked quote from a stage (`stacks.test.ts` 157; walkthrough 1123, 1125; Locator 2 cases V1, V9, V11). The other side holds: a layer note is not a plan note (V2); an unknown id is refused (V3); missing wording, missing `shows_at`, or an empty list is refused (V4–V6); a quote that is not in the named text is refused and nothing is stored (V8). A revision written at seq 1 can be tied to a quote at seq 2, which is the reading across stages (V1). A plan with no revisions is named as kept as written (`PLAN_KEPT`, `invites.ts` 11; `look.ts` 163) and can be read from its plan notes (V10). L4 would need plans from several pieces synthesized into a guiding principle for the saved voice. Kind `plan` is one `layering_id`.

- **II.B.1, L2\*.** L3 asks the work to diagnose how matches and mismatches between notes and predecessor layers develop across reworks, and to explain the effect on later layers. The reworked path is built. `notesView` lists only stages with `versions.length > 1` and, only then, adds `PREDECESSOR_Q` (`look.ts` 145–156; `invites.ts` 7; `belowAsOf` in `versions.ts` 72–75). Kind `predecessor` stores a match on toast v2 and a mismatch on v3, with an effect quote from seq 2 (`readings.ts` 153–171; `stacks.test.ts` 135–141, 158; walkthrough 1098, 1126–1127; Locator 2 case P1). Seq 0 is refused (P3). An effect quoted from the same non-top stage is refused (P4). A reworked top layer must quote its latest version as the effect (P12a, P12b). That is L2, solid in the normal case. The clear case on the other side does not hold. The 400 message at `readings.ts` 155 names a reworked layer; the check is only `n > 0 && seqs.includes(n)`. Seq 2 in the seed has one version and no later layer. Kind `predecessor` on that seq stores, and because it is the top layer the effect may quote that same only version (Locator 2 case P2, dump `"ok": true`). Locator 1 did not test that case, and wrote that predecessor requires a "reworked stage." The store does not match the message, and it does not match `notesView`'s `reworked` filter. L3 is "across reworks" and "the effect on later layers." P2 is the case that must not store, and it does. This is a code check, not a genuine boundary split, so there is no Jev call. The chair records L2*. The lift is `stage.versions.length > 1` at the predecessor guard.

### Disagreement / arbitration

| Skill | Locator 1 reading | Locator 2 reading | Chair framing | Jev call? | Recorded |
|---|---|---|---|---|---|
| II.B.1 | L3, from the reworked-toast path and the stand-in POST | L2, because kind `predecessor` stores on a seq with one version and no later layer | A code check. The message at `readings.ts` 155 names a reworked layer; the check is only `seq > 0`. Locator 2's P2 stores, and Locator 1 did not test that case. | No | L2* |

### Lift notes (L2 skills)

| Skill | The case | The decider can close it by deciding |
|---|---|---|
| II.B.1 compare_layer_notes | The reworked path already holds: `notesView.reworked` lists each version with `below_then`, and a match on toast v2 plus a mismatch on v3 with an effect quote from seq 2 stores (walkthrough 1126–1127; case P1). The one next case is a `POST /stacks/:id/readings` with `kind: "predecessor"` and the `seq` of a layer that has one version (seed seq 2). That post stores today, including an effect quote on that same only version. The lift is to refuse it, using the message the route already writes, when `stage.versions.length` is not greater than 1, the same filter `notesView` already uses. |  |

### Matrix gaps & quirks

- I.B.1 and II.B.1 share the skill label `compare_layer_notes` under different parents. This run locates only II.B.1, against II.B.1's own sentences. I.B.1 was located in 09-A on kind `note_check`.
- The matrix `session_id` is `1925caee-ea41-428d-a7a3-be26d4708336`, and `name` is `"redo"`. That is the same session id slice 04 used.
- Kind `plan` does not require `rests_on` to be a `plan revision` when revisions exist (Locator 2 case V7). Gray, and it leaves II.A.1 where it is.
- One `predecessor` item is enough (case P6), though the error text says "across the versions." Gray on the reworked path.
- A try `change_note` is a legal `predecessor` `note_id` (case P13). Gray.
- Locator 1's header and footer name TOFFEE, and the title says "run 1-B". Locator 2's header is "09-B, run 1, Locator 2" and does not self-name.
- Locator 2 reports `app/package-lock.json` modified (two insertions) and says this locate did not add to it. The Locating Chair did not inspect or edit that file.

### Chair take

II.A.1 sits at L3*. Revisions are visible with their layer and reason, a priority must rest on a plan note and quote a stage, and the other side of that edge is refused. II.B.1 sits at L2*. The reworked path is built and the stand-in uses it, and kind `predecessor` also stores on a layer with no reworks. The 400 message names a reworked layer; the check is only `seq > 0`. The lift is one check: `versions.length > 1`, matching `notesView`'s `reworked` filter. Every recorded level carries a star: the walkthrough posts are builder stand-in, and a cold recheck with outside agents is owed. Domain III remains to locate.

### Final recorded levels

| Skill | Level | Note |
|---|---|---|
| II.A.1 extract_plan | L3* | First place. Kind `plan` holds a priority that `rests_on` a plan note and `shows_at` a checked stage quote. |
| II.B.1 compare_layer_notes | L2* | First place. The reworked path stores; a predecessor reading on a layer with one version also stores. Lift: refuse when `versions.length` is not greater than 1. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-03-looking-back-at-layering-and-combining/locate/09-B-run1`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
