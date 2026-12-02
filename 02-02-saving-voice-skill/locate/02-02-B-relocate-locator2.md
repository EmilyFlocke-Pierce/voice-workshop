# Locate 02-02-B, relocate, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain I (Voice skill authoring). Thread "Name the chosen moves" — skills in scope: I.B.2 write each move as a plain sentence, I.B.3 attach an example from a piece. I.B.1 and every other row are out of scope.
- **Commit under review:** `4f0cca486023a2bc03e4dc8dc94dba6e596238ae` (`4f0cca4`, HEAD of `main`). Parent of this lift is `c20e387`. Code and checks were read from a clone of https://github.com/EmilyFlocke-Pierce/voice-workshop at this commit (`%TEMP%\vw-b-reloc`), not from the Desktop copy of the repo.
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** I.B.2 write each move as a plain sentence, I.B.3 attach an example from a piece. Codes, labels, and level sentences checked against the clone's `criteria.json` and the scope brief; they match word for word. The I.B.2 and I.B.3 level sentences are unchanged since run 1 at `35d3699`.
- **Earlier locates:** I.B run 1 at `35d3699` (files still the same at then-HEAD `08d500f`). I called I.B.1 L3, I.B.2 L2, I.B.3 L2. Locator 1 called I.B.1 L3, I.B.2 L3, I.B.3 L2.

| Skill | Where it sits | Since run 1 |
|---|---|---|
| I.B.2 write each move as a plain sentence | L3 | was L2 |
| I.B.3 attach an example from a piece | L3 | was L2 |

## Own cases

Run from `%TEMP%\l2br-cases.mjs` and a short follow-up `%TEMP%\l2br-more.mjs` (output in `%TEMP%\l2br-cases.utf8.txt` and `%TEMP%\l2br-more.out.txt`). The scripts import `content.ts`, `sources.ts`, `check.ts`, and `save.ts` from the clone's `app\` through Node 25 type stripping, and they edit nothing. The fixture follows `test/voice.test.ts` and the run-1 land / fact / there / maybe body. Scratch stayed in `%TEMP%`.

### I.B.2 run-1 lift cases, retested

| # | Case | Now |
|---|---|---|
| J2 | move sentence "Short endings, plain facts, quiet tone." | **holds.** Shape names it as a list of labels that does not state what the writing does. `next` is `shapeAsk` ("Rewrite each one before you save"). v1 save is 409 with the same ask; nothing is stored. |
| J-clean | "I end a piece on a short sentence that lets it land." (the BODY land sentence) | still clean. `next` says save, and v1 saves. |
| J3 | move sentence "Landing: short" | **holds.** Three shape lines: it does not end as a sentence; it holds fewer than five words; it reads as a label ("Label: ..."). `next` is `shapeAsk`. v1 save is 409; nothing is stored. |
| J5 | two near-identical sentences, different claims | **holds.** Overlap is named. `next` is `overlapAsk`. v1 save is 409. |
| J6 | two distinct behaviors citing the same claim | **holds.** Overlap is named (and `cf` is listed as missing when the second move took that claim). `next` and the save hold. |

### I.B.2 new edges near the lifted code

| # | Case | Result |
|---|---|---|
| J4 | "I close each piece on a brief, final line." beside "My pieces finish with a short sentence so they settle." (different claims) | still no overlap, `next` says save, and v1 saves. `shareMost` only fires at 0.7 stem overlap; paraphrase under a different claim is not a pair. |
| fragment | "Short sentences at the very end." | still `sentenceShape` `[]`. It ends as a sentence, has five or more words, is not a label list, and is not thin, so the new flags do not catch a noun phrase with no verb. |
| lists that slipped in run 1 | "Endings that are short and plain and quiet." / "Short, plain, quiet, final endings always." | **now named** as lists of labels. The `and`-split and the comma split both fire. |
| thin | "I do stuff and things." / a placeholder line with five or more words and almost no real words | named by `thinShapeFlag`. `next` asks to rewrite, and v1 save is 409. |
| kept, thin why | `moves_kept` with a why under four real words | refused 400: `"why" says in your words why … stands as written (4 or more real words).` |
| kept, good why | a label-list move sent with a clear why | v1 saves. The later check marks the move `kept` and `next` says save. |
| kept, then edited | the kept move's sentence changes | `kept` is false; the new sentence is asked again. |
| kept, claims change | the kept move's `claim_ids` change | `kept` is false. In this fixture `next` became the missing-chosen ask, because the retargeted claims left a chosen repeat out of the draft. |
| lookalike + label | a label-list move on a draft that also has an unanswered lookalike (fact example qualified so the flag does not take `next`) | `next` is the lookalike ask ("These two share wording in try t2…"), because lookalike candidates come before `moveAskLine`. The v1 save is still 409 on the shape. `next` and the save-gate disagree. |

### I.B.3 run-1 lift cases, retested

