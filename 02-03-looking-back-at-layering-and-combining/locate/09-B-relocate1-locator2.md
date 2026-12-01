# Locate 09-B, relocate 1, Locator 2

- **Slice:** 09, Looking back at layering and combining, domain II (`layer_notes`)
- **Change under review:** `e45a5b9` ("09 II.B.1 lift: predecessor reading needs a reworked layer"), parent `e14b3a3`
- **HEAD:** `e45a5b9ef4b172db20af7a6f1d23c4a7b9517249` on `main`
- **Date:** Nov 30, 2026
- **Locator:** Locator 2 (from the L3 edge)
- **Skills:** II.B.1 `compare_layer_notes`

Every other row in this slice is out of scope. Nothing under `app/` was edited. Keys, tokens, and `app/.dev.vars` were left unread. Own cases import `app/src/stacks/` read-only; the script and its dump sit beside this page.

I name no L4. This skill does not match its own level-4 sentence.

At `e14b3a3` this row sat at 2: kind `predecessor` stored on a one-version layer (seed seq 2). The lift in `e45a5b9` is the check `notesView` already uses: `stage.versions.length > 1`.

## Checks (from `app/`, in order)

| Check | Result |
|---|---|
| `npm run typecheck` | `tsc --noEmit`, no output, exit 0 |
| `npm run test:stacks` | 14 of 14, including "a predecessor reading on a one-version layer is refused and nothing stores". Cap look: 291 ms under `stack_cpu_ms` 1000 |
| `npm run walkthrough` | Against a local Worker on 8799 that was taking writes: **246 of 246**, including the II.B.1 stand-in line. That Worker was stopped. Nothing left on 8799. |

The II.B.1 walkthrough line is marked `(stand-in)` in `MANIFEST.md` and `walkthrough.mjs`. I locate the workshop against the L3 sentence. The stand-in shows the reading kind stores on a reworked stage; it is not an outside agent.

## Own cases

Script: `locate/09-B-relocate1-locator2-cases.mjs`. Dump: `locate/09-B-relocate1-locator2-cases.out.txt`. Fixture is the `seed()` from `test/stacks.test.ts`, plus a plain retry of the top layer for the reworked-top path.

| # | Case | Result |
|---|---|---|
| P0 | notes view reworked | Only seq 1. Three versions; v2 holds `lnote:n1`; each `below_then` is `t0`. `ask_reworks` is `PREDECESSOR_Q`. Seq 2 has one version. |
| P1 | match on toast v2, mismatch on v3, effect at seq 2 | stored, `seq` 1 |
| P2 | `seq: 2`, one version, effect on that same top version | **refused:** `"seq": name a reworked layer above the base in S1.` |
| P3 | `seq: 0` | refused: name a reworked layer above the base |
| P4 | effect quoted from seq 1 | refused: `quote a later stage than 1.` |
| P5 | `note_id` on seq 2 while reading seq 1 | refused |
| P6 | one item, one version, effect at seq 2 | stored |
| P7 | `kind: "continues"` | refused: use `"match", "mismatch"` |
| P8 | no items | refused |
| P9 | missing effect | refused |
| P10 | layer quote from seq 0 | refused: quote a version of the second style |
| P11 | layer quote not in `t1c` | refused, `missed` names the line |
| P12a | plain retry of the top; effect on latest top `t2b` | stored. Seq 2 now has two versions and sits on `notesView.reworked`. |
| P12b | same, effect on superseded `t2` | refused: quote the latest version of the third style |
| P13 | `try:t1b:change_note` as `note_id` | stored |

---

## II.B.1 `compare_layer_notes`

- **Level:** 3
- **Why:** L3 asks the work to diagnose how matches and mismatches between notes and predecessor layers develop across reworks, and to use specific examples to explain the effect on later layers. The workshop holds that edge on both sides. `notesView.reworked` lists only stages with `versions.length > 1`, each version with its notes and `below_then`, and only then adds `PREDECESSOR_Q` (P0). Kind `predecessor` stores `match` / `mismatch` items with quotes from that stage and the stage below, plus an `effect` quoted from a later stage (P1). Seq 0 is refused (P3). An effect quoted from the same non-top stage is refused (P4). A note from another stage is refused (P5). A quote that is not in the named text is refused (P11). A reworked top layer must quote its latest version as the effect, not a superseded one (P12a, P12b). The other side of the L3 edge holds: a layer with one version is refused, and nothing stores (P2). The 400 message names a reworked layer. The store matches `notesView`. L4 would need a general insight across the stack about planning notes and predecessor layers, with evidence from multiple stages. Kind `predecessor` is one seq and does not take plan notes. That is not L4.
- **Evidence:** `look.ts` `notesView` `reworked` / `belowAsOf` / `ask_reworks` (136–157). `readings.ts` kind `predecessor` (153–171), `MATCH` (12). The lift: `if (!stage || stage.versions.length <= 1)` (155–156). `invites.ts` `PREDECESSOR_Q` (7). `versions.ts` `belowAsOf` (72–75). test:stacks "the notes view lists each version of a reworked stage with the stage below as it stood then"; "a predecessor reading on a one-version layer is refused and nothing stores"; the `predecessor` body in "each reading kind takes checked quotes". Walkthrough: "the notes view lists the toast's three versions with the base as it stood then"; "II.B.1 (stand-in): a predecessor reading follows a match and a mismatch across the toast's versions to a later stage". Own cases P0–P13. P2 is the lift case from the locate of `e14b3a3`, and it is refused.
- **Gray, does not move the level:** One `predecessor` item is enough (P6), though the error text says "across the versions." A try `change_note` is a legal `note_id` (P13). The stand-in is builder evidence.

---

## Quirks

- One `predecessor` item is enough (P6), though the error text says "across the versions."
- A try `change_note` is a legal `predecessor` `note_id` (P13).
- Stage and note labels are checked by where the quote sits (`QUIRKS.md`).

## Take

II.B.1 sits at 3: matches and mismatches store across a reworked stage with an effect on a later layer, and a one-version layer stores nothing. No L4. The person in charge says whether this round is finished.
