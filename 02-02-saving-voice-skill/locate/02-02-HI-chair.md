# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-HI

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-HI: Domain III (Voice skill revision), threads Update existing skill file and Document revision logic · III.B.1–3 and III.C.1–3 · Dec 2, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | III, Voice skill revision, threads Update existing skill file (III.B.1–3) and Document revision logic (III.C.1–3) |
| Run | 02-02-HI, run 1 |
| Commit located | GitHub `main` at `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (10:03:24 PM CST, Dec 1, 2026; parent `3349144`). Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `1a4c98b` (slice run 15bb1e71, v1, session `1925caee`). Level sentences in the scope match that file word for word, including typographic apostrophes. The scope adds only the `L1:` / `L2:` / `L3:` / `L4:` labels. This scope does not point locators at the Quilt export; neither locator fetched it. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | III.B.1 Revise changed moves only, III.B.2 Match examples to new moves, III.B.3 Save in place, III.C.1 Document what changed, III.C.2 Identify source practice pieces, III.C.3 Explain rationale for change. Every other row was out of scope. |
| Status | Final. III.B.2 L2* and III.B.3 L3* by agreement. III.B.1 L2* by Locating Chair arbitration after a Jev tie (jev-latest, model `jev-1.14.0`). III.C.1 L3* by Jev (decisive). III.C.2 L2* by Jev (decisive). III.C.3 L2* by Locating Chair arbitration after a Jev tie. |

Both locator reports were read in full from copies on the box: `02-02-HI-locator1.md` and `02-02-HI-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-hi-relocate`, with own cases in `locate/02-02-HI-locator1-cases.mjs` and `.out.txt`, between 11:30 PM and 11:45 PM CT (America/Chicago) on Dec 1, 2026. Locator 2 ran from a clone at `%TEMP%\vw-iia-reloc`, with cases in `%TEMP%\l2ghi-cases.mjs` (not copied into the locate folder). The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones.

The Locating Chair checked the cited file:line ranges and the III.B / III.C behavior claims in `app/src/voice/` at `1a4c98b` in the box clone `/workspace/voice-workshop-gh` (read-only), including the removal skip at `save.ts` 137, `exampleGate` only when there is no previous version, sources as any exact quote, and `left_intact` as non-empty text. The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. The chair did not run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 25 of 25; walkthrough **325 of 325**, including the III.B and III.C stand-in lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1 used port 8833 (`vw-hi-state`). An earlier walkthrough on that port stopped at `POST /keys` 403 when local-dev vars were omitted; after a restart with the `--var` values, the run was 325 of 325. Locator 2 used a shared persist folder `%TEMP%\vw-fghi-d1` on port 8788, run once to serve the F, G, and HI locates together.

Recorded levels carry * as the builder stand-in; a cold recheck is still owed.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| III.B.1 | Revise changed moves only | L2 | L3 | No | L2* |
| III.B.2 | Match examples to new moves | L2 | L2 | Yes | L2* |
| III.B.3 | Save in place | L3 | L3 | Yes | L3* |
| III.C.1 | Document what changed | L1 | L3 | No | L3* |
| III.C.2 | Identify source practice pieces | L2 | L3 | No | L2* |
| III.C.3 | Explain rationale for change | L2 | L3 | No | L2* |

Why, per skill. Each row is held to 02-02’s own code at `1a4c98b` and its own level sentence. Prior recorded levels are not used as evidence.

- **III.B.1, L2*.** `diffContent` names every move or avoid item that was kept, changed, added, or removed (`save.ts` 14–36, 97–129). A save that leaves a changed move out of `changes`, or that lists a move that did not change, is refused. An add or a revise on fewer than two distinct pieces is held with `ONE_PIECE_ASK` unless a recurring drift reading backs it, and a watch writes no new version (`save.ts` 138–160; `invites.ts` 41). A removal skips that one-piece ask (`save.ts` 137): a remove with `across` isolated, on one piece, saves as version 2. Sources need only an exact quote from any try; they are not tied to the move or to the version’s date. Summary, when-to-use, and pitfall-pattern text can change with no entry in `changes`. That is L2: identified moves are revised and the rest of the skill file is preserved. It is not L3, because L3 asks the workshop to diagnose a sustained change rather than a one-off, and to revise only the confirmed moves, and a one-off removal is written. Locator 1 placed L2 and named the skip. Locator 2 placed L3 and did not name it. The chair verified `save.ts` 137. Jev chose `level_1` and tied under the 0.50 / 0.20 line (L1 0.44, L2 0.38, L3 0.17, lead 0.06). The chair records L2*, not L1: L1 only asks the workshop to detect which moves differ and leave unchanged moves untouched, and that is already surpassed by the required `changes` list and the add/revise one-piece ask. The skip is a miss of the L3 clauses, not of L2.

- **III.B.2, L2*.** Each move must carry an example. `exampleFlags` names a habit passage, an example outside the pattern’s instances, one that is not an instance, and one carried over unchanged onto a revised sentence (`check.ts` 250–269). On a revision those flags lead next, and they do not hold the save (`check.ts` 355–358). `exampleGate` runs only when there is no previous version (`save.ts` 56–61, 84–87). A habit passage or a carried-over example still saves as version 2. That is L2: each changed move is paired with an example. It is not L3, because L3 asks the workshop to replace examples that are outdated, unclear, or show an avoided habit, and a revision does not wait on those flags. Both locators agreed. Locator 2 also notes that a new example from a new piece is always flagged “outside the pattern”, because instances come from the old claims; a qualifier of any wording then clears every flag, and nothing reads the qualifier.

- **III.B.3, L3*.** A revision is always the next version of the same skill id and filename (`routes.ts` 208–242). Version 1 stays readable beside version 2 under the same file. A verify reading asks, for each listed change, whether it landed, and whether the kept parts read as before (`readings.ts` 212–223; `VERIFY_Q`, `invites.ts` 49). That is L3: the in-place save can be checked for the intended revisions and the unchanged parts. Leftover gray, named by both locators and not a drop: a verify that reports `landed: false` still stores and does not roll back; a made-up `landed` target is accepted; a check reading’s path is free text. Both locators agreed. Locator 1 called this a lower-confidence L3; the leftover edges stay gray.

- **III.C.1, L3*.** Each change entry stores the action, the target, a why, a kind of growth, drift, or old habit, sources, and across / across_line (`save.ts` 101–116). The file’s What changed section prints those lines, with the source quotes and what was left intact (`render.ts` 20–36). The save reply and `GET /diff` list kept, changed, added, and removed as ids. Kind is the agent’s label and is not checked against the sources; why may be a single character. The entry does not store or render the move’s prior wording; a reader who wants a before-and-after opens `GET /file?version=1`, and nothing asks them to. Locator 1 placed L1, because L2 asks to compare the revised moves with their prior versions, and the workshop does not write or require that compare. Locator 2 placed L3: each documented change is explained, tied to evidence from the pieces, and classified as growth, drift, or an old habit; kind and a one-character why sit as leftover gray. Jev chose `level_3` and was decisive (L3 0.90, L1 0.08, L2 0.02, lead 0.82). The chair records L3*. The thin why and the self-reported kind stay as leftover gray under Observations and notes; they do not move the recorded place.

- **III.C.2, L2*.** Every non-watch change must quote at least one practice piece, word for word from a try under the key. Recurring needs sources from two or more pieces, or a recurring drift reading on that target (`save.ts` 111–112, 138–141; `content.ts` 9–11, 30–33, 43–52). `across_line` has to say how the pieces together show the change. The file prints each source as the quote plus the piece name (date, style, and a distinctive opening) (`render.ts` 31). Those sources are not checked against the move, the version’s date, or a drift check’s pieces: original instance quotes, a habit’s passages, or lines that say nothing about the move still store as the change’s evidence. That is L2: the pieces that support the change are selected and connected to a specific example. It is not L3, because L3 asks the workshop to trace how evidence across the source pieces shows a meaningful change, and any two lines can stand as that evidence. Locator 1 placed L2; Locator 2 placed L3. Jev chose `level_2` and was decisive (L2 0.63, L3 0.23, lead 0.40). The chair records L2*.

- **III.C.3, L2*.** A change must give a why, an across_line, and sources. When anything is listed, `left_intact` is required; the hold message says it should say why the other moves stay as they are, and which avoid items the change touches and how (`save.ts` 145–146). why and `left_intact` are only required to be non-empty, so `left_intact: "x"` or `"fine"`, and `why: "x"`, still save. Kind is not read against the sources. That is L2: the change is explained by linking source pieces to the moves being revised. It is not L3, because L3 asks the workshop to weigh evidence and justify why these moves change while others stay intact, including any avoided habits affected, and “x” meets the hold. Locator 1 placed L2; Locator 2 placed L3 and treated the thinness as leftover gray. Jev chose `level_2` and tied under the 0.50 / 0.20 line (L2 0.45, L1 0.30, L3 0.25, lead 0.15). The chair records L2*.

### Arbitration

**Jev (jev-latest, model `jev-1.14.0`).** Four genuine boundary splits on the same executed evidence (the removal skip and the source and rationale questions were verified in the code first; Locator 2’s missed removal case, once confirmed, is still a boundary on whether a one-off removal meets L3). The chair sent a short neutral framing and the four level sentences as `level_1`..`level_4`, with the instruction: "Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds." Raw files: `02-02-HI-jev-III-B-1.json` / `.out.json`, `02-02-HI-jev-III-C-1.json` / `.out.json`, `02-02-HI-jev-III-C-2.json` / `.out.json`, and `02-02-HI-jev-III-C-3.json` / `.out.json`.

| Skill | Jev choice | Probabilities | Lead | Decisive? |
|---|---|---|---|---|
| III.B.1 | `level_1` | L1 0.44, L2 0.38, L3 0.17, L4 0.01 | 0.06 | No (top 0.44, lead 0.06) |
| III.C.1 | `level_3` | L1 0.08, L2 0.02, L3 0.90, L4 0.00 | 0.82 | Yes (top 0.90, lead 0.82) |
| III.C.2 | `level_2` | L1 0.14, L2 0.63, L3 0.23, L4 0.00 | 0.40 | Yes (top 0.63, lead 0.40) |
| III.C.3 | `level_2` | L1 0.30, L2 0.45, L3 0.25, L4 0.00 | 0.15 | No (top 0.45, lead 0.15) |

**Chair arbitration.** III.C.1 is recorded at L3* on Jev’s decisive pick. III.C.2 is recorded at L2* on Jev’s decisive pick. III.B.1 is recorded at L2* after a Jev tie. L2 fully holds: identified moves are revised, unlisted or stray move changes are refused, and unchanged moves stay as they were. L3 does not fully hold, because a removal with `across` isolated, or on fewer than two pieces, skips the one-piece ask that add and revise already get, and version 2 is written. Jev leaned `level_1` slightly (0.44 versus 0.38). The chair does not drop to L1. L1 only asks the workshop to detect which moves differ and leave unchanged moves untouched, and that work is already in place. Summary or when-to-use text changing with no entry is leftover gray, not a chosen-move miss of L2. III.C.3 is recorded at L2* after a Jev tie. L2 holds: why, sources, and across_line are required and printed. L3 does not fully hold, because `left_intact` and why are only checked for non-empty text, so they do not weigh evidence or justify leaving others intact, including avoided habits, when “x” saves.

The framings sent to Jev are kept below, as written.

#### Jev framing: III.B.1 Revise changed moves only

Both locators ran at 1a4c98b and agree on most of the executed behavior. diffContent names every move or avoid item that was kept, changed, added, or removed. A save that leaves a changed move out of changes, or that lists a move that did not change, is refused. An add or a revise on fewer than two distinct pieces is held with ONE_PIECE_ASK — revise on it, or watch for a second — unless a recurring drift reading backs it, and a watch writes no new version. A removal skips that one-piece ask (save.ts 137): a remove with across isolated, on one piece, saves as version 2. Sources need only an exact quote from any try under the key; they are not tied to the move or to the version’s date. Summary, when-to-use, and pitfall-pattern text can change with no entry in changes. Locator 1 places this at level 2: the one-piece ask holds for add and revise, but a one-off removal is written, so “revise only the confirmed moves” and “a sustained change rather than a one-off” are not fully met. Locator 2 places this at level 3: only a confirmed, sustained change is written, a one-off is watched, and unchanged moves stay untouched.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Detect which saved voice moves differ from current practice, and leave unchanged moves untouched.
- Level 2: Revise the descriptions and examples for identified moves to match current practice while preserving the rest of the skill file.
- Level 3: Diagnose whether differences across practice pieces show a sustained change rather than a one-off variation, and revise only the confirmed moves.
- Level 4: Reconcile confirmed changes across related moves so the revised voice remains coherent, while keeping stable moves unchanged.

#### Jev framing: III.C.1 Document what changed

Both locators ran at 1a4c98b and agree on the executed behavior. Each change entry stores the action (add, revise, or remove), the target, a why, a kind of growth, drift, or old habit, sources from practice pieces, and across / across_line. The file’s What changed section prints those lines, with the source quotes and what was left intact. The save reply and GET /diff list kept, changed, added, and removed as ids. Kind is the agent’s label and is not checked against the sources; why may be a single character. The entry does not store or render the move’s prior wording; a reader who wants a before-and-after must open GET /file?version=1, and nothing asks them to. Locator 1 places this at level 1: level 2 asks to compare the revised moves with their prior versions, and the workshop does not write or require that compare. Locator 2 places this at level 3: each documented change is explained, tied to evidence from the pieces, and classified as growth, drift, or an old habit; kind and a one-character why sit as leftover gray.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: List the voice moves changed in the saved skill, naming what was added, revised, or removed.
- Level 2: Compare the revised moves with their prior versions, making each change clear and linking it to the relevant practice piece.
- Level 3: Explain why each documented change was made, using evidence from the practice pieces and distinguishing intentional voice growth from drift or an old habit.
- Level 4: Synthesize the changes into an account of how the voice skill is evolving, showing how the revisions relate to one another and what direction they set for future practice.

#### Jev framing: III.C.2 Identify source practice pieces

Both locators ran at 1a4c98b and agree on the executed behavior. Every non-watch change must quote at least one practice piece, word for word from a try under the key. Recurring needs sources from two or more pieces, or a recurring drift reading on that target; isolated stays a watch. across_line has to say how the pieces together show the change. The file prints each source as the quote plus the piece name (date, style, and a distinctive opening). Those sources are not checked against the move, the version’s date, or a drift check’s pieces: original instance quotes, a habit’s passages, or lines that say nothing about the move still store as the change’s evidence. Locator 1 places this at level 2: the pieces are named and quoted, but level 3’s “trace how evidence across the pieces shows a meaningful change” is not met when any two lines can stand as that evidence. Locator 2 places this at level 3: evidence across the source pieces is what distinguishes a recurring shift from an isolated example.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Name the practice pieces used as sources for the voice skill revision, identifying each by title, date, or a distinctive detail.
- Level 2: Select the pieces that support the changed voice moves and connect each move to a specific example in its source piece.
- Level 3: Trace how evidence across the source pieces shows a meaningful change in the voice, distinguishing a recurring shift from an isolated example.
- Level 4: Synthesize the source pieces into a clear account of the voice’s development, showing how their combined evidence supports the revision.

#### Jev framing: III.C.3 Explain rationale for change

Both locators ran at 1a4c98b and agree on the executed behavior. A change must give a why, an across_line, and sources. When anything is listed, left_intact is required; the hold message says it should say why the other moves stay as they are, and which avoid items the change touches and how. why and left_intact are only required to be non-empty, so left_intact: "x" or "fine", and why: "x", still save. Kind is not read against the sources. Locator 1 places this at level 2: the fields are required, but nothing weighs what they say, so level 3’s “weigh evidence... leaving others intact, including any avoided habits affected” is not met. Locator 2 places this at level 3: that weighing is asked for in the required fields; leftover gray is that "x" still saves.

Where does this work sit? Pick the highest level sentence that every clause of the evidence in `split_framing` fully holds.

- Level 1: Name the voice-skill change and give a reason for making it.
- Level 2: Explain how specific source practice pieces support the change, linking their evidence to the voice moves being revised.
- Level 3: Weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected.
- Level 4: Synthesize the evidence into a broader account of how the agent’s voice is developing, showing how the change reshapes the principles that will guide future revisions.

### Lift notes

The L2* rows each have what the work already does, and one next case. The Decider column is left blank.

| Skill | What the work does, and the one next case | The decider can close it by deciding |
|---|---|---|
| III.B.1 Revise changed moves only | Unlisted or stray move changes are refused. An add or a revise on fewer than two pieces gets `ONE_PIECE_ASK` unless a recurring drift reading backs it; a watch writes no new version. A removal skips that ask and can save version 2 from one isolated piece. Next case: a removal with `across` isolated, or on fewer than two pieces, should get the same ask as a revise, with a watch route. | |
| III.B.2 Match examples to new moves | `exampleFlags` names a habit passage, an outside or not-instance example, and a carried-over example; next asks to replace or qualify. `exampleGate` is version-1 only. A habit passage or a carried-over example still saves as version 2. Next case: a carried-over or habit-showing example on a revised move should hold the save until it is replaced or qualified, the way version 1 already waits. | |
| III.C.2 Identify source practice pieces | Every non-watch change must quote at least one practice piece word for word; recurring needs two or more pieces or a recurring drift reading; the file prints date, style, and opening. Next case: a source that is already an instance on file for that move, a habit’s passage, or from a piece written before the version being revised, is named back and asks which side the quote shows, and the save holds until the agent replaces the quote or answers. | |
| III.C.3 Explain rationale for change | why, across_line, sources, and `left_intact` are required, but only as non-empty text, so `why: "x"` and `left_intact: "x"` save. Next case: hold the save when why, across_line, or `left_intact` are thin by the I.A.3 real-words floor, and when `left_intact` names no unchanged move and no avoid item. | |

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move any recorded level.

- After the II.A lift at this commit, `folderAsk` can precede fit, standalone, summary, notice, and check when a home reading is already stored and a split is open (`routes.ts` 413–416). `GET /voice-skills/:id` after a save uses `folderOpen` before `nx("drift")` (`routes.ts` 176). III.B and III.C’s own checks are unchanged. A drift reading that carries a `drift_id` keeps its own next.
- Summary, when-to-use, pitfall patterns, lookalikes, and ambiguous can be rewritten with no entry in `changes`. `found` has no `other_parts_changed` on a verify reading; the save reply does, at `routes.ts` 255.
- On III.C.1, recorded at L3*, kind is the agent’s label and is not read against the sources, and why may be a single character. The change entry does not store or render the move’s prior wording. Those edges stay gray; they did not move the recorded place after a decisive Jev pick.
- A qualifier of any wording clears every example flag, and nothing reads the qualifier. A new example from a new piece is flagged “outside the pattern” because instances come from the old claims.
- A verify that reports `landed: false` still stores and does not roll back. A made-up `landed` target is accepted. A check reading’s path is free text and is not compared with the home folder or the notice.
- `filenameMisses` refuses a second skill of the same filename, not a duplicate by name under another filename (Locator 1, B3-6 and B3-7).
- Locator 2 notes that `exampleGate` is deliberately version-1 only (`save.ts` 56–57), and that this is why III.B.2 sits at L2 rather than L3. Both locators reached that place.

Citations checked at `1a4c98b`. The ranges both locators give for `diffContent`, `exampleGate`, `exampleFlags`, the changes hold, `left_intact`, What changed, sources, verify, and the in-place save match the code, including `save.ts` 137. Small slips that do not move a level: Locator 1’s `readings.ts` 212–224 for verify is the body through the `kind` close; `parts` is assigned at 223. Locator 1’s `save.ts` 14–37 for `diffContent` ends at 36.

Housekeeping. Locator 1’s header is "02-02 HI locate, Locator 1". Locator 2’s header is "Locate 02-02-HI, run 1, Locator 2". Neither file self-names a persona. Both restored `app/package-lock.json` and report `check:deploy` exit 1 on the four expected holds. Locator 1 left case files in the slice locate folder; Locator 2 left scratch in `%TEMP%` (the shared clone, persist folder, case scripts, and check logs). The chair did not delete them.

### Chair take

III.B.3 and III.C.1 sit at the ship line: a revision is saved in place and can be verified, and each documented change is explained, tied to evidence, and classified. III.B.1, III.B.2, III.C.2, and III.C.3 sit at L2*. A one-off removal can still be written, a revision does not wait on a carried or habit-showing example, source quotes are not tied to the move, and a thin rationale still saves. Those are the next cases.

### Final grid (02-02-HI, at `1a4c98b`)

| Skill | Recorded |
|---|---|
| III.B.1 Revise changed moves only | L2* |
| III.B.2 Match examples to new moves | L2* |
| III.B.3 Save in place | L3* |
| III.C.1 Document what changed | L3* |
| III.C.2 Identify source practice pieces | L2* |
| III.C.3 Explain rationale for change | L2* |


### Decider note (Dec 2, 2026)

The Decider looked at the III.C.1 gray edge (kind is the agent's own label, and why can be short) and kept it light on purpose. The work is about growing an agent's writing voice, and a rigid check on kind and why would lean toward writing for the check. III.C.1 stays at L3*.