| # | Case | Now |
|---|---|---|
| K6 | `land` example "The kettle boiled at six." from t1 (the opening fact, not the landing instance "It held.") | **holds.** Flag: "This passage does not carry the wording of the pattern's instances in this piece; does it show the move?" `next` asks to replace or qualify land example 0. v1 save is 409 with the same ask; nothing is stored. |
| K7 | `land` example "I was glad of the quiet." from t3 (t3 is an instance try; the wording is not "It held.") | **holds.** Same `NOT_INSTANCE_FLAG`, same `next`, v1 save is 409. |
| K5 | `fact` example "There is a dog asleep on the step." from t4 (habit wording, and the piece is not an instance) | **holds on the save, which is the lift.** Flags: habit "There is opening" and `OUTSIDE_FLAG`. `next` asks to replace or qualify fact example 0. v1 save is 409. In run 1 the flags were visible and `next` asked, but v1 still saved. |
| K8 | `land` example "It held." from t5 (wording matches; the piece is not an instance try) | **holds.** `OUTSIDE_FLAG`. `next` asks. v1 save is 409. |
| K9 | the K5 example with a `qualifier` | flags stay visible beside the qualifier. `next` moves on (here, to a lookalike ask). v1 saves. |
| K-clean | `land` example "It held." from t1 | still clean. `next` says save, and v1 saves. |

### I.B.3 new edges near the lifted code

| # | Case | Result |
|---|---|---|
| holds-instance | a longer t1 quote that still contains "It held." | clean, `next` says save, v1 saves. `overlaps` is enough; the example does not have to be only the instance wording. |
| habit-only | `land` example "It held." from t1, and the same wording also listed in a habit's `shows_as` | `next` asks to replace or qualify (habit flag only). **v1 still saves.** `holdsSave` is only `OUTSIDE_FLAG` and `NOT_INSTANCE_FLAG`; a habit flag alone does not hold the save. The flag text also doubles the period when the habit name already ends with one: "This passage also shows the habit Opening with There is.." |
| K-v2 | a later version whose land example is the unqualified kettle line | `next` still asks to replace or qualify (`NOT_INSTANCE_FLAG`). **v2 saves.** `exampleGate` runs only when there is no previous version; the file comment says a revision's examples come from new pieces by design, so the flag holds `next` only and the change entry carries the reason. |

H6 from run 1 (an unrelated clean sentence cited on the land claim) is still clean: there is still no check that the move sentence itself matches the claim's pattern.

---

## I.B.2 write each move as a plain sentence

**Where it sits:** L3 (was L2)

**Why:** The two cases that kept this at L2 now hold all the way through the save. A list of labels and a "Landing: short" colon label are named as not yet plain sentences that say what the writing does, `next` asks for a rewrite before save, and version 1 is 409 until the agent rewrites or sends a `moves_kept` reason. Overlapping sentences — same claims, or stems that share most of their words — also hold `next` and the save, and one kept entry with a four-real-word reason answers the pair. Clean complete sentences still go straight through. That is L3: each chosen move is a distinct, standalone sentence, or the agent has said why it stands. L4 would organize those sentences into a coherent account of how the moves work together; the overlap gate only stops them saying the same thing.

**Where in the code:**

- `app/src/voice/check.ts:197-215` `labelList` and `sentenceShape`. A move is named when it does not end as a sentence, holds fewer than five words, reads as "Label: …", splits as a list of short parts with too few act-verbs, or has five or more words but fewer than four real words (placeholders such as stuff or things do not count).
- `app/src/voice/invites.ts:50-53` the list-of-labels line, the thin-words line, `shapeAsk`, and `overlapAsk`, each pointing at a rewrite or a `moves_kept` reason.
- `app/src/voice/check.ts:217-248` `moveReads`: shape and overlap (shared `claim_ids` or `shareMost` at 0.7 stems), with a kept key of move id + sentence + claims so a kept move is not asked again until those change. `moveAsk` asks shape first, then overlap.
- `app/src/voice/check.ts:365-366` `next` gets `moveAskLine` after the habit and lookalike asks and before shorthand, missing parts, trim, and unclear.
- `app/src/voice/save.ts:44-54, 62-65, 80-93, 99-100` `readKept` (why needs four real words), `shapeGate` (holds v1 and later versions), wired in `planSave`.
- `app/src/voice/routes.ts:47-48, 196, 210, 238` `keptOf` from readings of kind `moves_kept`; the draft check and the save both pass kept moves; a save that carries new ones stores a `moves_kept` reading.

**What already holds, past L3:** L4 is not in the code. Nothing assembles the sentences into one account of the voice. The gray cases above (a period-ended noun phrase, a paraphrase under a different claim, `next` pointing at a lookalike while the save holds on shape) sit beside L3, not below it.

---

## I.B.3 attach an example from a piece

**Where it sits:** L3 (was L2)

