# Locate 04-H, run 1, Locator 2

- **Slice:** 04, Looking back for patterns
- **Change under review:** `afe8149` ("04: count each layer of a layered piece in the default denominator (flag 03 to 04); a look back with no layerings counts as before")
- **Local main:** `aebf5cf`. `app/src/lookback/` and `app/test/lookback.test.ts` are byte-identical between `afe8149` and `aebf5cf` (`git diff --stat aebf5cf afe8149 -- app` touches only slice 03 and 01 files).
- **Date:** Nov 29, 2026
- **Locator:** Locator 2
- **Skills:** I.A.2 Gather layered pieces, I.A.3 Gather reflection notes, I.A.4 Assemble review corpus, I.B.2 Track repeated choices, I.C.1 Name recurring choices

## Checks (from app\, in order)

| Check | Result |
|---|---|
| `npm install` | pass: up to date, 82 packages, 0 vulnerabilities |
| `npm run db:local` | pass: "No migrations to apply!" (wrangler 4.166.0, local) |
| `npm run typecheck` | pass: `tsc --noEmit`, no output |
| `npm run test:lookback` | pass: 32 of 32, including "03 to 04: a corpus with no layerings counts exactly as before, and a layered piece counts each layer" |
| `npm run test:layers` | pass: 8 of 8 |
| `npm run walkthrough` | pass: 219 of 219 (FLAGS status line says 187 of 187 at landing; the count has grown with the 03 checks). Includes "a look back over layered pieces shows each layer with its layering and layer number" and "the default denominator counts the latest version of each layer" (`scripts/walkthrough.mjs` 1052-1057). |

The walkthrough starts `wrangler dev` (`walkthrough.mjs` 58) and kills the tree with `taskkill /T /F` (73). Afterwards no workerd, wrangler, esbuild, or node process was running. `git status` shows no tracked changes. Only the ignored `app/.wrangler/` and `node_modules/` exist, which the checks write to.

## Own cases

I ran these with `node %TEMP%\loc2-cases.mjs`, which imports `app/src/lookback/corpus.ts` and `patterns.ts` directly through Node 25 type stripping. The script has since been deleted. `loadLayers`'s `flat()` (`routes.ts` 34) is not exported, so the script reproduces it line for line to build the `lnotes` text the route would build. `corpusView` (`routes.ts` 148-180) is not exported either, so I traced it by hand.

Fixture: layering `L` with base `b0` (seq 0), middle `b1` (seq 1), rework `b1r` (seq 1, child of `b1`), and top `b2` (seq 2), all one retry chain. That matches how `layers/routes.ts` 335-348 writes them: the base has no parent, and a rework is a new version at the same seq. One `after_layer` note on `b1` carries a kept trace and a dropped line, and one friction sits on `b2`.

| # | Case | Result |
|---|---|---|
| A1 | layered piece, all in scope | P1..P4 carry `layer {L, seq}`, style source `layer style_id`, and parent labels P1→P2→P3. Default denominator is `[P1, P3, P4]`. |
| A2 | plain retry chain p0→p1, no layers | `layer` null, `hasLayered` false, denominator `[P2]`, rule "the latest version of each retry chain". Unchanged. |
| A3 | gap: scope b0, b1, b2 (rework b1r left out) | audit `parent_outside` on P3 (b2) with `pull_with` b1r. Denominator `[P1, P2, P3]`. |
| A4 | duplicate: b1r text equals b1 | audit `identical [P2, P3]`. |
| A5 | plain `POST /tries/:id/retry` of the top layer (b3, child of b2, no layer row) | denominator `[P1, P3, P4, P5]`: the top layer P4 **and** its revision P5 both count, because P5 groups under `chain_root_try_id` and P4 under `layer:L:2` (`corpus.ts` 209). `index.ts` 316 allows this retry on any try. |
| A6 | two layerings in one corpus | `[P1, P3, P4, P5, P6]`: each layer of each layering counts once. |
| B0 | notes gathered | `lnote:n1` sits on b1 (P2), the version it was written on. `friction:f1` sits on b2. Friction text is `what_differs; serves; led` only. |
| B1 | the after_layer note's `dropped` line "was wet and cold", which is in the layer below as `layers/routes.ts` 434-441 requires | audit item `misplaced`, `also_in [P1]`, with `place_with` offered. |
| B2 | the same note's `kept.trace` line, quoted at seq 0 and seq 1 as the trace format asks | audit item `ambiguous`, emitted **twice** (once per trace entry), `also_in [P1, P3]`. |
| B3 | base P1 with no notes | `no_notes [P1]`. |
| B6 | control: a plain retry's intent quoting only its parent | `misplaced`. Same as before 03. |
| B7 | slice 03 tables absent (`layers: null`) | only the try notes. Unchanged. |
| C1 | pattern in P1, P3, P4, absent from the superseded P2 | gaps `[[P2]]`, returns `[P3]`, breaks `[]`. Style shift reads "begins at P1, in field-note". |
| C2 | pattern in P1..P3, absent from the top layer P4 | breaks `[P4]`, no gaps. |
| C3 | plain chain | breaks `[P2]`. Unchanged. |
| C5 | A5 corpus, pattern only in P4 | denominator size 4, rate 0.25, rule names layers. |
| D1 | `checkInstances` on layer pieces | P2 "my friends" passes. P4 "gull stood" is refused ("not in that piece as written"). |
| D2 | instance only in the superseded P2 | `per_piece {P2:1}`, rate 0, reading "0 of 3 pieces in the denominator show it at least once; 1 instances in all". |
| D3/D4 | `every` / plain default | "every try in the corpus" 0.75 / "the latest version of each retry chain". |
| D5 | `acrossStyles` on layers | 3 styles, "The wording changes with the style." |

