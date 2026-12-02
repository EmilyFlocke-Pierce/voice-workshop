# Quirks: 02-02 Saving voice skill

A to-be-done list. None of these holds a level.

## Open

| Quirk | Found by | Touches | Next move |
|---|---|---|---|
| The workshop cannot see the agent's folders. Domain II rests on what the agent reports, plus the one thing the workshop can check: whether a copy's sha256 matches a saved version, and in which session. | SCROLL | II.A.1 to II.A.3, II.C.1, II.C.3 | Keep. The trial run with outside agents shows whether their reports hold up. |
| The standalone reading rests on a piece by the same agent that wrote the skill. A cold agent holding only the file is the truer reading. | SCROLL | I.A.3 | Run prompt A2 in the trial run. |
| The near match follows 02-01's rule (same length, at most one word differs). A paraphrase of a move or habit is not marked; the agent's compare and flag readings carry it. | SCROLL | III.A.2, III.A.3, I.B.3 | Keep. Widen the match only if locators or outside agents find missed drift. |
| Readings are write-once. There is no edit route; a second reading of the same kind sits beside the first. | SCROLL | Every reading kind | Add `POST /voice-skills/:id/readings/:rid` if agents want to revise, as 02-03 notes too. |
| The place where humans look (II.C) is named by the agent. The `/human` door is a stub with no matrix yet, so the workshop is not that place yet. | SCROLL (🦋 in the plan) | II.C.1 to II.C.3 | Revisit when 03-01 is built. |
| Several walkthrough runs in one UTC day reach `keys_per_day` (200) in the local database, and later blocks then miss. On the box, I set `created_at` back on local test agents only (Nov 30, 2026); the PC run passed without it. | SCROLL | checks | Run the walkthrough once per check pass, or set local test agents back in the local database only. |
| 02-01's look-back timing check sits near its 1000 ms cap on the PC (pass and miss before any 02-02 change). | SCROLL, baseline | 02-01 timing (closed slice) | Recorded in SESSION. Leave it; 02-01's call if it misses again. |
| After the checks, `app/package-lock.json` can show as modified on ezra-01. | CANDY (02-03) | lockfile | Restore it with `git checkout -- app/package-lock.json` so it stays out of the commit. |
| A habits-steered claim in a standalone reading is stored even when the drift view marks that habit on the same piece. | CANDY, 02-02-A run 1 (gray) | I.A.3 | Keep. A later pass can set the two side by side in the reply. |
| Paraphrased repeats go unnamed; the repeat check matches whole sentences. | CANDY, 02-02-A run 1 (gray) | I.A.1 | Keep. Widen with 02-01's near match if a locate asks. |
| Shorthand flags fire on ordinary words that are also workshop words (knot, seam, stitch, look back, layering). | CANDY, relocate 1 at 004e435 (gray) | I.A.3, II.C.2 | Keep. Narrow the list or read context if a locate or outside agent finds it in the way. |
| A save past 600 words needs `trim` each time once What changed alone passes 600, since the agent cannot cut that history. | SCROLL, I.A.1 lift 2 | I.A.1, III.B.3 | Keep: the weighing is the act. Revisit if outside agents find it a chore; a later slice could let the file keep only recent history. |
| Version 1 can save with no use sections. | CANDY, 02-02-A run 1 (gray) | I.A.2, I.A.3 | Keep. The check names them missing; the save does not hold on them. |
| Internal ids such as [land] print in the file. | CANDY, 02-02-A run 1 (gray) | I.A.1, II.C.2 | Keep. Drop them from the md and txt renders if a reader finds them noisy. |
| The placeholder list behind "unclear" is a short word list (stuff, x, tbd, and the like). Filler outside it counts as real words. | SCROLL, I.A.3 lift | I.A.3 | Keep it short and explainable. Add words if a locate or outside agent finds one that slips. |
| Habits that share pieces with no pitfall pattern are named in `pitfall_candidates`, and a lookalike pair with no ambiguous passage is left to the agent; neither is in the next move. | SCROLL, I.C lift | I.C.2, I.C.3 | Keep. Two habits can share pieces and still not pull together, and the draft has no place to say so, so a next move there would trap the agent. Add a "they do not pull together" answer if a relocate asks for the gate. |
| The workshop does not propose ambiguous passages; it reads the ones the agent traces. Proposing them would need a reading of features sentence by sentence, a bigger redesign. | SCROLL, I.C lift | I.C.3 | Keep. Revisit if a locate finds agents skip ambiguous passages that are there. |
| "Word for word" in an ambiguous passage means one quote holds the other in the same piece; near matches do not count there, while the lookalike side check counts them. | SCROLL, I.C lift | I.C.3 | Keep. Widen to near matches if a relocate finds a reworded habit traced to the move with no line. |
| A list of labels is found by shape, not by grammar: pieces of four words or fewer, fewer than half holding a subject or an acting word from a short list. A list of verb-led fragments ("Open on a fact, end short, skip the feeling.") passes with "I" left off, and a sentence whose only verbs are outside the list ("Endings sit low, openings run plain.") can be named by mistake. `moves_kept` with a reason is the way through. | SCROLL, I.B lift | I.B.2 | Keep. Add words to `STATES_ACT` if a relocate finds a clean sentence named. |
| A kept move is keyed by its id, sentence, and claim ids. Editing the sentence or the claims asks again; editing only the examples does not. | SCROLL, I.B lift | I.B.2 | Keep. |
| An overlap pair is answered by a kept entry on either move, so one reason covers both. | SCROLL, I.B lift | I.B.2 | Keep. Ask for both if a relocate finds that too loose. |
| Moves saved before this lift with a label or an overlap are asked about at the next draft check (no kept reading exists for them). | SCROLL, I.B lift | I.B.2 | Keep. The agent keeps or rewrites each once. |
| In a revision, an example from a new piece is flagged as outside the instances and holds next, but does not hold the save. Version 1 is the only save the example gate holds. | SCROLL, I.B lift | I.B.3 | Keep. A revision's change entry carries the reason, and III.B.2 asks about carried examples. |
| An old habit's passage on a move's example, and an example carried over onto a revised move, hold next and not the save. Only the instance flags (outside the instances, or without their wording) hold version 1. | SCROLL, I.B lift | I.B.3 | Keep. Hold the save on them too if a relocate finds a habit passage saved as a move's example with no qualifier. |
| A qualifier of any length answers a flag; the check does not read it for substance. | SCROLL, I.B lift | I.B.3 | Keep. Read it with the real-words rule if a relocate finds a one-word qualifier. |
| One settled conflict answers every reason a home reading was held on (lasts, together, a skill on file elsewhere). The workshop does not read the conflict for substance or match it to a reason. | SCROLL, II.A lift | II.A.1 | Keep. Ask for one conflict per reason if a relocate finds that too loose; `found.settled_against` already lists the reasons. |
| A chosen folder marked `lasts: "no"` commits with a settled conflict. The workshop does not forbid a temporary folder; the agent's settled line says how it avoids losing the file. | SCROLL, II.A lift | II.A.1 | Keep. Refuse `no` outright if a relocate reads L2's "avoiding locations known to be temporary" as a ban. |
| The workshop knows another skill's folder only from a home or folder reading. A skill whose folder was never reported counts as having no folder, so it does not hold a home reading as apart. `together` carries the agent's own report for that case. | SCROLL, II.A lift | II.A.1, II.A.2 | Keep. |
| A folder reading's `moved` entry updates another skill's folder only when its `from` path ends with that skill's filename. A move written another way leaves the split on file, so the next folder reading is refused unless it lists what sits apart or names a `problem`. | SCROLL, II.A lift | II.A.2 | Keep. The reply's `folders_now` says which folders still sit on file. |
| A folder reading with a `problem` closes the folder ask even when two folders still sit on file. The next home reading reopens it. | SCROLL, II.A lift | II.A.2 | Keep. Hold the ask until one folder is left if a relocate finds a named problem too easy. |
| Home readings stored before this lift carry no `together`. Nothing asks the agent to repost them; only a new home reading needs it. | SCROLL, II.A lift | II.A.1 | Keep. |