**Why:** The lift is real in both the check and the v1 save. "The kettle boiled at six." on the land move, from a piece that is an instance, is now flagged as not carrying the pattern's instance wording, and version 1 waits for a replace or a qualifier. The mid-piece "I was glad of the quiet." from an instance try is the same. An unqualified example from a piece that is not an instance, including the old K5 habit-plus-outside case that used to save, is 409. "It held." from t1, and a longer t1 quote that still contains those words, stay clean. A qualifier keeps the flags visible and lets `next` and the save move on. That is L3: each passage is checked as a demonstration of the chosen repeat, and a misleading example is replaced or qualified before version 1 is stored. L4 would synthesize the passage and its explanation into a model of how the move creates this voice; the file does not do that. Two edges stay loose: a habit flag alone holds `next` but not the v1 save, and on a later version an unqualified `NOT_INSTANCE_FLAG` holds `next` only, by design in `exampleGate`.

**Where in the code:**

- `app/src/voice/check.ts:250-271` `exampleFlags`: habit overlap first, then whether the example's try is one of the pattern's instance tries (`OUTSIDE_FLAG`), else whether the example overlaps that instance's wording (`NOT_INSTANCE_FLAG`). `holdsSave` is only those last two flags.
- `app/src/voice/invites.ts:46-47, 55-56` `habitFlag`, `OUTSIDE_FLAG`, `NOT_INSTANCE_FLAG`, and `flaggedAsk` ("Replace or qualify the flagged examples…").
- `app/src/voice/check.ts:355-358` unqualified flagged examples take `next` before missing habits, lookalikes, and the I.B.2 shape ask.
- `app/src/voice/save.ts:56-60, 84-88` `exampleGate` on version 1 only, and only for unqualified flags that `holdsSave`. The comment at 56-57 states the revision rule: later examples may come from new pieces, so the flag holds `next` only and the change entry carries the reason.

---

## Checks

Run from the clone's `app\`, after `npm install` in that clone (81 packages added). The install reported 3 high severity vulnerabilities; that is recorded as data and was not fixed. `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the clone root afterwards.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | 23/23 pass, 0 fail |
| `npm run walkthrough` | **323 of 323 checks passed**, exit 0. The I.B.2 and I.B.3 lift stand-ins all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

Walkthrough notes: the first unattended run on port 8799 missed `POST /keys` (the clone has no `.dev.vars`, which was not read; `wrangler.jsonc` defaults `OPEN_KEYS` to `"false"`). The official run used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-b-d1b`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with public local-dev fixtures only, as the walkthrough itself documents: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com` (the admin check sends `Cf-Access-Authenticated-User-Email: emily@example.com`). After the run the wrangler tree started for this check was stopped; port 8788 is not listening. A leftover listener that was already on 8799 at the start of this locate was left alone; a wrangler the first failed walkthrough had spawned on 8799 was stopped.

---

## Observations and notes

- Locator 1's run-1 I.B.2 call of L3 was ahead of the save-gate: at `35d3699`, J2 and J3 were named in the check and then saved anyway. The lift closes that gap, so I also sit at L3 now.
- `sentenceShape` still lets "Short sentences at the very end." through (`check.ts:204-215`): a period, five or more words, and no comma-list is enough, even with no verb. The new label-list and thin-words flags do not cover that fragment.
- J4 is unchanged: two paraphrases of the same landing, under different claims, never become a pair (`check.ts:226, 243-247`). The L3 sentence ("each sentence expresses a distinct behavior") is not wrong, but the code compares claims and stems, not meaning.
- When a draft has both an unanswered lookalike and a label-list move, `next` names the lookalike (`check.ts:364-366`) and the save holds on shape (`save.ts:62-65, 92-93`). An agent who only follows `next` will not see the shape hold until the lookalike is answered.
- `holdsSave` (`check.ts:270-271`) does not include the habit flag, so an unqualified example that only overlaps an old habit still saves as version 1, while `next` asks to replace or qualify it. The I.B.3 L3 sentence does mention "an old habit to avoid"; the save-gate is narrower than that sentence and narrower than `next`.
- `habitFlag` (`invites.ts:46`) adds a period after the habit name, so a name that already ends with one prints with two: "This passage also shows the habit Opening with There is.."
- `exampleGate` on revisions only (`save.ts:56-60, 84-88`) is intentional, and it is why K-v2 saves with an unqualified kettle example. Worth keeping in view: L3's "replace or qualify" holds the first save, not a later one.
- No matrix sentence looks wrong as written. The soft spots are in how far the save-gate follows the I.B.3 L3 habit clause, and in how narrowly I.B.2 L3 "distinct behavior" is tested.
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the clone.

---

## Cleanup

- `app\` was not edited in the clone or on the Desktop. After `git checkout -- app/package-lock.json` in the clone, `git status` is clean there (detached HEAD `4f0cca4`). On the Desktop repo (also `4f0cca4`), `git status -- app` is clean; the only untracked files are the `SCOPE-*.md` briefs already in the locate folder.
- Scratch scripts and logs stayed in `%TEMP%` (`l2br-cases.mjs`, `l2br-more.mjs`, their output, `l2br-checks.log`, walkthrough captures, the clone at `%TEMP%\vw-b-reloc`, and the persist folders). Nothing was deleted. No case files were written into the locate folder other than this report.
- Every wrangler / workerd process started for this locate was stopped. Port 8788 is free.
