# Locate 02-02-FGHI, relocate, Locator 2

- **Slice:** 02-02, Saving voice skill. Skills in scope, each against its own row: I.B.3 attach an example from a piece; II.A.2 Keep skills together; II.C.2 open the file with a plain summary of the voice; III.A.2 Compare current voice; III.A.3 Flag drift and old habits; III.B.1 Revise changed moves only; III.B.2 Match examples to new moves; III.C.2 Identify source practice pieces; III.C.3 Explain rationale for change. Every other row is out of scope.
- **Commit under review:** `2222cc411464308f9eb80f6c39195dbfefaf410e` (`2222cc4`). Confirmed first with `git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD`, which printed that full hash. The lift parent for these rows is `1a4c98b` (F, G, and HI locates). Code and checks were read from a scratch copy of the local repo at that commit (`%TEMP%\vw-fghi-relocate`). The Desktop `app\` files at this HEAD match the clone byte for byte; Desktop `app\` was left unedited.
- **Date:** Dec 2, 2026
- **Locator:** Locator 2
- **Skills:** the nine rows above. Level sentences were taken from the scope file, verbatim. They match the clone's `02-02-saving-voice-skill/criteria.json` word for word, including typographic apostrophes. This scope does not point to the Quilt API, so the export was not fetched and there is no read-log summary for this locate.
- **Earlier locates:** F, G, and HI run 1 at `1a4c98b`. Chair recorded II.C.2 L1*; III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, and III.C.3 L2* (Locator 2 had sat III.A.2, III.A.3, III.B.1, III.C.2, and III.C.3 at L3; Jev and the chair recorded L2* on Locator 1's next cases). I.B.3 was already L3 at the B relocate (`4f0cca4`). II.A.2 was already L3 at the II.A relocate (`1a4c98b`), with leftover gray on a typo in `moved.from`.

| Skill | Where it sits | Since 1a4c98b |
|---|---|---|
| I.B.3 attach an example from a piece | L3 | still L3 |
| II.A.2 Keep skills together | L3 | still L3 (typo gray closed) |
| II.C.2 open the file with a plain summary of the voice | L3 | was L1* |
| III.A.2 Compare current voice | L3 | was L2* |
| III.A.3 Flag drift and old habits | L3 | was L2* |
| III.B.1 Revise changed moves only | L3 | was L2* |
| III.B.2 Match examples to new moves | L3 | was L2* |
| III.C.2 Identify source practice pieces | L3 | was L2* |
| III.C.3 Explain rationale for change | L3 | was L2* |

## Own cases

Run from `locate/02-02-FGHI-relocate-locator2-cases.mjs` (output in `locate/02-02-FGHI-relocate-locator2-cases.out.txt`). The script imports the scratch copy's `app\src\voice\` through Node 25 type stripping, and it edits nothing.

Each 1a4c98b lift case is named as **holds** when the save or reading is now refused, or **saves** when a completed lift path goes through.

### II.C.2 (was L1*: empty / shorthand / no move or use names)

| # | Case | Now |
|---|---|---|
| empty summary | `summary` is `""` | **holds** in `summaryGate` and in `draftCheck.next` (`summaryThinAsk`, 0 real words). `planSave` itself still returns ok; the worker wraps the save with `summaryGate` (`routes.ts`) before anything is written. |
| one-word / five-word | Plain. / five real words | **holds** (`summaryThinAsk`). Floor is 6 (`SUMMARY_WORDS`). |
| six-word vague, no traces | "A quiet way of writing short notes." | **holds**. Missed: does not name land or fact, no use phrase, the sentence traces to nothing. |
| shorthand in the summary | "look back" | **holds** in `summaryGate` and in next (`shorthandAsk`). `planSave` itself still returns ok; the worker holds it. |
| untraced BODY summary | long enough, no `summary_reading` | **holds**. Names each untraced move, the missing use phrase, and the untraced sentence. |
| traces at save, every move plus use | stores / gate ok. |
| earlier trace still holds | gate ok with `raw` omitted. |
| habit wording untraced | **holds** (sentence plus habit quotes must be traced to `avoid_ids` or listed in `unchosen`). |
| habit wording steered to `there` | gate ok. |
| unchosen why thin ("ok") | **holds**. Four or more real words in `why` goes through. |
| earlier trace after habit wording is added | **holds**. A stale earlier trace does not carry the save. |

### I.B.3 (still L3)

| # | Case | Now |
|---|---|---|
| v1, unqualified not-instance example | still **holds**, 409, `flaggedAsk`. |
| v1, three-word qualifier ("it does show") | **holds**. `qualifierReads` now needs four real words; next still asks to replace or qualify. |
| v1, four-or-more-word qualifier | saves. |

### II.A.2 typo gray (still L3)

| # | Case | Now |
|---|---|---|
| `moved.from` typo (`voice-shrot`) | **holds**, 400. `moveMatchAsk` names the typo and the skills on file. |
| `moved.to` outside the folder read | **holds**, 400. `moveToAsk`. |
| Windows `from` that ends with the filename, `to` in the folder | stores. |
| `problem` only, two folders on file, nothing scattered | still stores (the "why the folders stand" path). |

### III.A.2 and III.A.3 (was L2*)

| # | Case | Now |
|---|---|---|
| compare with `avoid: []` (Locator 1's next case) | **holds**. Names `there` and `maybe`, each once. |
| `appears: []` on a habit the drift already marks | **holds**. `habitMarkedAsk` names the marked try. |
| quote the appearance, or `not_shown` in four or more words | stores. |
| `not_shown` of three words | **holds**. |
| overall compare `why` omitted | still stores. Leftover gray. |
| flag, recurring, decoy second piece (Locator 1's next case) | **holds**. `notShownLine` plus `ONE_PIECE_FLAG`. Nothing stored. |
| `shows` of three words on the decoy | **holds**. |
| `shows` of four or more words | stores. |

### III.B.1 and III.B.2 (was L2*)

| # | Case | Now |
|---|---|---|
| isolated one-piece removal (Locator 1's next case) | **holds**, 409, `ONE_PIECE_ASK`, with the watch route; the file would keep `fact` as in version 1. |
| watched removal, `drift_id` exists | watch-only, no new version; the item stays in the content. |
| summary-only change, empty `changes` | **still saves** a new version. `other_parts_changed` is not required in `changes`. Leftover gray. |
| carried v1 example on a revised sentence (our and Locator 1's next case) | **holds**, 409, `revisionExampleAsk`. |
| habit passage as the revised move's example | **holds**. |
| three-word qualifier on a carried example | **holds**. |
| four-or-more-word qualifier, and `reads_as` on an on-file source | saves as version 2. |
| thin `points_to` ("x") on a new-piece example | **holds**. |

### III.C.2 and III.C.3 (was L2*)

| # | Case | Now |
|---|---|---|
| older source already on file for the move (Locator 1's next case) | **holds**, 409, `sourceAsk` (before version 1, and already on file). |
| `reads_as` of two words on that source | **holds**. |
| `reads_as` of four or more words | saves as version 2. |
| two new-piece sources, new example | saves as version 2. |
| `why: "x"` (our leftover gray) | **holds**. |
| `across_line: "x"` | **holds**. |
| `left_intact: "x"` (Locator 1's next case, and ours) | **holds**. |
| `left_intact` of four or more words that names no unchanged move or avoid item | **holds** (`LEFT_INTACT_ASK`). |
| `why` at the two-word line floor, and `left_intact` that names `land` | saves as version 2. |

---

## I.B.3 attach an example from a piece

**Where it sits:** L3 (still L3)

**Why:** Version 1 still waits on an unqualified example that sits outside the pattern's instances or does not carry their wording, and a clean or qualified example still saves. That is the same L3 as at the B relocate. The lift tightens the qualifier: it must say, in four or more real words, what the passage shows. A three-word qualifier no longer clears next or the save. L4, a model of how the move creates the voice, is not in the code.

**Where in the code:**

- `app/src/voice/check.ts:259-275` `exampleFlags`, `qualifierReads`.
- `app/src/voice/save.ts:57-61` `exampleGate` on version 1.
- Official test: `app/test/voice.test.ts:501-533`. Walkthrough: the existing I.B.3 stand-ins.

**What already holds, past L3:** L4 is not in the code. The new four-word qualifier floor sits beside L3, not below it.

---

## II.A.2 Keep skills together

**Where it sits:** L3 (still L3; typo gray closed)

**Why:** The II.A relocate's L3 work is still in place: while two folders sit on file, next leads with the folder ask until a folder reading lists what sits apart or says why the folders stand. The recorded leftover gray is closed. A `moved.from` that names no skill on file, or a `moved.to` that lands outside the folder this reading looks at, is refused (400, nothing stored). A typo therefore cannot clear the folder ask. A correct move, including a Windows `from` that ends with the filename, still stores. L4, a structure that groups skills by relationship as the collection grows, is not in the code.

**Where in the code:**

- `app/src/voice/readings.ts` folder reading: `moveMatchAsk` / `moveToAsk` on each `moved` entry.
- `app/src/voice/invites.ts:68-69` `moveMatchAsk`, `moveToAsk`.
- Official test: `app/test/voice.test.ts:715-722`. Walkthrough: `1385`, and the earlier II.A.2 stand-ins at `1388-1389`.

**What already holds, past L3:** L4 is not in the code. A `problem` with no `moved` still stores when two folders are on file, which is the designed "why the folders stand" path.

---

## II.C.2 open the file with a plain summary of the voice

**Where it sits:** L3 (was L1*)

**Why:** The 1a4c98b gaps are closed as the work runs. A missing, one-word, or under-six-word summary holds next and the save (`summaryThinAsk`). Shorthand in the summary holds next and the save. A summary that does not name each chosen move, or that has no phrase marked as when to use the voice, is held until a `summary_reading` traces those phrases (L2). Habit wording and wording from a repeat the agent did not choose must be traced to the habit they steer from, or listed in `unchosen` with a four-word why; every sentence of the summary must trace to a move, a habit, or use; a stale earlier trace does not carry a draft that no longer holds (L3). `planSave` itself still returns ok on an empty or shorthand summary; `routes.ts` runs `summaryGate` before any version is written, and stores the reading sent with the save. L4, a guiding principle that synthesizes the moves, is not required.

**Where in the code:**

- `app/src/voice/check.ts:346-353, 365, 382, 389-456` summary fields, `summaryThinAsk` in the next chain, `summaryProblems`, `summaryGate`.
- `app/src/voice/routes.ts` save path: `summaryGate` on `plan.rec`, 409 when it does not hold; a passing `summary_reading` is stored as a summary reading.
- `app/src/voice/invites.ts:63-66` `summaryThinAsk`, `summaryAsk`, `summaryWordingFlag`.
- Official test: `app/test/voice.test.ts:580-599`. Walkthrough: `1233-1247`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `planSave` is not itself the gate; the worker is. An earlier stored trace can still carry a later save while it holds for the current draft, which is the designed path.

---

## III.A.2 Compare current voice

**Where it sits:** L3 (was L2*)

**Why:** Locator 1's next case is closed. A compare must name every avoid item once, the way it already names every move. When the drift marks a habit's wording in a piece, that piece must be quoted in `appears`, or `not_shown` must say in four or more real words what the wording shows instead; `avoid: []`, or `appears: []` with no `not_shown`, is refused. A recurring call now counts a piece only where the quote carries that side's wording, or a `shows` line of four or more words says what in it shows the move or habit. That is L3: isolated versus recurring is diagnosed with evidence from the pieces and from the saved skill's moves and habits. L4, a synthesis into the organizing principle of the saved voice, is not in the code.

**Where in the code:**

- `app/src/voice/readings.ts` compare: every avoid named; `habitMarkedAsk` / `moveMarkedAsk`; `shownPieces` / `driftReads`.
- `app/src/voice/invites.ts:71-75` `habitMarkedAsk`, `moveMarkedAsk`, `notShownLine`.
- Official test: `app/test/voice.test.ts:602-629`. Walkthrough: `1326-1327`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: the overall compare `why` is still optional; a persists / altered / absent call is not generally checked against the marks, except an absent call where the move's wording is marked, which now needs a four-word `why`.

---

## III.A.3 Flag drift and old habits

**Where it sits:** L3 (was L2*)

**Why:** Locator 1's next case is closed. A recurring flag still needs passages from two or more pieces, and a second passage now counts only if it shows the flagged thing: it carries the habit's or the first passage's wording, or `shows` says in four or more real words what in it shows the move or habit. A decoy line from a second piece is refused (`notShownLine` plus `ONE_PIECE_FLAG`); nothing is stored, and it cannot back a later revision through `recurringOn`. That is L3, including "without treating one occurrence as a trend." L4, a calibrated account that connects move shifts with returning habits, is not required.

**Where in the code:**

- `app/src/voice/readings.ts` flag: `shownPieces` on recurring, `ONE_PIECE_FLAG`.
- `app/src/voice/invites.ts:74-75` `notShownLine`, `ONE_PIECE_FLAG`.
- Official test: `app/test/voice.test.ts:631-644`. Walkthrough: `1331`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: flag `why` is still optional; a `shows` line of four or more words can count a passage that does not share wording, which is the designed escape.

---

## III.B.1 Revise changed moves only

**Where it sits:** L3 (was L2*)

**Why:** Locator 1's next case is closed. A removal now gets the same one-piece ask as a revise or add, with the watch route; a watched removal keeps the item in the file and writes no new version. Unlisted and stray move or avoid changes are still refused. Isolated or one-piece changes still cannot silently become version 2. That is L3: only a confirmed, sustained change is written. L4, reconciling confirmed changes across related moves, is not in the code.

**Where in the code:**

- `app/src/voice/save.ts` one-piece ask now includes `remove`; a watched removal is inserted back into the content; unlisted removals may be watched.
- Official test: `app/test/voice.test.ts:647-664`. Walkthrough: `1340`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: a draft that changes only other parts (summary, when-to-use, and the like) can still save a new version with an empty `changes` list. Those parts are diffed and reported, but they are not required as change entries.

---

## III.B.2 Match examples to new moves

**Where it sits:** L3 (was L2*)

**Why:** Our and Locator 1's next case is closed. On a revision, an example on a revised or added move holds the save when it is carried over unchanged onto a new sentence, when it matches a habit's passage, or when it is not from a piece the change cites (`NOT_SOURCE_FLAG`), unless a qualifier of four or more real words says what it shows. A thin `points_to` also holds. New-piece examples skip the version-1 instance flags; the save checks them against the change's sources instead. That is L3: misleading, outdated, or habit-showing examples are replaced or qualified before the revision is written. L4, a synthesis of how the changed moves work together, is not in the code.

**Where in the code:**

- `app/src/voice/save.ts` the revision example gate; `app/src/voice/check.ts:259-275` `newPractice` skips instance flags, `qualifierReads`.
- `app/src/voice/invites.ts:77-78` `NOT_SOURCE_FLAG`, `revisionExampleAsk`.
- Official test: `app/test/voice.test.ts:666-682`. Walkthrough: `1353`.

**What already holds, past L3:** L4 is not in the code.

---

## III.C.2 Identify source practice pieces

**Where it sits:** L3 (was L2*)

**Why:** Locator 1's next case is closed. A source that is from a piece written before the version being revised, that is already on file for the item, or that is from the other side (a habit's passage for a move, a move's passage for a habit) is named back (`sourceAsk`) until it is swapped or answered with `reads_as` in four or more real words. Recurring still needs two or more pieces or a recurring drift reading. The file prints `Read as:` when `reads_as` is present. That is L3: evidence across the source pieces is traced, and an isolated or already-on-file example cannot silently stand as the change. L4, a synthesis of the sources into one account of the voice's development, is not required.

**Where in the code:**

- `app/src/voice/save.ts` source reasons (older / on-file / other side) and `reads_as`.
- `app/src/voice/invites.ts:80` `sourceAsk`.
- `app/src/voice/render.ts:28-31` `Read as:` in What changed.
- Official test: `app/test/voice.test.ts:684-697`. Walkthrough: `1351`.

**What already holds, past L3:** L4 is not in the code.

---

## III.C.3 Explain rationale for change

**Where it sits:** L3 (was L2*)

**Why:** Our leftover gray and Locator 1's next case are closed. `why` and `across_line` are held to the two-word line floor (`CLEAR_LINE_WORDS`). `left_intact` must be four or more real words (`CLEAR_PAIR_WORDS`) and must name at least one unchanged move or avoid item (by id, by pattern name, or by shared wording). `why: "x"`, `across_line: "x"`, `left_intact: "x"`, and a four-word `left_intact` that names nothing that stays, all hold the save. That is L3: the rationale has to weigh the change against what stays, including avoided habits when they are named. L4, a broader account of how the voice is developing, is not in the code.

**Where in the code:**

- `app/src/voice/save.ts` the rationale block after the example gate.
- `app/src/voice/invites.ts:82` `LEFT_INTACT_ASK`.
- Official test: `app/test/voice.test.ts:700-713`. Walkthrough: `1357`.

**What already holds, past L3:** L4 is not in the code. Leftover gray beside L3: `why` and `across_line` may be as short as two real words; `kind` is still the agent's label.

---

## Checks

Run from the scratch copy's `app\` at `2222cc4` (`%TEMP%\vw-fghi-relocate`). `app/package-lock.json` was restored with `git checkout -- app/package-lock.json` from the scratch copy's root afterwards.

The scratch copy has no `.dev.vars` (that file was not read, here or on the Desktop). Walkthrough used a fresh state folder outside the repo (`wrangler d1 migrations apply DB --local --persist-to %TEMP%\vw-fghi-rel-d1`, then `wrangler dev --local --persist-to` that folder on port 8788) and `VW_URL=http://127.0.0.1:8788`. The worker was started with the public local-dev fixtures: `--var OPEN_KEYS:true --var HUMAN_AUTH_MODE:local-dev --var ACCESS_MODE:local-dev --var ADMIN_EMAIL:emily@example.com`.

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0, clean |
| `npm run test:voice` | **33/33** pass, 0 fail (was 25 at the 1a4c98b locates; the eight new tests are the II.C.2, III.A.2, III.A.3, III.B.1, III.B.2, III.C.2, and III.C.3 lifts, and the II.A.2 typo fix) |
| `npm run walkthrough` | **334 of 334** checks passed, exit 0 (was 325 at 1a4c98b). The lift stand-ins for the nine in-scope rows all passed. |
| `npm run check:deploy` | exit 1, 4 expected HOLDs: `TERMS_VERSION` is still the placeholder; `NEON_AUTH_BASE_URL` is empty; `verifyNeonJwt` is still the STUB; the D1 `database_id` is local-only. |

