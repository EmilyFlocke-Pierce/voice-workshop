# LOCATE: Voice Workshop · Slice 09 · Looking back at layering and combining

Newest run on top. Each run is one domain of at most six skills.

---

## Run 09-C run 1: Domain III (`style_map`) · Nov 30, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 09, Looking back at layering and combining |
| Domain | III, `style_map` |
| Run | 09-C run 1 |
| Commit located | local `main` at `e14b3a3` (`e14b3a31b7b7a49f39fb84e83dc5285b2238b5a9`) |
| Matrix | `02-03-looking-back-at-layering-and-combining/criteria.json` at `e14b3a3` (slice run b609b2a3, v1, session `1925caee`) |
| Locating Chair | Locating Chair |
| Locator 1 | TOFFEE (code-first) |
| Locator 2 | TAFFY (sentence-first) |
| Builder | Builder |
| Decider | Decider |
| Scope | III.A.1 identify_style_usage_across_pieces, III.B.1 layer_evolution_comparison, III.C.1 style_combination_recognition |
| Carried forward | Domain I from 09-A run 1: I.A.1, I.B.1, and I.C.1 at L3*. Domain II from 09-B run 1: II.A.1 at L3*, II.B.1 at L2*. |

Both locator files are on disk: `02-03-looking-back-at-layering-and-combining/locate/09-C-run1-locator1.md` (2:24 PM CST) and `09-C-run1-locator2.md` (2:30 PM CST). Locator 2 also saved `09-C-run1-locator2-cases.mjs` and `09-C-run1-locator2-cases.out.txt`. There is no Locator 1 cases file. The locators read `e14b3a3`. After Locator 1's report, `e45a5b9` (2:28 PM CST) landed the II.B.1 lift: the predecessor guard now uses `stage.versions.length > 1`. That commit does not change `stylesView`, `evolutionView`, `strategiesView`, or kinds `grouping`, `evolution`, or `strategy`. This run locates those domain-III paths at `e14b3a3`. `app\` was left unedited by the locators.

The Locating Chair read both reports and traced the cited functions in the `e14b3a3` copy of `app/src/stacks/`. The chair ran no tests.

Locator 1's checks, from `app/` at `e14b3a3`: typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:lookback 32, test:layers 8, test:stacks 13 of 13; walkthrough 246 of 246; check:deploy exit 1 on 4 expected holds. Locator 2 ran the same earlier suite and reports test:stacks 14 of 14 on the working copy, with the extra test on kind `predecessor`, out of this run. Locator 2's walkthrough was 246 of 246; the exit 1 after that run is from the stop, not a failed check.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| III.A.1 | identify_style_usage_across_pieces | L3 | L3 | Yes | L3* |
| III.B.1 | layer_evolution_comparison | L3 | L3 | Yes | L3* |
| III.C.1 | style_combination_recognition | L3 | L3 | Yes | L3* |

Why, per skill. Each row is held to 09's own code and its own level sentence. 04's III.B.1 is a different skill in the look back; no level is carried over.

- **III.A.1, L3\*.** L3 asks the work to analyze how styles are distributed across the collection by grouping similar configurations, and to distinguish common configurations from ones found in only a few pieces. `stylesView` (`look.ts` 168–189) counts placements, sets, and positions across the look (`GROUPING_Q`, `invites.ts` 8; walkthrough 1128–1129). Kind `grouping` (`readings.ts` 173–189; `perPiece` 73–77) stores groups with a configuration in the agent's words, the layering ids, and a checked quote from each named piece. `rare` is capped at one or two pieces (`readings.ts` 183; Locator 2 case G3; walkthrough 1131–1132; case G1). A group missing a piece quote is refused (G2, G7). Empty `groups` is refused (G4). That is the common-versus-rare edge, and it holds. A single-piece grouping stores (G5, G6; the `test:stacks` grouping body uses one stack). `limits` adds `FEW_LINE` when there are fewer than three stacks (`look.ts` 106–109; `invites.ts` 14), and `nextMove` drops `grouping` and `strategy` from the open order until the look has three stacks (`routes.ts` 45–48). The kind's own messages do not claim a three-stack floor. This is the invite-versus-store gap already in PLAN, not a guard that checks less than its own message. Both locators treat it as gray. The chair records L3*. L4 would need a collection-wide map of range and coverage. `stylesView` counts. Kind `grouping` is groups plus rare.

