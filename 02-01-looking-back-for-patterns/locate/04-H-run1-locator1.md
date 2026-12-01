# Locate 04-H, run 1: Locator 1

Slice 04, Looking back for patterns. Local `main` at `aebf5cf`; the change under review is `afe8149` ("04: count each layer of a layered piece in the default denominator (flag 03 to 04); a look back with no layerings counts as before"). Criteria: `04-looking-back-for-patterns/criteria.json` (session 1925caee, v1). Five skills were in scope: I.A.2, I.A.3, I.A.4, I.B.2, I.C.1.

Note on the label: the role brief called me Locator 2, but the save path says Locator 1. This report follows the save path.

## Summary

| Skill | Level | One line |
|---|---|---|
| I.A.2 Gather layered pieces | 3 | Each layer is labeled with `layering_id` and `seq` and keeps its parent label and chain. The default counts the latest version of each layer. A scope that cuts out a layer below gets `parent_outside` and a pull. |
| I.A.3 Gather reflection notes | 2 | Layer notes and friction points are gathered onto the right try. The audit then flags correctly placed layer notes as `misplaced` when they quote the layer below, which slice 03 requires them to do. |
| I.A.4 Assemble review corpus | 2 | `limits.layered` now says "Layered pieces from slice 03 are here". It does not say that the layering's plan notes, the friction `quote` and `wants`, and the layer-note `quotes` are left out. |
| I.B.2 Track repeated choices | 3 | `timeline()` names the first appearance, gaps, returns, and breaks. Breaks follow the new per-layer denominator correctly. |
| I.C.1 Name recurring choices | 3 | A named pattern counts against the new default. The rule text changes only when layers are present, and a corpus with no layers counts as it did before. |

I name no L4. None of the five matches its own level_4 sentence.

## Checks (run from `app/`)

| Check | Result |
|---|---|
| `npm install` | up to date, 82 packages audited, 0 vulnerabilities. It rewrites `app/package-lock.json` (adds `"version": "0.1.0"` twice); restored, see Housekeeping. |
| `npm run db:local` | wrangler 4.166.0, "No migrations to apply!" (exit 0) |
| `npm run typecheck` | `tsc --noEmit`, exit 0, no output |
| `npm run test:lookback` | 32 tests, 32 pass, 0 fail (1653 ms). Includes "03 to 04: a corpus with no layerings counts exactly as before, and a layered piece counts each layer". The full-length timing test ran at 999.39 ms. |
| `npm run test:layers` | 8 tests, 8 pass, 0 fail |
| `npm run walkthrough` | **219 of 219 checks passed**, including "a look back over layered pieces shows each layer with its layering and layer number" and "the default denominator counts the latest version of each layer" |

My own cases are in `locate/04-H-run1-locator1-cases.mjs`, and their output is in `locate/04-H-run1-locator1-cases.out.txt`. The script imports `app/src/lookback/corpus.ts` and `patterns.ts` read-only and writes nothing under `app/`. For layer notes it uses the same `flat()` as `loadLayers` (`routes.ts` line 34, which is not exported, so it is copied verbatim). The note parts are shaped as `POST /layerings/:id/notes` stores them (`app/src/layers/routes.ts` lines 416-446).

What the code has that the diff relies on:
- In slice 03 (`app/src/layers/routes.ts`), each layer is a try in one retry chain. Its parent is the latest version of the top layer (line 340). A new write must be the top layer or the next one (line 336), and a rework adds a new `version` at the same `seq` (lines 347-348).
- A `dropped` line must be exact words from the layer below (lines 434-441). `kept.trace` quotes a named layer (lines 426-429).

---

## I.A.2 Gather layered pieces: Level 3

