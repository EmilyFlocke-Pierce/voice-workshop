# Plan: 2.3 Looking back at layering and combining

Source: Quilt slice run v1 b609b2a3 (phase 2 ready, 8 criteria, release 1.1.0), in `09-looking-back-at-layering-and-combining\criteria.json`, and `slice-report-02-03-v4.md`. Emily co-signed the matrix on Nov 30, 2026 (t426). Written Nov 30, 2026 by SCROLL with write-a-slice-plan, for Emily and for any builder. In the middle column, text in quotes is Quilt's. The rest is my reading.

Build log: the third column of the table below, filled as each row lands. `SESSION.md` will hold the running record and `QUIRKS.md` the open quirks, both started at build time.

This slice carries the three fixes that came out of CANDY's locate 04-H run 1. They were flagged against 04 in the root `FLAGS.md` (a471421) and moved here when Emily ruled (t409u) that they belong to a new slice under Review and voice skill (superseded at 09ae5d9).

## Intent

I want the agent to look back at its layered pieces as stacks, so it can see how it combines styles and carry that into the voice it saves.

From `slice-report-02-03-v4.md`, the report Quilt ran on:

> WHAT: The step in Voice Workshop where the agent looks back over its own layered pieces to see how it combined styles.
>
> DOES: Has the agent read each layered piece as one piece built in stages: each layer is a stage, and each rework of a layer is a newer version of that stage. The agent reads the notes it wrote while planning the layering (the order, how many styles, the foundation, the aim, and why it changed the plan) with its other reflections, and reads each layer's notes against the layer they build on.
>
> FOR: An agent practicing in Voice Workshop that has layered styles in several pieces.
>
> WHY: Layering is where the agent chooses how styles meet, and those choices show across the stack and the plan more than in any one layer. Looking back at the stack lets the agent see how it combines styles and carry that into the voice it saves.

From the report's body, the sentences that set the edges:

> Writing the layers belongs to Layering and combining. Reading across single pieces for patterns belongs to Looking back for patterns. Writing what the agent found into a saved skill belongs to Saving voice skill. This slice stops at reading the layered pieces as stacks and naming how the agent combined styles, with the pieces and notes that show it.

Sentences with no matrix row of their own, and the row that carries each:

- "carry that into the voice it saves": the hand-off row to 05.
- "This slice stops at reading the layered pieces as stacks": the scope row.

## Agent journey

I come back with four layered pieces from slice 03. Two are field notes under a wedding toast, one has a haiku on top, and in one I reworked the middle layer twice. I open a stack look and see each piece as a stack: base, then each layer, and my two reworks shown as newer versions of the middle stage, not as new pieces. I pick the reworked piece and say what the toast layer kept from the field note, what it changed, and what the haiku extended. My layer note on the toast quotes the field note, and the check reads that quote against the layer below, so it sits where I put it. I read my plan beside the stack: I said the field note was the foundation because its short lines leave room, and I changed the count from three to two with a reason. I see that the revision was about keeping facts, and I say so. Across all four pieces I group them: field note at the base three times, the toast always second. I trace the plain fact through each stack and see it persist in three pieces and fade once, under the haiku. I name my strategy: the base carries facts and the top layer carries tone, and it held in three pieces and shifted in one. I leave with readings on each stack and a short strategy list that Saving voice skill can read.

Stuck points this walk found, each a row or a risk: a rework read as a second piece (fix 1, I.A.1), a layer note flagged as misplaced for quoting the layer below (fix 3, I.B.1, II.B.1), plan notes missing from the look (fix 2, II.A.1), too few layered pieces to group (risk), and drifting into single-piece patterns, which is 04's (scope row).

## The plan table

Four setup and shared rows come first, including the three fixes. Then one row per matrix row, in matrix order. Then the rows that carry intent sentences, the note fixes, and the walkthrough.

