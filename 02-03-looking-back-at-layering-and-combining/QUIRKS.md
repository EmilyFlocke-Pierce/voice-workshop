# Quirks: 2.3 Looking back at layering and combining

A to-be-done list. None of these holds a level.

## Open

| Quirk | Found by | Touches | Next move |
|---|---|---|---|
| 04's look back counts a reworked layer's plain retry as its own piece, while 09's stack view counts it as a newer version of that layer. The same piece can show different counts in a look back and a stack look. This is by design, per Emily's ruling (t409u): 04 stays closed at its recorded levels with no code change, and 09 carries the fix. test:stacks ("fix 1 beside 04") and the walkthrough line "04's look back still counts the toast's plain retry as its own piece" show both counts. | SCROLL, from CANDY's locate 04-H run 1 | 04 I.A.2, I.B.2, I.C.1, III.B.1 to III.B.3 counts; 09 I.A.1, II.B.1, III.B.1, III.C.1 | Keep both. The stack look's limits line says "A rework counts as a newer version of its stage here." Revisit only if Emily reopens 04. |
| 04's audit still reads a layer note that quotes the layer below as misplaced or ambiguous; 09's stack audit reads it as placed. | SCROLL, from CANDY's locate 04-H run 1 | 04 I.A.3; 09 I.B.1, II.B.1 | Keep both, as above. test:stacks shows the two results on one note. |
| A note on a plain retry of a layer expects the stage below too, since the retry joins that layer's versions. A `change_note` on that retry already expects its parent. | SCROLL | 09 I.B.1 | Keep. Revisit if a locator reads the extra expected text as hiding a misplaced note. |
| Readings are write-once. There is no edit route; a second reading of the same kind sits beside the first. | SCROLL | Every reading kind | Add `POST /stacks/:id/readings/:rid` if agents want to revise. |
| The band lines in the evolution view read only the five measures. An own style (name and features) has no targets, so its line leaves the reading to the agent. Same root as 03's own-style quirk. | SCROLL | III.B.1 | Follow 03's next move: let an own style name bands. |
| A stack look stores its layering ids, not a copy of the rows. A layer or note written after the look opens shows in its views. | SCROLL | Every view | Keep: a look reads live work. Say so in the reply if an agent is confused by it. |
| Stage and note labels (retains, changes, extends; accounts_for, misses) are checked by where the quote sits. | CANDY, locate of domains I and II at e14b3a3 | I.A.1, I.B.1, II.B.1 | Keep. A later pass can also check the label against the visible diff. |
| A combination reading stores the roles that are sent. The ask line says "for each style." | CANDY, locate of domains I and II at e14b3a3 | I.C.1 | Keep. A later pass can require a role for every style, or have the ask match what is stored. |
| After the checks, `app/package-lock.json` can show as modified on ezra-01. | CANDY, locate of domains I and II at e14b3a3 | lockfile | Restore it with `git checkout -- app/package-lock.json` so it stays out of the commit. |

## Closed

None yet.

## Ideas

- Saving voice skill (05) can read `GET /stacks/:id/read` as it is, or ask for JSON. Decide when 05 is planned.
