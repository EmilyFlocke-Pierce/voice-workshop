# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-B relocate

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-B relocate: Domain I (Voice skill authoring), thread Write chosen moves with examples · I.B.2 and I.B.3 only · Dec 1, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | I, Voice skill authoring, thread Write chosen moves with examples |
| Run | 02-02-B relocate |
| Commit located | GitHub `main` at `4f0cca486023a2bc03e4dc8dc94dba6e596238ae` (4:31:05 PM CST, Dec 1, 2026; parent `c20e387`). This is the I.B.2 / I.B.3 lift. Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `4f0cca4` (slice run 15bb1e71, v1, session `1925caee`; I.B.2 and I.B.3 sentences unchanged since run 1) |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | I.B.2 write each move as a plain sentence, I.B.3 attach an example from a piece. I.B.1 and every other row were out of scope. |
| Prior place | 02-02-B run 1 at `35d3699`: I.B.1 L3*, I.B.2 L2*, I.B.3 L2*. I.A.1 L3*, I.A.2 L3*, I.A.3 L3*, and I.C.1–3 L3* were recorded at `c20e387` (02-02-AC relocate). 02-02-D through 02-02-I are not yet located. |

Both locator reports were read in full from copies on the box: `02-02-saving-voice-skill/locate/02-02-B-relocate-locator1.md` and `02-02-B-relocate-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-b-relocate`, with own cases in `locate/02-02-B-relocate-locator1-cases.mjs` and `.out.txt`. Locator 2 ran from a clone at `%TEMP%\vw-b-reloc`, with cases in `%TEMP%\l2br-cases.mjs` and `l2br-more.mjs`. The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones.

