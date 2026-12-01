# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-AC relocate

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-AC relocate: Domain I (Voice skill authoring), threads Make the skill usable (I.A.1, I.A.3) and Record what to avoid (I.C.1–3) · Dec 1, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | I, Voice skill authoring. Threads Make the skill usable (I.A.1, I.A.3) and Record what to avoid (I.C.1, I.C.2, I.C.3). |
| Run | 02-02-AC relocate |
| Commit located | local `main` at `c20e387` (2:58:36 AM CST, Dec 1, 2026; parent `83f73d5`). Both locators ran at this HEAD. This is the I.C lift. I.A.1 lift 2 landed in `83f73d5` and is relocated here. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `c20e387` (slice run 15bb1e71, v1, session `1925caee`; sentences unchanged) |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | I.A.1 Keep the skill short, I.A.3 Check standalone usability, I.C.1 identify old habits to exclude, I.C.2 list voice pitfalls to steer away from, I.C.3 contrast chosen moves against avoided ones. I.A.2 and I.B were not in this relocate. |
| Prior place | 02-02-A relocate 1 at `004e435`: I.A.1 L2*, I.A.2 L3* (carried from run 1 at `35d3699`), I.A.3 L3*. 02-02-B run 1 at `35d3699`: I.B.1 L3*, I.B.2 L2*, I.B.3 L2*. 02-02-C run 1 at `83f73d5`: I.C.1 L2*, I.C.2 L1*, I.C.3 L1*. Lift 2 at `83f73d5` closed I.A.1’s A6 (missing parts before trim; the split trim ask; `saveLengthGate`). The I.C lift is `c20e387`. |

Both locator files are on disk: `02-02-saving-voice-skill/locate/02-02-AC-relocate-locator1.md` (2:15:54 PM CST) and `02-02-AC-relocate-locator2.md` (2:14:10 PM CST). Locator 1 also saved `02-02-AC-relocate-locator1-cases.mjs` (2:14:15 PM CST) and `02-02-AC-relocate-locator1-cases.out.txt` (2:14:20 PM CST), beside the reports. Locator 2 ran cases from `%TEMP%\l2ac-cases.mjs` (output in `%TEMP%\l2ac-cases.out.txt` and a utf-8 copy `l2ac-cases.utf8.txt`); there is no Locator 2 cases file in the locate folder. The earlier 02-02-A, 02-02-B, and 02-02-C files were left untouched. `app\` was left unedited, and both locators restored `app/package-lock.json`.

The Locating Chair read both reports in full and checked the cited file:line ranges in `app/src/voice/` at `c20e387` (read-only). The cases they rely on are real in Locator 1’s case output and in Locator 2’s reported results. Citation slips are noted under Observations and notes; they do not move any level. The chair ran no tests.

Both locators’ checks, from `app/`: typecheck clean; test:voice 21 of 21; walkthrough 316 of 316, with no `keys_per_day` hit; check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`).

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.A.1 | Keep the skill short | L3 | L3 | Yes | L3* |
| I.A.3 | Check standalone usability | L3 | L3 | Yes | L3* |
| I.C.1 | identify old habits to exclude | L3 | L3 | Yes | L3* |
| I.C.2 | list voice pitfalls to steer away from | L3 | L3 | Yes | L3* |
| I.C.3 | contrast chosen moves against avoided ones | L3 | L3 | Yes | L3* |

I.A.2 State when to use it was not relocated. It carries forward at L3* from 02-02-A run 1. I.B.1, I.B.2, and I.B.3 were not relocated; they stay at the 02-02-B run 1 places (I.B.1 L3*, I.B.2 L2*, I.B.3 L2*).

Why, per skill. Each row is held to 02-02’s own code at `c20e387` and its own level sentence. Prior recorded levels are not used as evidence.

- **I.A.1, L3\*.** Lift 2, already in at `83f73d5` and still the work at `c20e387`, closes the case relocate 1 named. At version 9, with What changed alone past 600 words, a short draft missing `use_when` and `steer_clear_when` now gets "Write the missing parts: when to use, when to steer clear." and not the trim ask (Locator 1 A6: 844 words, 637 of them not cuttable; Locator 2 A6: the same 637 of history, 854 words). A complete draft at that point gets the split trim ask: the words in the parts the agent wrote, the words in history and the frame, and the three biggest cuttable parts with their words (Locator 1 A6b; Locator 2 A-full). A check still at or under 600 says Save, and a save whose `changes` would carry the file past 600 is held until the draft is cut or the save carries `trim` with `kept` and `needs` (Locator 1 A1d: check at 600 words, save held at 808; Locator 2 A1d: check at 533, save held at 741). A short version 1 still goes straight to save. Missing parts still come before the trim ask (`check.ts` 314–316). Both locators place L3. The chair records L3*.

