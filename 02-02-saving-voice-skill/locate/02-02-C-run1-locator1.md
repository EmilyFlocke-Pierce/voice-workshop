# Locate 02-02-C, run 1: Locator 1

Slice 02-02 Saving voice skill. Domain I (Voice skill authoring), thread Record what to avoid. The repo is on `main` at HEAD `83f73d5`, which is also the commit to read. The working tree under `app/` matches HEAD, and every line number below is at `83f73d5`. This locate covers three skills only: I.C.1, I.C.2, I.C.3. `MANIFEST.md` lines 19-21 claim L3* for all three.

## Summary

| Skill | Where it sits |
|---|---|
| I.C.1 identify old habits to exclude | L2 |
| I.C.2 list voice pitfalls to steer away from | L2 |
| I.C.3 contrast chosen moves against avoided ones | L2 |

I name no L4. None of the three matches its own level_4 sentence.

---

## I.C.1 identify old habits to exclude

**Skill.** I.C.1 identify old habits to exclude.

**Where it sits.** L2.

**Why.** An avoid item can only cite a standing default claim. Taste, unclear, mixture, and superseded claims are refused with "Only default claims go in "avoid", so no habit enters that you did not name." Its `effect.said` must appear word for word in what the agent said in that claim: the interpretation, function, future intent, qualifiers, or a quoted note in its evidence. `as_pitfall` is required, and the file prints "What I said it does" above "The pitfall". So no inferred habit or inferred effect gets in, and that is solid L2. L3 is not held on a clear case. It asks for the effect of *each* named habit expressed as a pitfall, but the workshop never checks that every named habit has one:
- A standing default claim left out of `avoid` entirely gets no line. The check reports `steer_away_from` as "present", `next` is "Save", and version 1 saves (case 1f).
- One avoid item can cite two default claims with a `said` from only one of them. The other habit's effect is never written (case 1g).

**Where in the code.**
- `app/src/voice/content.ts` 106-117: `avoid` claim guard. Defaults only, with earlier claims pointed at the claim that stands.
- `app/src/voice/content.ts` 118-121: `effect.said` checked against `said_texts` with `claims.some(...)`.
- `app/src/voice/content.ts` 124-126: `habit`, `as_pitfall`, `steer` required.
- `app/src/voice/sources.ts` 41: `said_texts` = interpretation, function, future_intent, qualifiers, and evidence quotes with a `note_id`.
- `app/src/voice/sources.ts` 61-62, 99: `habits` (default) and `old_habits` in the sources reply.
- `app/src/voice/render.ts` 52-56: "What I said it does" / "The pitfall" / "Shows as" / "Steer clear".
- `app/src/voice/check.ts` 171: `w.sources.habits` is read only as a yes/no (`habitsClaimed`). `check.ts` 136-149: `audit` covers chosen repeats only. `app/src/voice/save.ts` 56-58: version 1 asks only about chosen repeats.
- test:voice line 87, "guards on the draft: ... only default claims go in avoid; said is the agent's own words" (lines 95-96).
- Walkthrough lines 1241, 1243, 1245: all three I.C.1 checks pass.

**What already holds.**
- Own case 1a: sources sort `ct` (There is opening) and `cm` (maybe softening) as old habits.
- Own case 1b: avoid items citing `cl` (taste), `co2` (unclear), and `co` (earlier, followed by `co2`) are each refused with their own line.
- Own case 1c: `said` "it bores readers" is refused: "is not in what you said in ct, word for word."
- Own case 1d: with `said` "a waiting room", the file prints "What I said it does: "a waiting room"" above "The pitfall: The reader waits.".

**The one next case.** With `ct` and `cm` both standing default claims, a draft whose `avoid` cites only `ct` gets a line from `GET /voice-skills/:id/draft/check` naming `cm` (maybe softening) as an old habit you named that has no avoid item. Its `next` asks to add it, with what you said it does as a pitfall, or to say why it stays out. Today that draft returns `steer_away_from: "present"`, `next: "Save the draft as the next version ..."`, and `planSave` writes version 1 (own case 1f).

---

## I.C.2 list voice pitfalls to steer away from

**Skill.** I.C.2 list voice pitfalls to steer away from.

**Where it sits.** L2.

**Why.** Each avoid item has a plain `habit` name, its `as_pitfall` sentence, `shows_as` quotes checked word for word, and a `steer` that is read for substance. The file lists each one with "Shows as" and "Steer clear". That is L1 and L2.

For L3, the code has the structure. A `pitfall_patterns` entry needs two or more avoid ids in the draft, plus `how_they_pull` and `steer`, and it renders as "Together, A + B: ... Steer clear: ...". The check's `avoid[].shares_pieces_with` is the only evidence it gives for pitfalls that come together, and it has these limits:
- It reads only the try ids in `shows_as`. It never reads the claims' instances, which `lookalike_candidates` and the drift view both read.
- Two habits whose claim instances sit together in t2 and t4 show no shared piece when the agent's `shows_as` quotes come from different pieces (case 2f).
- Nothing compares a pattern with that evidence. A pattern saying "They always come in the same piece" over two items that share no piece goes to "Save" (case 2g).
- Two pitfalls that do share a piece, with no pattern written, also go to "Save" (case 2i). No line in `invites.ts` invites the assessment, and the arrival text never names `pitfall_patterns`.