The Locating Chair checked the cited file:line ranges in `app/src/voice/` at `4f0cca4` in the box clone `/workspace/voice-workshop-gh` (read-only). The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. On the box, `npm run test:voice` at this commit passed 23 of 23 (Node type stripping, no secrets, no install). The chair did not run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 23 of 23; walkthrough 323 of 323, including the I.B.2 and I.B.3 lift lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`).

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| I.B.2 | write each move as a plain sentence | L3 | L3 | Yes | L3* |
| I.B.3 | attach an example from a piece | L3 | L3 | Yes | L3* |

I.B.1 pick chosen repeats only was not relocated. It carries forward at L3* from 02-02-B run 1.

Why, per skill. Each row is held to 02-02’s own code at `4f0cca4` and its own level sentence. Prior recorded levels are not used as evidence.

- **I.B.2, L3*.** L3 asks the work to differentiate the chosen moves so each sentence expresses a distinct behavior, and to leave out repeats the agent did not choose. `sentenceShape` (`check.ts` 204–215) names a line that does not end as a sentence, a line under five words, a "Label: ..." form, a list of labels with no colon (`labelList`, 197–203), and a line of five or more words that holds fewer than four real words. Shape and overlap come together in `moveReads` (220–234). Open findings become `next` after the habit and lookalike asks (`check.ts` 365–366) and hold the save through `shapeGate` (`save.ts` 63–65, 92–93, 99–100): 409, nothing stored, until the move is rewritten or `moves_kept` carries a why of four or more real words (`readKept`, `save.ts` 44–54). A complete sentence such as "I end a piece on a short sentence that lets it land." comes back with no shape line and, when the earlier asks are already clear, says save (Locator 2 J-clean). The run 1 cases now hold through the save: "Short endings, plain facts, quiet tone." and "Landing: short" are named, `next` asks to rewrite, and version 1 is 409 (Locator 2 J2, J3; Locator 1 2e, including "Landing: short last line."). Overlap pairs hold the same way. That is L3. L4 would need the sentences organized into an account of how the moves work together; both locators name that this is not in the code. Both locators place L3. The chair records L3*.

- **I.B.3, L3*.** L3 asks the work to validate that each passage demonstrates a chosen repeat rather than an incidental feature or an old habit, and to replace or qualify examples that could mislead. `exampleFlags` (`check.ts` 251–269) still flags an old habit’s passage, a piece outside the pattern’s instances, and an example carried onto a revised move, and now also flags an example in an instance piece that does not carry the instance wording (`NOT_INSTANCE_FLAG`, line 264). On an unqualified flagged example, `next` is `flaggedAsk` (line 358). Version 1 is held (`exampleGate`, `save.ts` 58–61, 87–88): 409, nothing stored, until the example is replaced or qualified. "The kettle boiled at six." on `land` from t1 is flagged and version 1 waits (Locator 1 3b; Locator 2 K6). The mid-piece "I was glad of the quiet." from t3 is the same (Locator 2 K7). "It held." from t1, and a longer t1 quote that still holds those words, stay clean. A qualifier keeps the flags visible and lets the save through. A revision is not save-gated on these flags; the flag still holds `next`. That is L3. L4 would need each passage and its explanation synthesized into a model of how the move creates this voice. Both locators place L3. The chair records L3*.

### Disagreement / arbitration

None. Both locators place I.B.2 and I.B.3 at L3. The chair records L3* on each. There is no split to arbitrate, and no Jev call.

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move either level.

- "Short sentences at the very end." still has no shape flag (Locator 1 2a; Locator 2 fragment). The chair ran `sentenceShape` at this commit: it returns `[]`. The line ends as a sentence, has five or more words, is not a colon label or a list of labels, and has four or more real words.
- A paraphrase of the same landing under a different claim is not named as overlap (Locator 1 2c; Locator 2 J4). Overlap still needs a shared claim or `shareMost` stems (`check.ts` 226, 243–247).
- Two moves that share a claim id are named as a pair, and `next` and the save hold, even when the sentences are distinct acts (Locator 1 2d; Locator 2 J6). A lone move that cites two claims and has no partner stays clean.
- A habit flag on an example, on its own, holds `next` and does not hold the version 1 save. `holdsSave` (`check.ts` 271) is only `OUTSIDE_FLAG` or `NOT_INSTANCE_FLAG` (Locator 1; Locator 2 habit-only).
- On a later version, an unqualified instance-wording flag still holds `next` and does not hold the save. `exampleGate` runs on version 1 only (`save.ts` 58–61, 84–88). Both locators treat this as the intended rule.
- When a draft has both an unanswered lookalike and a label-list move, `next` is the lookalike ask (`check.ts` 364–366) and the version 1 save is still 409 on shape (`save.ts` 63–65, 92–93). The check’s `next` and the save-gate disagree (Locator 2, lookalike + label).
- `habitFlag` (`invites.ts` 46) adds a period after the habit name, so a name that already ends in one prints with two (Locator 1; Locator 2).
- I.A.1 and I.A.3 were not in this relocate, and their own checks are unchanged (`fileCount`, `lengthSplit`, `saveLengthGate`, `partsRead`). `moveAskLine` now sits in `next` at `check.ts` 366, before missing parts (369) and trim (370). A draft that also has an open shape or overlap finding gets the I.B.2 ask instead of those I.A.1 or I.A.3 asks. The I.A.1 and I.A.3 cases still hold when shape and overlap are already clear.
- `npm install` in both locators’ fresh clones reported 3 high-severity vulnerabilities. Both left the lockfile alone and restored `app/package-lock.json`. This is for the Builder; it does not move a level.

Citations checked at `4f0cca4`:

- Locator 1’s `save.ts` 44–57 for `readKept` overruns the function. `readKept` is 44–54; lines 56–61 are the `exampleGate` comments and function.
- Locator 1’s `check.ts` 218–238 for `moveReads` / `moveAsk` stops one line early: `moveAsk` returns at 239.
- Locator 2’s observations line says "`exampleGate` on revisions only." The same report’s I.B.3 code section states the rule correctly: `exampleGate` runs on version 1 only (`save.ts` 56–60, 84–88). The K-v2 behavior they report (a later save goes through; `next` still asks) matches the code.
- Locator 2’s header names the thread "Name the chosen moves." The matrix thread is "Write chosen moves with examples."
- The other cited ranges in both reports match the code at `4f0cca4`, including `sentenceShape` 204–215, `exampleFlags` 251–269, `shapeGate` 63–65, `exampleGate` 58–61, `next` 365–366, and the `routes.ts` kept lines.

Housekeeping. Locator 1’s header is "Locate 02-02-B relocate: Locator 1". Locator 2’s header is "Locate 02-02-B, relocate, Locator 2". Neither file self-names a persona. Locator 1’s summary said I.B.2 stayed at L3; run 1 recorded it at L2* after chair arbitration. The chair does not use that prior place as evidence. Both locators report `check:deploy` exit 1 on the four expected holds, and both restored `app/package-lock.json`. Locator 2 notes leftover scratch in `%TEMP%` (the clone, persist folders, and case scripts); the chair did not delete them.

This record should be copied to `C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-B-relocate-chair.md`.

### Chair take

I.B.2 and I.B.3 both sit at L3*. The run 1 cases now hold through the save: a label list and a colon label are named and version 1 is held until a rewrite or a `moves_kept` reason, and "The kettle boiled at six." on `land` is flagged as not carrying the instance wording, with version 1 waiting until it is replaced or qualified. "It held." stays clean, and a complete sentence still says save. The leftover edges — a period-ended noun phrase with no shape flag, a paraphrase under a different claim, a shared-claim pair of distinct acts, a habit flag that holds `next` only, and a revision that is not save-gated on example flags — stay gray and do not take either row back. Every recorded level carries a star: the evidence includes the Builder’s own tests and walkthrough, and a cold recheck is owed. 02-02-D through 02-02-I are not yet located.

### Final recorded levels

All of 02-02 so far, folding this relocate into the A (after the AC relocate), B, and C records.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | Relocate 2, at `c20e387` (lift 2 landed in `83f73d5`). Not in this relocate. `moveAskLine` now precedes missing parts and trim in `next` (`check.ts` 366–370) when a shape or overlap finding is also open; the I.A.1 checks themselves are unchanged. |
| I.A.2 State when to use it | L3* | Carries forward from run 1 at `35d3699`. Not in this relocate. |
| I.A.3 Check standalone usability | L3* | Recheck at `c20e387`. Not in this relocate. Same `next`-order note as I.A.1; `partsRead` is unchanged. |
| I.B.1 pick chosen repeats only | L3* | First place, at `35d3699`. Not in this relocate. |
| I.B.2 write each move as a plain sentence | L3* | Relocate at `4f0cca4`. Up from L2* at `35d3699`. A label list and a colon label now hold `next` and the save until a rewrite or a `moves_kept` reason; a complete sentence still says save. |
| I.B.3 attach an example from a piece | L3* | Relocate at `4f0cca4`. Up from L2* at `35d3699`. "The kettle boiled at six." on `land` is flagged and version 1 waits; "It held." stays clean. A later save is not held on these flags. |
| I.C.1 identify old habits to exclude | L3* | Relocate at `c20e387`. Not in this relocate. |
| I.C.2 list voice pitfalls to steer away from | L3* | Relocate at `c20e387`. Not in this relocate. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Relocate at `c20e387`. Not in this relocate. |

02-02-D through 02-02-I are not yet located.

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-B-relocate-chair`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
