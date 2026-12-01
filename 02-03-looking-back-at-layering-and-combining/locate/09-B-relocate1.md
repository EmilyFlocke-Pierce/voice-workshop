# LOCATE: Voice Workshop · Slice 09 · Looking back at layering and combining

Newest run on top. Each run is one domain of at most six skills.

---

## Run 09-B relocate 1: Domain II (`layer_notes`), II.B.1 only · Nov 30, 2026

### Metadata

| Field | Value |
|---|---|
| Project | Voice Workshop |
| Slice | 09, Looking back at layering and combining |
| Domain | II, `layer_notes` |
| Run | 09-B relocate 1 |
| Commit located | local `main` at `e45a5b9` (`e45a5b9ef4b172db20af7a6f1d23c4a7b9517249`), parent `e14b3a3` |
| Matrix | `02-03-looking-back-at-layering-and-combining/criteria.json` (slice run b609b2a3, v1, session `1925caee`) |
| Locating Chair | Locating Chair |
| Locator 1 | TOFFEE (code-first) |
| Locator 2 | TAFFY (sentence-first) |
| Builder | Builder |
| Decider | Decider |
| Scope | II.B.1 compare_layer_notes only |
| Carried forward | From 09-A run 1 and 09-C run 1, and the rest of 09-B run 1, all at `e14b3a3`: I.A.1, I.B.1, I.C.1, II.A.1, III.A.1, III.B.1, and III.C.1 at L3*. II.B.1 was L2* at `e14b3a3` and is the row under review. |

Both locator files are on disk: `02-03-looking-back-at-layering-and-combining/locate/09-B-relocate1-locator1.md` (2:49 PM CST) and `09-B-relocate1-locator2.md` (2:51 PM CST). Locator 2 also saved `09-B-relocate1-locator2-cases.mjs` and `09-B-relocate1-locator2-cases.out.txt`. There is no Locator 1 cases file. HEAD is `e45a5b9`. `app\` was left unedited.

The Locating Chair read both reports, traced `readings.ts` 153–171 and `look.ts` 136–157 at `e45a5b9`, and read Locator 2's case dump. The chair ran no tests.

Both locators' checks, from `app/`: typecheck clean; test:stacks 14 of 14, including "a predecessor reading on a one-version layer is refused and nothing stores"; walkthrough 246 of 246, including the II.B.1 stand-in line.

### Locations

| Skill | Short | Locator 1 | Locator 2 | Agree? | Recorded |
|---|---|---|---|---|---|
| II.B.1 | compare_layer_notes | L3 | L3 | Yes | L3* |

Why. The row is held to 09's own code and to II.B.1's own L3 sentence, not to I.B.1's `note_check` path.

- **II.B.1, L3\*** (from L2* at `e14b3a3`). L3 asks the work to diagnose how matches and mismatches between notes and predecessor layers develop across reworks, and to explain the effect on later layers. The reworked path still holds. `notesView` lists only stages with `versions.length > 1` and, only then, adds `PREDECESSOR_Q` (`look.ts` 145–156; `invites.ts` 7; `belowAsOf` in `versions.ts` 72–75; Locator 2 case P0). Kind `predecessor` (`readings.ts` 153–171) stores a match on toast v2 and a mismatch on v3, with an effect quote from seq 2 (`stacks.test.ts` 158 and 171–173; walkthrough 1126–1127; cases P1, P6). Seq 0 is refused (P3). An effect quoted from the same non-top stage is refused (P4). A reworked top layer must quote its latest version as the effect (P12a, P12b). The other side of the L3 edge now holds. At `e45a5b9`, the predecessor guard is `if (!stage || stage.versions.length <= 1)` (`readings.ts` 155–156), the same filter `notesView` uses. A layer with one version is refused, and nothing stores (`stacks.test.ts` 165–170; case P2: `"ok": false`, message `"seq": name a reworked layer above the base in S1.`). P0 shows seed seq 2 still has one version. Both locators place L3. There is no split and no Jev call. L4 would need a general insight across the stack about planning notes and predecessor layers. Kind `predecessor` is one seq and does not take plan notes.

### Disagreement / arbitration

| Skill | Locator 1 reading | Locator 2 reading | Chair framing | Jev call? | Recorded |
|---|---|---|---|---|---|
| — | — | — | Both locators place II.B.1 at L3. The one-version case is refused, and the reworked path still stores. | No | — |

### Lift notes (L2 skills)

None. The lift from 09-B run 1 is closed at `e45a5b9`.

### Matrix gaps & quirks

- I.B.1 and II.B.1 share the skill label `compare_layer_notes` under different parents. This run relocates only II.B.1, on kind `predecessor`.
- One `predecessor` item is enough (case P6), though the error text says "across the versions." Gray.
- A try `change_note` is a legal `predecessor` `note_id` (case P13). Gray.
- Stage and note labels are checked by where the quote sits, not against the visible diff (`QUIRKS.md`). Gray.
- Locator 1's header and footer name TOFFEE, and the title says "1-B". Locator 2's header is "09-B, relocate 1, Locator 2" and does not self-name.

### Chair take

II.B.1 moves from L2* at `e14b3a3` to L3* at `e45a5b9`. A match and a mismatch across the toast's versions still store, with an effect quote from a later stage. A predecessor reading on a layer with one version is refused, and the store matches `notesView`. The lift from 09-B run 1 is closed. Every recorded level carries a star: the walkthrough post is builder stand-in, and a cold recheck with outside agents is owed.

### Final recorded levels

| Skill | Level | Note |
|---|---|---|
| II.B.1 compare_layer_notes | L3* | Relocate from L2* at `e14b3a3`. Kind `predecessor` holds match and mismatch across reworks, with an effect on a later layer, and refuses a one-version layer. |

`*` marks an agent-side stand-in placement; a cold recheck is owed.

Record: `02-03-looking-back-at-layering-and-combining/locate/09-B-relocate1`. * = stand-in tries and builder-posted readings; cold outside-agent recheck still owed.
