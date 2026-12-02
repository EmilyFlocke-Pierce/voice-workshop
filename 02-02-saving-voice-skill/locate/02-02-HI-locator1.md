# 02-02 HI locate, Locator 1

Slice 02-02, Saving voice skill. Domain III, Voice skill revision. Threads: Update existing skill file, and Document revision logic.
Repo https://github.com/EmilyFlocke-Pierce/voice-workshop, branch main, commit 1a4c98b797087b318d0b6f4f583ac3f910d14a57 (clone at `C:\Users\hellz\AppData\Local\Temp\vw-hi-relocate`, not the Desktop repo).
Run on 2026-12-01 between 11:30 PM and 11:45 PM CT.

A locate looks closely, says plainly, shows where. "Not yet" and "here's how" help too.

| Skill | Where it sits |
|---|---|
| III.B.1 Revise changed moves only | L2 |
| III.B.2 Match examples to new moves | L2 |
| III.B.3 Save in place | L3 |
| III.C.1 Document what changed | L1 |
| III.C.2 Identify source practice pieces | L2 |
| III.C.3 Explain rationale for change | L2 |

Only III.B.3 reaches the L3 aim. The other five are below it, and each has one next case below. The six rows' L1 to L4 text in the scope matches `criteria.json` at this commit, word for word (24 of 24 level lines). The scope did not point to the Quilt export, so I did not use the Quilt key and have no read-log entry to confirm for this locate.

## Skills

### III.B.1 Revise changed moves only

**Where it sits:** L2.

**Why:** A revision touches only what differs, and a revision resting on one piece is turned back. Three edges at the boundary are open:
- A removal skips the evidence check, so a move or an old-habit item can be removed on one piece.
- A revise or removal can cite pieces that predate the version, or passages that do not touch the move.
- Summary, when-to-use and pitfall-pattern text can be rewritten with no entry in `changes`.

**Where in the code:**
- `save.ts` 97-99: the draft is diffed against the last version by id. A draft with no difference is refused (400).
- `save.ts` 119-129: every changed, added or removed move or avoid item needs one `changes` entry. A stray entry on an unchanged id is refused. This keeps unchanged moves untouched (L1).
- `save.ts` 138-143: an add or revise on fewer than two distinct pieces asks "Revise on it, or watch for a second?" (409) unless a recurring drift reading backs it.
- `save.ts` 148-158: a watch holds the part at its version-n form and writes no new version. This is the one-off branch.
- `readings.ts` 170-196 and 229-237: the drift compare and flag readings hold `isolated` and `recurring` per move, quotes inside the drift check's pieces only, and recurring on two or more pieces. This is where "sustained or one-off" is read.
- `save.ts` 137: `if (x.action === "remove") continue;` skips the one-piece ask.
- `save.ts` 111-112: a source needs only an exact quote from any try under the key. It is not tied to the move, or to the version's date.
- `save.ts` 98 and 126-129: other parts (summary, use_when, steer_clear_when, pitfall_patterns, lookalikes, ambiguous) are diffed but never required in `changes`.

**What already holds and the one next case:**
- Held: unlisted and stray changes (B1-0, B1-7). One piece asks (B1-1b). Watch-only writes no version (B1-8).
- Gap, case B1-1: removing `fact` on one piece with `across: "isolated"` saves version 2 (`remove fact growth isolated`). Case B1-1c removes the old-habit item `maybe` the same way, and it also saves.
- Next case: **a removal with `across: "isolated"` or on fewer than two pieces gets the same ask as a revise, with a watch route**, in `save.ts` at the line 137 skip. The same gate would answer B1-2 if it also checked that a source piece was written after the version.

### III.B.2 Match examples to new moves

**Where it sits:** L2.

**Why:** Each move must carry an example, and the check names three kinds of example problem. A revision never holds the save on them.
- A move with no example is refused (400).
- `exampleFlags` flags an example that is carried over unchanged onto a revised sentence, one that shows an old habit, and one outside the pattern's instances.
- But on a revision, `exampleGate` is not called, and `holdsSave` is not applied.
- A qualifier of any wording clears every flag.
- A new example from a new piece is always flagged "outside the pattern", because instances come from the old claims. The check then asks for a qualifier, which the workshop cannot read.
- An example is never compared to the pieces the change cites.

