# II.B.2 run 2 breaks — boundary trace (TOFFEE run 3)

Read-only notes against `split.ts` @ **1234718** and `test/split-combinations.test.ts`.

## Break A (garbled split)

**Line:** `Punctuation gathers at the end and also appears twice in the opening.`

| Run 2 (40d882f) | Run 3 (1234718) |
|-----------------|-----------------|
| `subjectOf` took first verb hit; borrowed subject + `also appears…` produced unreadable second line (TAFFY garbled bucket). | `readPart` → borrow with `cleanSubject` on `Punctuation gathers…`; second line `Punctuation appears twice in the opening.` |

**Evidence:** `split-combinations.test.ts` — test `CANDY's two named cases come out clean or whole`; TAFFY 48 grid.

## Break B (fragment)

**Line:** `Repetition sits in the opening and also at the close.`

| Run 2 | Run 3 |
|-------|-------|
| Split produced bare fragment (`At the close.`). | `readPart` on `also at the close` → `continues` (no verb); `splitLine` returns one line, pattern unchanged. |

**Evidence:** same CANDY test; continuation batch in `a continuation after 'and also' or a semicolon keeps the line as one observation`.

## Dodge check (stay whole vs should split)

- Agreeing subject/verb number in 48 grid → **must** be `clean` (two full lines), asserted per pair.
- Mismatch or pointer → **keptWhole** + `why`, not a silent single-line escape.
- True continuations (no verb in tail) → one line in `observations`, **not** unplaced (`keptWhole.length === 0` in continuation test).