---

## I.A.2 Gather layered pieces

- **Level:** 3
- **Why:** Layered pieces enter the corpus as real layers. Each piece carries `layer {layering_id, seq}` and its layer style, keeps its order and parent label, and a rework shows as a second piece at the same seq whose parent is the earlier draft. Gaps (`parent_outside` plus pull) and duplicates (`identical`) surface on layered pieces just as on plain chains (A3, A4). L4 would need the layering itself to be retrievable as a revision history, with the layer `version`, plan order, and how a plain retry off a layer relates to the layering. Today `version` is not loaded (`routes.ts` 31), and a plain retry of a layer falls outside the layer grouping (A5).
- **Evidence:** `corpus.ts` 29, 68, 184, 191-192 (layer on piece), 92 (layer style first), 209-219 (`versionGroup`, `latestVersions`), 235 (`parent_outside`). `routes.ts` 29-40 (`loadLayers`) and 160 (layer in the corpus view). test:lookback "03 to 04 ..." (`lookback.test.ts` 493-520). Walkthrough 1055. Own cases A1-A6.

## I.A.3 Gather reflection notes

- **Level:** 2
- **Why:** Layer notes and friction points are gathered with one id each and sit on the exact version they were written on (B0: `lnote:n1` stays on b1, not on the rework). The no-03 path is unchanged (B7). But the verification step does not hold the boundary on a clear case. Every `after_layer` note that records a dropped line of 3 words or more is flagged `misplaced`, and every kept trace is flagged `ambiguous`, even though the note is correctly attributed (B1, B2). This happens because `flat()` turns the structured lines into double-quoted JSON spans, and the audit's expected set adds the parent only for `change_note`, `diagnosis`, or carried notes (`corpus.ts` 247), not for `layer after_layer` or `layer recalibration`. L2 is also thin on preservation: a friction point's `quote`, `styles`, and `wants`, and a layer note's `quotes` column, are not selected (`routes.ts` 32-33), so the friction loses the spot it is about. L3 needs a correctly placed layer note to pass the audit clean while a genuinely misplaced one still flags.
- **Evidence:** `routes.ts` 32-37 (selected columns, `flat`, friction text). `corpus.ts` 144-147 (lnotes as notes, `free_text: n.text`), 242-257 (audit), 247 (expected set). `layers/routes.ts` 188 (kept trace format), 434-441 (dropped line must be in the layer below). QUIRKS.md 14 says the audit "looks for a quoted span the agent set against another version", but here the quotes come from `JSON.stringify`, not from the agent. Own cases B0-B3, B6, B7. No test or walkthrough check runs `audit` on a layered corpus.
- **Lift case:** a lookback over a layering whose middle-layer `after_layer` note has `dropped: [{"line": "was wet and cold"}]` (a line in the base and not in the middle layer) and a kept trace `[{seq 0, line}, {seq 1, line}]`. `GET /lookbacks/:id/audit` should show no `misplaced` or `ambiguous` item for that note. A note on the same layer that quotes a line found only in a later layer should still flag `misplaced`. Carrying the friction `quote` into the note text would close the preservation side.
- **Already does well:** a note stays on its version through a rework, ids are stable per source (`lnote:` / `friction:`), structured parts ride in `extra`, and the no-03 corpus is untouched.

