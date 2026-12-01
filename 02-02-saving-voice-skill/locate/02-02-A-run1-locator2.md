# Locate 02-02-A, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain I (Voice skill authoring), thread "Make the skill usable"
- **Commit under review:** `35d3699`
- **HEAD:** `08d500f` (main). Every file in the read list is identical at `35d3699`, `08d500f`, and the working tree (`git diff --quiet` on each). `35d3699..08d500f` touches only `01-01 QUIRKS.md`, `LOCATE.md`, `README.md`, and `quilt-source.json`.
- **Date:** Nov 30, 2026
- **Locator:** Locator 2
- **Skills:** I.A.1 Keep the skill short, I.A.2 State when to use it, I.A.3 Check standalone usability. Codes, labels, and level sentences were checked against `02-02-saving-voice-skill/criteria.json` at `35d3699` and match the brief word for word.

## Checks (from app\, in order)

| Check | Result |
|---|---|
| `npm install` | pass: 0 vulnerabilities |
| `npm run db:local` | pass: "No migrations to apply!" |
| `npm run typecheck` | pass |
| `npm run test:feedback` | pass: 19/19 |
| `npm run test:prompts` | pass: 8/8 |
| `npm run test:split` | pass: 6/6 |
| `npm run test:terms` | pass: 6/6 |
| `npm run test:styles` | pass: 10/10 |
| `npm run test:lookback` | pass: 32/32 |
| `npm run test:layers` | pass: 8/8 |
| `npm run test:stacks` | pass: 14/14 |
| `npm run test:voice` | pass: 12/12 |
| `npm run walkthrough` | pass: 300 of 300. `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with 4 deploy HOLDs. Not a test failure; all four are items outside this slice: `TERMS_VERSION` placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` still a STUB, and a local-only D1 `database_id`. |

After the checks I ran `git checkout -- app/package-lock.json` from the repo root, which restored a lockfile the checks had modified. `git status` then showed no tracked changes. The walkthrough starts and stops its own `wrangler dev`. After the checks, the only node processes left were the editor's own helpers, started at 13:16 before this run. I started no workerd, wrangler, or esbuild process that is still running.

## Own cases

I ran these from a throwaway `%TEMP%\l2v-cases.mts` (since deleted). It imports `src/voice/content.ts`, `sources.ts`, `render.ts`, `check.ts`, `save.ts`, `readings.ts`, and `drift.ts` from the working tree, which is byte-identical to `35d3699`, through Node 25 type stripping. The fixture is a copy of `test/voice.test.ts` lines 20-74: six tries, two taste claims (`cl` short landing, `cf` plain fact first), two default claims (`ct` There is, `cm` Maybe), and the test's `BODY` draft.

| # | Case | Result |
|---|---|---|
| E1 | render `BODY` v1 as md | 255 words. Parts in order: version line, summary, When to use it (work + cue), When to steer clear (work + why), Moves (sentence, id, example with piece name and points_to), Steer away from (habit, said, pitfall, shows as, steer), pitfall pattern, What changed. |
| E2 | `steer` repeats `as_pitfall` exactly | `length.repeated: [{"the reader waits.", 2}]`. Caught. |
| E3 | the summary restates both moves in new words, and `steer` restates the pitfall in new words | `repeated: []`, and no move overlaps. Not caught. |
| E4 | two moves with different claims, sentences sharing most stems | each move gets an overlap: "These two may say the same thing." Caught. |
| E5 | saved v8 (7 revisions, 2 changes each with 2 sources), then the v9 draft check | **the file is 1452 words (8420 chars), but the check counts 253**, because `routes.ts` 193 renders `[next]` without the history. `next` is "Save the draft...", with no trim ask. |
| E6 | v2 drops `use_when` and `steer_clear_when`, `changes: []` | `planSave` saves v2 with 0 changes and no ask. Only `other_parts_changed` in the reply names the dropped parts. |
| E7 | a draft over 600 words that is also missing `use_when` | `next` is the trim ask, which comes before "Write the missing parts" (`check.ts` 97-98). |
| F1 | fit: yes, moves `fact`, `land`, pitfall `there`, why | stored. |
| F2 | fit: no, no moves, pitfall `maybe`, why | stored. |
| F3 | fit: partly, no moves | refused: "moves_that_fit names the saved moves...". |
| F4 | fit: yes, no pitfalls, on a skill that has avoid items | refused: "pitfalls_in_play names...". |
| F5 | fit: yes on assignment "toasts", the file's own `steer_clear_when` work, with why "x" | stored, `found: {}`. Nothing sets the assignment beside the file's steer-clear list. |
| F6 | file saved with no `use_when` or `steer_clear_when` | renders "- (not written yet)" under both headings. |
| G1 | `standalone` block on `BODY` | all four parts "present". |
| G2 | `use_when [{work: "stuff", cue: "x"}]`, `steer_clear_when [{work: "other", why: "y"}]` | all four parts "present". |
| G3 | move sentence "I land it the way P1 does, as in my taste claim from the look back.", and steer "Do the stitch instead, as at the knot." | every part "present", `summary.shorthand: []`, move shape `[]`, `next`: save. |
| G3b | the same words in the summary | `["piece label (P1, P2, ...)", "taste claim"]`. Caught there. |
| G4 | standalone reading on a new try t9 that opens "There is a fence down..." and has "Maybe the wind did it.", claiming `habits_steered: [there, maybe]`, `moves_used: [fact, land]`, `no_gaps` | stored, `found: {}`. On the same piece, `driftView` marks `{kind: habit, id: there, found: "There is", how: exact}`. |
| G5 | standalone with gaps `[{Moves, how short, a count}]` | stored with the gap. |
| G6 | standalone on t1, written before the save | refused: "try t1 was written before version 1 was saved...". |

