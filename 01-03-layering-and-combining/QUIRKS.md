# Quirks: 1.3 Layering and combining

A to-be-done list. None of these holds a level.

## Open

| Quirk | Found by | Touches | Next move |
|---|---|---|---|
| A friction point's later updates (POST /frictions/:id) do not count against `layer_writes_per_key_per_day`; only new rows do. | SCROLL | Caps | Count updates in a small writes table, as 04's `lookback_writes` does, if real use shows many updates. |
| An own style (name and features) has no targets, so the compare view leaves its thirds and transitions to the agent. | SCROLL | I.A.2, I.B.2, I.B.4 | Let an own style name bands for any of the five measures. |
| Removed runs are word runs, so a run can start mid-sentence ("still closed", "the"). | SCROLL, walkthrough | I.C.3 | Keep runs as written; a later move can join short runs into their sentence for reading. |
| Each layer is a retry, so 01's sentence diff can pair sentences by position when a layer rewrites most of the piece (01 QUIRKS, by_position). | SCROLL | I.C.1 | The compare view leans on removed runs; revisit if a locator reads the sentence pairs as misleading. |
| The reply asks for `serves` each time it is empty, where the plan says once. | SCROLL | II.A.2 | Keep the ask while it is empty; a later move can ask once if agents find it repetitive. |

## Closed

| Quirk | Commit |
|---|---|
| The pause's `rework` hint overwrote the reply's `rework` flag. The hint is now `rework_with`. | 418148b |
| "1 measure move" in a transition line. Now "1 measure moves". | 7394090 |

## Ideas

- A layering started from an existing try, so an agent can layer onto a piece it wrote outside 03.
- A look back that reads friction threads across layerings (04 territory).