## I.A.4 Assemble review corpus

- **Level:** 3
- **Why:** The limits block now tells the truth about the scope. On a layered corpus it says each layer is a piece with its layering and layer number and that the default counts the latest version of each layer. Otherwise it says no layered pieces fall in scope and retry chains count their latest version. The stale "Retry chains stand in" line is gone. Coverage and traceability checks (`no_notes`, `parent_outside`, `identical`, chains) run unchanged over layered pieces (A3, A4, B3). L4 would need the corpus to carry the layering as its own record (plan, order, versions) beside the pieces. Gray: the layered line does not say what of slice 03 is left out (layering plan, friction quote and wants, note quotes, version numbers).
- **Evidence:** `routes.ts` 169-177 (limits block, traced by hand: `c.pieces.some((p) => p.layer)` picks the line), 171 (exercises line), 177 (CORPUS_Q pause). Walkthrough 1055 asserts `/Layered pieces from slice 03 are here/`. test:lookback 32/32. Own cases A1-A4.

## I.B.2 Track repeated choices

- **Level:** 3
- **Why:** The timeline reads layered pieces in order and tells steady recurrence from a break at the top layer (C2: breaks `[P4]`) and from a gap on a superseded draft (C1). The style shift reads the layer style, and the no-layer timeline is unchanged (C3). Breaks use the new denominator, so a superseded layer version is never reported as a break. L4 would need a map of how choices combine and shift across layers and layerings. Gray: gaps and returns run over every piece, so a rework that restores a choice reads as a "return" (C1). The same was true of plain retries before 03.
- **Evidence:** `patterns.ts` 55-89 (`timeline`, breaks filtered by `in_denominator` at 72). `routes.ts` 202 (timeline gets `counts.denominator.pieces`). test:lookback "timeline names the pieces that break after the first appearance". Own cases C1-C3, C5.

## I.C.1 Name recurring choices

- **Level:** 3
- **Why:** Naming works on layered pieces as before. Instances are checked word for word per layer version (D1), several wordings under one name read across layer styles (D5), and the count names its base, adding "and of each layer in a layered piece" only when a layer is present (D2, D4). An instance that sits only in a superseded version stays in `per_piece` and out of the rate, and the reading says so (D2). L4 would need named choices synthesized into a principle across layers. Gray: the A5 shape counts the top layer twice (C5), and the 400 message for a bad denominator still describes default as "the latest version of each retry chain" (`routes.ts` 363).
- **Evidence:** `patterns.ts` 8-12, 15-23, 25-38 (rule at 34), 92-109. `routes.ts` 361-366. Walkthrough 1057. test:lookback "counts: ..." and "03 to 04 ...". Own cases D1-D5, C5.

---

## Matrix gaps for FLAGS.md

- No test or walkthrough check runs `audit()` on a layered corpus, so the false `misplaced`/`ambiguous` flags on `after_layer` notes (B1, B2) pass every check.
- `loadLayers` (`routes.ts` 29-40) has no executed check for notes or frictions: the walkthrough asserts layered pieces and the denominator only, and test:lookback builds `lnotes` by hand.
- No case covers a plain `POST /tries/:id/retry` on a layer's try, which puts a layer and its revision in the default denominator together (A5).
- No case covers a lookback scope that cuts a layering (session or date scope holding some layers but not others).
- MANIFEST.md rows I.A.2 and I.A.4 and QUIRKS.md line 84 still say retry chains stand in for layered pieces until 03, which `afe8149` changed.

## Quirks

- `ambiguous` audit items repeat once per matching quote, so a kept trace that quotes the same line at seq 0 and seq 1 yields two identical items (B2).
- The layer `version` column is not loaded, so two pieces at the same seq are told apart only by parent link and change note.
- A plain retry of the top layer counts beside the layer it revises in the default denominator (A5, C5: size 4, not 3).
- Gaps and returns in the timeline include superseded layer versions, so a rework that restores a choice reads as a return (C1).
- The `/compare` `style_order` string (`routes.ts` 285) omits the new first source, `layer style_id`.
- The bad-denominator 400 message (`routes.ts` 363) still defines default as the latest version of each retry chain, without layers.
- The limits block's layered line does not name what of slice 03 stays out (plan, friction quote and wants, note quotes, versions).
- A friction's text in the lookback drops its `quote`, `styles`, and `wants` (`routes.ts` 33, 37).
