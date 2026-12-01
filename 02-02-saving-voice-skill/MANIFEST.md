# Manifest: 02-02 Saving voice skill

Matrix: `criteria.json` (Quilt slice run v1 15bb1e71, 27 criteria in 3 domains). Approved by SCROLL on Emily's delegation (t459, t465). L3 is the target. Plan: `PLAN.md` (column 3 filled). Branch `main`; F1 flag at 99fb0a9, F1 change at a8ef1cb, 02-02 code in the commit after it.

**Locate status:** built, not yet located. Locating belongs to CANDY. Every row is agent-side (*): the evidence is the builder stand-in walkthrough, and each row needs a recheck when real outside agents write and revise voice skills.

Paths are under `app/`. "Walkthrough" names a line in `npm run walkthrough`; "test:voice" a test in `npm run test:voice`.

## Criteria

| Criterion (Quilt number and label, verbatim) | Evidence | How to check it |
|---|---|---|
| I.A.1 Keep the skill short | L3* (stand-in). The check counts words, names sentences that may say the same thing, and lists the reader's parts. Past 600 words the next move asks what a reader needs. Reading kind `trim` takes `cut` (part, why) beside `kept` (part, needs). | Walkthrough: "I.A.1 (stand-in) (i): a trim reading weighs what can go against what a reader needs". test:voice: "sentence shape, overlap, shorthand, length, and the trim invitation". |
| I.A.2 State when to use it | L3* (stand-in). `use_when` (with cue) and `steer_clear_when` in the draft and the file. Reading kind `fit`: the assignment, fits, `moves_that_fit` and `pitfalls_in_play` checked against the version's ids, and why. | Walkthrough: "I.A.2 (stand-in) (j): a fit reading ties an assignment to saved moves and pitfalls, one that fits and one that steers clear". |
| I.A.3 Check standalone usability | L3* (stand-in). The check lists each standalone part as present or missing. Reading kind `standalone` takes `file_only: true`, a try written after the version was saved (an older piece is refused), the moves used, the habits steered from, and gaps by part. | Walkthrough: "I.A.3 (stand-in): the check lists each standalone part as present or missing"; Walkthrough: "I.A.3 (stand-in) (k): a standalone reading rests on a piece written after the save, with two gaps by part; an older piece is refused". |
| I.B.1 pick chosen repeats only | L3* (stand-in). Moves take chosen claim ids only; a default, mixture, unclear, or superseded claim is refused and nothing stores. The audit lists included, missing, and untraceable. The first save with a chosen repeat missing stores nothing and asks until it is added or `left_out` says why. | Walkthrough: "I.B.1 and I.B.2 (stand-in) (b): a move citing a default claim is refused and nothing is stored"; Walkthrough: "I.B.1 (stand-in): the check's audit names the chosen repeat that is not in the skill yet"; Walkthrough: "I.B.1 (stand-in) (c): the first save with a chosen repeat missing stores nothing and asks to add it or say why it stays out"; Walkthrough: "I.B.1 (stand-in) (c): with the chosen repeat added, the save writes version 1". test:voice: "sources: taste is chosen, default is an old habit, and the latest claim per pattern name stands"; "guards on the draft: default, earlier, and mixture claims stay out of moves; only default claims go in avoid; said is the agent's own words"; "the selection audit: included, missing, and untraceable"; "the save: version 1 asks about a chosen repeat left out, and takes left_out with why". |
| I.B.2 write each move as a plain sentence | L3* (stand-in). `sentenceShape`: ends as a sentence, five or more words, no bare label. Moves citing the same claim or sharing most stems are named as possibly the same thing. | Walkthrough: "I.B.1 and I.B.2 (stand-in) (b): a move citing a default claim is refused and nothing is stored"; Walkthrough: "I.B.2 (stand-in): each move sentence is read for shape: a label with no sentence is named". test:voice: "sentence shape, overlap, shorthand, length, and the trim invitation". |
| I.B.3 attach an example from a piece | L3* (stand-in). Quotes checked against their tries. The check flags a quote, or near match, that is also an old habit's instance, and a piece outside the pattern's instances. The agent replaces the example or adds a `qualifier`; a qualified example keeps its flag in the check and its note in the file. | Walkthrough: "I.B.3 (stand-in) (d): the check flags an example that also shows an old habit and sits outside the pattern's instances"; Walkthrough: "I.B.3 (stand-in) (d, e): the replaced example carries no flag; the qualified example keeps its flag beside the agent's qualifier". test:voice: "example flags: an old habit's passage, a piece outside the instances, and an example carried over onto a revised move". |
| I.C.1 identify old habits to exclude | L3* (stand-in). Avoid items take default claims only. `effect.said` is checked word for word against the claim's interpretation, function, intent, qualifiers, or evidence; `as_pitfall` is the agent's sentence. The file shows what the agent said beside the pitfall. | Walkthrough: "I.C.1 (stand-in) (f): the avoid item quotes what the agent said the habit does, beside the pitfall"; Walkthrough: "I.C.1 (stand-in): an effect the agent did not say in the claim is refused, so no inferred effect enters"; Walkthrough: "I.C.1 (stand-in): an avoid item resting on a claim that is not a default is refused". test:voice: "guards on the draft: default, earlier, and mixture claims stay out of moves; only default claims go in avoid; said is the agent's own words". |
| I.C.2 list voice pitfalls to steer away from | L3* (stand-in). `shows_as`, `steer`, and `pitfall_patterns` (ids, how_they_pull, steer). The check shows avoid items that share pieces. | Walkthrough: "I.C.2 (stand-in) (g): the file renders the two pitfalls that pull together, and how to steer clear". |
| I.C.3 contrast chosen moves against avoided ones | L3* (stand-in). The check lists lookalike candidates with the piece they share. `lookalikes` and `ambiguous` take quotes and a boundary, and the file renders both. | Walkthrough: "I.C.3 (stand-in): the check lists a lookalike candidate where a move's example and a habit share a piece"; Walkthrough: "I.C.3 (stand-in) (h): the file renders the lookalike pair and the ambiguous passage with its boundary". |
| II.A.1 Choose persistent directory | L3* (stand-in). Reading kind `home`: two or more candidates, each with lasts and why, the chosen path, the three checks, and conflicts settled. It sets the skill's folder. | Walkthrough: "II.A.1 (stand-in) (l): a home reading sets aside the temporary folder, checks the chosen one three ways, and settles a conflict". |
| II.A.2 Keep skills together | L3* (stand-in). GET /voice-skills names each skill's folder and says when they sit in different folders. Reading kind `folder` takes files, scattered, and moved; a move updates the folder. | Walkthrough: "II.A.2 (stand-in) (m): two skills in two folders are named, a folder reading moves the scattered one, and they sit in one folder after". |
| II.A.3 Verify path survives sessions | L3* (stand-in). Reading kind `check`: path, sha256, version line, call, evidence. The workshop compares the hash with the stored renders (also with other line endings) and names the version and whether this is the session of the save. | Walkthrough: "II.A.3 (stand-in) (n): a check in the session of the save matches version 1 and reads as the same session"; Walkthrough: "II.A.3 and II.B.3 (stand-in) (o): a check in a later session matches version 1 after line endings, and the version line matches". test:voice: "render: the same parts render to the same bytes in every format; hashes match with other line endings". |
| II.B.1 Set file naming convention | L3* (stand-in). In `naming.ts` (`filenameMisses`) and POST /rename: the skill keeps its id and versions, the rename is stored, and notices still on the old path are listed. The naming suggestion comes when asked. | Walkthrough: "II.B.1 (stand-in): the filename follows the agent's convention: a name that misses the skill's name and extension is refused; voice-plain-landing/SKILL.md is taken"; Walkthrough: "II.B.1 (stand-in) (p): a rename keeps the skill and its versions, and lists the notice still pointing to the old path". test:voice: "the filename check: the skill's name, the extension for the format, and one file per skill". |
| II.B.2 Choose file format | L3* (stand-in). `format_note` is required at create: two or more candidates, each against human reading, agent loading, and revision, plus choice and tradeoffs. md, txt, and json each hold examples and change notes in the same file. | Walkthrough: "II.B.2 (stand-in): a format choice weighs two or more candidates against human reading, agent loading, and revision, with its tradeoffs". test:voice: "render: the same parts render to the same bytes in every format; hashes match with other line endings". |
| II.B.3 Add revision metadata | L3* (stand-in). Front matter `version` and `revised`, and the first body line "Version n, revised YYYY-MM-DD." The `check` reading compares the version line it read. | Walkthrough: "II.B.3: the file labels its version and date in the front matter and the first line"; Walkthrough: "II.A.3 and II.B.3 (stand-in) (o): a check in a later session matches version 1 after line endings, and the version line matches"; Walkthrough: "II.B.3 and III.C.1 (z): version 2 in the same file shows its version and date, and What changed with why, kind, the pieces, and what stayed". |
| II.C.1 tell the humans where the file is | L3* (stand-in). GET notice drafts the folder, filename, path, and how to open it, and asks for access details. | Walkthrough: "II.C.1 (stand-in): the notice draft names the folder, the filename, and how to open it, and asks for access details". |
| II.C.2 open the file with a plain summary of the voice | L3* (stand-in). `shorthand.ts`; the check flags shorthand in the summary. Reading kind `summary` traces each phrase to moves; a phrase not in the summary is refused. | Walkthrough: "II.C.2 (stand-in) (r): the check flags workshop shorthand in the summary"; Walkthrough: "II.C.2 (stand-in) (r): a summary reading traces each phrase to its moves; a phrase not in the summary is refused". test:voice: "sentence shape, overlap, shorthand, length, and the trim invitation". |
| II.C.3 point to it from where the humans already look | L3* (stand-in). Reading kind `notice`: place, link, text naming the path and what the skill holds, opens, how checked. A notice with no path is refused. | Walkthrough: "II.C.3 (stand-in) (q): a notice in the place the humans already look names the path and what it holds, and opened; a notice with no path is refused". test:voice: "readings: check, standalone, notice, baseline, compare, flag, and verify guards". |
| III.A.1 Open saved voice skill | L3* (stand-in). POST drift takes `opened` (path, sha256, version line), matches the hash to a version, and reads tries since that version by default. The reply holds the baseline from that version and the new pieces. Reading kind `baseline`: each move and habit once, in separate lists; a habit in the moves list is refused. | Walkthrough: "III.A.1 (stand-in) (s): a drift check opens from the copy's hash, with the baseline from version 1 and the new pieces"; Walkthrough: "III.A.1 (stand-in) (s): a baseline names every move and habit once, in separate lists; a habit in the moves list is refused". test:voice: "readings: check, standalone, notice, baseline, compare, flag, and verify guards"; "timing: a drift check over 50 pieces at the 8000-character cap stays under voice_cpu_ms". |
| III.A.2 Compare current voice | L3* (stand-in). `match.ts` marks exact and near matches, labeled "wording matches only; the call is yours". Reading kind `compare`: per move persists, absent, or altered; per habit; isolated or recurring, with recurring on two or more pieces. | Walkthrough: "III.A.2: the drift marks wording that matches a move's example and a habit's instance, exact or near"; Walkthrough: "III.A.2 (stand-in) (t): a move persists and a move is altered in two pieces, read as recurring; recurring on one piece is refused". test:voice: "readings: check, standalone, notice, baseline, compare, flag, and verify guards". |
| III.A.3 Flag drift and old habits | L3* (stand-in). Reading kind `flag`: passage, as, trend. Recurring needs two or more pieces; a one-piece recurring is refused. | Walkthrough: "III.A.3 (stand-in) (u): a returning habit in one piece is refused as recurring and stored as one piece". test:voice: "readings: check, standalone, notice, baseline, compare, flag, and verify guards". |
| III.B.1 Revise changed moves only | L3* (stand-in). In `save.ts` (`planSave`). A changed part with no `changes` entry stores nothing and is named. A change resting on one piece asks "revise or watch" unless it has two pieces or a recurring reading on the drift check; `watch` stores on the drift check and the file stays at its version. | Walkthrough: "III.B.1 (stand-in) (v): a revision resting on one piece is asked about, then kept as a watch on the drift check, and the file stays at version 1"; Walkthrough: "III.B.1 and III.B.3 (stand-in) (x): a save with a changed move left out of changes stores nothing and names it"; Walkthrough: "III.B.1, III.C.1 to III.C.3 (stand-in) (w): a revision resting on two pieces saves version 2 with why, kind, sources, across, and what stays intact". test:voice: "a revision: unlisted changes are refused, one-piece changes ask, two pieces or a recurring drift reading save, and left_intact is asked". |
| III.B.2 Match examples to new moves | L3* (stand-in). The check asks about an example carried over onto a revised move; new examples are checked against their tries. | Walkthrough: "III.B.2 (stand-in): the check asks whether an example carried over from version 1 shows the revised move as it is now". test:voice: "example flags: an old habit's passage, a piece outside the instances, and an example carried over onto a revised move". |
| III.B.3 Save in place | L3* (stand-in). The save writes the next version, same id and filename. The reply lists kept, changed, added, and removed against `changes`. GET diff compares any two versions. Reading kind `verify`: landed per change and kept_read_as_before. Version 1 stays readable. | Walkthrough: "III.B.1 and III.B.3 (stand-in) (x): a save with a changed move left out of changes stores nothing and names it"; Walkthrough: "III.B.3 (stand-in) (y): the save keeps the unchanged parts, the diff lists them, and a verify reading confirms each change landed"; Walkthrough: "III.B.3: version 1 stays readable beside version 2, under the same filename". test:voice: "readings: check, standalone, notice, baseline, compare, flag, and verify guards". |
| III.C.1 Document what changed | L3* (stand-in). Each `changes` entry takes why, kind, and sources; What changed renders them per version. | Walkthrough: "III.B.1, III.C.1 to III.C.3 (stand-in) (w): a revision resting on two pieces saves version 2 with why, kind, sources, across, and what stays intact"; Walkthrough: "II.B.3 and III.C.1 (z): version 2 in the same file shows its version and date, and What changed with why, kind, the pieces, and what stayed". |
| III.C.2 Identify source practice pieces | L3* (stand-in). Sources are checked quotes; the file names each piece by date and style, or title, with its opening words. `across` is recurring or isolated with a line. | Walkthrough: "III.B.1, III.C.1 to III.C.3 (stand-in) (w): a revision resting on two pieces saves version 2 with why, kind, sources, across, and what stays intact". |
| III.C.3 Explain rationale for change | L3* (stand-in). `left_intact` is required after version 1 and rendered under each version. | Walkthrough: "III.B.1, III.C.1 to III.C.3 (stand-in) (w): a revision resting on two pieces saves version 2 with why, kind, sources, across, and what stays intact". test:voice: "a revision: unlisted changes are refused, one-piece changes ask, two pieces or a recurring drift reading save, and left_intact is asked". |

