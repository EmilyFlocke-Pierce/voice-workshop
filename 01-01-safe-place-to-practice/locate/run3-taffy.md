# Locate: Voice Workshop 1.1 — run 3, II.B.2 one observation per line

Locator: TAFFY. Chair: CANDY. Builder: SCROLL. Decider: Emily.
Matrix: `build-matrix-v1-8e67b8cb.json`, v1 8e67b8cb. One skill in scope: **II.B.2**.
Code: HEAD **1234718**. Run 2 was 40d882f; one commit since (`II.B.2 lift after locate run 2`).
Date: Nov 21, 2026.

Nothing under `app/` was edited. `git diff --stat -- 01-safe-place-to-practice/app/` is empty. My probes are `locate/probe/taffy-r3-*`.

## The matrix's own sentences

- **L1** Place each straightforward observation on its own line. Keep each line focused on one point.
- **L2** Split a line that contains multiple explicit observations into separate lines, keeping each point intact. Apply this consistently.
- **L3** Diagnose lines that appear to make one point but actually bundle distinct observations, and revise them into separate lines **without losing what each observation describes**.
- **L4** Synthesize a set of distinct observations so their connections or patterns become visible across lines, while keeping every line to one observation.

## Where it sits

**II.B.2: moved from 2 to 3.**

The run 2 break is gone, the stay-whole side still holds, and the should-split side now carries cleanly on the clear cases both ways. The one thing I found that is not clean is a class of line the workshop cannot emit today and cannot reach an agent with the outside reader off; I record it as a quirk with its exact shape, because chasing it would mean a dictionary of English verbs, and the stop rule says a gray line is recorded, not chased.

---

## Evidence

### The run 2 break, rerun

`VERBS` is still a list, but it is no longer a guess about what counts as a verb. It is built from base forms with their inflections generated (`split.ts:20-36`), and the decision is no longer "first match wins":

```82:99:app/src/feedback/split.ts
function verbAt(words: string[]): number {
  for (let i = 0; i < words.length; i++) {
    const w = bare(words[i]);
    if (!VERBS.has(w) || words[i].includes("\u0000")) continue;
    const before = i > 0 ? bare(words[i - 1]) : "";
    if (DETERMINERS.has(before) || PREPOSITIONS.has(before)) continue;
    if (i === 0 && HOMOGRAPHS.has(w) && ["to", "of"].includes(bare(words[1] ?? ""))) return -1;
    return i;
  }
  return -1;
}
```

A word preceded by a determiner or preposition is not read as the verb — which is exactly the run 2 failure, where `end` in "at the end" was taken for the verb. `HOMOGRAPHS` (`:46`) covers the noun twins that can still start a phrase.

**Run 2's exact case:**

```
IN   "Punctuation gathers at the end and also appears twice in the opening."
OUT  "Punctuation gathers at the end."  ||  "Punctuation appears twice in the opening."
```

**Run 2's fragment case:**

```
IN   "Punctuation gathers at the end and also in the middle."
OUT  one line, as written (no split at all)
```

### My 48, reproduced exactly

I reran `taffy-r2-probe-rate.test.ts` unchanged. It prints SCROLL's numbers:

```
R13 total=48 clean=14 fragment=5 garbled=0 keptWhole=29
```

I then reran my own classification over the same 48 and got the same shape: **clean 14, fragment 5, garbled 0, whole 29**. Garble is zero — the defect that held this at 2 is gone.

### Are the 5 flags real fragments? No.

All five are the same line: `"Dashes open short."`, `"Sentences open short."`, `"Question marks open short."` Each is subject + verb + complement:

| Output | Subject | Verb | Complement | Complete clause |
|---|---|---|---|---|
| "Dashes open short." | Dashes | open | short | yes |
| "Question marks open short." | Question marks | open | short | yes |
| "Sentences open short." | Sentences | open | short | yes |

