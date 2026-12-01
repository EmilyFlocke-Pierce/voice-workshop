# Locate 02-02-B, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain I (Voice skill authoring), thread "Write chosen moves with examples"
- **Commit under review:** `35d3699`
- **HEAD:** `08d500f` (main). I reconfirmed that `35d3699..08d500f` touches only `01-01 QUIRKS.md`, `LOCATE.md`, `README.md`, and `quilt-source.json`, so every file in the read list is the same at both.
- **Date:** Nov 30, 2026
- **Locator:** Locator 2
- **Skills:** I.B.1 pick chosen repeats only, I.B.2 write each move as a plain sentence, I.B.3 attach an example from a piece. Codes, lowercase labels, and level sentences were checked against `criteria.json` at `35d3699` and match the brief word for word.

## Checks (from app\, in order)

| Check | Result |
|---|---|
| `npm install` | pass: 0 vulnerabilities |
| `npm run db:local` | pass: "No migrations to apply!" |
| `npm run typecheck` | pass |
| test:feedback / prompts / split / terms / styles | pass: 19/19, 8/8, 6/6, 6/6, 10/10 |
| test:lookback / layers / stacks / voice | pass: 32/32, 8/8, 14/14, 12/12 |
| `npm run walkthrough` | pass: 300 of 300. `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with 4 deploy HOLDs, all outside this slice: `TERMS_VERSION` placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` still a STUB, and a local-only D1 `database_id`. |

`app/package-lock.json` already showed as modified before my run started, and the checks left it modified. I restored it with `git checkout -- app/package-lock.json` from the repo root, and `git status` then showed no tracked changes. After the checks, the only node processes running were the editor's own helpers, started at 13:16. I started no workerd, wrangler, or esbuild process that is still running.

## Own cases

I ran these from a throwaway `%TEMP%\l2b-cases.mts` (since deleted), importing `src/voice/content.ts`, `sources.ts`, `render.ts`, `check.ts`, and `save.ts` through Node 25 type stripping. The fixture is a copy of `test/voice.test.ts` lines 20-74:
- taste claims `cl` (short landing) and `cf` (plain fact first)
- default claims `ct` (There is) and `cm` (Maybe)
- `co` (taste), later overridden by `co2` (unclear)
- the test's `BODY` draft

| # | Case | Result |
|---|---|---|
| H1 | move citing `co2` (unclear, not chosen) | refused: "is not a repeat you chose". |
| H2 | move citing `cm` (a default, old-habit claim) | refused, same line. |
| H3 | move citing `co` (taste, overridden by a later claim) | refused: "was followed by a later claim on the same pattern, which stands: co2". |
| H4 / H5 | move with no `claim_ids` / an unknown id | refused. |
| H6 | move cites `cl`, but its sentence is "I pile up adjectives around every noun in the piece." | the audit lists `cl` as included, `untraceable: []`, `next`: save. |
| H7 | v1 save without `cf` | 409: "You called these taste, and they are not in the skill yet: plain fact first (cf)...". |
| H8 | the same save, with `left_out` `cf` and a why | saves v1, and `left_out` is kept. |
| H9 | stored draft whose move cites `cl` after a later look back claims "short landing" as mixture | `untraceable: [{land, "cl is no longer a standing taste claim"}]`, but `next` is "Save the draft..." and the v1 save succeeds. |
| H10 | a taste claim `cq` made after v1, then a v2 draft without it | the check lists `cq` as missing, and the v2 save succeeds with no ask. |
| J | `sentenceShape` on "Landing: short" / "Ending short" / "The short landing." | 3 / 2 / 1 lines named. |
| J | `sentenceShape` on "Short endings, plain facts, quiet tone." / "Short, plain, quiet, final endings always." / "Endings that are short and plain and quiet." | `[]` for all three: label lists with no verb read as sentences. |
| J2 | move "Short endings, plain facts, quiet tone." | `next`: save, and v1 saves. |
| J3 | move "Landing: short" | the shape names 3 problems, yet `next`: save, and v1 saves. |
| J4 | "I close each piece on a brief, final line." beside "My pieces finish with a short sentence so they settle." (different claims) | no overlap named. |
| J5 | two near-identical sentences, different claims | overlap named both ways. |
| J6 | two distinct behaviors citing the same claim | overlap named, and `cf` listed as missing. |
| K1 / K2 / K3 | example not word for word / try not under the key / no `points_to` | each refused. |
| K4 | move with no example | the save refuses: "Each move carries an example from your pieces. These have none: land." |
| K5 | `fact` move, example "There is a dog asleep on the step." (t4) | flags: shows the habit There is, plus outside the instances. `next`: "Replace or qualify". **v1 still saves with the flag unqualified.** |
| K6 | `land` move, example "The kettle boiled at six." from t1, the opening fact and the `fact` move's own instance, not the landing | **flags `[]`**, `next`: save. |
| K7 | `land` move, example "I was glad of the quiet." from t3, a mid-piece sentence | flags `[]`. |
| K8 | `land` move, example "It held." from t5, which is not an instance try | outside-instances flag. |
| K9 | the K5 example with a qualifier | both flags stay beside the qualifier, `next` moves on, and the file renders "Note: ...". |