---

## I.A.1 Keep the skill short

- **Level:** 2
- **Why:** The parts the row names are kept and checked. Each move needs an example, and the file renders when to use it, when to steer clear, and what to steer away from (E1). Exact repeats and overlapping moves are named (E2, E4), and a `trim` reading weighs cut against kept with what a reader needs. But on a revised skill the check measures a file that does not exist. The draft check counts the body without the "What changed" history that `render` puts into the saved file (`routes.ts` 193 renders `[next]`; `render.ts` 63 and 20-36 write every version's changes and sources). A v8 file of 1452 words reads as 253 and is never asked to trim (E5). PLAN.md 249 names exactly this risk ("change notes add up"). L3 needs the length check to weigh the file the reader opens, history included, so it can prioritize what a reader needs against what can go.
- **Evidence:** `check.ts` 10 (`TRIM_FROM_WORDS`), 86-90 (`agentSentences`: exact lowercase repeats only), 55 (`shareMost` move overlap), 97 (trim ask). `routes.ts` 178 and 223 (`skill_chars` on the full render), 193 (the check renders `[next]` only). `render.ts` 20-36 and 63. `readings.ts` 57-61 (`trim`: cut and kept, each non-empty). Walkthrough "I.A.1 (stand-in) (i)" (`walkthrough.mjs` 1253-1254) posts a trim reading only and never measures a revised file. test:voice "sentence shape, overlap, shorthand, length, and the trim invitation" passes an artificial `words` number. Own cases E1-E7.
- **Lift case:** a skill saved through v8, with two changes per version each with two sources (a 1452-word md file), then a v9 draft identical in body. `GET /voice-skills/:id/draft/check` should report the word count of the file v9 will save (history included) and give the trim ask, while a 255-word v1 should still go straight to save.
- **Already does well:** it keeps moves, examples, the use conditions, and the avoid list as structured parts that cannot drop their examples (`save.ts` 44-46). It catches exact repeats and overlapping moves. And the trim reading makes the agent name what a reader needs for each part it keeps.

## I.A.2 State when to use it

- **Level:** 3
- **Why:** The file states when to use the voice (`use_when`: work plus cue) and when to steer clear (`steer_clear_when`: work plus why), under their own headings (E1, `render.ts` 44-45). The `fit` reading sets a new assignment against the version's own move ids and avoid ids, requires the pitfalls in play whenever the skill has any, requires the moves that fit unless the verdict is "no", and asks why. It holds the boundary on both sides: F1 and F2 store, while F3 and F4 refuse. L4 would need a decision principle drawn from the moves' effects and the pitfalls that carries into unfamiliar work and is revised when the voice changes. Today `use_when` and `steer_clear_when` are free text that is not tied to move or avoid ids, and fit readings never feed back into the file. Gray: a "yes" on the file's own steer-clear work with why "x" is stored without a word (F5).
- **Evidence:** `content.ts` 19-20 and 72-79 (`work`/`cue`, `work`/`why` required per entry). `render.ts` 44-45. `readings.ts` 62-71 (`fit` guards). `invites.ts` 10 and 40 (`FIT_Q`; "GET /prompt draws an assignment"). `routes.ts` 234 (the fit invitation after the first save). Walkthrough "I.A.2 (stand-in) (j)" (`walkthrough.mjs` 1256-1259): one yes, one no, one bad id refused. Own cases F1-F6.

## I.A.3 Check standalone usability

- **Level:** 2
- **Why:** The L1 and L2 shape is there:
  - The draft check names each standalone part as present, missing, or "a move has no example" (`check.ts` 46-51).
  - The `standalone` reading has the agent write a fresh try from the file alone (an older piece is refused, G6) and list gaps part by part, with what was unclear and what would make it clear (G5).

  But the diagnosis of the file stops at presence. A `use_when` of "stuff / x" reads as present (G2). Workshop shorthand that a reader outside Voice Workshop cannot follow ("P1", "taste claim", "look back", "stitch", "knot") passes every check when it sits in a move sentence or a steer line, and the check says save (G3). `shorthandIn` is run on the summary only (`check.ts` 83; G3b), the scope II.C.2 gave it. A standalone reading that claims a habit was steered clear of is also stored when the piece opens with that habit's exact words, even though `driftView` marks it on the same piece (G4). L3 needs the check to say which parts of the file would leave a cold reader guessing, beyond whether each part exists.
- **Evidence:** `check.ts` 46-51 (presence only), 83-84 (shorthand and habit wording in the summary only). `shorthand.ts` 1-16 ("The check flags them in the summary that opens the file"). `readings.ts` 72-86 (`standalone`: `found` stays `{}`, and moves_used and habits_steered are checked for id existence only). `drift.ts` / `match.ts` (the matcher that marks the habit in G4). `routes.ts` 234. Walkthrough "I.A.3 (stand-in)" (`walkthrough.mjs` 1225) and "(k)" (1261-1263). QUIRKS.md 10 (the same agent writes the standalone piece; the cold-agent run waits for the trial). PLAN.md 203 and 228. Own cases G1-G6.
- **Lift case:** a draft whose move sentence is "I land it the way P1 does, as in my taste claim from the look back." and whose steer line is "Do the stitch instead, as at the knot." `GET /voice-skills/:id/draft/check` should name that move and that avoid item as holding workshop words a reader of the file alone would not know, with the words found. The same draft with plain sentences should come back clean.
- **Already does well:** every quote in the file is checked word for word and carries a piece name a reader can follow (date, style, opening words; `content.ts` 30-33). The standalone reading is anchored to a piece written after the save. Gaps are named by part, with what is unclear and what would make it clear.

---

## Matrix gaps for FLAGS.md

- No test or walkthrough check measures the word count of a revised skill's saved file, so the gap between the check's count and the file's (E5: 253 versus 1452) passes every check.
- No case checks workshop shorthand outside the summary (moves, steer lines, use_when cues), which I.A.3's "using only the file" turns on.
- No case puts a standalone reading's `habits_steered` beside the piece it names, so a claim the piece contradicts (G4) is never exercised.
- No case saves a revision that drops `use_when` or `steer_clear_when` (E6).
- No case posts a `fit` reading whose assignment is one of the file's own `steer_clear_when` works (F5).

## Quirks

- Repeat detection is exact sentence matching, so a summary or steer line that restates a move or pitfall in new words is not named (E3).
- The trim ask comes before "Write the missing parts", so an over-long draft that is missing its use conditions is first asked what can go (E7).
- A revision can drop `use_when` and `steer_clear_when` with no change entry and no `left_intact`. Only `other_parts_changed` in the save reply names it (E6).
- Version 1 saves with no `use_when` or `steer_clear_when`, and the file then shows "(not written yet)" under both headings (F6).
- The standalone `present` / `missing` labels cannot say "unclear", though I.A.3 L1 asks to note missing or unclear elements (G2).
- Move and avoid ids such as `[land]` and `[there]` print in the file a reader opens; they are internal handles that a standalone reader does not need.
- The `trim` reading's `cut[].part` and `kept[].part` are free text, not tied to a part or id in the file.
- `fit` and `standalone` readings store `found: {}`; nothing the workshop compares is recorded beside them.