**Why.** `buildCorpus` attaches `layer: { layering_id, seq }` to each try that has a `layers` row (`corpus.ts` lines 184, 192). It takes the style from the layer `style_id` (lines 91-92). `versionGroup` and `latestVersions` count the latest version of each layer (lines 209-219). Order, parent labels, and chains are kept, a base rework reads as a later version of the base, and a layer cut off by scope is surfaced and can be pulled. L4 would need retrieval designed as connected revision histories: for example, a layering view in the corpus that keeps `version`, the plan order, and how each layer relates to the others as new ones are added. Today the piece carries only `layering_id` and `seq`, and the layering itself is never read.

**Evidence.**
- Code:
  - `corpus.ts` 184, 192: `layerOf`, `piece.layer`
  - `corpus.ts` 209-219: `versionGroup`, `latestVersions`
  - `corpus.ts` 235: `parent_outside` with `pull_with`
  - `routes.ts` 160: `layer` on each piece in `corpusView`
  - `routes.ts` 31: `loadLayers` selects `try_id, layering_id, seq, style_id`
- Tests:
  - test:lookback "03 to 04: ..." (`lookback.test.ts` from line 493): denominator `["P1","P3","P4"]`, `layer` on P2, `style.source` is "layer style_id".
  - walkthrough lines 1052-1057: 5 or more layered pieces; denominator size equals the number of distinct `layering_id:seq` and is smaller than the number of layered pieces.
- Own cases:
  - A, one layering. The pieces are base v1 (P1), base rework (P2), layer 1 (P3), and layer 2 (P4), plus a plain chain (P5 → P6). Parent labels run P1→P2→P3→P4, all on chain root `b0`. `latestVersions` gives `["P2","P3","P4","P6"]`: the superseded base v1 is left out and every layer counts. Pass.
  - B, two layerings with the same `seq` numbers. All four pieces count; the layerings do not merge. Pass.
  - D, a scope of `["l1","l2"]` (base left out). P1 gets `parent_outside` with `pull_with {"try_id": "b0r"}`. Pass.
- Gray (quirk, does not move the level), case C: a plain `POST /tries/:id/retry` on the top layer is accepted (`src/index.ts` line 316 retries any try). The new try has no `layers` row, so it falls into the chain-root group. The default then counts both P4 (layer 2) and P7 (its plain retry) as `["P2","P3","P4","P6","P7"]`, and the audit raises nothing about the link. Whether P7 is a new version of layer 2 or a new piece is not settled by 03, so I log it as a quirk.

## I.A.3 Gather reflection notes: Level 2

**Why.** Every `layer_notes` row and every `frictions` row becomes one note with one id (`lnote:` / `friction:`) on the try it was written about (`corpus.ts` lines 144-147; `routes.ts` lines 32-37). A layered piece with no notes is still listed as `no_notes`. This is solid L2. L3 is not held on a clear case on the correct side of the boundary. The misplaced/ambiguous audit treats a `layer *` note's expected text as its own try only (`corpus.ts` lines 246-248; only `change_note`, `diagnosis`, or carried notes add the parent). Meanwhile `flat()` writes `dropped` and `kept.trace` as JSON with double-quoted lines (`routes.ts` line 34). So a layer note that quotes the layer below, as slice 03 asks it to, is reported as `misplaced` and offered a `place_with` move to the wrong piece.

**Evidence.**
- Own case E, attribution correct: `lnote:n1`, `lnote:n3`, and `friction:f1` sit on P3 (layer 1), and `lnote:n2` sits on P4 (layer 2).
- Own case F, the boundary fails on a clear case:
  - `lnote:n2` on P4 has `dropped: [{"line": "and salt hangs in the air for us", "meant": "yes"}]`. That line is from layer 1, exactly as `app/src/layers/routes.ts` lines 434-441 require. The audit returns `{"type": "misplaced", "note_on": "P4", "span": "and salt hangs in the air for us", "also_in": ["P3"]}`.
  - `lnote:n3` on P3 has `kept.trace [{"seq": 0, "line": "A gull stood on the rail."}]` and is flagged `misplaced` with `also_in: ["P1","P2"]`.
  - A plain-string `kept` (`lnote:n1`) is not flagged, which is correct.
