# Locate run 3 — TOFFEE

**Slice:** Voice Workshop 1.1, safe place to practice  
**Matrix:** `build-matrix-v1-8e67b8cb.json` — **II.B.2 only**  
**Code:** `app\` at **1234718** (run 2 **40d882f**; one commit: II.B.2 lift + `test:split`)  
**Chair:** CANDY

Everything else carries forward from run 2 locate. Not reopened.

---

## Matrix anchor (II.B.2)

| Level | Sentence (abridged) |
|-------|---------------------|
| L1 | One point per line when observations are straightforward. |
| L2 | Split explicit multi-point lines; do it consistently on a piece. |
| L3 | **Ship line:** Diagnose bundled lines and revise into separate lines without losing what each observation describes. |
| L4 | Synthesize connections across lines while keeping one observation per line — **not claimed** (decider). |

---

## II.B.2 — one observation per line

| | |
|--|--|
| **Relocate** | **Moved L2 → L3** |
| **Level now** | **L3** |
| **Prior (run 2 reason)** | Stay-whole boundary held (Colons line, in-clause `also`). Should-split boundary **failed** on ordinary `and also` lines: old `subjectOf` + flat `VERBS` garbled agreeing pairs and emitted fragments on continuations (TAFFY 48: 12 clean, 18 fragment, 12 garbled, 6 whole). |

### Run 2 breaks — gone in code

| Break | Example line | Mechanism now | Evidence |
|-------|----------------|---------------|----------|
| Garbled borrow | `Punctuation gathers at the end and also appears twice in the opening.` | `cleanSubject` + `readPart` borrow; subject `Punctuation` carried only when phrase is clean (`split.ts` ~94–100, ~117–126, ~171–180) | `split-combinations.test.ts` CANDY named case → `Punctuation gathers at the end.` / `Punctuation appears twice in the opening.` |
| Fragment continuation | `Repetition sits in the opening and also at the close.` | Tail has no main verb → `{ kind: "continues" }` → early return, **one line as written** (`split.ts` ~159–160) | Same CANDY test; continuation list in `a continuation after 'and also'…` (15 patterns) |

### Both sides of the boundary (ordinary lines)

**Should stay one observation (stay-whole side):**

- In-clause `also`: `Colons also appear twice in the opening.` — `feedback-observations.test.ts` `an 'also' inside one clause stays one line` (4 patterns).
- Continuations after `and also` / `; also`: e.g. `Punctuation gathers at the end and also at the close.`, `Dashes appear at the end and also less often.` — 15 cases, each returns single pattern unchanged (`split-combinations.test.ts` ~85–107).
- `Two dashes sit in the middle; also at the close.` — continuation, one line (same test).

**Should split (two full observations):**

- Borrow with agreement: `Sentences shorten toward the end and also lengthen in the middle.` → two subjects readable (`feedback-observations.test.ts` ~89–91).
- Own second subject: `The pronoun moves to you and also the tense shifts to present.` → two lines (`split-combinations.test.ts` ~114).
- Semicolon + full clause: `Dashes thin at the close; also semicolons gather in the middle.` → two lines (~116).
- TAFFY 48: **19 clean**, **29 whole** (mismatch / pointer / subject carry fail → flagged), **0 fragment**, **0 garbled** — test `TAFFY's 48 combinations` (~51–74).

### “Stays whole” as dodge?

Three distinct paths in `splitLine` (`split.ts` ~153–191):

1. **No join or one part** — single observation; not a bundled line.
2. **`continues`** — one grammatical observation extended by a phrase without its own verb; stays in `observations`, not `unplaced`.
3. **`keptWhole` + `why`** — true two-point line the workshop refuses to mangle (pointer, unclean subject, number disagreement, quote shortfall); routed to `unplaced` in `runPipeline` (`index.ts` ~26–28).

The 48-grid test **requires** agreeing pairs to be **clean splits**, not wholes. That blocks using path (2) or (3) to hide splittable pairs.

### Pipeline

`CODE_VERSION = "observe-2"` (`src/feedback/index.ts` ~9). Split runs after plain words and judging-word check; flagged bundles become layout flags with explicit `why`.

| | |
|--|--|
| **Gap to L4** | Matrix L4: make **connections or patterns visible across lines** while keeping one point per line. Pipeline splits or flags; it does not synthesize cross-line patterns — **builder**. |
| **Gap side** | **Builder** |
| **Not L4** | Named only; left to decider. |

**Probe file:** `locate/probe/toffee-r3-ii-b2-run2-breaks.md` (boundary trace, no app edits).

---

## Gray quirks (record only)

- **Large verb inventory** with generated forms (`split.ts` ~19–36) plus homograph guard at clause start (~45–46, ~88–89). Lines outside TAFFY 48 / shipped tests may still edge-case; not chased.
- **29 “whole” in 48 grid** are **flagged** bundles (subject/number/pointer), not continuations — expect `unplaced` when the outside reader emits them unchanged.
- **One quote, two points** — still `keptWhole` with quote reason (`feedback-observations.test.ts` ~96–99); unchanged policy.
- **Feature split on two-feature names** — still uses `patternParts` period-before-capital when `featureCount >= 2` (`split.ts` ~140); orthogonal to this lift.

---

## Verify (**1234718**)

| Step | Result |
|------|--------|
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **7 / 7** |
| `npm run test:split` | **6 / 6** (48 grid: 19 clean, 29 whole, 0 fragment, 0 garbled) |
| `npm run db:local` | No migrations to apply |
| `npm run walkthrough` | **47 / 47** |

**Not run:** deploy, edits under `app\`, keys or `.dev.vars` contents.

---

*TOFFEE · run 3 · II.B.2 only · for CANDY*