So the right-side case works only when the agent's own `shows_as` happen to share a piece.

**Where in the code.**
- `app/src/voice/content.ts` 13-14: `Avoid` and `PitfallPattern` shapes.
- `app/src/voice/content.ts` 122, 126: `shows_as` (checked refs, may be empty) and `steer`.
- `app/src/voice/content.ts` 131-136: `pitfall_patterns`, two or more avoid ids, `how_they_pull`, `steer`.
- `app/src/voice/check.ts` 119: `steer` read for two or more real words.
- `app/src/voice/check.ts` 192: `shares_pieces_with` compares `shows_as` try ids only. Compare `check.ts` 194 (lookalikes) and `drift.ts` 9-12, which add claim instances.
- `app/src/voice/check.ts` 219-228: `next` never names shared pieces or pitfall patterns.
- `app/src/voice/render.ts` 51-57: Steer away from, and the "Together, ..." line.
- `app/src/instructions.ts` 115: the draft shape lists `avoid` fields and ends in `...`.
- test:voice line 98: one avoid id in a pattern is refused.
- Walkthrough line 1247, "I.C.2 (stand-in) (g)", passes.

**What already holds.**
- Own case 2a: the file lists "Opening with There is. [there]" and "Softening with Maybe. [maybe]".
- Own case 2b: a `shows_as` quote not in t2 is refused.
- Own case 2e, the right side: with both `shows_as` quotes in t2, `there` and `maybe` each list the other under `shares_pieces_with`, and the pattern renders.

**The one next case.** Take avoid items `there` (`ct`, instances in t2 and t4) and `maybe` (`cm`, instances in t2 and t4), with `shows_as` quotes from t2 and t4 respectively. `GET /voice-skills/:id/draft/check` should list them as sharing t2 and t4, because it reads the claims' instances as well as `shows_as`. Today both return `shares_pieces_with: []` (own case 2f).

---

## I.C.3 contrast chosen moves against avoided ones

**Skill.** I.C.3 contrast chosen moves against avoided ones.

**Where it sits.** L2.

**Why.** The check lists a lookalike candidate when a move's example shares a try, or a run of three stems, with an avoid item's `shows_as` or its claim instances. While no lookalike is written, `next` asks "These two share wording in try t2. Which one is this passage?". A `lookalikes` entry takes a move and an avoid item from the draft, two quotes checked word for word, and a `boundary`. An `ambiguous` entry takes a checked passage, `features`, `traced_to` (a move or avoid id), and a `boundary`. The file renders both under "Lookalikes". That is L2.

L3 is not held on a clear case. An `ambiguous` passage that is exactly an instance of the maybe habit can be traced to the fact move. That passage is "Maybe it was always there.", the claim `cm` instance and the avoid item's own `shows_as`. It is stored, the check says nothing, and the file says "It is the move ..." (case 3d). The check already holds `habitQuotes` and `overlaps()`, but it runs them only on move examples, never on `ambiguous` passages or `lookalikes` quotes.

**Where in the code.**
- `app/src/voice/content.ts` 15-16: `Lookalike` and `Ambiguous` shapes.
- `app/src/voice/content.ts` 137-144: `lookalikes`. Ids must be in the draft and quotes are checked refs, with no tie to the move's examples or the habit's instances.
- `app/src/voice/content.ts` 145-153: `ambiguous`. `features` are free text and `traced_to` is any move or avoid id.
- `app/src/voice/check.ts` 178-181: `habitQuotes`. `check.ts` 185: `overlaps` applied to move examples only.
- `app/src/voice/check.ts` 193-202: `lookalike_candidates`.
- `app/src/voice/check.ts` 222: the lookalike ask is the next move only while `c.lookalikes` is empty.
- `app/src/voice/match.ts` 34-45 (`overlaps`), 48-56 (`sharedRun`).
- `app/src/voice/invites.ts` 18: `lookalikeAsk`.
- `app/src/voice/render.ts` 58-62: Lookalikes, with "The move:" / "The habit:" and "It is the move ... / the habit ...".
- test:voice line 114 (assertion at line 120): a lookalike candidate for fact/there.
- Walkthrough lines 1224 and 1248 pass.

**What already holds.**
- Own case 3a: a fact example from t2 (qualified) brings candidates fact/there and fact/maybe, and `next` is the lookalike ask.
- Own case 3b: a pair with "The kettle boiled at six." as the move and "There is a crack in the cup." as the habit is stored and rendered with its boundary, and `next` moves on to Save.
- Own case 3g, the right side: "There is a dog asleep on the step." traced to `there` renders "It is the habit "Opening with There is"".

**The one next case.** An `ambiguous` entry with passage "Maybe it was always there." (t2) and `traced_to: "fact"` should get a line from `GET /voice-skills/:id/draft/check`. The line says the passage matches the maybe softening habit's instance word for word and asks which one it is. The check already holds both quotes in `habitQuotes`. Today it passes with no line and `next` is "Save the draft as the next version ..." (own case 3d).