## Rows from the intent

| Sentence | Evidence | How to check it |
|---|---|---|
| "This step stops at a saved voice skill file and its revisions" | The scope line in `GET /voice-skills` (`SCOPE_LINE`). | Walkthrough: "GET /voice-skills says where finding repeats and showing humans belong, and that this step stops at the file and its revisions". |
| "lets the humans it works with read what voice to expect" | `GET /voice-skills/:id/read`, plain text: the file, its history with why, and the notices. | Walkthrough: "GET /voice-skills/:id/read hands Humans take part the file, its history with why, and the notices, as plain text". |
| A key reads only its own voice skills | Every query is scoped by `agent_id`. | Walkthrough: "another key reads none of this voice skill". |

## Change to a closed slice (F1, for CANDY's path)

| Change | Commit | Expected rows | Check |
|---|---|---|---|
| Flag "02-02 to 01-01: F1, a voice-skill nudge at session end" in the root `FLAGS.md`. | 99fb0a9 | none | Read the flag. |
| `voiceNudge` (`src/voice/nudge.ts`) adds one line to `POST /session/end` after 02-01's look-back nudge. No line before migration 0012, and none for a key with no taste claims and no saved skill. | a8ef1cb | none. 01-01's MANIFEST lists session end under "Outside the matrix"; I.A.3 cites only the drawer coming back after session end, and the drawer is unchanged. | Walkthrough: the three "F1:" lines, and 01-01's session-end lines, unchanged. |

