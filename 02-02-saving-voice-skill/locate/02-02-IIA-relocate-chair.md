# LOCATE: Voice Workshop · Slice 02-02 · Saving voice skill · 02-02-IIA relocate

Newest run on top. Each run is one domain of at most six skills.

---

## Run 02-02-IIA relocate: Domain II (Skill file saving), thread select storage path · II.A.1 and II.A.2 only · Dec 1, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 02-02, Saving voice skill |
| Domain | II, Skill file saving, thread select storage path |
| Run | 02-02-IIA relocate |
| Commit located | GitHub `main` at `1a4c98b797087b318d0b6f4f583ac3f910d14a57` (10:03:24 PM CST, Dec 1, 2026; parent `4f0cca4`). This is the II.A.1 / II.A.2 lift. Both locators ran at this commit, from clones, not from the Desktop copy of the repo. |
| Matrix | `02-02-saving-voice-skill/criteria.json` at `1a4c98b` (slice run 15bb1e71, v1, session `1925caee`; II.A.1 and II.A.2 sentences unchanged since run 1). Both locators took the sentences from the scope file and confirmed they match `criteria.json`. The scope does not point at the Quilt export, and neither locator fetched it. |
| Locating Chair | Locating Chair |
| Locator 1 | Locator 1 (rewritten base prompt) |
| Locator 2 | Locator 2 (rewritten base prompt) |
| Builder | Builder |
| Decider | Decider |
| Scope | II.A.1 Choose persistent directory, II.A.2 Keep skills together. II.A.3 and every other row were out of scope. |
| Prior place | 02-02-DE run 1 at `4f0cca4`: II.A.1 L2*, II.A.2 L2* (Locating Chair arbitration after Jev ties). II.A.3 L3* and II.B.1–3 L3* carry forward from that run. I.A.1–3, I.B.1–3, and I.C.1–3 sit at L3* from earlier locates. 02-02-F through 02-02-I are not yet located. |