- Own case G: the friction note's gathered text is `what_differs: ...; serves: ...; choice: {...}`. The friction's `quote`, `styles`, `wants`, and `same_as` are not selected (`routes.ts` line 33), and layer notes lose their `quotes` column (line 32). Some of the agent's own statements (what each style wants) are not carried.
- Tests: test:lookback "03 to 04" checks only that `lnote:n1` sits on its try. No test or walkthrough line reads the audit of a layered lookback.

**The one case that lifts it.** An `after_layer` note on layer 1 whose `dropped[].line` is exact words from the base (seq 0) should come back from `audit()` with no `misplaced` item. For example, let a `layer *` note expect the layer it names: the parent, or the `seq` in `kept.trace` and `quotes`.

**What it already does well.** Every layer note and friction point gets one id, sits on the right version, keeps its parts in `extra`, and can be moved with `POST /lookbacks/:id/notes/:note_id`. A layer with no note is still flagged as `no_notes` and not treated as evidence.

## I.A.4 Assemble review corpus: Level 2

**Why.** The corpus is coherent and consistently labeled (P1 to Pn in created order). Layered pieces now carry `layer`, chains, and notes. The limits block switches its `layered` line on `c.pieces.some((p) => p.layer)` (`routes.ts` lines 172-174). That is L2. L3 asks the corpus to make its limits clear before review. The new line says "Layered pieces from slice 03 are here", but the corpus never reads several slice 03 materials:
- `layerings`: `order_note`, `count_note`, `foundation`, `aim`
- `plan_revisions`, the reason for each change to order, count, or ranking
- the friction `quote` and `wants`, and the layer-note `quotes`

The limits do not say any of these are left out. The builder's own flag says "The corpus build also reads `layerings`, `layers`, and `layer_notes`" (`FLAGS.md` line 292), but `loadLayers` reads `layers`, `layer_notes`, and `frictions` only (`routes.ts` lines 29-40).

**Evidence.**
- Code: `routes.ts` 29-40 (no `layerings` or `plan_revisions` query), 172-174 (the new limits text).
- Schema: `migrations/0010_layers.sql` holds `layerings.order_note`, `count_note`, and `foundation`; `plan_revisions.reason`; `layer_notes.quotes`; and `frictions.quote` and `wants`.
- Walkthrough 932-933: "the order note keeps the alternative the agent weighed" stores an order note on the same key, `kLay`. The look back on `kLay` (lines 1053-1055) checks only `layer` on pieces and the limits wording.
- Kept intact: own case I. With `layers: null`, the rule text and denominator are exactly as before (`["P4","P6"]`, "the latest version of each retry chain"). The limits line reads "No layered pieces from slice 03 fall in this scope ..." when no piece has a layer.

**The one case that lifts it.** Take a layering whose plan has an `order_note`, then `POST /lookbacks`. Either the order note shows up in the corpus as a note linked to the layered pieces, or `limits.layered` names it, along with plan revisions and the friction `quote`/`wants`, as left out.

**What it already does well.** Scope by all, dates, sessions, or kinds; the cap line; labels that stay put after a pull; and a limits line that no longer says retry chains stand in for layers, and now says what the default counts.

## I.B.2 Track repeated choices: Level 3

**Why.** `timeline()` (`patterns.ts` lines 55-89) walks every piece in order and separates the first appearance, gaps, returns, and `breaks_after_first`. Breaks are limited to the denominator, which now holds the latest version of each layer. So steady recurrence and breaks inside a layered piece are told apart on the new base. L4 would need a map of how tracked choices combine or shift across layers and styles. The rows carry `style` but no `layer`.

**Evidence.**
- Own case H, "hangs in the air" in base v1 (P1) and layer 1 (P3):
  - `first: "P1"`, `gaps: [["P2"]]`, `returns: ["P3"]`, `breaks_after_first: ["P2","P4","P6"]`.
  - P5 is left out of breaks because P6 supersedes it. P2, the base rework, is a break because it is now the latest base. Under the old default only P4 would have been in the denominator.
