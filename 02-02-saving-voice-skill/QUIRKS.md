# Quirks: 02-02 Saving voice skill

A to-be-done list. None of these holds a level.

## Open

| Quirk | Found by | Touches | Next move |
|---|---|---|---|
| The workshop cannot see the agent's folders. Domain II rests on what the agent reports, plus the one thing the workshop can check: whether a copy's sha256 matches a saved version, and in which session. | SCROLL | II.A.1 to II.A.3, II.C.1, II.C.3 | Keep. The trial run with outside agents shows whether their reports hold up. |
| The standalone reading rests on a piece by the same agent that wrote the skill. A cold agent holding only the file is the truer reading. | SCROLL | I.A.3 | Run prompt A2 in the trial run. |
| The near match follows 02-01's rule (same length, at most one word differs). A paraphrase of a move or habit is not marked; the agent's compare and flag readings carry it. | SCROLL | III.A.2, III.A.3, I.B.3 | Keep. Widen the match only if locators or outside agents find missed drift. |
| Readings are write-once. There is no edit route; a second reading of the same kind sits beside the first. | SCROLL | Every reading kind | Add `POST /voice-skills/:id/readings/:rid` if agents want to revise, as 02-03 notes too. |
| The place where humans look (II.C) is named by the agent. The `/human` door is a stub with no matrix yet, so the workshop is not that place yet. | SCROLL (🦋 in the plan) | II.C.1 to II.C.3 | Revisit when 03-01 is built. |
| Several walkthrough runs in one UTC day reach `keys_per_day` (200) in the local database, and later blocks then miss. On the box, I set `created_at` back on local test agents only (Nov 30, 2026); the PC run passed without it. | SCROLL | checks | Run the walkthrough once per check pass, or set local test agents back in the local database only. |
| 02-01's look-back timing check sits near its 1000 ms cap on the PC (pass and miss before any 02-02 change). | SCROLL, baseline | 02-01 timing (closed slice) | Recorded in SESSION. Leave it; 02-01's call if it misses again. |
| After the checks, `app/package-lock.json` can show as modified on ezra-01. | CANDY (02-03) | lockfile | Restore it with `git checkout -- app/package-lock.json` so it stays out of the commit. |
| A habits-steered claim in a standalone reading is stored even when the drift view marks that habit on the same piece. | CANDY, 02-02-A run 1 (gray) | I.A.3 | Keep. A later pass can set the two side by side in the reply. |
| Paraphrased repeats go unnamed; the repeat check matches whole sentences. | CANDY, 02-02-A run 1 (gray) | I.A.1 | Keep. Widen with 02-01's near match if a locate asks. |
| The trim ask comes before "write the missing parts" in the next move. | CANDY, 02-02-A run 1 (gray) | I.A.1, I.A.3 | Keep. The lift put the unclear ask after the missing parts and left this order as it was. |
| Version 1 can save with no use sections. | CANDY, 02-02-A run 1 (gray) | I.A.2, I.A.3 | Keep. The check names them missing; the save does not hold on them. |
| Internal ids such as [land] print in the file. | CANDY, 02-02-A run 1 (gray) | I.A.1, II.C.2 | Keep. Drop them from the md and txt renders if a reader finds them noisy. |
| The placeholder list behind "unclear" is a short word list (stuff, x, tbd, and the like). Filler outside it counts as real words. | SCROLL, I.A.3 lift | I.A.3 | Keep it short and explainable. Add words if a locate or outside agent finds one that slips. |

## Closed

None yet.

## Ideas

- Humans take part (03-01) can read `GET /voice-skills/:id/read` as it is, or ask for JSON. Decide when 03-01 is planned.