After the walkthrough, the wrangler tree started for this check was stopped; port 8788 is not listening.

---

## Observations and notes

- This scope names only the nine rows listed above. II.C.1, II.C.3, III.A.1, III.B.3, and III.C.1 were not relocated. The parent asked about `opens: false` and `landed: false` only if those rows were in scope; they are not, and those edges were not re-tested here. `why: "x"` and `left_intact: "x"` are in scope under III.C.3, and both now hold.
- The scope's level sentences match `criteria.json` word for word. The scope does not send locators to the Quilt API.
- No matrix sentence looks wrong as written. The L3 sentences for the seven lifted rows now describe gates the save or the reading actually applies.
- `summaryGate` lives on the worker save path, not inside `planSave`. A unit call to `planSave` with an empty or shorthand summary still returns ok; posting `/save` does not. The locate follows the running path.
- `CLEAR_LINE_WORDS` is 2 (why, across_line, thin `points_to`); `CLEAR_PAIR_WORDS` is 4 (qualifiers, `reads_as`, `not_shown`, `shows`, `left_intact`, unchosen why). Worth knowing when reading "the real-words floor."
- No line-range help was needed from the Chair; every file in the scope list was readable in one pass from the scratch copy.

---

## Cleanup

- `app\` was not edited in the scratch copy or on the Desktop. After `git checkout -- app/package-lock.json` in the scratch copy, `git status` is clean there (detached HEAD `2222cc4`). On the Desktop repo, `git status -- app` is clean (HEAD `2222cc4`).
- The case script and its output were written to the locate folder, as this scope requires, beside this report. The scratch copy is at `%TEMP%\vw-fghi-relocate`; check logs and the persist folder stayed in `%TEMP%`. Nothing was deleted.
- Every wrangler / workerd process started for this locate was stopped. Port 8788 is free.