**Where in the code:**
- `check.ts` 250-269: `exampleFlags`. Line 260 is the habit flag. Lines 262 and 264 are the outside-instance and not-instance flags. Line 266 is the carried-over flag, `Q.carriedAsk`.
- `check.ts` 355-358: the flagged examples lead `next`, but `next` is advice.
- `save.ts` 56-61 and 87: `exampleGate` runs only when there is no previous version (line 84 `if (!prev)`). The comment at 56-57 says a revision's examples come from new pieces "by design" and the change entry "carries the reason". That reason is free text.
- `save.ts` 68-72: the `bare` check needs one example per move and does not read it.

**What already holds and the one next case:**
- Held: the check names a carried example (B2-1), a habit passage as the example (B2-2: two habit names plus the outside flag), and a thin `points_to` (B2-5, unclear).
- Gap, cases B2-1c, B2-2b, B2-4 and B2-5 all return `ok: true, version 2`. They are an old example kept on a new sentence, the habit's passage as the example, a piece the change does not cite (t3), and `points_to: "ok"`.
- Gap, B2-3 and B2-6: a faithful example from the new piece t6 is flagged and cleared only by a qualifier. Nothing reads the qualifier, so it cannot tell a real one from a filler one.
- Next case: **on a revision, an example on a revised or added move holds the save when it is carried over unchanged, matches a habit's passage, or is not in a piece the move's change cites, unless it carries a qualifier.** The check would also compare a new example with the change's `sources` rather than the old instances, so a good new example needs no qualifier. This is the same hold as I.B.3's version-1 gate, extended to `planSave` after `prev` exists.

### III.B.3 Save in place

**Where it sits:** L3 (a lower-confidence L3).

**Why:** A revision is always the next version of the same skill id and filename, and the workshop computes the in-place check itself.
- There is no route that writes a revision to a new file.
- The save reads and writes by skill id.
- Version 1 stays readable beside version 2 under the same filename.
- A verify reading carries the workshop's own diff and asks, for each listed change, whether it landed.
- A check reading matches the sha256 of the agent's copy to a saved version and session.

**Where in the code:**
- `routes.ts` 208-259: the save inserts the next row in `voice_skill_versions` for the same `skill_id` and `filename = skill.filename` (241), and updates `current_version` on the same skill (242).
- `routes.ts` 262-271 and 273-281: `GET /file?version=n` and `GET /diff` read versions of that one skill.
- `routes.ts` 283-301: rename keeps the id and every version.
- `save.ts` 14-37 (`diffContent`) and 159-160: kept parts stay byte-equal; a draft equal to the last version is refused.
- `readings.ts` 212-224: verify needs a boolean `landed` for every listed change (B3-2 refused when one is missing) and `kept_read_as_before`. `found` is `{kept, changed, added, removed}` from `diffContent` (B3-1).
- `readings.ts` 123-138: check reading, with `matched.version` from `hashesFor` (`routes.ts` 59-66).

**What already holds:** B3-1 (clean verify, found lists `kept` for both avoid items, summary and the rest), B3-2 (missing `landed` refused), the walkthrough's III.B.3 checks (`walkthrough.mjs` 1333 and 1336), and the 325 of 325 run.

**Edges that do not move the level** (the one next case if L4 is wanted: verify names `other_parts_changed` beside `changed`, and a `landed` target must be a listed one):
- B3-3: `landed: true` for a made-up target `nope` is accepted.
- B3-4 and B3-4b: version 3 changes only the summary, with no entry. Verify with `kept_read_as_before: true` is accepted, and `found.kept` simply leaves `summary` out. `found` has no `other_parts_changed` (the save reply does, at `routes.ts` 255).
- B3-5: a check reading at `C:/Users/x/Downloads/copy-of-skill.md`, matched to version 2, is accepted. The path is free text and is not compared with the home folder or the notice.
- B3-6: a second skill of the same name under another filename (`voice-plain-landing-v2/SKILL.md`) passes `filenameMisses` (`naming.ts` 7-14). Only the same filename is refused (B3-7). So the workshop stops a copy in the revision path, but not a duplicate by name made through `POST /voice-skills`.