- Tests: test:lookback "timeline names the pieces that break after the first appearance" and "timeline connects the friction point ...". Walkthrough "the timeline connects the friction point where a repeat began ...". All pass.
- Quirk (does not move the level): timeline rows have no `layer` field, so a gap made by a rework and a return in the next layer read alike unless the agent checks `corpus.pieces[].layer`.

## I.C.1 Name recurring choices: Level 3

**Why.** A named pattern is checked word for word (`checkInstances`, `patterns.ts` lines 15-23) and counted by `countPattern` against `denominatorLabels` (lines 8-12, 25-39). The rule text reads "the latest version of each retry chain, and of each layer in a layered piece" only when `hasLayered(c)` is true (line 34; `corpus.ts` line 221). Near and exact grouping under one move is untouched by `afe8149`. L4 would need named choices synthesized into a principle; the code leaves naming to the agent.

**Evidence.**
- Own case I. Layered: the rule names each layer, pieces `["P2","P3","P4","P6"]`, size 4. No layers: the old rule, `["P4","P6"]`. Layers present but none in scope: the old rule, `["P2"]`.
- Tests: test:lookback "03 to 04" (`d.denominator.rule` matches `/each layer in a layered piece/`) and "expect: near". Walkthrough "a named pattern counts against the latest version of each chain by default" and "the default denominator counts the latest version of each layer".
- Quirk: the 400 reply from `parseDenominator` (`routes.ts` line 363) still says `"default" (the latest version of each retry chain)`, which no longer covers layers.

---

## Matrix gaps for FLAGS.md (one sentence each)

- I.A.3: a `layer *` note that quotes the layer below (`dropped[].line`, `kept.trace`) audits as `misplaced`, because `audit()` expects only the note's own try for that kind (`corpus.ts` lines 246-248).
- I.A.3 / I.A.4: `loadLayers` leaves out `frictions.quote`, `styles`, `wants`, and `same_as`, and `layer_notes.quotes`, so part of what the agent wrote at a friction point never reaches the corpus (`routes.ts` lines 32-37).
- I.A.4: the corpus never reads `layerings` (order_note, count_note, foundation, aim) or `plan_revisions`, although the 03-to-04 flag says it reads `layerings`, and `limits.layered` does not name the gap (`routes.ts` lines 29-40, 172-174; `FLAGS.md` line 292).
- I.A.2: a plain `POST /tries/:id/retry` on a layer's try falls outside every layer group and is counted beside the layer it revises, with no audit item (own case C).

## Quirks (one sentence each)

- `loadLayers` does not select `layers.version`, so `piece.layer` names `layering_id` and `seq` only, and a rework is told from its draft by parent label and chain order alone.
- `timeline()` rows carry `style` but no `layer`, so a rework gap and a next-layer return look the same in the timeline.
- The `parseDenominator` error text (`routes.ts` line 363) still defines "default" as the latest of each retry chain only.
- A `kinds` scope (`routes.ts` line 90) reads the exercise style or `prompt_form` and never the layer `style_id`. Which kind a layered piece belongs to is gray, since it mixes styles.
- Running the checks rewrites `app/package-lock.json` (adds `"version": "0.1.0"` twice): `npm install` did it, and the same change came back after the walkthrough run. I restored it with `git checkout -- package-lock.json` each time.

## Level sentences

None seem off for these five. One reading note: I.A.3 level_1 speaks of notes "attached to practice pieces". Layering-level notes (order_note, plan_revisions) sit on the layering, not on one try, so I read them under I.A.4 coverage rather than I.A.3 attribution.

## Housekeeping

- The only processes started were the npm and node checks and my case script. The walkthrough's own `stopDev()` stopped wrangler. After the runs, `Get-Process node,workerd,esbuild` returned nothing.
- `app/` is unedited: `git status --short` shows only the two new files under `04-looking-back-for-patterns/locate/`, after `package-lock.json` was restored.
- Keys and `app/.dev.vars` were not read.