- **I.A.3, L3\*.** Relocate 1 sat this at L3*, and the I.C lift does not drop it. A complete draft comes back clean and says Save; a `use_when` of "stuff" / "x" reads as unclear; shorthand is still named in the move sentence and the steer (U1, U2, shorthand). A draft missing its when parts, even at a short file, gets "Write the missing parts: when to use, when to steer clear." (Locator 1 U-missing). The I.C lift deepens the same substance read: `said`, `as_pitfall`, `habit`, empty `shows_as`, pitfall-pattern lines, lookalike boundaries, and ambiguous features now take the real-words rule (`check.ts` 126–141). Both locators keep this at L3. The chair records L3*.

- **I.C.1, L3\*.** `habitAudit` reads standing default claims against avoid (`check.ts` 160–166). A draft that cites only `there` now names `cm` (maybe softening) as missing, `next` is `habitMissingAsk`, and version 1 returns 409 until the habit is added or `left_out` says why (Locator 1 1f; Locator 2 C4; `check.ts` 307; `save.ts` 50–51, 59–61). `said`, `as_pitfall`, and the habit name take the real-words rule, so said "a" and as_pitfall "x" read as too little, and a pitfall made only of the said words is named (Locator 1 1h, 1i; Locator 2 C5, C-copy; `pitfallCopies` at `check.ts` 102–106). The default-only claim guard still holds. That is L3: each named habit is either interpreted as a specific pitfall or accounted for. The remaining edges stay in the notes and do not move the level. Both locators place L3. The chair records L3*.

- **I.C.2, L3\*.** `shares_pieces_with` now reads each habit’s `shows_as` and its claim instances (`check.ts` 234–235, 252). With `there`’s passage in t2 and `maybe`’s in t4, the two still list each other, because both claims have instances in t2 and t4 (Locator 1 2f). A move’s own instance standing as the habit’s appearance is flagged: a `shows_as` of "The bus was late again." on the There is item is named as an instance of the fact move (Locator 2 D2b); Locator 1 2d flags "It held." as an instance of land. Empty `shows_as` reads as unclear (Locator 1 2c; Locator 2 D1). Repeated ids and the same group twice are refused. Combined pitfalls can be written as a pattern with `how_they_pull` and `steer`. Both locators place L3. The chair records L3*.

- **I.C.3, L3\*.** Each lookalike quote is read against its side (`check.ts` 171–173, 257–266). A pair with the quotes swapped is flagged and `next` asks "Which side does each quote belong to?"; the right-way pair stays clean and goes to Save (Locator 1 3c; Locator 2 E3). Candidates stay open per move and habit pair, so writing fact/there does not quiet the others (Locator 1 3f; Locator 2 E2; `check.ts` 286, 312). An ambiguous passage that holds a habit’s instance word for word, with nothing from the move’s side, is flagged when traced to the move: "Maybe it was always there." traced to `fact` is named (Locator 1 3d; Locator 2 E4; `check.ts` 269–276). The mirror case also holds (Locator 1 3e). Both locators place L3. The chair records L3*.

### Disagreement / arbitration

None. Both locators place all five skills at L3. The chair records L3* on each. There is no split to arbitrate, and no Jev call.

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move any of the five levels.

- A thin pitfall does not block the save. The check names a too-thin `said` or `as_pitfall`, an empty `shows_as`, a swapped lookalike, or a bad ambiguous trace, and version 1 can still go through (`planSave`; Locator 1 1h; Locator 2 C5, D1, E3, E4).
- The habit gate runs in version 1 only. `habitAudit` does not read a saved version’s `left_out` (`check.ts` 160), so after version 1 is saved with `cm` left out on purpose, a later check of the same draft still names `cm` as missing. A revision that drops the habit can save at version 2 (`save.ts` 56–61; Locator 1 1f-later; Locator 2 C-v2).
- `said` can still be a vague span. `content.ts` 121 checks `said` with `includes`, so "the reader" (two real words from the claim, not the whole effect) stores and reads as clear (Locator 1 1j; Locator 2 C-said). `function`, `future_intent`, and `qualifiers` still sit in `said_texts` (`sources.ts` 41), so "a habit, not a choice" can render as what the habit does (Locator 2 C6).
- An avoid item can still cite two claims with a `said` from only one of them (`content.ts` 121, `claims.some`; Locator 1 1g). Both claims then count as included.
- `check.ts` 255 names `pitfall_candidates` when two habits share pieces and no pattern covers them, but that line never becomes `next`. With a clean draft, `next` is still "Save the draft…" (Locator 1 2i; Locator 2 D3).
- A single recurring pitfall has no pattern home: `avoid_ids` must be two or more distinct items (`content.ts` 135; Locator 1 2h; Locator 2 D6). A pattern can also be stored for two habits that share no piece, and `how_they_pull` is not read against the pieces (Locator 2 D5).
- Features are not read against the passage unless the quote is an instance of the other side (`content.ts` 149; `check.ts` 269–276). Wrong-side traces of an instance are now flagged (Locator 1 3e). A feature list that does not describe a correctly traced passage, or a passage on neither side, is still stored without a line about the features (Locator 2 E5, E6).

Also still present, and also gray:

- Version 1 can still save with no use sections. The check names them missing; the save does not hold on them. Unchanged since run 1 (Locator 1; Locator 2 A3-v1).
- `length.parts_a_reader_needs` still lists three parts, while `standalone` has four keys, leaving "when to steer clear" out of the list (`check.ts` 301; Locator 1).
- At version 9 a thin pitfall is already `steer_away_from: unclear`, and `next` is still the trim ask (`check.ts` 314–317; Locator 2 A-v9 thin pitfall).

Citations checked at `c20e387`:

- Locator 2 I.A.1 cites `invites.ts` 15–16 as `trimAskSplit`. Those lines are `moveInstanceFlag` and `OUTSIDE_HABIT_FLAG`. `trimAskSplit` is at `invites.ts` 23–24, which is where Locator 1 cites it. The A6, A-full, and A1d cases themselves hold.
- Locator 2 I.C.2 cites `invites.ts` 16–18, 23. The I.C.2 invites are 15–17 and 22. Line 18 is `swapFlag`; line 23 starts `trimAskSplit`.
- Locator 2 I.C.3 cites `invites.ts` 19–22. The I.C.3 invites are 18–21 and 28. Line 22 is `pitfallCandidateLine`.
- Locator 2 I.A.1 cites `check.ts` 12–50 as `lengthSplit` and `fileCount`. `lengthSplit` is 33–50; `fileCount` is 52–56.
- The other cited ranges in both reports match the code at `c20e387`.

Housekeeping. Locator 1’s header is "Locate 02-02-AC, relocate: Locator 1". Locator 2’s header is "Locate 02-02-AC, relocate, Locator 2". Neither file self-names a persona. Locator 1’s summary said I.C.2 was up from L2 (it was recorded at L1* in run 1). Locator 2’s summary said I.A.1 stayed at L3 (it was recorded at L2* after relocate 1). The chair does not use those prior places as evidence. Locator 2 also notes a few matrix sentences that still pull oddly (I.C.1 L2 against I.C.2 L4; I.C.2 L1 and L3 wording; I.C.3’s "ambiguous examples"). Those are for the Decider; they do not change a recorded level. Both locators report `check:deploy` exit 1 on the four expected holds, and both restored `app/package-lock.json`. The Locating Chair did not inspect or edit that file. Locator 2’s case script stayed in `%TEMP%`; the chair did not delete it.

### Chair take

All five skills in this relocate sit at L3*. I.A.1 moves up from L2* at `004e435`: when history alone is past 600 words, a draft missing its when parts is asked to write them, the trim ask now splits what can be cut from what cannot, and a save that would pass 600 because of `changes` is held. I.A.3 holds at L3* from relocate 1; the I.C lift deepens the substance read and does not drop it. I.C.1 moves up from L2*, and I.C.2 and I.C.3 move up from L1*, at `c20e387`: a named habit left out of avoid is asked for and gates version 1, shared pieces are read from claim instances, a move’s line standing as a habit’s appearance is flagged, swapped quotes are named, each lookalike pair stays open on its own, and a habit instance traced to a move is flagged. The edges in the notes stay gray and do not take any of these rows back. I.A.2 carries forward at L3*. I.B.1 stays at L3*; I.B.2 and I.B.3 stay at L2*, still below L3, and were not relocated. Every recorded level carries a star: the evidence is the Builder’s own tests and walkthrough, and a cold recheck is owed. 02-02-D through 02-02-I are not yet located.

### Final recorded levels

All of 02-02 so far, folding this relocate into the A (after relocate 1), B, and C records.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | Relocate 2, at `c20e387` (lift 2 landed in `83f73d5`). Up from L2* at `004e435`. A6 now holds: missing parts come before trim when history alone is past 600; the trim ask splits what can be cut from history; a save that would pass 600 because of `changes` is held. |
| I.A.2 State when to use it | L3* | Carries forward from run 1 at `35d3699`. Not in this relocate. The draft check has read its fields since `004e435`. Kind `fit` is unchanged. |
| I.A.3 Check standalone usability | L3* | Recheck at `c20e387`. Holds from relocate 1 at `004e435`. The I.C lift deepens the substance read and does not drop the level. |
| I.B.1 pick chosen repeats only | L3* | First place, at `35d3699`. Not relocated. At `c20e387`, `left_out` also accepts a named habit (for I.C.1); the taste-claim path is otherwise unchanged. |
| I.B.2 write each move as a plain sentence | L2* | First place, at `35d3699`. Still below L3. Not relocated. |
| I.B.3 attach an example from a piece | L2* | First place, at `35d3699`. Still below L3. Not relocated. |
| I.C.1 identify old habits to exclude | L3* | Relocate at `c20e387`. Up from L2* at `83f73d5`. A named habit left out of avoid is asked for, and version 1 is held; thin or copied pitfalls are named. |
| I.C.2 list voice pitfalls to steer away from | L3* | Relocate at `c20e387`. Up from L1* at `83f73d5`. "The bus was late again." is flagged as the fact move’s line; empty `shows_as` is unclear; `shares_pieces_with` reads claim instances. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Relocate at `c20e387`. Up from L1* at `83f73d5`. Swapped quotes are flagged; each pair stays open on its own; a habit instance traced to a move is named. |

02-02-D through 02-02-I are not yet located.

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-AC-relocate-chair`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