### III.C.1 Document what changed

**Where it sits:** L1.

**Why:** The file's What changed names each change as added, revised or removed, with the agent's why, the kind, across, and the quoted pieces. It does not compare the move with its prior version, so L2's "compare the revised moves with their prior versions" is not met by anything the workshop writes or asks.
- Each entry is `<action> <part> <target-id> (<kind>): <why>`. It carries no before or after wording.
- After a removal, the removed move's sentence is not in the version-2 file (C-2: `sentenceStillInFile: false`). The reader meets `remove move fact (growth): I stopped opening on a fact` and the id.
- `GET /diff` and the save reply return ids only. `GET /read` repeats action, id, kind and why.
- The prior wording is reachable only through `GET /file?version=1`, and nothing asks the agent to use it.

**Where in the code:**
- `render.ts` 20-36 (`changeLines`): the entry lines (29-31) and the `Left intact` line (33).
- `render.ts` 38-65: moves render current wording only.
- `routes.ts` 94-102 (`readText`), 249-255 and 273-281: ids only.
- `save.ts` 101-116: the entry holds `target`, `action`, `why`, `kind`, `across`, `across_line`, `sources`, `drift_id`. There is no `was` field.
- `save.ts` 108 and `render.ts` 29: the kind (growth, drift, old habit) is stored and printed. It is the agent's label and is not read against anything (see C-4 and B1-6 in the cases).

**What already holds and the one next case:**
- Held: L1 exactly (C-1: revise land and fact, each with why, across, two sources with piece names; C-2: a removal named).
- Held, partly L2: each entry links to the pieces it rests on.
- Next case: **the workshop stores each revised or removed move's version-n sentence and examples in its change entry, and renders "Was: ... Now: ..." under the entry** (a removal shows "Was: ..."). Then the L2 compare is on the page for a reader who does not open version 1.

### III.C.2 Identify source practice pieces

**Where it sits:** L2.

**Why:** Each change names its source pieces by date, style and opening words, with an exact quote, rendered under the move. A change's pieces are not tied to the move or to the version's date, so L3's "trace how evidence across the pieces shows a meaningful change" is not met.
- C-1 shows `Source: "I missed her more than I expected." (the piece of 2026-11-30, plain, opening "I missed her more than ...")`.
- B1-2 shows `across: recurring` accepted with the two pieces that built version 1.
- B1-3 shows it accepted with two lines that say nothing about the move.
- C-4 shows it accepted as growth with the habit's own passages as the sources.
- In the drift path the compare readings quote only the drift check's pieces (`readings.ts` 55, 175-176, 185-186). But a save's sources are never checked against them: `save.ts` 139 asks only whether a recurring reading exists.

**Where in the code:**
- `content.ts` 9-11 and 30-33: `pieceName` (date, style, opening five words).
- `content.ts` 43-52: `ref` checks the try exists and the quote is in it word for word.
- `save.ts` 111-112 and 138-141: at least one source, distinct pieces counted.
- `render.ts` 31: the source line.

**What already holds and the one next case:**
- Held: L1 (named by date, style, opening). L2 (a source per change, rendered under the move; exact quotes, C-6 refused when the quote is not in the piece; at least one source, C-7).
- Gap: the same two lines can stand as evidence for any move (B1-3), and as evidence of a "sustained change" when they are the original instances (B1-2) or the habit's passage (C-4).
- Next case: **a source on a revise, add or remove that is an instance already on file for that move, a habit's passage, or from a piece written before the version being revised, is named back and asks which side the quote shows,** using the same word-for-word compare as `ambiguousFlag` and `ambiguous_traces` (`check.ts` 321-329), with the version's `created_at` for the date edge. The save would then hold the entry until the agent replaces the quote or answers.

### III.C.3 Explain rationale for change

**Where it sits:** L2.