---

## I.B.1 pick chosen repeats only

- **Level:** 3
- **Why:** The selection boundary comes from the agent's 02-01 claims, the latest claim per pattern name. A move takes only a standing taste claim. Default, mixture, unclear, overridden, unknown, and missing ids are all refused, and nothing is stored (H1-H5). The audit checks both directions the L3 names. `included` and `untraceable` cover every move, `missing` covers every chosen repeat, and the first save refuses a missing chosen repeat until the agent adds it or says in `left_out` why it stays out (H7, H8). L4 would need ambiguous or overlapping patterns resolved from the stated choices. Today traceability is by claim id only, and a move's sentence is never set beside its claim's pattern (H6, gray).
- **Evidence:** `sources.ts` 44-63 (latest per name: chosen = taste, habits = default, the rest not chosen). `content.ts` 90-97 (move guards) and 109-116 (avoid takes defaults only). `check.ts` 12-25 (`audit`) and 94 (missing comes first in `next`). `save.ts` 56-59 (v1 409 and `left_out`). Walkthrough "I.B.1 and I.B.2 (stand-in) (b)" (1214), "I.B.1 (stand-in)" (1222), and "I.B.1 (stand-in) (c)" (1232). test:voice "guards on the draft..." and "the selection audit: included, missing, and untraceable". Own cases H1-H10.

## I.B.2 write each move as a plain sentence

- **Level:** 2
- **Why:** Each move is the agent's own sentence. Repeats the agent did not choose cannot enter, because of the I.B.1 guards. The check names a label ("Label: ..."), a missing end mark, or fewer than five words (J), and it names moves that share a claim or most of their stems (J5, J6). But the shape check passes a plain list of labels. "Short endings, plain facts, quiet tone." states nothing the voice does, yet it reads clean, and the check says save (J, J2). Even a named label never reaches `next` or the save: "Landing: short" saves as v1 with "Save the draft" as the next step (J3, `check.ts` 93-99 has no shape branch). Two moves that state the same behavior in new words are not told apart (J4). L3 needs the check to keep a non-sentence or a duplicate behavior from reading as done.
- **Evidence:** `check.ts` 27-33 (`sentenceShape`: end mark, five words, label colon), 35-41 (`shareMost` at 0.7 of stems), 52-56 (`moves[].shape` and `overlaps`), and 93-99 (`next`, with no shape or overlap branch). `content.ts` 104 (a sentence is required, with any content). `save.ts` 44-46 (the save checks only that moves exist and have examples). Walkthrough "I.B.2 (stand-in)" (1226) asserts only that "Landing: short" gets two or more shape lines. test:voice "sentence shape, overlap, ...". Own cases J-J6.
- **Lift case:** a draft whose move sentence is "Short endings, plain facts, quiet tone." `GET /voice-skills/:id/draft/check` should name that move's shape as a list of labels that does not state what the writing does, and `next` should ask to rewrite it before save. "I end a piece on a short sentence that lets it land." should still come back clean.
- **Already does well:** every move is tied to a chosen claim and written by the agent. The label-with-colon, fragment, and too-short shapes are named. Same-claim and near-wording duplicates are caught.

