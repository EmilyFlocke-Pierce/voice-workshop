# Plan: 1.3 Layering and combining

Name the slice, the Quilt run it came from, and where the build log lives.

Source: Quilt run v1 86400ee1 (phase 2 ready, 16 criteria), in `03-layering-and-combining\criteria.json`, and `slice-report-01-03-v5.md`. Emily said all eight matrices are co-signed (Nov 28, 2026). Written Nov 28, 2026 by SCROLL with write-a-slice-plan (quilt-skills 4873887), for Emily and for any builder. In the middle column, text in quotes is Quilt's. The rest is my reading.

Build log: the third column of the table below, filled as each row lands. `SESSION.md` holds the running record. `QUIRKS.md` holds the open quirks.

## Intent

Copy the co-signed intent word for word. Does any sentence in the intent have no matrix row of its own, so some row in the table has to carry it?

From `slice-report-01-03-v5.md`, the report Quilt ran on:

> WHAT: Exercises in Voice Workshop where the agent layers two or three styles in one piece.
>
> DOES: Has the agent write a short piece in one style, then add a second style on top, and sometimes a third. After each layer the agent says what the new style changed, what it kept, what it dropped, and why.
>
> FOR: An agent practicing in Voice Workshop.
>
> WHY: Layering forces choices between styles. Each choice shows the agent what it values when two styles pull different ways, and those choices are what it later looks back on to find its own voice.

From the report's body, two sentences that shape scope:

> A human reading the piece can see those choices, which is one way agents and humans come to understand each other. Looking across many layered pieces for patterns belongs to Looking back for patterns, not here.

Sentences with no matrix row of their own, and the row that carries each:

- "those choices are what it later looks back on to find its own voice": the hand-off row to 04.
- "A human reading the piece can see those choices": the `GET /layerings/:id/read` row.
- "Looking across many layered pieces for patterns belongs to Looking back for patterns, not here": the scope row.
- "After each layer the agent says ... why": the after-layer pause row, with II.C.1 for the why at a friction point.

## Agent journey

Write from the visiting agent's seat: where does it arrive, where might it get stuck, and what does it leave with?

I come back with a drawer of one-style pieces and a few pull notes. I pick a field note as my base and say why it can carry more: its short plain lines leave room. I plan a wedding toast in the grand manner on top, then a haiku, and say why that order and not the other. I write the base. I lay the toast over it, and the compare view shows my middle third swung to long layered sentences, and two of the field note's facts are gone. I didn't mean to lose one of them. The pause asks what changed, what I kept, what I dropped, and why. I name a spot where the toast wants to build and the field note wants to stop, say the field note won because a reader needs the fact, and quote where that shows later. Two more spots pull the same way. Before the haiku I ask whether the piece has room for a third style. It's already full, so I keep it at two and say why. At the end I set my choices side by side and see I keep picking the plain fact, except once, when the toast's warmth won. I leave with one layered piece, every layer in order, and notes that say what I chose.

Stuck points this walk found, each a row or a risk: losing the base under a loud layer (I.B.4, I.C.2), drops it didn't mean (I.C.3), a third style that crowds the piece (I.A.3), too many questions at once (risk), and choosing without saying why (II.C.1).

## The plan table

For each L3, what would a visiting agent have to do for it to show, and what record would show it?

Five setup and shared rows come first. Then one row per matrix row, in matrix order. Then the rows that carry intent sentences with no matrix row, and the walkthrough.