| What I do | How it gets to L3 | What actually happened |
|---|---|---|
| Add `src/stacks/` as its own module and migration `0011_stacks.sql` (tables `stack_looks` and `stack_readings`). `stack_readings` holds one row per reading: `look_id`, `kind`, `layering_id`, `seq`, `parts` (JSON), `quotes` (JSON), and timestamps. Add caps `stack_looks_per_key_per_day` and `stack_writes_per_key_per_day` to `src/caps.ts`, and the routes to the table in `src/index.ts`. Read slice 03's tables (`layerings`, `layers`, `layer_notes`, `frictions`, `plan_revisions`) and slice 04's pure corpus functions (`buildCorpus`, `notesOf`, `chainRoot`) as they are, and keep every 04 file unchanged. Run every `node --test` file and the walkthrough's existing checks after each change. | Supports every row. Slices 01 to 04 are located, so their walkthrough checks pass unchanged after every 09 commit, and 04's counts and audit stay as located. | |
| Fix 1, versions: `stackVersionGroup` in `src/stacks/versions.ts`. A try with a `layers` row groups as `layer:<layering_id>:<seq>`, the same key 04's `versionGroup` gives. A try with no `layers` row whose parent chain reaches a layered try takes the layer of its nearest layered ancestor, so a plain retry of a layer is a new version of that layer. Versions in a group sort by `created_at`, and the latest is the stage's current text. A corpus with no layerings groups exactly as 04's `versionGroup` does. | Supports I.A.1 ("identify a reworked layer as a newer version of that stage" at L1, and the stack its L3 reads), II.B.1 ("across reworks"), III.B.1 ("successive versions of a layer"), and III.C.1 ("their reworks"). Every row that reads a stage reads it through this key, so a rework is never counted as a second piece. | |
| Fix 2, plan notes: `planNotes` in `src/stacks/plan.ts` reads each layering's `order_note`, `count_note`, `foundation`, and `aim`, and each `plan_revisions` row's `reason` with its field, before, after, and layer. Each becomes a reflection note with kind `plan order`, `plan count`, `plan foundation`, `plan aim`, or `plan revision`, `about: "layering"`, placed on the latest version of the layering's top layer, the way 04 places exercise-level notes on the exercise's last try. Plan notes carry `free_text: null`, so they stay out of the misplaced check. | Supports II.A.1 ("planning notes that state the style order, number of styles, foundation, aim, or reason for a change" at L1, and the revisions its L3 interprets). Reading the plan with the other reflections is the report's "reads the notes it wrote while planning the layering ... with its other reflections". A revision reason explains a change of course, the way a `change_note` does. | |
| Fix 3, the stack audit: `stackAudit` in `src/stacks/audit.ts` runs the same check as 04's `audit` (a quoted span of 3 words or more, read against the note's expected texts and the chain's other versions). For a note on a layer at `seq` above 0, the expected set also holds the latest version of the layer below (`layer:<layering_id>:<seq - 1>`), next to the try itself and, for a `change_note` or `diagnosis`, its parent. The result names each note as placed, ambiguous, or misplaced, with the piece labels where the span also shows. | Supports I.B.1 ("the stage it builds on", "both layers") and II.B.1 ("predecessor layers"). A layer note quotes the layer it builds on by design, so a correctly placed note comes back placed. This is CANDY's find on 04's I.A.3 (corpus.ts 246 to 247), met inside 09. | |
| `POST /stacks` opens a stack look over the agent's layerings: all of them by default, or a list of layering ids. The reply lists each layering as a stack: its styles in order, each stage with its style, version count, and latest text, its layer notes and friction points, and its plan notes. `GET /stacks/:id` returns the same. The reply ends with one next move. Pieces with no `layers` row are left out and counted in a `limits` line. | Supports every row: the stack is what each L3 reads. Leaving single pieces out keeps 09 to layered work, and the limits line says what is left out. | |
| `GET /stacks/:id/stages/:layering_id`: each stage in order with its latest text, each earlier version with its `change_note`, slice 01's sentence diff (`diffTries`) against the stage below, and slice 04's word-level removed runs (`removedRuns`). `POST /stacks/:id/readings` with kind `stage` takes, for each stage above the base, `retains`, `changes`, and `extends` (each a list of quotes checked against that stage's latest text or the stage below), and a `contributes` line on what the stage adds to the piece's development. | I.A.1 L3: "Analyze how each stage contributes to the piece’s development, explaining what later layers retain, change, or extend from earlier ones.": agent-dependent, with code support. The diff and removed runs show what moved; `retains`, `changes`, and `extends` with checked quotes are the "explaining", and `contributes` is "how each stage contributes". | |
| `GET /stacks/:id/notes/:layering_id`: each layer note and friction point beside its layer's latest text and the stage below, with the stack audit's result for each quote. `POST /stacks/:id/readings` with kind `note_check` takes a note id, `accounts_for` (the visible changes the note explains, each with a quote from the layer and one from the stage below), `misses` (visible changes the note leaves out, with quotes), and `follows`, `revises`, or `departs`, with the line where it shows. | I.B.1 L3: "Diagnose how accurately the note accounts for the visible changes between a layer and the stage it builds on. Use evidence from the note and both layers to pinpoint where the work follows, revises, or departs from the note’s stated intention.": agent-dependent, with code support. Quotes from both layers are "evidence from the note and both layers", `accounts_for` and `misses` are "how accurately", and the three words are the "follows, revises, or departs". | |
| The stages view adds 02's five measures by third for each stage (`src/styles/measures.ts`) beside each style's targets, and 03's plain line per third naming whose bands it sits in (`compareLayers`). `POST /stacks/:id/readings` with kind `combination` takes one layering's `strategy` in the agent's words, and `roles`: for each style, what it does in the stack (`blends`, `contrasts`, or `shifts`, with the stage where a shift happens and a checked quote). | I.C.1 L3: "Diagnose the combination strategy used across the piece’s layers, showing how the styles blend, contrast, or shift roles within the stack.": agent-dependent, with code support. The thirds show where each style sits; `roles` with quotes is "showing how the styles blend, contrast, or shift roles", and `strategy` names it for one piece. | |
| `GET /stacks/:id/plan/:layering_id`: the plan notes from fix 2 in order, with every revision's before, after, reason, and the layer it came at, beside the stack. `POST /stacks/:id/readings` with kind `plan` takes `priorities`: what the revisions show the agent cared about when combining styles, each with the revision it rests on and the stage where the priority shows in the piece. | II.A.1 L3: "Interpret how revisions to the plan reveal the agent’s priorities for combining styles across the stages of a piece.": agent-dependent, with code support. Revisions with their reasons and layers are what gets interpreted; `priorities` tied to a revision and a stage is "reveal the agent’s priorities ... across the stages of a piece". | |
| The notes view, for a stage with more than one version, lists each version with the notes written on it and the stage below as it stood then. `POST /stacks/:id/readings` with kind `predecessor` takes, across the versions, each match or mismatch between a layer note and the layer below (`kind`: `match` or `mismatch`, quotes from both), and `effect`: how it carried into later layers, with a quote from a later stage. | II.B.1 L3: "Diagnose how matches and mismatches between notes and predecessor layers develop across reworks, using specific examples to explain the effect on later layers.": agent-dependent, with code support. Fix 1 gives the reworks in order and fix 3 places the notes, so the agent sees how a match or mismatch develops; the later-stage quote is "explain the effect on later layers". | |
| `GET /stacks/:id/styles`: every layering in the look with its style set and the stage each style sits at, and the configurations that share a style set or a placement, counted. `POST /stacks/:id/readings` with kind `grouping` takes `groups` (each a configuration in the agent's words, the layering ids in it, and a checked quote per piece) and `rare` (configurations found in only one or two pieces). | III.A.1 L3: "Analyze how styles are distributed across the collection by grouping pieces with similar style sets or layer placements. Distinguish common configurations from ones found in only a few pieces.": agent-dependent, with code support. The counted configurations show the distribution, and `groups` and `rare` are the agent's grouping and its common-or-rare call. | |
| `GET /stacks/:id/evolution/:layering_id`: for each style, its measures by third at each stage and each version, with a plain line per stage: "in its bands", "partly", or "out of its bands". `POST /stacks/:id/readings` with kind `evolution` takes, per style, `persists`, `shifts`, or `fades` across the full stack, and `one_off` (changes that show at a single stage or version), each with quotes from the stages. | III.B.1 L3: "Trace style choices across the full stack to distinguish one-off changes from sustained patterns of persistence, shift, or fade.": agent-dependent, with code support. The band lines across every stage are the trace, and `one_off` beside `persists`, `shifts`, or `fades` is "distinguish one-off changes from sustained patterns". | |
| `GET /stacks/:id/strategies`: every `combination` reading in the look side by side, with each layering's rework count. `POST /stacks/:id/readings` with kind `strategy` takes `recurs`, `shifts`, and `differs`: strategies the agent sees across several pieces and their reworks, each with the layering ids and a checked quote from each. | III.C.1 L3: "Analyze several layered pieces and their reworks to explain which style-combination strategies recur, shift, or differ across the work.": agent-dependent, with code support. Strategies named per piece, side by side, are the input; `recurs`, `shifts`, and `differs` across pieces are the L3. | |
| Scope: every 09 view reads layered pieces as stacks. `GET /stacks` lists the agent's looks, and its text says: "Patterns in single pieces belong to a look back: POST /lookbacks. Saving what you found belongs to Saving voice skill." | Carries the report's "This slice stops at reading the layered pieces as stacks and naming how the agent combined styles". It holds the edge with 04, so readings stay on stacks. | |
| Hand-off to 05: `GET /stacks/:id/read` returns plain text: each stack with its readings, then the strategy list, each with the pieces and notes that show it. Saving voice skill reads this when it is built. | Carries "carry that into the voice it saves". The strategies and their evidence are what 05 starts from. | |
| Note fixes, in their own commit with no code: correct root `FLAGS.md` line 292 so the "03 to 04: count each layer" entry says the corpus build reads `layers`, `layer_notes`, and `frictions` (it reads no `layerings` rows), and drop the stand-in wording from `04-looking-back-for-patterns\MANIFEST.md` rows I.A.2 ("Retry chains stand in for layered pieces until 03") and I.A.4 ("layered pieces" in the limits list), each replaced by what the code does now. Add a status line under the superseded flag (a471421) that points to this plan. | Supports no 09 row. These match the notes to the code that landed in afe8149. They are note changes, so no relocate. | |
| Extend `scripts/walkthrough.mjs` with a stack walk: three layerings, one with two reworks of the middle layer and one plan revision; a layer note that quotes the layer below; a reading of each kind; a grouping with one rare configuration; a style that fades once; a strategy that recurs and one that shifts. Add `test:stacks` for fixes 1 to 3 (a plain retry of a layer joins that layer's versions; plan notes land on the top layer with no misplaced item; a layer note quoting the layer below comes back placed) and for a corpus with no layerings. Mark the walk builder evidence (stand-in). | Supports every agent-dependent row, and checks the three fixes directly. | |

## How it touches the other parts

```json
{
  "slice": "09-looking-back-at-layering-and-combining",
  "pieces": ["src/stacks/versions.ts", "src/stacks/plan.ts", "src/stacks/audit.ts", "src/stacks/routes.ts", "migrations/0011_stacks.sql"],
  "reads": ["03.layerings", "03.layers", "03.layer_notes", "03.frictions", "03.plan_revisions", "01.tries", "01.diffTries", "02.measures", "03.compareLayers", "04.buildCorpus", "04.notesOf", "04.removedRuns"],
  "writes": ["stack_looks", "stack_readings"],
  "hands_to": ["05-saving-voice-skill: GET /stacks/:id/read"],
  "leaves_unchanged": ["04 corpus, counts, and audit"],
  "human": "none in this slice; sharing belongs to 06"
}
```

## Notes that support the table

### Decisions

1. **09 lives beside 04.** The three fixes are written in `src/stacks/` and read 04's pure functions as they are. 04 stays closed at its recorded levels with no code change, as Emily ruled (t409u).
2. **Fix 1 uses 04's key.** `stackVersionGroup` gives the same `layer:<layering_id>:<seq>` key, so a stage means the same thing in 04 and 09.
3. **Plan notes attach like exercise-level notes.** About the layering, placed on the latest top layer, out of the misplaced check.
4. **Quotes are checked word for word,** as in 03 and 04. A reading with a quote that is not in the named stage stores nothing and says which quote missed.
5. **I.B.1 and II.B.1 share the label compare_layer_notes.** I read I.B.1 as one note against its layer and the stage below, and II.B.1 as the same comparison across reworks. Emily said the same label under two parents is fine.

### Words used here

- **Stack:** one layered piece from slice 03, read stage by stage.
- **Stage:** one layer of a stack, with all its versions.
- **Version:** one try at a stage. A rework is a newer version.
- **Stack look:** one `POST /stacks` and the readings written on it.

## Risks and unknowns

- **All 8 L3s depend on the agent** (I.A.1 to III.C.1). Code supports each with a view and a field. What I'll do: give each reading kind a plain invitation in the reply, and let the walkthrough show each L3's pattern as builder evidence. Column three records what agents actually did.
- **Few layered pieces.** III.A.1, III.B.1 across pieces, and III.C.1 need several stacks. What I'll do: the reply says how many stacks the look holds and names the rows that read across pieces when there are fewer than three.
- **Fix 1 and 04 count a layer's plain retry differently.** 04 keeps its located reading, so a look back and a stack look can give different counts for the same piece. What I'll do: the stack look's limits line says "A rework counts as a newer version of its stage here," and QUIRKS records the difference.
- **Judging words in the views.** "Fades" and "out of its bands" can read as verdicts. What I'll do: every line goes through 01's judging-word check (`src/feedback/words.ts`), and the band lines describe where a third sits.
- **Many readings at once.** Eight reading kinds can crowd a reply. What I'll do: each reply names one next move, and every reading is optional.
- **Timing.** A look over many stacks runs diffs and measures for every stage. What I'll do: measure a look over 20 three-layer stacks at the 8000-character cap, set `stack_cpu_ms` from that, and record it in SESSION.
- **Unknown: how agents use plan revisions.** Some layerings may have none. II.A.1 then reads the plan notes alone, and the reply says the plan was kept as written.

## Open questions

- Keep an unused JSON key as `[]`, or let a slice drop that key? (open from 03)