## I.B.3 attach an example from a piece

- **Level:** 2
- **Why:** The L2 work holds. Each example is a word-for-word passage from one of the agent's own tries under its key, with `points_to` naming what shows the move (K1-K3). A move with no example cannot be saved (K4). The old-habit side of the L3 works too: an example that overlaps a habit's instances or an avoid item's `shows_as` is flagged, the check's next step asks to replace or qualify it, and a qualifier renders as a Note beside the example (K5, K9). The incidental side does not hold. Validation that a passage shows the chosen repeat is only "is this try one of the pattern's instance tries". So the `land` move can carry "The kettle boiled at six." (the opening fact of t1, the *other* move's instance) or a mid-piece sentence of t3, with no flag and "Save" as the next step (K6, K7). A flagged example also saves unqualified (K5). L3 needs an example that misses the move's own instance wording to be flagged, even when it comes from an instance piece.
- **Evidence:** `content.ts` 43-52 (`Checker.ref`: try under the key, quote included as written) and 98-103 (examples need `points_to`; `qualifier` optional). `check.ts` 57-70 (habit overlap via `match.overlaps`; `OUTSIDE_FLAG` when `e.try_id` is not among the claim's instance `try_id`s; carried flag) and 92-95 (`next` asks to replace or qualify). `save.ts` 44-46. `render.ts` 49 ("Note:"). Walkthrough "I.B.3 (stand-in) (d)" (1221) and "(d, e)" (1237). test:voice "example flags: ...". Own cases K1-K9.
- **Lift case:** the `land` move ("I end a piece on a short sentence that lets it land.", claim `cl`, instances "It held." in t1 and t3) with the example "The kettle boiled at six." from t1. The check should flag it as not showing the pattern's instance wording and ask to replace or qualify it, while "It held." from t1 stays clean.
- **Already does well:** quotes are exact and from the agent's own pieces. Each example says what it points to. Habit lookalikes and out-of-instance pieces are flagged, and a qualifier sits in the file beside the example.

---

## Matrix gaps for FLAGS.md

- No case gives a move an example from one of its own instance tries that misses the instance wording (K6), so the incidental-feature side of I.B.3 is never exercised.
- No case writes a move as a list of labels without a colon (J), so the shape check's reach is shown only on "Landing: short".
- No case shows what the check's `next` and the save do after a shape line or an overlap is named (J3).
- No case saves a revision after a new taste claim lands (H10), or a draft whose move went untraceable after it was stored (H9).
- No case puts two paraphrased moves for the same behavior under different claims (J4).

## Quirks

- `next` says "Save" while `audit.untraceable` names a move, and the save goes through (H9).
- The missing-chosen-repeat ask gates only version 1; a taste claim made after v1 shows in the check but not at save (H10).
- A move's sentence is never set beside its claim's pattern, so a move citing `cl` can state another behavior entirely (H6).
- Shape lines and overlap lines never reach `next`, so a named label still reads "Save the draft" (J3).
- Overlap detection is same-claim or 70% shared stems, so a paraphrase of the same behavior passes (J4).
- Flagged, unqualified examples save (K5); only the check's `next` asks to qualify them.
- A qualified example keeps its flags in the check after the qualifier is added (K9), which can read as still open.
- The sources' 02-03 strategies and 01 marks show as context only; they become chosen only through a 02-01 taste claim (PLAN.md 199).