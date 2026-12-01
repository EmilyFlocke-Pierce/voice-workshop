# Locate 02-02-C, run 1, Locator 2

- **Slice:** 02-02, Saving voice skill, Domain I (Voice skill authoring), thread "Record what to avoid"
- **Commit under review:** `83f73d5` (HEAD of `main`; the working tree had no tracked changes, so every file was read as it is at `83f73d5`)
- **Date:** Dec 1, 2026
- **Locator:** Locator 2
- **Skills:** I.C.1 identify old habits to exclude, I.C.2 list voice pitfalls to steer away from, I.C.3 contrast chosen moves against avoided ones. Codes, labels, and level sentences checked against `criteria.json` lines 88-125; they match the brief word for word.

| Skill | Where it sits |
|---|---|
| I.C.1 identify old habits to exclude | L2 |
| I.C.2 list voice pitfalls to steer away from | L1 |
| I.C.3 contrast chosen moves against avoided ones | L1 |

## Own cases

The script is `02-02-C-run1-locator2-cases.mjs`, with its output in `02-02-C-run1-locator2-cases.out.txt`, both in this folder. It imports `src/voice/content.ts`, `sources.ts`, `check.ts`, `render.ts`, and `save.ts` straight from `app\` through Node 25 type stripping, and it edits nothing. The fixture is `test/voice.test.ts` lines 20-68, with three changes: the `ct` claim also carries `function: "a habit, not a choice"`, an `unclear` claim `cu` is added, and `maybe.shows_as` sits in t4. Every case runs `readDraft`, then `draftCheck` (its `next`), then `planSave` on an empty history (version 1).

| # | Case | Result |
|---|---|---|
| C0 | baseline: two moves, avoid `there` + `maybe` | `next` save, v1 saves |
| C1 / C1b | avoid citing taste `cl` / unclear `cu` | refused: "is not an old habit you named. Only default claims go in "avoid", so no habit enters that you did not name." |
| C2 | avoid on `ct`, `habit` "Piling up adjectives around every noun." | saves; the file says "- Piling up adjectives around every noun. [there]" |
| C3 | a second avoid item on `ct`, `habit` "Overusing semicolons.", `shows_as: []` | saves clean, `next` save; the file lists a habit the agent never named |
| C4 | `maybe` left out (one of two named habits) | `steer_away_from: present`, `next` save, v1 saves; nothing names the missing habit |
| C5 / C5b | `effect.said: "a"` / `"waiting"` | both pass the word-for-word check; the file says `What I said it does: "a"` |
| C6 | `said: "a habit, not a choice"` (the claim's `function`) | passes, and renders as what the habit "does" |
| C7 / C7b | `as_pitfall: "x"` / `"stuff"` | `unclear: []`, `next` save, v1 saves; the file says "The pitfall: x" |
| C7c | `steer: "x"` (contrast) | named unclear, and `next` asks to say it so a reader can act on it |
| C8 | `as_pitfall` unrelated to `said` ("My sentences run too long...") | clean, saves |
| D1 | both avoid items with `shows_as: []` | `steer_away_from: present`, saves; the file has no "Shows as" line at all |
| D2 | `there.shows_as` "The tea went cold while I read." (t2, not the habit's wording) | no flag, no candidate, saves |
| D2b | `there.shows_as` "The bus was late again." (t3, the **fact move's own instance**) | no flag, no candidate, saves |
| D3 | two avoid items sharing t2, no `pitfall_patterns` | `avoid[].shares_pieces_with` names both ways; `next` save |
| D4 | `pitfall_patterns` with `how_they_pull: "x"`, `steer: "y"` | clean, saves; the file says "Together, Opening with There is + Softening with Maybe: x Steer clear: y" |
| D5 | a pattern over two items that share no piece, `how_they_pull` "They always come together in the same piece." | clean, saves |
| D6 | one habit, pattern `avoid_ids: ["there"]` | refused: "names two or more avoid items" |
| D7 | one habit, pattern `avoid_ids: ["there", "there"]` | **passes the two-or-more guard**; the file says "Together, Opening with There is + Opening with There is: ..." |
| E1 | fact example "The tea went cold while I read." (t2, qualified) | candidates fact/there and fact/maybe; `next`: "These two share wording in try t2. Which one is this passage?" |
| E2 | E1, plus one `lookalikes` entry for land/maybe | both fact candidates are still listed, but `next` save |
| E3 | lookalike fact/there with the quotes swapped (`move_quote` "There is a crack in the cup.", `habit_quote` "The kettle boiled at six.") | clean, saves; the file says "The move: "There is a crack in the cup."" |
| E4 | `ambiguous`: "There is a crack in the cup." (the habit's own shows_as) `traced_to: "fact"` | clean, saves; the check has no ambiguous section (keys: standalone ... next) |
| E5 | `ambiguous`: "It held." (land's example), features "it opens with Maybe; it rhymes", `traced_to: "maybe"`, boundary "x" | clean, saves; the file says "It is the habit "Softening with Maybe". x" |
| E6 | `ambiguous`: mid-piece "I was glad of the quiet." traced to the opening-fact move | clean |
| F1 / F2 | `habit: "x"` / lookalike `boundary: "x"` | clean, saves |
| F3 | two avoid items on the same claim `ct` | `shares_pieces_with` only; no "may say the same thing" line, though moves get one (`check.ts` 176) |

---

## I.C.1 identify old habits to exclude

- **Skill:** I.C.1 identify old habits to exclude
- **Where it sits:** L2
- **Why:** The claim guard is real and tidy. An avoid item rests only on standing `default` claims. Taste, mixture, unclear, earlier, and unknown ids are refused, and nothing stores (C1, C1b). The I.B side had the move guard first; this is its mirror. `effect.said` is anchored to the agent's own words in the claim. That is the right instinct for "the effect the agent said". But the anchor is `includes`, so `"a"` or `"waiting"` passes (C5, C5b). Any claim text counts too, including `function` "a habit, not a choice", which is not an effect on voice (C6). And `as_pitfall` is never read for substance: "x" saves with `next` "Save" (C7). The same draft's `steer: "x"` gets named unclear (C7c). So the L3 pair, the effect the agent said turned into a specific pitfall, can be two hollow strings that read as done. The L2 edge is softer but worth a look. The `habit` name is free text, and avoid items never get the same-claim overlap line moves get. So a second item on `ct` can bring in "Overusing semicolons." with no word from the check (C3, F3), and the reply's own promise "no habit enters that you did not name" holds for claims, not names.
- **Where in the code:** `content.ts` 109-121 (default-only guard; `said` checked by `cl.said_texts.some((t) => t.includes(said))`), 124-126 (`habit` and `as_pitfall` need only be non-empty). `sources.ts` 41 (`said_texts` = interpretation, function, future_intent, qualifiers, evidence quotes). `check.ts` 119 (`steerThin` reads `steer` only), 176 (same-claim overlap for moves only), 219-228 (`next`: no avoid branch). `render.ts` 53 ("What I said it does" / "The pitfall"). Walkthrough 1241, 1243, 1245; test:voice "guards on the draft..." (`test/voice.test.ts` 95-96).
- **What already holds:** only named old habits (default claims) can be cited, each refusal says why, and the file prints the agent's own words beside the pitfall.
- **The one next case:** an avoid item on `ct` with `effect: { said: "a", as_pitfall: "x" }`. `GET /voice-skills/:id/draft/check` should name both as saying too little: the `said` is not the effect the claim states, and the pitfall is not a pitfall a reader can spot. `next` should ask for them before save. `{ said: "a waiting room before anything happens", as_pitfall: "The reader waits for the piece to start." }` should stay clean.

## I.C.2 list voice pitfalls to steer away from

- **Skill:** I.C.2 list voice pitfalls to steer away from
- **Where it sits:** L1
- **Why:** L1 holds. Each listed pitfall is an avoid item on a habit the agent claimed as default, with its own name. "How each listed pitfall appears in writing" is the job of `shows_as`, and the code leaves it on trust. It is optional, so both items can have none, and the file then holds no "Shows as" line while the check says `steer_away_from: present` (D1). Its quotes are checked only as words in some try. They are never set against the habit's instances, the way move examples get `OUTSIDE_FLAG` and `habitFlag`. So the fact move's own instance "The bus was late again." can stand as how There is shows, with no flag and no lookalike candidate (D2b). A reader of that file learns to avoid a move the agent chose. The L3 scaffolding is there and reads well in the walkthrough: `pitfall_patterns` plus `shares_pieces_with`. But `shares_pieces_with` never reaches `next` (D3). `how_they_pull: "x"` saves clean (D4). A pattern can claim co-occurrence across pieces it does not share (D5). A single pitfall that recurs on its own has no place, because the pattern needs two ids (D6). Yet `["there", "there"]` passes that guard and renders "There is + There is" (D7, a lovely little off-by-dedupe).
- **Where in the code:** `content.ts` 122 (`shows_as` = any refs, zero allowed), 131-136 (`pitfall_patterns`: `a.length >= 2 && a.every(...)`, no dedupe, text non-empty only). `check.ts` 178-181 (`habitQuotes` includes `shows_as`, used only to flag move examples), 185-187 (example flags; no matching check on `shows_as`), 192 (`shares_pieces_with`), 119 (no thin check on `how_they_pull`). `render.ts` 54 ("Shows as") and 57 ("Together, ..."). `drift.ts` 9-19 (habit marks use `shows_as` + instances; the baseline drops `pitfall_patterns`). Walkthrough 1212, 1247; test:voice fixture `test/voice.test.ts` 67, guard 98.
- **What already holds:** pitfalls come only from named habits, each with a name, a pitfall line, and a steer that is read for substance. Combined pitfalls have a home that renders plainly.
- **The one next case:** an avoid item `there` whose `shows_as` is "The bus was late again." from t3. That is an instance of the taste claim `cf` and not one of `ct`'s instances. The check should flag it as not one of the habit's instances, and as wording a chosen move shows, and `next` should ask to replace or qualify it. "There is a crack in the cup." from t2 should stay clean.

## I.C.3 contrast chosen moves against avoided ones

- **Skill:** I.C.3 contrast chosen moves against avoided ones
- **Where it sits:** L1
- **Why:** L1 holds, and the candidate finder is neat. Any move example that shares a try or a three-stem run with a habit's instances or `shows_as` comes back as a move/avoid pair with a question (E1). L2 is where it slips. A `lookalikes` entry checks that both quotes are real words in real tries, and nothing more. Swap them, so "There is a crack in the cup." is "The move" and "The kettle boiled at six." is "The habit", and it saves clean and renders that way (E3). The lookalike side of the I.B.3 check would catch this. The `next` also goes quiet once *any* lookalike exists. One entry for land/maybe silences the unanswered fact/there and fact/maybe candidates (E2, `check.ts` 222 tests `!c.lookalikes.length`). And the ask names a piece, "in try t2", but no passage. For L3, `ambiguous` takes a passage, features, a trace, and a boundary, all unread. The habit's own opening "There is a crack in the cup." traced to the fact move saves clean (E4). "It held." traced to the Maybe habit with the features "it opens with Maybe; it rhymes" and the boundary "x" saves clean (E5). The draft check returns no ambiguous section at all. The walkthrough's own stand-in shows the drift nicely. It traces the mid-piece "The sun found him first." to the move "I open with a plain fact before any feeling." with the boundary "A fact sentence is the move wherever it sits" (walkthrough 1228, 1208), and the check takes it.
- **Where in the code:** `content.ts` 137-144 (`lookalikes`: ids in draft, two refs, boundary non-empty), 145-153 (`ambiguous`: ref, ≥1 feature string, `traced_to` any move or avoid id, boundary non-empty). `check.ts` 193-202 (`lookalike_candidates`: same try or `sharedRun`), 222 (lookalike ask only when there are no lookalikes at all). `match.ts` 48-56 (`sharedRun`). `invites.ts` 18 (`lookalikeAsk(piece)`). `render.ts` 58-61 (Lookalikes, "It is the move ..."). Walkthrough 1224, 1227-1228, 1248; test:voice `test/voice.test.ts` 120.
- **What already holds:** move/habit pairs that share a piece or wording are found and named, and the agent's pairs and traced passages render with their quotes and boundary in a Lookalikes section.
- **The one next case:** a `lookalikes` entry for fact/there with `move_quote` "There is a crack in the cup." (t2) and `habit_quote` "The kettle boiled at six." (t1). The check should say the move quote matches the habit's instance wording and the habit quote is the move's example, and ask which side each belongs to before save. The same pair the right way round should stay clean.

---

## Check results (from app\, in order)

| Check | Result |
|---|---|
| `npm install` | pass: "found 0 vulnerabilities" |
| `npm run db:local` | pass: "No migrations to apply!" |
| `npm run typecheck` | pass |
| test:feedback / prompts / split / terms / styles | pass: 19/19, 8/8, 6/6, 6/6, 10/10 |
| test:lookback / layers / stacks / voice | pass: 32/32, 8/8, 14/14, 18/18 |
| `npm run walkthrough` | pass: "310 of 310 checks passed." `keys_per_day` was not hit. |
| `npm run check:deploy` | exit 1 with the 4 expected HOLDs: `TERMS_VERSION` placeholder, empty `NEON_AUTH_BASE_URL`, `verifyNeonJwt` still the STUB, local-only D1 `database_id` |

All match MANIFEST.md line 79. The checks left `app/package-lock.json` modified, and I restored it with `git checkout -- app/package-lock.json` from the repo root. `git status` then showed nothing tracked changed under `app\`. The node processes still running were there before my run (started Nov 30, 13:16 and 23:13 CST), and I left them alone. Nothing I started is still running. I did not open `app\.dev.vars` or any key.

## Observations and notes:

- `content.ts` 121 checks `said` with `includes`, so a one-letter `said` such as "a" counts as the agent's own words (C5).
- `sources.ts` 41 puts `function`, `future_intent`, and `qualifiers` into `said_texts` beside `interpretation`, so "a habit, not a choice" can render as what the habit does (C6).
- `check.ts` 119 reads `steer` for substance but not `as_pitfall`, `habit`, `how_they_pull`, `boundary`, or `features`, so "x" in any of those saves clean (C7, D4, F1, F2).
- `check.ts` 176 names moves that share a claim, but avoid items that share a claim get no such line, so one habit can be split into a named one and an invented one (C3, F3).
- Nothing in `check.ts` or `save.ts` 56-59 notices a named default claim left out of `avoid`; only taste claims get the missing ask (C4).
- `content.ts` 122 lets `shows_as` be empty, and nothing sets its quotes against the habit's instances, unlike move examples at `check.ts` 185-187 (D1, D2b).
- `content.ts` 134 counts `avoid_ids` without removing duplicates, so `["there", "there"]` passes as two pitfalls (D7).
- `check.ts` 192 computes `shares_pieces_with`, but `next` at 219-228 never uses it (D3).
- `check.ts` 222 drops the lookalike ask once any one lookalike exists, even when other candidates are still unanswered (E2).
- `invites.ts` 18 asks "Which one is this passage?" but passes only a piece ("try t2"), so the agent is not told which passage (E1).
- `draftCheck` (`check.ts` 229) returns no section for `ambiguous`, so a traced passage is never read against the move or habit it is traced to (E4, E5).
- `render.ts` 61 prints `the move "I open with a plain fact before any feeling.".` with a doubled full stop when the move sentence ends in one (E4 output).
- `drift.ts` 16-19 carries the avoid items into the drift baseline but not `pitfall_patterns` or `lookalikes`, so the combined-pitfall guidance is not in front of the agent when it checks for drift.
- Walkthrough 1228 traces the mid-piece "The sun found him first." to the move "I open with a plain fact before any feeling." (1208), with a boundary that contradicts the move sentence, and the check takes it.
- MANIFEST.md lines 19-21 mark all three skills L3*, with the evidence being render checks (walkthrough 1241, 1247, 1248) and refusals. None of the walkthrough lines feeds the check a wrong-side quote, a hollow pitfall, or a mis-traced passage.

**Matrix sentences that read oddly:**

- I.C.1 L2 ("without adding inferred ones") and I.C.2 L4 ("anticipate related ways the writing could drift") pull against each other. PLAN.md line 200 already flags this, and I agree it holds at L3.
- I.C.2 L1 says "pitfalls the agent has already chosen to steer away from", but 02-01 records no such choice. A `default` claim is "a habit that recurs without a deliberate choice" (PLAN.md line 170), so code can only read "chosen to steer away" as "named as default". That is a reasonable reading, but not the sentence's.
- I.C.2 L3 says "recurring or combined pitfalls", but the build gives a home only to combined ones (two or more ids, D6). A single pitfall that recurs across pieces has nowhere to say how it pulls.
- I.C.3 L3 says "ambiguous examples from the agent's pieces". "Examples" elsewhere in this slice means a move's examples. The build reads it as any passage, which is probably the intent, but the word invites the narrower reading.

**Line ranges for the Chair:** none. Nothing was cut off. I read `content.ts`, `check.ts`, `sources.ts`, `match.ts`, `render.ts`, `save.ts`, `invites.ts`, `drift.ts`, the migration, and the I.C parts of `test/voice.test.ts` (1-124) and the walkthrough (1160-1249) in full. For `routes.ts`, `readings.ts`, `instructions.ts`, `index.ts`, `caps.ts`, `rows.ts`, `nudge.ts`, `naming.ts`, `shorthand.ts`, `near.ts`, and `package.json`, I searched for avoid, pitfall, lookalike, ambiguous, habit, and steer and read the hits. None of them changes an I.C reading.