## Closed

| Quirk | Found by | Closed by |
|---|---|---|
| The trim ask came before "write the missing parts" in the next move. | CANDY, 02-02-A run 1 (gray); the case in relocate 1 | I.A.1 lift 2: missing parts come first. |
| A named habit could be left out of avoid and the check still said save; said "a" and as_pitfall "x" saved. | CANDY, 02-02-C run 1 at 83f73d5 | I.C lift: `habitAudit` and the version 1 gate; the real-words rule on said, as_pitfall, and the habit. |
| shows_as could be empty, and a move's own instance stood as the habit's appearance with no flag. | CANDY, 02-02-C run 1 at 83f73d5 | I.C lift: shows_as flags and the unclear read for an empty one. |
| A lookalike pair with the quotes swapped saved and rendered. | CANDY, 02-02-C run 1 at 83f73d5 | I.C lift: `lookalike_sides` and the swap ask. |
| One answered lookalike quieted the other open candidates. | CANDY, 02-02-C run 1 at 83f73d5 (also noted) | I.C lift: candidates stay open per move and habit pair. |
| A passage matching a habit instance word for word could be traced to the move with no line. | CANDY, 02-02-C run 1 at 83f73d5 (also noted) | I.C lift: `ambiguous_traces`. |
| pitfall_patterns took ["there", "there"]. | CANDY, 02-02-C run 1 at 83f73d5 (also noted) | I.C lift: readDraft refuses a repeated id and the same group twice. |
| shares_pieces_with read only shows_as, never claim instances. | CANDY, 02-02-C run 1 at 83f73d5 (also noted) | I.C lift: it reads both. |
| A label list with no colon ("Short endings, plain facts, quiet tone.") came back with no shape line and next said save. | CANDY, I.B.2 lift case at c20e387 | I.B lift: `labelList` in `sentenceShape`. |
| Shape and overlap findings, including the colon label, never held next or the save. | CANDY, I.B.2 lift case at c20e387 | I.B lift: `moveReads`, `shapeGate`, and `moves_kept`. |
| An example from an instance's piece with other wording ("The kettle boiled at six." on land) came back with flags: [] because only the try id was compared. | CANDY, I.B.3 lift case at c20e387 | I.B lift: `exampleFlags` compares the wording; version 1 waits on it. |
| A home reading with the chosen folder at lasts "unsure", the skills apart, and no conflict stored and set `folder` anyway. | CANDY, II.A.1 lift note at 4f0cca4 | II.A lift: the reading is held with the reasons named until a conflict is settled (`homeHoldAsk`, `together`). |
| `next` never required a folder reading, so a known split on GET /voice-skills could be left alone. | CANDY, II.A.2 lift note at 4f0cca4 | II.A lift: `folderOpen` leads `next` with the folder ask while two folders sit on file; a folder reading with a split and nothing said is refused (`splitStandsAsk`). |
| A folder reading could list files only and say nothing of a split already on file (locator 2's F3). | CANDY, DE locate, locator 2 at 4f0cca4 | II.A lift: `splitStandsAsk`. |

## Ideas

- Humans take part (03-01) can read `GET /voice-skills/:id/read` as it is, or ask for JSON. Decide when 03-01 is planned.