---

## Observations and notes:

- `app/src/instructions.ts` line 115 shows the draft shape up to `avoid` and then `...`, so the arrival text never names `pitfall_patterns`, `lookalikes`, or `ambiguous`. `lookalikeAsk` (`invites.ts` line 18) points at a lookalike without giving the field shape.
- `app/src/voice/content.ts` line 121 checks `said` as a substring, so a one-word `said` such as "room", or "it", passes as what the agent said (own case 1e).
- `app/src/voice/content.ts` line 121 uses `claims.some`, so an avoid item citing `ct` and `cm` passes with a `said` from `ct` alone, and `cm`'s effect is never written (own case 1g).
- `app/src/voice/content.ts` line 122 accepts an empty `shows_as`, and the check stays silent: the file prints the habit with no "Shows as" line (own case 2c).
- `app/src/voice/content.ts` line 122 never compares `shows_as` with the habit's claim instances. "It held." given as the There is habit's `shows_as` then flags the land move's own example as showing that habit (`check.ts` line 180). It also marks "It held." as a habit in the drift view (`drift.ts` line 10) (own case 2d).
- `app/src/voice/invites.ts` line 36 adds a period after a habit name that already ends in one, so the flag reads "Opening with There is.." (own case 2d).
- `app/src/voice/content.ts` line 134 needs two or more avoid ids, so one pitfall recurring across pieces (`there` in t2 and t4) cannot be written as a pattern (own case 2h; test:voice line 98). `PLAN.md` line 67 reads "recurring or combined" as recurring together.
- `app/src/voice/content.ts` lines 141-142 do not tie `move_quote` to the move or `habit_quote` to the habit. A pair with the two quotes swapped is stored and renders "The move: "There is a crack in the cup."" (own case 3c).
- `app/src/voice/content.ts` line 149 does not read `features` against the passage, so "opens with There is" on "The kettle boiled at six." is stored (own case 3e).
- `app/src/voice/check.ts` line 222 asks only about the first candidate, and only while no lookalike is written. With fact/there written, land/there, land/maybe, and fact/maybe never become the next move (own case 3f).
- `app/src/voice/check.ts` line 197 makes a candidate from a shared try alone, with `words: null`, so every habit with an instance in that try pairs with the move (own case 3a).
- `MANIFEST.md` lines 19-21 claim L3* for all three rows. The stand-in walkthrough shows the right side of each row, and no wrong-side case.

## Checks (from `app/`, in order)

| Check | Result |
|---|---|
| `npm install` | up to date, 82 packages audited, 0 vulnerabilities (exit 0) |
| `npm run db:local` | wrangler 4.166.0, "No migrations to apply!" (exit 0) |
| `npm run typecheck` | `tsc --noEmit`, exit 0 |
| `npm run test:feedback` | 19 of 19 pass |
| `npm run test:prompts` | 8 of 8 pass |
| `npm run test:split` | 6 of 6 pass |
| `npm run test:terms` | 6 of 6 pass |
| `npm run test:styles` | 10 of 10 pass |
| `npm run test:lookback` | 32 of 32 pass |
| `npm run test:layers` | 8 of 8 pass |
| `npm run test:stacks` | 14 of 14 pass |
| `npm run test:voice` | 18 of 18 pass |
| `npm run walkthrough` | First run: 121 of 122, with "MISS walkthrough ran to the end (TypeError: fetch failed)" after "a pull note quotes the piece". The local server stopped answering partway, and this was not `keys_per_day`. I ran it once more on its own and got **310 of 310 checks passed**, including all five I.C lines. |
| `npm run check:deploy` | exit 1, "Deploy holds: 4 item(s)": TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`. These are the four expected holds, not code failures. |

Afterwards I ran `git checkout -- app/package-lock.json` from the repo root. `npm install` had not changed the lockfile this time.

My own cases are in `locate/02-02-C-run1-locator1-cases.mjs`, and their output is in `locate/02-02-C-run1-locator1-cases.out.txt`. The script imports `app/src/voice/` content, sources, check, save, render, and drift read-only, and writes nothing under `app/`. It uses the fixture from `app/test/voice.test.ts` lines 20-68, and qualifiers are added where a case says so. It ran on this computer (node v25.0.0), and its output matched a second run of the same file at `83f73d5` line for line.

## Line ranges from the Chair

None needed. Every listed file was read in full at `83f73d5`, from a `git archive` of that commit.

## Housekeeping

- The checks ran one at a time. The walkthrough stopped its own dev server both times, and afterwards no wrangler or workerd process was running. My case script ran and exited.
- `app/` is unedited, and `git status --short -- app` is empty. `app/package-lock.json` was restored.
- The new files are this report and its two case files in `02-02-saving-voice-skill/locate/`. Untracked locate files from earlier runs, in 02-01, 02-02, and 02-03, were there before this run.
- Keys, tokens, and `app/.dev.vars` were not read.