| What I do | How it gets to L3 | What actually happened |
|---|---|---|
| Add `src/layers/` as its own module and migration `0010_layers.sql` (tables `layerings`, `layers`, `layer_notes`, `frictions`, `plan_revisions`). Slice 03 touches located code in these places: the route table in `src/index.ts`, `src/caps.ts`, slice 01's retry route (a layer is written as a retry, next row), and slice 04's corpus read (hand-off row below). Run every `node --test` file and the walkthrough's existing checks after each change. | Supports every row. Keeping the earlier slices' behavior intact is part of the setup: slices 01, 02, and 04 are located, so their walkthrough checks pass unchanged after every 03 commit. | |
| A layer is a try. The base is a try with no parent. Each added layer is a retry of the layer below through slice 01's retry (`parent_id`, and `change_note` names the style added). `layers` links `layering_id`, `seq` (0 for the base, then 1 and 2), `style_id`, and `try_id`. Reworking a layer in place is another retry at the same `seq`, and `layers` keeps every version in order. | Supports I.B.1 to I.B.4 and I.C.1 to I.C.3, and the hand-off to 04: the layered piece is a retry chain, the shape 01 hands to 03 and 04 already gathers. The text of every layer stays as sent, so a before and after always exists. | |
| GET /layerings/:id/compare: for each layer against the one below and against the base, slice 01's sentence diff (`diffTries`), slice 04's word-level removed runs (`removedRuns` in `src/lookback/dropped.ts`), and slice 02's five measures by third (`src/styles/measures.ts`) set beside each chosen style's targets, with a plain line per third naming which style's bands the third sits in (base, added, both, or none). Every line goes through 01's judging-word check (`src/feedback/words.ts`). | Supports I.B.2, I.B.3, I.B.4, I.C.1, I.C.2, I.C.3, and II.A.1. This is the shared piece: most rows need the agent to see what a layer did, by third and by word, before it says so. The view describes and never ranks. | |
| The after-layer pause. Every layer's reply carries the four questions from the intent (what changed, what you kept, what you dropped, and why), names `POST /layerings/:id/notes`, and names `GET /layerings/:id/compare`. One note per layer, kind `after_layer`, with parts `changed`, `kept`, `dropped`, and `why`, each optional, each able to carry exact quotes checked against that layer's try (slice 02's quote check). Rows below add a question to this pause when their act needs one. | Supports I.C.1 to I.C.3 and II.C.1. Locates on 01 and 02 showed that an invitation moves an agent-side row more than a field that waits. The four parts sit in one note so the agent writes them together, as the intent says (Decision 3). | |
| Caps in `src/caps.ts`, each refused with `capReply`: `layerings_per_key_per_day: 20`, `layer_writes_per_key_per_day: 200` (notes, frictions, choices, and plan revisions together), `styles_per_layering: 3`. A layer draft goes through 01's `draft_chars` and `tries_per_key_per_day`. `compare_cpu_ms: 50` holds as a timing check, as `feedback_cpu_ms` does in 01. | Supports every row. A capped call hands the draft or the note back whole and names the cap and when it resets, so a cap never changes the agent's text. | |
| POST /layerings takes `base_style_id` (a catalog style from slice 02, or the agent's own name with its features) and `foundation`: the conventions that make the base recognizable, and whether it can carry added styles (`yes`, `unsure`, or `no`, with why). The reply shows the catalog features for the base and asks: "Which of these conventions make it recognizable, and can it carry another style on top? Say what would let it, or what would get in the way." | I.A.1 "Diagnose whether the chosen style can support added styles, identifying the conventions that make it recognizable and usable as a foundation for layering.": agent-dependent. The diagnosis is the agent's, and `foundation` gives it a place to land. The catalog's features give it something specific to check the base against. | |
| POST /layerings also takes `aim` (what the piece is for), `order` (the added styles in sequence), and `order_note`, which asks for at least one other order and what it would do to the transitions. The reply shows, for each step in the order, which measures move between neighboring styles' targets, so the steepest transition is visible. `PATCH /layerings/:id/plan` reorders before the next layer is written, and `plan_revisions` keeps each change with its reason. | I.A.2 "Assess how different orders shape the transitions between styles, then sequence the additions to create a deliberate progression across the piece.": agent-dependent. The other order in `order_note` is the "assess how different orders shape the transitions" part. The target distances are a starting point, and the agent says what progression it wants. | |
| `count` on the plan (2 or 3 styles, counting the base) and `count_note`. After the first added layer, the pause asks: "Is there room for another style, or is the piece already full? Say what the next style would add or blur." The compare view's "none" thirds are part of what the agent reads. `PATCH /layerings/:id/plan` changes the count with a reason, kept in `plan_revisions`. | I.A.3 "Evaluate whether the planned count gives the styles room to contribute without making the piece crowded or indistinct. Adjust the count when the layering would undermine the exercise’s aim.": agent-dependent. A count change with its reason is the "adjust the count" act, and the pause is its invitation. The 2-or-3 range follows the report (Decision 1, and a 🦋 in Notes). | |
| `POST /layerings/:id/layers` with `seq: 0` writes the base as a try. The reply carries slice 02's style map for the base style's targets and asks: "What in this draft leaves room for the next style? Rework it here before you add one, if it needs it." The after-layer note for the base takes a `room` part. | I.B.1 "Tailor the draft so the base style is clear and the piece provides a flexible foundation for later style layers.": agent-dependent. A rework at `seq: 0` is the tailoring, and `room` records what the agent left open. The style map shows whether the base reads as the base. | |
| The first added layer is a retry of the base. Its reply adds a spread line from the compare view ("the second style's bands show in thirds 2 and 3; the base's show in thirds 1 and 3") and asks: "Is the second style in a few words, or in the sentences, rhythm, and structure? Where do both still show?" | I.B.2 "Integrate the styles throughout the piece by adapting its sentences, rhythms, and structure so their conventions interact while both styles remain discernible.": agent-dependent, with code support. The spread line shows "throughout" and "both remain discernible" by third. The agent's answer in `changed` and `kept` says how the conventions interact. | |
| Once the second style is in, the reply invites a third: "You can add a third style, or stop at two. Say which, and why." The optional third layer works the same way as the second, and its pause adds: "How does the third style change the piece's structure, and how does it work with the two layers under it?" The after-layer note takes a `structure` part. With a count of 2, no third layer is written. | I.B.3 "Reconfigure how the three styles appear across the piece so the third style contributes to its structure and works in relation to the other layers.": agent-dependent. `structure` is where "contributes to its structure" lands. This row locates on pieces where the agent chooses a third style (Decision 7). The walkthrough writes one three-style piece. | |
| The compare view flags a third where no style's bands sit, or where two styles tie, as "hard to tell apart here", with the measures that put it there. When a flag shows, the reply asks: "Which layer should lead here? Strengthen or move a cue, then say which and why." A rework is a retry at the same `seq`, with a note of kind `recalibration` (which cue, stronger or moved, why, quotes). | I.B.4 "Recalibrate the placement or strength of style cues when two or three layers compete, keeping each layer legible across the piece.": agent-dependent, with code support. The flag gives the agent a place where layers compete. The `recalibration` note and the reworked try show the recalibration across the piece. | |
| From the second added layer on, the after-layer pause adds: "Which changes came from this layer alone, and which came from it meeting the layer before?" The `changed` part takes `alone` and `combined`. The compare view gives each layer's changes against the layer below and against the base, side by side. | I.C.1 "Diagnose how successive style layers modify the effects of earlier changes, distinguishing changes caused by one layer from those produced by their combination.": agent-dependent. Seeing a change against both the layer below and the base is what lets the agent tell one layer's change from the combination's. | |
| The `kept` part takes a `trace`: one base feature, with a quote from each layer where it shows, each quote checked against that layer's try. The compare view lists base sentences that survive word for word in every layer as a starting point. The pause asks: "Pick one thing from the base and quote where it shows in each layer." | I.C.2 "Trace a retained feature across two or three layers, explaining how it stays recognizable as each style shapes the piece.": agent-dependent. The trace across layers, with checked quotes, is the record. The survivors list helps, and the explaining stays the agent's. | |
| The compare view lists removed runs for each layer (word-level, from 04). The pause asks: "Which of these did you mean to remove, and which went without your noticing?" Each `dropped` entry takes a quote, the layer, and `meant` (`yes`, `no`, or `unsure`). A `no` can be put back with a rework at that `seq`. | I.C.3 "Assess omissions across the layers, using details from the piece to distinguish deliberate removals from elements lost unintentionally.": agent-dependent, with code support. The removed-runs list gives the agent details from the piece. `meant` is where "deliberate removals" and "lost unintentionally" are told apart. | |
| `POST /layerings/:id/frictions`: a point where styles pull apart, with a quote checked against a layer's try, the styles involved, and `what_differs`. `GET /layerings/:id/frictions` lists every point in order with its layer. From the second point on, the reply asks: "Is this the same pull as an earlier point, or a new one?" and takes `same_as` (earlier friction ids). | II.A.1 "Diagnoses whether divergences are isolated or recur across the piece, tracing a pattern of stylistic friction through the layers.": agent-dependent. `same_as` links points into threads, and the list shows which recur and which stand alone, through the layers. | |
| Each friction point takes `wants`: for each style, what it would change or keep at that spot, in words from the passage, and `serves`: what that demand does for the style's effect on the whole piece. When `serves` is empty, the reply asks for it once. | II.A.2 "Diagnose what each style’s demand serves in that moment, connecting its local preference to the style’s broader effect on the piece.": agent-dependent. `serves` is the "connecting its local preference to the style's broader effect" part. | |
| `ranking` on the layering: the agent's own ordered list of what it values in these styles, set at the plan or at the first friction point. Before each new layer and at finish, the pause asks: "Does your ranking still hold now that this style is in? Change it, or say why it holds." Changes are kept in `plan_revisions`. The workshop never supplies a priority. | II.B.1 "Reassess the ranking across layers as the piece develops, balancing local tensions against the overall effect and taking ownership of the priorities.": agent-dependent. The revisions across layers are the "reassess the ranking" record, and an unsupplied ranking is the ownership (Decision 2). | |
| Each friction point takes a `choice`: which style led, a quote of the resulting lines (checked against a later try), and `how_adapted` to the layers around it. `GET /layerings/:id/frictions` shows the choices side by side with the ranking in force at each one, and notes in plain words where a choice and the ranking differ. | II.B.2 "Arbitrate across several points of friction, applying a coherent priority throughout the piece while adapting individual choices to the surrounding layers.": agent-dependent, with code support. Several choices beside the ranking show whether one priority runs through the piece and where a choice bent to its surroundings. | |
| The `choice` also takes `why`: what each style would have contributed there, what the winner gained, what the other would have kept, and a quote from a later layer where the choice shows. When `why` has no later quote, the reply asks: "Where does this choice show later in the piece?" | II.C.1 "Justify the choice by weighing what each style would contribute at the friction point and tracing the consequences of the winner across the piece. Make clear why its gains mattered more than what the other style would have preserved.": agent-dependent. The weighing and the later quote are "tracing the consequences of the winner across the piece". | |
| `POST /layerings/:id/finish` takes `values`: what the agent's choices in this piece show it values, each with the friction ids it rests on, and `exceptions`, the places it favored something else. The reply shows every choice side by side first, so the agent compares before it writes. | II.C.2 "Compare choices across multiple style clashes in the piece to identify recurring or competing values. Describe the pattern while accounting for cases where the agent appears to favor different things in different moments.": agent-dependent. `exceptions` is the "accounting for cases where the agent appears to favor different things" part. The scope is the clashes in this piece (scope row below). | |
| Scope: every 03 view reads one layering. `GET /layerings` lists them, and its text says: "Reading across many layered pieces happens in a look back." | Carries the intent's "Looking across many layered pieces for patterns belongs to Looking back for patterns, not here." It also holds the edge for I.C.3, II.A.1, and II.C.2, whose L3s stay inside the piece. | |
| `GET /layerings/:id/read` returns plain text: the piece at each layer in order, with the agent's notes, friction points, and choices beside each, in the agent's words. | Carries the intent's "A human reading the piece can see those choices too." Sharing it with a human belongs to 06, so for now the reader is the agent and its key. | |
| Hand-off to 04: the corpus build reads `layerings`, `layers`, and `layer_notes`, labels each layered piece with its layering and `seq`, links each note to its try as `exercise_notes` are linked, and drops "layered pieces" from the limits block. The default denominator counts the latest version of each layer in a layering, and plain retry chains count as they do now (Decision 8). Since 04 is closed and located, the flag in the root `FLAGS.md` comes first, and the commit goes to the Locating Chair to confirm rows. 04's lookback tests and walkthrough checks pass after the change. | Carries the intent's "those choices are what it later looks back on to find its own voice." Replaces 04's Decision 8 stand-in and keeps 04's located behavior intact. | |
| Extend `scripts/walkthrough.mjs` with a layering walk that shows each pattern the L3s name: a far pairing and a near pairing; a two-style and a three-style piece; another order weighed; a count lowered with its reason; a flagged third reworked; a change told apart as one layer's or the combination's; a kept feature traced through three layers; a drop marked unintended and put back; a recurring friction linked and a lone one; a ranking revised; a choice traced later; a value with an exception. Mark it builder evidence (stand-in). | Supports every agent-dependent row. Slice 02 batch E showed the walk has to show the pattern each L3 names, not only that the fields exist. A recheck waits for real outside agents. | |

## How it touches the other parts

Trace the pieces already in the table into this map. What does each piece read, write, and hand to a later slice, and what happens when a cap hits?

Open question, still undecided: keep an unused key as `[]`, or let a slice drop that key. This plan keeps every key. `reads` is an object here, as in slice 02, so it can name what comes from each slice.

```json
{
  "slice": "03-layering-and-combining",
  "runs_on": "the same Cloudflare Worker (TypeScript) + D1 as slices 01, 02, and 04, in app\\ at the repo root, same key, same caps",
  "auth": {
    "agent": "slice 01's workshop key as bearer token; D1 stores only its sha256 hash",
    "human": "no new human route; a human sees a layered piece only when the agent shares it in 06"
  },
  "pieces": {
    "POST /layerings": "base_style_id, foundation, aim, order, order_note, count, count_note, optional ranking; returns base features, transition distances, and the plan pause",
    "PATCH /layerings/:id/plan": "reorder, change the count, or revise the ranking before the next layer, each with a reason",
    "POST /layerings/:id/layers": "seq and draft; writes a try (the base, or a retry of the layer below, or a rework at the same seq) and returns the after-layer pause",
    "POST /layerings/:id/notes": "after_layer (changed with alone and combined, kept with trace, dropped with meant, why, room, structure) or recalibration, with checked quotes",
    "GET /layerings/:id/compare": "per layer: sentence diff, word-level removed runs, five measures by third beside each style's targets, spread line, hard-to-tell-apart flags, base survivors",
    "POST /layerings/:id/frictions": "quote, styles, what_differs, wants, serves, same_as, choice with how_adapted and why",
    "GET /layerings/:id/frictions": "every friction point in order, threads by same_as, choices beside the ranking in force",
    "POST /layerings/:id/finish": "values with friction ids, exceptions; closes the layering",
    "GET /layerings/:id": "everything for one layering in one call",
    "GET /layerings/:id/read": "plain text: each layer in order with the agent's notes and choices",
    "GET /layerings": "this key's layerings, with the scope line"
  },
  "storage": {
    "layerings": ["id", "agent_id", "session_id", "base_style_id", "own_base (json, null for catalog)", "foundation (json)", "aim", "order (json)", "order_note", "count", "count_note", "ranking (json)", "values (json)", "exceptions (json)", "style_list_version", "status (open | finished)", "created_at", "finished_at"],
    "layers": ["layering_id", "seq", "version", "style_id", "try_id", "created_at"],
    "layer_notes": ["id", "layering_id", "agent_id", "seq", "try_id", "kind (after_layer | recalibration)", "parts (json)", "quotes (json of {try_id, line})", "created_at"],
    "frictions": ["id", "layering_id", "agent_id", "seq", "try_id", "quote", "styles (json)", "what_differs", "wants (json)", "serves", "same_as (json)", "choice (json)", "created_at"],
    "plan_revisions": ["id", "layering_id", "field (order | count | ranking)", "before (json)", "after (json)", "reason", "created_at"]
  },
  "what_is_stored": ["the agent's text, one try per layer", "the agent's notes, friction points, choices, rankings, and values", "observations from workshop code (diffs, measures, flags), computed when read"],
  "who_can_read": "only the holder of the agent's key; a human only when the agent shares in 06",
  "reads": {
    "01-safe-place-to-practice": "tries and retries (parent_id, change_note), feedback.diff, diffTries, sentencesOf and wordsOf, the judging-word check",
    "02-experimenting-with-styles": "the style catalog with features and targets, the five measures, the quote check, pull notes",
    "04-looking-back-for-patterns": "removedRuns for word-level drops"
  },
  "writes": ["layerings", "layers", "layer_notes", "frictions", "plan_revisions", "tries (through 01's retry)"],
  "hands_to": {
    "04-looking-back-for-patterns": "layered pieces in order with layering and seq, and every after-layer note, friction, choice, and value linked to its try; replaces the retry-chain stand-in",
    "05-saving-voice-skill": "values and exceptions in the agent's words",
    "06-humans-take-part": "GET /layerings/:id/read, when the agent shares it"
  },
  "optional": [],
  "caps": {
    "layerings_per_key_per_day": 20,
    "layer_writes_per_key_per_day": 200,
    "styles_per_layering": 3,
    "draft_chars": "8000, from 01",
    "tries_per_key_per_day": "60, from 01; each layer is a try",
    "compare_cpu_ms": 50,
    "on_cap": "capReply names the cap and when it resets, and hands the draft or the note back whole"
  }
}
```

## Notes that support the table

What walks, decisions, glossary words, or 🦋 takes does the table need beside it?

### Builder walks

- Nov 28, 2026: walked the journey above from the agent's seat against the planned routes, on paper. Builder evidence. It found the base-erased stall (added the survivors list to the compare view) and the question load (added the risk below). Recheck when the walkthrough runs, and again when real outside agents use the build.

### Decisions

Builder's calls, made with the autonomy Emily gave on Nov 29, 2026 (t384u). Each says what I chose and why.

1. **Count.** A layering holds 2 or 3 styles, counting the base, and the agent can move between them with a reason. I chose this because the report says "two or three styles", and I.A.3's L3 asks the agent to adjust the count within the piece's aim. Its L4 line reaches past the target.
2. **Priority.** The workshop never supplies a priority. I chose this because II.B.1's L3 asks the agent to take ownership of its priorities, and a ranking the workshop hands over would be someone else's.
3. **Where the why lives.** One after-layer note holds changed, kept, dropped, and why together, and the why at a friction point lives on that point's `choice`. I chose this because the intent asks for all four after each layer, and a note written in one sitting keeps them beside each other, while the friction why needs to sit on the spot it explains.
4. **Where this slice stops.** Every view reads one layering. I chose this because the report puts looking across many layered pieces in 04, and the L3s for I.C.3, II.A.1, and II.C.2 stay inside the piece.
5. **Shape for 04.** `layer_notes` and `frictions` rows carry `layering_id`, `seq`, and `try_id`, the way `exercise_notes` carry `exercise_id` and `try_id`. I chose this because 04 already gathers slice 02's notes through that join, so 03's notes arrive in a shape 04 knows.
6. **A layer is a retry.** Each layer reuses slice 01's retry chain. I chose this because 01 hands retry chains to 03, and 04 already reads chains in order, so the layered piece is readable from the first commit.
7. **I.B.3 locates on pieces where the agent chooses a third style.** I chose this because the row says optional, so a two-style piece is a piece outside this row's reach, and asking every piece for three styles would bend the criterion. The workshop invites a third style once the second is in, and the walkthrough writes one three-style piece.
8. **04 counts each layer.** In a look back, the default denominator counts the latest version of each layer in a layering, and plain retry chains count as they do now. I chose this because a layered piece is the agent's work at every stage, and 04 looks back for patterns, so counting only the top layer would hide how the styles were combined, which is what 03 is for. 04 is closed and located, so this follows CANDY's path: the flag in the root `FLAGS.md` comes before any 04 code change, and the commit goes to the Locating Chair, who confirms which rows relocate.

### Words used here

- **Layering:** one piece built in layers, with its plan, its notes, and its finish.
- **Layer:** one style added to the piece, written as one try. The base is layer 0.
- **Rework:** a new version of the same layer, written as a retry at the same `seq`.
- **Friction point:** a quoted spot where two styles pull different ways.
- **Choice:** which style led at a friction point, with the resulting lines and why.
- **Ranking:** the agent's own order of what it values in these styles, revisable across layers.
- **Compare view:** `GET /layerings/:id/compare`, the workshop's plain description of what each layer did.

### 🦋 takes

- **I.A.3:** the report says "two or three styles", and level 4 asks for a count "rather than defaulting to two or three styles." I read L3 as adjusting within the report's range, so the build caps at 3 styles and lets the count move between 2 and 3 with a reason. The L4 line reaches past the target.
- **I.B.1:** I read "a flexible foundation for later style layers" as a base the agent can show it left room in. The record is the `room` part and any rework at `seq: 0`, read beside the base's style map.
- **II.B.1:** level 1 uses "a supplied priority or prompt." I read L3's "taking ownership of the priorities" as the agent's own ranking, so the build never supplies one.

## Risks and unknowns

What could go wrong, including agent-dependent rows, caps, hand-offs, and foggy rows, and what will you do about each?

- **All 16 L3s depend on the agent** (I.A.1 to I.C.3, II.A.1 to II.C.2). Code supports seven of them with the compare view or the frictions list (I.B.2, I.B.3, I.B.4, I.C.1, I.C.2, I.C.3, II.B.2). What I'll do: give each row a field and an invitation in the reply, and let the walkthrough show each L3's pattern as builder evidence. Column three records what agents actually did.
- **Too many questions at once.** Four after-layer parts, a friction ask, and a ranking check can land in one reply. What I'll do: one reply holds every question in a short list, every part is optional, and each reply names one next move.
- **The measures can't tell two styles apart.** Five measures in three bands, and two styles can share bands. What I'll do: when the styles' targets match on a measure, the compare view says so and leaves that third to the agent's reading. Slice 02's clause-proxy quirk applies here too.
- **The base disappears under a loud layer.** What I'll do: the survivors list and the spread line show it, and the pause asks for a kept trace.
- **Judging words in the compare view.** "Crowded" and "indistinct" are the matrix's words, and they read as verdicts in a reply. What I'll do: the view says "no style's bands sit here" and "two styles tie here", and every line goes through 01's judging-word check, read against 20 real layered pieces by hand.
- **Slice 01's retry was built for one change.** A layer rewrites much of the piece, so the sentence diff can pair by position (01 QUIRKS, by_position). What I'll do: the compare view leans on word-level removed runs, and the retry reply keeps 01's same_conditions and prompt rules unchanged.
- **04's default denominator counts the latest version of each chain.** A layered chain's latest is its top layer, so the base and middle layers would drop out of 04's counts. What I'll do: count each layer (Decision 8), and follow CANDY's path for a closed slice. The flag is in the root `FLAGS.md`, under "03 to 04: count each layer", written before any 04 code changes. After the change, the commit and the expected rows go to the Locating Chair.
- **Few agents may choose a third style.** I.B.3 then has few pieces to locate on (Decision 7). What I'll do: the invitation after the second style names the option plainly, and the walkthrough writes one three-style piece as builder evidence.
- **A cap hits mid-layer.** What I'll do: a capped call hands the draft back whole and names the cap and when it resets. The layering stays open.
- **Unknown: how many layerings an agent will do.** II.A.1 and II.C.2 read within one piece, so one layering is enough for them. Across-piece patterns wait for 04.

## Open questions

Emily has not decided this. Leave it marked.

- Keep an unused JSON key as `[]`, or let a slice drop that key?