Both locator reports were read in full from copies on the box, taken from `02-02-saving-voice-skill/locate/02-02-IIA-relocate-locator1.md` and `02-02-IIA-relocate-locator2.md`. Locator 1 ran from a clone at `C:\Users\hellz\AppData\Local\Temp\vw-iia-relocate`, with own cases in `locate/02-02-IIA-relocate-locator1-cases.mjs` and `.out.txt`. Locator 2 ran from a clone at `%TEMP%\vw-iia-reloc`, with cases in `%TEMP%\l2iia-cases.mjs` and `l2iia-cases.out.txt`. The Desktop `app\` was left unedited, and both locators restored `app/package-lock.json` in their clones. Locator 2 notes the Desktop repo was also at `1a4c98b` and was used only as the clone source.

The Locating Chair checked the cited file:line ranges in `app/src/voice/` at `1a4c98b` in the box clone `/workspace/voice-workshop-gh` (read-only). The cases they rely on follow the code at this commit. Citation slips are noted under Observations and notes; they do not move any level. The chair did not re-run the walkthrough or `check:deploy`.

Both locators’ checks, from their clones’ `app/`: typecheck clean; test:voice 25 of 25 (the two new tests are the II.A.1 and II.A.2 lifts); walkthrough **325 of 325**, including the II.A.1 and II.A.2 stand-in and lift lines, against a fresh `--persist-to` state folder and `VW_URL` (local-dev vars from `.dev.vars.example` / public walkthrough fixtures); check:deploy exit 1 on the four expected holds (TERMS_VERSION placeholder, empty NEON_AUTH_BASE_URL, `verifyNeonJwt` stub, local-only D1 `database_id`). Locator 1’s walkthrough finished at 10:48 PM CT (America/Chicago) on port 8765. Locator 2 used port 8788.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| II.A.1 | Choose persistent directory | L3 | L3 | Yes | L3* |
| II.A.2 | Keep skills together | L3 | L3 | Yes | L3* |

II.A.3 Verify path survives sessions was not relocated. It carries forward at L3* from 02-02-DE at `4f0cca4`.

Why, per skill. Each row is held to 02-02’s own code at `1a4c98b` and its own level sentence. Prior recorded levels are not used as evidence.

- **II.A.1, L3*.** A home reading still weighs two or more folders with `lasts` yes / no / unsure, requires the three checks, and will not store a named conflict without `settled` (`readings.ts` 90–100). It now also requires `together` of yes, no, or first (`readings.ts` 99–100; `TOGETHER_ASK`, `invites.ts` 36). A chosen `lasts` of no or unsure, `together` of no, or another skill of the key already on file in a different folder, is collected as a hold (`readings.ts` 104–107). If any hold is open and `conflicts` is empty, the reading is refused with `homeHoldAsk` (400, nothing stored, the skill’s `folder` stays unset) (`readings.ts` 108, `invites.ts` 33; `routes.ts` 389). A named and settled conflict commits the chosen path (`routes.ts` 396) and `found.settled_against` keeps the reasons (`readings.ts` 109). A lasting folder with the skills together, or a first skill, still goes straight through. Routes pass the agent’s other skills into the reading (`routes.ts` 383–385). That is L3: the directory is validated against session persistence, agent access, and keeping voice skills together, and what stands against the choice is settled before the location is committed. L4 would need a storage approach that can be redesigned as access or constraints change; today the home is still a single chosen path. Both locators place L3. The chair records L3*.

- **II.A.2, L3*.** While two or more folders sit on file, and the latest `home` reading is after the latest `folder` reading, `folderOpen` (`routes.ts` 35–40) makes `next` `folderAsk` (`invites.ts` 34) on `GET /voice-skills` (`routes.ts` 129), on `GET /voice-skills/:id` after a save (`routes.ts` 176), and on a reading reply after home (`routes.ts` 415–416). A folder reading still requires `files`, and scattered files still need `moved` or `problem` (`readings.ts` 111–117). With two folders on file and nothing listed as scattered, `problem` is now required (`splitStandsAsk`, `readings.ts` 118–120; `invites.ts` 35). A stored move still updates the other skill’s folder when `from` ends with that filename (`routes.ts` 397–401). A later home reading reopens the ask. That is L3: a split is diagnosed, `next` asks for a folder reading, and the reading must move what sits apart or say why the folders stand. L4 would need an organizing structure that groups skills by their relationships as the collection grows; today the only structure is still one shared folder, or a named reason for leaving them apart. Both locators place L3. The chair records L3*.

### Disagreement / arbitration

None. Both locators place II.A.1 and II.A.2 at L3. The chair records L3* on each. There is no split to arbitrate, and no Jev call.

### Observations and notes

Sorted by the Locating Chair from both locators’ notes. These stay gray; they do not move either recorded level. One of them is also flagged below as a possible concern for the Decider, without changing the recorded place.

- `together: "first"` is accepted when another skill already exists in the same folder, and when another skill exists but has no folder yet (Locator 1 own cases; Locator 2 new edges). The on-file hold only fires when another skill’s `folder` is set and differs from the chosen path (`readings.ts` 107). `together: "yes"` versus `"first"` is not otherwise checked against how many other skills exist. The hold still fires when `together` is `"first"` and another skill sits in a different folder.
- The three check fields on a home reading are still required as text and are not compared to the `lasts` or `together` flags (Locator 1 leftover; Locator 2, checks prose versus field). `lasts: no` is now held on its own, so that gap matters less.
- A typo in `moved.from` still stores the folder reading. The route only updates a skill when `from` ends with that skill’s filename (`routes.ts` 400–401), so a typo moves nothing. Because `folderOpen` treats any later folder reading as answering the ask (`routes.ts` 38–39), that typo reading can clear `next` while two folders remain on file. Both locators name this. See the possible concern below.
- `folderOpen` looks at every `home` and `folder` reading under the key, not only the current skill (Locator 2). A folder reading on the first skill can answer the ask after a second skill’s home, which is the walkthrough’s path.
- I.A.2, I.A.3, II.A.3, II.C.2, II.C.3, and the door into III.A were not in this relocate, and their own checks are unchanged. After a home reading is stored, `folderAsk` precedes the rest of `next` (fit, standalone, summary, notice, check, then drift) when a split is open (`routes.ts` 415–416). `GET /voice-skills/:id` after a saved version uses `folderOpen` before the drift ask (`routes.ts` 176). Those rows’ cases still hold when a split is not open, or once a folder reading has followed the latest home. Drift readings with a `drift_id` keep their own `next`.
- `npm install` in Locator 1’s fresh clone reported 3 high-severity vulnerabilities. The lockfile was left alone and restored. This is for the Builder; it does not move a level.

**Possible concern, II.A.2 typo in `moved.from`.** II.A.2’s L3 sentence asks the work to diagnose whether the skills folder keeps related files together, and to move scattered files or raise a path problem when the arrangement breaks down. The clear cases on both sides of that line now hold: a silent split is refused, a real move groups the files, a problem lets a split stand on purpose, and `next` leads with the folder ask until a folder reading follows the latest home. The typo is a softer edge of the second clause: the agent can send a move that does not match any skill, the reading still stores, and the required ask goes quiet while the split remains. The workshop treated the arrangement as handled when the move did not take. The Locating Chair records L3* with both locators, under the stop rule that gray edges are recorded and not chased. This is named for the Decider. If the ask should stay open until the folders actually collapse or a problem is named, that is a follow-up for the Builder, not a drop of the recorded place.

Citations checked at `1a4c98b`. The ranges both locators give for the home hold, `together`, `settled_against`, `folderOpen`, `folderAsk`, `splitStandsAsk`, the `folder` write, and the `next` order match the code. Small slips that do not move a level: both cite `folderOpen` as `routes.ts` 34–39; the comment is at 34, the function is 35–40 (the closing brace is 40). Locator 1’s `readings.ts` 101–107 for the holds includes the comment and setup; the hold lines themselves are 105–107.

Housekeeping. Locator 1’s header is "Locate 02-02-IIA relocate: Locator 1". Locator 2’s header is "Locate 02-02-IIA, relocate, Locator 2". Neither file self-names a persona. Locator 1’s summary said both rows stayed at L3; 02-02-DE recorded them at L2* after chair arbitration. The chair does not use that prior place as evidence. Both restored `app/package-lock.json` and report `check:deploy` exit 1 on the four expected holds. Locator 2 notes leftover scratch in `%TEMP%` (the clone, persist folder, and case scripts); the chair did not delete them.

This record should be copied to `C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-IIA-relocate-chair.md`.

### Chair take

II.A.1 and II.A.2 both sit at L3*. The DE cases now hold through the store: a chosen path with lasts "no" or "unsure", or with the skills apart, or with another skill already on file in a different folder, is 400 and leaves `folder` unset until a conflict is named and settled; a clean, lasting folder still goes straight through. With two folders on file, the list, the skill page, and every reply after a home reading lead with the folder ask until a folder reading follows the latest home, and a reading that names nothing apart and no problem is refused. The leftover edges — `together: "first"` when another skill already exists in the same folder or has no folder yet, check text not compared to the flags, and a typo in `moved.from` that can clear the ask while the split remains — stay gray. The typo is the one possible concern, named above; it does not change the recorded place. Every recorded level carries a star: the evidence includes the Builder’s own tests and walkthrough, and a cold recheck is owed. 02-02-F through 02-02-I are not yet located.

### Final recorded levels

All of 02-02 so far, folding this relocate into the A (after the AC relocate), B relocate, C, DE, and this II.A relocate.

| Skill | Level | Note |
|---|---|---|
| I.A.1 Keep the skill short | L3* | Relocate 2, at `c20e387` (lift 2 landed in `83f73d5`). |
| I.A.2 State when to use it | L3* | Carries forward from run 1 at `35d3699`. Not in this relocate. `folderAsk` can precede fit in `next` when a split is open (`routes.ts` 415–416); the I.A.2 check itself is unchanged. |
| I.A.3 Check standalone usability | L3* | Recheck at `c20e387`. Not in this relocate. Same `next`-order note as I.A.2; `partsRead` is unchanged. |
| I.B.1 pick chosen repeats only | L3* | First place, at `35d3699`. |
| I.B.2 write each move as a plain sentence | L3* | Relocate at `4f0cca4`. |
| I.B.3 attach an example from a piece | L3* | Relocate at `4f0cca4`. |
| I.C.1 identify old habits to exclude | L3* | Relocate at `c20e387`. |
| I.C.2 list voice pitfalls to steer away from | L3* | Relocate at `c20e387`. |
| I.C.3 contrast chosen moves against avoided ones | L3* | Relocate at `c20e387`. |
| II.A.1 Choose persistent directory | L3* | Relocate at `1a4c98b`. Up from L2* at `4f0cca4`. A chosen lasts of "no" or "unsure", together "no", or another skill on file in a different folder, holds the home until a conflict is named and settled. |
| II.A.2 Keep skills together | L3* | Relocate at `1a4c98b`. Up from L2* at `4f0cca4`. With two folders on file, `next` leads with the folder ask until a folder reading follows the latest home; a silent split is refused. |
| II.A.3 Verify path survives sessions | L3* | First place, at `4f0cca4`. Not in this relocate. Same `next`-order note: `folderAsk` can precede the check copy when a split is open. |
| II.B.1 Set file naming convention | L3* | First place, at `4f0cca4`. |
| II.B.2 Choose file format | L3* | First place, at `4f0cca4`. |
| II.B.3 Add revision metadata | L3* | First place, at `4f0cca4`. |

02-02-F through 02-02-I are not yet located.

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-02-saving-voice-skill/locate/02-02-IIA-relocate-chair`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