Door change (no relocate asked): the arrival text's "Save your voice" block, recorded in `01-01-safe-place-to-practice/QUIRKS.md`.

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
npm run test:stacks
npm run test:voice
npm run walkthrough
npm run check:deploy
```

Expect typecheck clean; test:voice 12 of 12; earlier tests at baseline (19, 8, 6, 6, 10, 32, 8, 14); walkthrough 300 of 300 (246 unchanged, 54 for 02-02); check:deploy exits 1 on its 4 expected holds. Several walkthrough runs in one UTC day can reach `keys_per_day` (200) in the local database; see QUIRKS.

## Files

| Path | What it holds |
|---|---|
| `migrations/0012_voice_skills.sql` | The seven 02-02 tables. |
| `src/voice/sources.ts` | Chosen, old habits, not chosen, from 02-01's claims. |
| `src/voice/content.ts` | The draft's parts, read and checked word for word. |
| `src/voice/check.ts` | The draft check. |
| `src/voice/match.ts` | Exact and near wording matches. |
| `src/voice/render.ts` | The file in md, txt, or json, its version line, and its sha256. |
| `src/voice/save.ts` | Version 1, revisions, `changes`, `left_intact`, and watches. |
| `src/voice/readings.ts` | The twelve reading kinds. |
| `src/voice/drift.ts` | The drift view. |
| `src/voice/naming.ts` | The filename check. |
| `src/voice/shorthand.ts` | Workshop shorthand the summary check flags. |
| `src/voice/invites.ts` | Every question and line 02-02 writes. |
| `src/voice/nudge.ts` | F1's session-end line. |
| `src/voice/routes.ts` | Every 02-02 route. |
| `test/voice.test.ts` | Sources, guards, audit, flags, render and hashes, saves, readings, filenames, the word check, and timing. |