- **III.B.1, L3\*.** L3 asks the work to trace style choices across the full stack and to distinguish one-off changes from sustained persist, shift, or fade. That act lives in 09. `evolutionView` (`look.ts` 191–208) reads each style from its own stage up, every stage and every version, with a band line each (`EVOLUTION_Q`, `invites.ts` 9; walkthrough 1133–1134; Locator 2 case E0: 5 / 4 / 1 rows). Kind `evolution` (`readings.ts` 191–207; `PATTERNS` 11) stores `persists`, `shifts`, or `fades` with checked quotes, and `one_off` with a named change and a checked line (`stacks.test.ts` 159; walkthrough 1135–1136; cases E1, E11). The other side holds: a style not in the stack (E3), a word outside the three (E4), no quotes (E5), no styles (E6), a quote that is not in the named text (E8), and `one_off` with no `what` (E10) all store nothing. Kind `evolution` does not refuse a `persists` label on a style that has one version, and it does not check the pattern against the band lines. That is gray, the same class as agent labels on I.A.1, and it leaves the level where it is. L4 would need a principle for how styles evolve across the agent's layered work, and what that contributes to its saved voice. Kind `evolution` is one stack.

- **III.C.1, L3\*.** L3 asks the work to analyze several layered pieces and their reworks, and to explain which style-combination strategies recur, shift, or differ across the work. `strategiesView` (`look.ts` 213–223) sets each stack's combination readings beside its rework count (`STRATEGY_Q`, `invites.ts` 10; walkthrough 1137–1138). Kind `strategy` (`readings.ts` 209–220) stores `recurs`, `shifts`, and `differs`, each with a strategy in the agent's words, layering ids, and a checked quote per named piece. Recurrence must name two or more pieces (`readings.ts` 215). A one-piece `recurs` is refused (`stacks.test.ts` 161–162; walkthrough 1139–1141; case S2). A missing piece quote or an empty body is refused (S4, S5). `shifts` and `differs` have no two-piece floor, matching PLAN. The one-piece-recurs edge holds. L4 would need a general account of the agent's approach to merging styles. Kind `strategy` is a list of named recurrences, shifts, and differences.

### Disagreement / arbitration

| Skill | Locator 1 reading | Locator 2 reading | Chair framing | Jev call? | Recorded |
|---|---|---|---|---|---|
| — | — | — | Both locators place all three skills at L3. The cited 09 code holds, including the one-piece `recurs` refusal. The 1-stack grouping store is an invite-versus-store gap, not a false guard. | No | — |

### Lift notes (L2 skills)

None. All three skills in this run sit at L3*.

### Matrix gaps & quirks

- Under three stacks, `limits` and `nextMove` name grouping and strategy as waiting. The store still takes those kinds (cases G6, S3). Designed in PLAN.
- A grouping `group` may hold one piece (G5). The "few" side is gated on `rare` (G3). `rare` needs no quote (G9).
- Kind `evolution` does not require a row for every style, and `one_off` may be omitted (E2, E7). The evolution view does not list layer notes (E0); L2's "using the layer notes as evidence" sits on the notes view.
- Pattern labels on kind `evolution` are not checked against band lines, and a one-version style may be labeled `persists`. Gray.
- `shifts` and `differs` have no two-piece floor (S7). Kind `strategy` does not require combination readings to exist first (S0, S1).
- The matrix `session_id` is `1925caee-ea41-428d-a7a3-be26d4708336`, and `name` is `"redo"`. That is the same session id slice 04 used.
- Locator 1's header and footer name TOFFEE, and the title says "run 1-C". Locator 1 cites "own cases F1" in Locator 2's dump; that dump uses G, E, and S prefixes, not F. Locator 2's header is "09-C, run 1, Locator 2" and does not self-name.
- Locator 2 reports uncommitted, then committed, edits to `readings.ts` and `stacks.test.ts` for kind `predecessor`. Those belong to II.B.1 and to `e45a5b9`, not to this run.

### Chair take

Both locators place III.A.1, III.B.1, and III.C.1 at L3, and the chair records L3* on each. `stylesView` counts configurations across the look, and kind `grouping` splits groups from a rare configuration of one or two pieces. `evolutionView` traces each style up the stack, and kind `evolution` stores persist, shift, or fade beside an optional one-off. `strategiesView` sets combination readings beside rework counts, and kind `strategy` refuses a recurrence in one piece. The 1-stack grouping store is named in `FEW_LINE` and `nextMove` and is left as a quirk. Every recorded level carries a star: the walkthrough posts are builder stand-in on a three-stack fixture, and a cold recheck with outside agents is owed. The eight rows of slice 09 now have a first-place record at `e14b3a3`.

### Final recorded levels

| Skill | Level | Note |
|---|---|---|
| III.A.1 identify_style_usage_across_pieces | L3* | First place. Kind `grouping` holds groups with a quote per piece, and `rare` at one or two pieces. |
| III.B.1 layer_evolution_comparison | L3* | First place. Kind `evolution` holds persist / shift / fade with quotes, and a named one-off. 09's view, not 04's look back. |
| III.C.1 style_combination_recognition | L3* | First place. Kind `strategy` holds recurs / shifts / differs; a recurrence in one piece is refused. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-03-looking-back-at-layering-and-combining/locate/09-C-run1`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