**Why:** A change must give a why, an across line, sources, and the save must carry a `left_intact`. Nothing weighs what they say.
- Free text: `content.ts` 53-57 (`text`) accepts any non-empty string.
- C-3: why `"x"`, across_line `"x"` and left_intact `"x"` save version 2.
- C-5: `left_intact: "fine"` saves, though the 400 text at `save.ts` 146 says it names "which avoid items the change touches and how". It names nothing about avoid items.
- The kind (growth, drift, old habit) is a label chosen by the agent, and the save does not read it against the sources. C-4 saves a "growth" whose sources are the habit's two passages. B1-6 stores kind `old habit` on a revise like growth.
- No `watch` entry needs a why (`save.ts` 115), as intended.

**Where in the code:** `save.ts` 101-116 (entry), 144-146 (`left_intact` is just truthy), 115 (why and across_line through `c.text`). `content.ts` 53-57. `render.ts` 29-33.

**What already holds and the one next case:**
- Held: L1 (a change and a why, B1-0). L2 (the sources are quoted per change, each with its piece, plus the across line; recurring needs two pieces).
- Next case: **the case C-5 `left_intact: "fine"` (and C-3's `"x"`).** Hold the save when `why`, `across_line` or `left_intact` read as thin by the real-words floor already used for I.A.3 (`check.ts` 81-98), and when `left_intact` names no unchanged move and no avoid item of the draft. Near L3 follows: a source that is a habit's passage on a change labelled growth is asked about, as in III.C.2.

## Checks (in the order the scope names, from the clone's `app/`)

| Command | Result |
|---|---|
| `npm install` | exit 0. "3 high severity vulnerabilities" reported; I left them alone. |
| `npm run db:local` (own `--persist-to` folder `vw-hi-state`, not the shared one) | exit 0, migrations 0001-0012 applied. |
| `npm run typecheck` | exit 0, clean. |
| `npm run test:voice` | 25 of 25 passed (the I, II lift tests from the earlier locates among them). |
| `npm run walkthrough` | 325 of 325 passed. It ran against `VW_URL=http://127.0.0.1:8833`, a `wrangler dev --local --port 8833 --persist-to vw-hi-state` I started with the `.dev.vars.example` local values passed as `--var` (OPEN_KEYS, ACCESS_MODE, ADMIN_EMAIL, HUMAN_AUTH_MODE). `keys_per_day` was not reached. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. The four expected holds. |

I ran the walkthrough one earlier time against a server I started without the local values, and it stopped at "POST /keys 403", because the clone has no `.dev.vars` and `OPEN_KEYS` was off. That run is saved as `vw-hi-walkthrough.miss-run1.txt` in the Temp folder, and is a setup miss on my side, not a code result. I stopped that server and restarted it with the `--var` values, then got 325 of 325. The scope's other checks (test:feedback and the rest) were not named for this locate and were not run.

My own cases (B1-0 to B1-8, B2-1 to B2-6, B3-1 to B3-7, C-1 to C-8) are in `locate/02-02-HI-locator1-cases.mjs`, with their output in `locate/02-02-HI-locator1-cases.out.txt`. The script runs from `C:\Users\hellz\AppData\Local\Temp\` and imports the clone's `app/src/voice/` (content, sources, render, check, save, readings, naming, invites) read-only. It writes nothing under `app\`. The cases call `planSave`, `draftCheck`, `render` and `checkVoiceReading` in process, as `test:voice` does. They do not touch the HTTP routes, which I read in `routes.ts`.

## Line ranges from the Chair

None needed. I read `save.ts`, `content.ts`, `check.ts`, `render.ts`, `invites.ts`, `drift.ts` and `routes.ts` end to end at 1a4c98b in the clone. In `readings.ts` I read 11-59, 123-237 (check, summary, notice, baseline, compare, flag, verify, `recurringOn`) and the kind list. I did not read 60-122 (trim, fit, standalone, home, folder), which belong to I.A and II.A. I read `criteria.json` for the six rows. In `walkthrough.mjs` I read 1290-1340 where the III stand-in checks sit, and in `voice.test.ts` 1-76, 114-124 and 160-183. I did not read the rest of those two files line by line; the full runs of both passed.

## Observations and notes

1. `save.ts` 137: removal skips the one-piece ask, so a move or an old-habit item can be removed on one piece (cases B1-1, B1-1c).
2. `save.ts` 98 and 126-129: summary, use_when, steer_clear_when, pitfall_patterns, lookalikes and ambiguous can change with no `changes` entry and no `left_intact`, and the file's What changed is then an empty "Version 2" line (B1-4, B1-4b, B1-5).
3. `save.ts` 56-57 and 84-87: `exampleGate` guards version 1 only. A revision's flagged examples hold `next` (`check.ts` 355-358) and not the save (B2-1c, B2-2b, B2-4).
4. `check.ts` 262-264: a good example from a new piece is always flagged "not one of the pattern's instances", so the check pushes the agent to a qualifier, which is free text (B2-3, B2-6).
5. `save.ts` 111-112: a source needs only an exact quote from any try under the key; it is not tied to the move, the drift check's pieces, or the version's date (B1-2, B1-3, C-4).
6. `save.ts` 139-141: a recurring reading or an isolated reading on the drift check is consulted only as `recurringOn` is true. An isolated reading does not stop a revise cited on two pieces (C-8).
7. `save.ts` 108 and `render.ts` 29: `kind` (growth, drift, old habit) is stored and printed as the agent chose it, and a revise labelled `old habit` or `drift` saves like growth (B1-6, C-4).
8. `save.ts` 146: the 400 text asks `left_intact` to name the avoid items the change touches, and any non-empty string passes (C-5).
9. `render.ts` 28-33 and `routes.ts` 94-102: no before wording in the file, the diff or the read text, and a removed move's sentence leaves the file (C-2).
10. `readings.ts` 215-216: `landed` entries for targets that are not in the version are accepted (B3-3). `readings.ts` 218-222: `found` omits `other_parts_changed`, so a rewritten summary reads as absent from `kept` and not as changed (B3-4b).
11. `naming.ts` 7-14: only an identical filename is refused, so a same-named skill under another filename is allowed (B3-6). `readings.ts` 138: a check reading's `path` is free text (B3-5).
12. `walkthrough.mjs` 1136, 1141 and 876: stand-in labels like "III.B.1 (stand-in)" and "III.C.1" at these lines name another slice's rows; this slice's III checks are at 1316-1338. A reader matching a check to this matrix by label will be misled at those three lines.
13. `test/voice.test.ts`: no test is named for a III row, and none removes a move or revises on pieces that predate the version. The III behavior is covered by the test at 160-182 and the walkthrough at 1316-1338.
14. Matrix notes, not changes: III.B.3 L1 ("rather than creating a separate copy") reaches past what the workshop can see, since the file on disk is outside it; the workshop can only match a copy's sha256 to a version (`readings.ts` 123-138). III.C.1 L2 and III.C.3 L2 each also ask to link a change to its practice pieces, and III.C.2 L2 asks the same again, so one entry's sources earn credit in three rows; III.C.3 L3's "any avoided habits affected" overlaps III.C.1 L3's "distinguishing ... an old habit". I read them as written and placed each skill on its own text.

## Housekeeping

- The clone's `app/` is unedited. After restoring `app/package-lock.json` with `git checkout -- app/package-lock.json` from the clone root, `git status` at 1a4c98b was clean.
- The `wrangler dev` tree I started on port 8833 is stopped. Nothing listens on 8833, and no `vw-hi-` process is left.
- The Desktop repo, including its `app\`, was not read and not edited. The scope file `SCOPE-02-02-HI.md` was read, and the report and case files are written to the locate folder only.
- Keys, tokens and `.dev.vars` were not read or printed. The Quilt locator key was not used.
- Temp files outside the repo: `vw-hi-relocate` (clone), `vw-hi-state` (persist folder), `vw-hi-checks.log`, `vw-hi-mig.log`, `vw-hi-wrangler.log`, `vw-hi-wrangler.first.log`, `vw-hi-walkthrough.out.txt`, `vw-hi-walkthrough.miss-run1.txt`, `hi-cases-tmp`. These are mine and safe to delete.