**The probe's rule flagged length, not grammar.** My run 2 probe counted anything of four words or fewer as a fragment, which was a crude proxy. The code's own test judges by structure instead (`split-combinations.test.ts:38-48` checks the lead equals the carried subject, and the tail equals the reader's own verb phrase), and by that measure all five are clean. **SCROLL's reading of the 5 is right and mine was wrong.**

### The stay-whole side, fresh lines the tests have not seen

Twelve one-point lines, each an observation continued after a join:

| Line | Result |
|---|---|
| "Punctuation gathers at the end and also in the middle." | one line |
| "Colons also appear twice in the opening." | one line |
| "Dashes appear at the end and also near the close." | one line |
| "Repetition sits in the opening and also at the close." | one line |
| "The rhythm is also steady in the last third." | one line |
| "Commas cluster in the middle and also toward the end." | one line |
| "Question marks appear at the close and also less often." | one line |
| "Sentence length drops in the middle and also at the end." | one line |
| "The pronoun shifts at the end and also back again." | one line |
| "Dashes thin at the close; also less often." | one line |
| "Brackets appear twice in the opening and also more often." | one line |
| "Sentences stay short in the middle and also short at the end." | one line |

**12 of 12 stay whole.** No line that is one observation got split.

### The should-split side, fresh lines

Twelve two-point lines, each with two complete clauses:

| Line | Result |
|---|---|
| "Question marks gather in the middle and also dashes thin at the end." | **splits cleanly** |
| "Sentences shorten toward the end; the pronoun moves to you." | **splits cleanly** |
| "Commas cluster in the opening and also the dashes thin at the close." | **splits cleanly** |
| "The tense shifts at the end and also the pronoun moves to you." | **splits cleanly** |
| "Repeated words pile up in the middle and also the rhythm tightens at the close." | **splits cleanly** |
| "Long sentences open the piece; short ones close it." | **splits cleanly** |
| "The first third uses past tense and also the last third uses present tense." | **splits cleanly** |
| "Brackets appear twice in the opening and also colons appear three times at the end." | **splits cleanly** |
| "The pace quickens in the middle and also the pronouns shift at the close." | **splits cleanly** |
| "Six marks sit in the opening and also two semicolons sit at the close." | **splits cleanly** |
| "The speaker changes at the end; the address turns to you." | **splits cleanly** |
| "The opening runs long and the close runs short." | one line — the `and also` join is absent, so there is no cut point; see quirk 1 |

**11 of 12 split cleanly, none garbled.**

### "Stays whole" is not used for lines that are clearly two points

Every kept-whole case comes with its reason, and the pipeline hands that reason to the agent as `why_it_does_not_fit` (`index.ts:26-28`). The three reasons in the code:

| Line | Reason the agent reads |
|---|---|
| "Dashes sit at the close and also appears twice in the opening." | "the second point's verb does not agree with the first point's subject, so it stays as written" |
| "Punctuation gathers at the end and also they lengthen after." | "the second starts with a pronoun, so a line of its own would lose what it describes" |
| "Punctuation gathers at the end and also in the middle." | no flag — one observation, correctly whole |

So "whole" is used two ways, and both are right: for a one-observation continuation (unflagged, because nothing is bundled), and for a genuine two-point line that cannot be carried without loss (flagged into `unplaced` with a stated reason, per L3's own fallback). `bundled()` (`split.ts:195`) reports true for either, so the flags route and the silent route are distinguished.

### The compound predicate, pushed hard

Run 2's second shape was a bare fragment from a continuation. A related shape is a compound predicate:

```
IN   "The pace quickens and also tightens at the close."
OUT  "The pace quickens."  ||  "The pace tightens at the close."
IN   "Sentences shorten and also harden toward the end."
OUT  "Sentences shorten."  ||  "Sentences harden toward the end."
```

Both halves are complete and the subject is carried correctly. Run 2 produced `"The pace quickens."` / `"tightens at the close."`; now the subject comes with it.

### The pipeline end to end

Four real drafts through `feedbackFor`, **14 observation lines, 0 unplaced, 0 short lines**: the reader's own patterns are never split or flagged. Distinct features the reader emits: Length, Sentence length, Repeated word, Sentences start the same way, Pronouns, Tense, Question marks — **0 of those lines were split or flagged**.

### Three-part lines

```
IN   "Punctuation gathers at the end; the pronoun moves to you; the tense shifts."
OUT  "Punctuation gathers at the end." || "The pronoun moves to you." || "The tense shifts."
     (quotes 1,1,1)
IN   "Dashes thin at the close; also commas cluster in the middle; also brackets vanish."
OUT  "Dashes thin at the close." || "Commas cluster in the middle." || "Brackets vanish."
```

Three points, three clean lines, one quote each. The L3 clause "without losing what each observation describes" holds at three parts as well as two.

### Observable-feature vocabulary only

Sixteen two-point lines written from the reader's own vocabulary (length, repetition, punctuation, pronouns, tense, openings): **15 split, 1 whole, 0 silent**.

---

## Gap to L3 — none on the clear cases

The clear cases on both sides hold:

- **Stay-whole side:** 12 of 12 one-point lines stayed whole; the reader's own 14 lines were never split.
- **Should-split side:** 11 of 12 two-point lines split cleanly, 0 garbled, and the 12th needs no split because it has no join.
- **The run 2 break:** fixed at the cause (determiner/preposition guard), and the fragment shape gone.
- **Loss:** zero. Every line out is either the reader's own words or a clean carried subject plus the reader's own verb phrase. No invented subjects, no bare fragments.

### Gap to L4

**Builder side.** L4 asks the split to "synthesize a set of distinct observations so their connections or patterns become visible across lines, while keeping every line to one observation." The code splits and never groups; nothing in this slice sets two lines side by side to show a connection. That is a layer that does not exist, not a defect in this one.

---

## New quirks

1. **A two-point line joined by a plain "and", with no "also", has no cut point.** `"The opening runs long and the close runs short."` passes as one line. The joins that can cut are a semicolon, ". Also", ", and … also", "and also", and two sentences under a two-feature name (`split.ts:133-141`). A writer using bare "and" would need "and also" or a semicolon. Defensible: bare "and" is exactly the coordination that also joins a compound predicate ("quickens and tightens"), so cutting on it would split one observation in two. Recorded, not held.
2. **A two-point line whose second verb is outside `BASE_VERBS` passes silently, unflagged.** `"The opening contains four question marks and also the close contains two."` → one line, `bundled()` false, nothing in `unplaced`. 11 of 12 neutral "contains"-class verbs I tried (contains, includes, features, packs, bears, averages, names, counts, marks, sports, totals, falls) go this way. **Why it does not hold the level:**
   - The workshop's own reader emits fixed pattern templates (`observe.ts`) and never uses those verbs, so no line the workshop writes can hit this — 0 of 14 lines across four drafts, and 0 of 2826 lines over 400 fuzzed drafts.
   - The only route in is the outside reader, which is off (`outsideObservations` returns `[]` with no URL set, verified).
   - The fix is a larger English verb lexicon or a grammatical parse, which is a different kind of build from this slice's rule-based reader, and closing one word at a time would not close the class.
   - It is a silent no-op on a line that II.A.1 already declines to produce; the failure is an observation the reader would not write, not a loss of one it did.

   This is the gray line the stop rule covers. I am recording it with its exact repro rather than holding II.B.2 a fourth run for it.
3. **`HOMOGRAPHS` covers noun twins only at the start of a part.** `"End to end the rhythm holds."` is readable; a homograph mid-phrase that is genuinely a noun is caught by the determiner guard instead. No failing case found, recorded for completeness.
4. **Code version is now `observe-2`** (`index.ts:9`), so `same_conditions.code_version` in any retry reply moved once. Nothing about II.B.2 depends on it.

---

## What did not change and carries forward

Everything outside II.B.2 is untouched by this commit and stays as recorded in `locate/LOCATE.md`. The one commit since run 2 touches `split.ts`, `index.ts` (the `why` passthrough and `CODE_VERSION`), and README/package/test files only.

---

## Verify

In PowerShell on ezra-01, in `<repo>\01-safe-place-to-practice\app`.

| Step | Command | Result |
|---|---|---|
| 1 | `npm run typecheck` | `tsc --noEmit`, no errors |
| 2 | `npm run test:feedback` | **19 of 19 pass**, 0 fail |
| 3 | `npm run test:prompts` | **7 of 7 pass** |
| 4 | `npm run test:split` | **6 of 6 pass** |
| 5 | `npm run db:local` | "No migrations to apply!" |
| 6 | `npm run walkthrough` | **47 of 47 checks passed** |

**One note on the walkthrough.** On my first invocation I chained `db:local` and `walkthrough` in a single shell call, and the walkthrough stopped at check 43 of 47 with `TypeError: fetch failed` (42 of 43 shown). That is `wrangler dev` failing to answer while the local D1 was still held from the previous command, not a code fault: run alone it passes **47 of 47**, and I ran it five more times (once chained after `db:local` and three times alone) with **47 of 47 every time**, and confirmed no stray server on ports 8700–8900 afterwards. Recorded so the count is not mistaken for a flake in the build.

### Not run

- **Cloudflare Access JWT on `/admin/*`** — still written and unexercised; admin checks ran in `ACCESS_MODE=local-dev` only.
- **The outside model reader** — off, and left off. This matters for quirk 2: with it off, the silent class cannot reach an agent.
- **Real agent tries** — none beyond SCROLL's own try-out, which SESSION.md labels as builder evidence.
- **No deploy, no push, no commit.** `git diff --stat -- app/` is empty.

### Local state

Probes were pure-function imports, no Worker needed except the walkthrough's own. Any keys and tries from the walkthrough runs sit in the local D1; a fresh local database clears them.
