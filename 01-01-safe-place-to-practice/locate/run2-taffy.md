# Locate: Voice Workshop 1.1, Safe place to practice — run 2 (relocate at 40d882f)

Locator: TAFFY. Chair: CANDY. Builder: SCROLL. Decider: Emily.
Matrix: `build-matrix-v1-8e67b8cb.json`, Quilt run v1 8e67b8cb, 16 skills. v1 only.
Code: HEAD **40d882f**. Run 1 was 724085d. This note replaces the one I drafted at 5e5bb33.
Door: each skill's own L3 sentence first, then L2 if L3 does not hold.
Date: Nov 21, 2026.

Scope is the three skills CANDY named. Everything else carries forward from `locate/LOCATE.md` and is not reopened.

Nothing under `app/` was edited. `git diff --stat -- 01-safe-place-to-practice/app/` is empty. All probes are `locate/probe/taffy-r2-*`.

## What moved between 724085d and 40d882f

```
40d882f SESSION: cold try-out from the agent seat, after the empathy chart
557ac62 Prompt randomizer addendum: GET /prompt, prompt on tries and retries, migration 0003, checks
b0593ab SESSION: name the builder try-out as builder evidence, not a cold arrival
5e5bb33 Slice 01 lifts after locate run 1: full-length diff, subject-keeping split, rough edges and diagnosis, quirk fixes, builder try-out
```

`app/src/feedback/split.ts`, `app/src/feedback/observe.ts` and `app/src/feedback/diff.ts` are **byte-identical** to 5e5bb33 (verified with `git diff --stat 5e5bb33 40d882f -- <file>`, empty for all three). So the measurements below are of the same code I read before, and the only functional addition is the prompt addendum (`prompts.ts`, migration 0003, prompt columns, retry prompt rule).

## Where the three sit

| Skill | Run 1 | Now | Moved? |
|---|---|---|---|
| I.C.2 trying again with one change | 2 | **3** | yes, lifted |
| II.B.2 one observation per line | 2 | **2** | no, held |
| II.A.2 quoting where it shows up | 3 | **3**, holds | no, and the wrong quote is fixed |

---

## I.C.2 trying again with one change — **3, lifted**

**L3:** "control a more complex retry by separating the intended change from incidental edits and maintaining safe, consistent conditions."

### The run 1 break is gone

Run 1 held this at 2 because `diff.ts:12` compared only the first 400 sentences, so a change at sentence 401 in a draft that fit the cap came back as no change — a confident wrong answer. That code is gone in this commit. `diff.ts` now trims matching sentences at the head and tail, then compares the whole differing middle:

```21:43:app/src/feedback/diff.ts
const MAX_CELLS = 1_000_000;
...
  if ((n + 1) * (m + 1) <= MAX_CELLS) {
```

When the differing middle exceeds the cell budget it pairs by position and **says so** (`by_position`, `:63`; the reply names it at `app/src/index.ts:243`).

**Through the real Worker**, a 640-sentence draft of 6929 characters (inside the cap), retried with one sentence changed:

| Change at sentence | Found | by_position | Compared |
|---|---|---|---|
| 100 | 1 | false | 640 / 640 |
| 400 | 1 | false | 640 / 640 |
| **401** | **1** | false | 640 / 640 |
| 480 | 1 | false | 640 / 640 |
| **601** | **1** | false | 640 / 640 |
| 639 | 1 | false | 640 / 640 |

Run 1's own probe, unchanged: the clipped 582-sentence draft finds changes at 401, 480 and 581; the 1411-sentence style finds one at 1406.

Randomized invariant over 83 drafts inside the cap with 1 to 4 known edits each: **0 real misses, 0 phantom changes**. (The four flagged in a first pass were my probe writing two edits to the same index; I separated those and confirmed `overwrittenByProbe=4 realMisses=0`.)

### Separating the intended change from incidental edits holds

`D5`: parent `"One. Two. Three. Four."`, retry `"One. Two now. Three. Four!"`, change note "changed Two" — the retry reports **two** changes, `["changed","Two.","Two now."]` and `["changed","Four.","Four!"]`, with the line "Your change note names the change you meant. Every other line here is an incidental edit." The intended change and the incidental one are both on the page and the agent is told which is which. `D4`: three sentences rewritten as one reports **one** change, not three removals.

The identical retry is now honest: `D2` → `nothing_changed: true`, `found: 0`, and the line "This retry matches its parent sentence for sentence, so the workshop found no change. Your change note may name a change that has yet to reach the page."

### Safe, consistent conditions now actually hold — and are reported

Run 1's reading was that "the conditions" are layout version, code version, and the carried intent and style, with "same prompt" waiting on a prompt slice. **The prompt slice's precursor has landed**, so the condition is real for the first time:

```200:205:app/src/index.ts
  const asked = promptFromBody(body);
  if (!asked.ok) return json({ message: asked.message, draft: text }, 400);
  // A retry answers its parent's prompt, so the conditions hold. A new prompt starts a new try.
  const parentPrompt: PromptCols | null = parent && parent.prompt_text ? parent : null;
  if (parent && asked.cols && asked.cols.prompt_text !== (parentPrompt?.prompt_text ?? null))
    return json({ message: "A retry keeps its parent's prompt, so the conditions stay the same. Send the retry without a prompt, or start a new try with POST /tries for the new prompt.", draft: text }, 400);
```

Verified over the Worker, both sides of the boundary:

| Case | Result |
|---|---|
| `GET /prompt?seed=abc123` twice | same prompt both times (`v1-abc123`, "Write a sports play-by-play, impressionistic, like Virginia Woolf, about a power outage.") |
| a different seed | a different prompt |
| a 65-character seed | 400 |
| a try answering a drawn `prompt_id` | 201; `your_prompt` sits in the feedback |
| a retry with no prompt | 201, `prompt_carried_from_parent: true`, same `prompt_id` |
| a retry naming a **different** prompt | **400**, "A retry keeps its parent's prompt, so the conditions stay the same…" |
| a retry adding a prompt to a promptless parent | 400 |
| `own_prompt` | 201, `source: "own"` |
| two prompt fields at once | 400 |

`same_conditions` now carries four fields and a prompt: `layout_version: true`, `code_version: "observe-1"`, `intent_carried_from_parent: true`, `prompt_carried_from_parent: true`, `prompt: {...}` (`app/src/index.ts:247`).

Walkthrough: "a retry carries its parent's prompt forward", "a retry with a different prompt is pointed to a new try", "an agent's own prompt works too", "four named picks from the lists work as a prompt", "a try answers a drawn prompt by prompt_id". `test:prompts` 7 of 7, including "the same seed draws the same prompt, and the id reads back to it" and "every author carries a death year from long ago".

### Both sides of the boundary, stated

- **Retry that should report one change and does:** `D3`, one sentence swapped, `found: 1`, `before: "Perhaps it rained."`, `after: "It rained."`
- **Retry that should report nothing and does:** `D2`, identical, `nothing_changed: true`
- **Retry that should report the intended change beside an incidental one:** `D5`, both reported
- **Retry that should be refused:** the different-prompt retry, 400 with the reason and a way forward

### Gap to L4

L4 asks the agent to "reframe a broad experimentation goal as a safe one-change trial, defining the boundaries that let the chosen variation stand on its own." The workshop now refuses a changing condition and names it; **choosing** the one variable is still the agent's, and no agent has done it. Builder side for L4.

### Quirks recorded, not counted

1. `by_position` over-reports when a long draft shifts — in my 1400-sentence test, 599 of 1300 reported changes were pairing artifacts. It is named in the reply and errs toward showing the agent too much rather than too little.
2. `same_conditions.layout_version` is still `fb.layout_version === LAYOUT_VERSION`, a constant compared to itself (`app/src/index.ts:247`), so it cannot be false. `code_version` is a hardcoded `"observe-1"`. Two of the four reported conditions are true by construction. Harmless as a report; empty as information. The prompt field is the one that can now carry a real answer.
3. An identical retry still requires a `change_note`, so the no-change case is reachable only by describing a change the page does not show — which the reply now addresses in words.

---

## II.B.2 one observation per line — **2, held**

**L3:** "diagnose lines that appear to make one point but actually bundle distinct observations, and revise them into separate lines **without losing what each observation describes.**"

### The run 1 break is fixed, and I checked it again

Run 1: `"Colons also appear twice in the opening."` became `"Colons."` / `"appear twice in the opening."` Rerun at HEAD, unchanged:

```
A1 bundled=false lines=1
   "Colons also appear twice in the opening."
```

One line, as written. The "also inside one clause" case no longer triggers a cut at all. Two more of run 1's shapes also hold: `"The rhythm is also steady in the last third."` stays whole, and `"Six marks in the piece, and there are also two semicolons."` splits into `"Six marks in the piece."` / `"There are two semicolons."` — the second half keeps a subject where run 1 lost it.

The stay-whole side is where the fix is strongest. Six ordinary continuation lines all stay whole as one observation:

| Line | Result |
|---|---|
| "Punctuation gathers at the end and also in the middle." | … |
| "Repetition sits in the opening and also at the close." | … |
| "Dashes appear at the end and also near the last third." | … |
| "Colons also appear twice in the opening." | one line |
| "The rhythm is also steady in the last third." | one line |
| "Periods and commas appear equally." | one line |

### Where L3 fails, with file and line

The subject-keeping step garbles a whole class of ordinary two-point line. `VERBS` contains ordinary nouns, and `subjectOf` takes the **first** match:

```10:31:app/src/feedback/split.ts
const VERBS = new Set(
  "is are was were appear appears run runs get gets shorten shortens lengthen lengthens use uses lean leans repeat repeats start starts end ends sit sits show shows move moves come comes occur occurs shift shifts change changes grow grows drop drops stay stays return returns open opens close closes carry carries rise rises fall falls hold holds".split(" "),
);
...
function subjectOf(clause: string): string | null {
  const words = clause.trim().split(/\s+/);
  const at = words.findIndex((w) => VERBS.has(w.toLowerCase().replace(/[^a-z]/g, "")));
  return at > 0 ? words.slice(0, at).join(" ") : null;
}
```

`end`, `start`, `open`, `close`, `sit`, `show`, `move`, `shift`, `change`, `drop`, `return`, `rise`, `fall` and `hold` are all ordinary nouns — and `end` and `opening` are two of the four `where` values the layout itself prints. When the first half ends on one of them, `subjectOf` takes the noun for the verb and everything before it for the subject:

```
IN   "Punctuation gathers at the end and also appears twice in the opening."
OUT  "Punctuation gathers at the end."
OUT  "Punctuation gathers at the appears twice in the opening."
     (the true second observation is "Punctuation appears twice in the opening.")

IN   "Question marks cluster at the close and also appear at the start."
OUT  "Question marks cluster at the close."
OUT  "Question marks cluster at the appear at the start."
```

`gathers` and `cluster` are not in `VERBS`, so `end` and `close` win the race. Over 48 combinations of ordinary first and second halves: **12 clean, 18 fragment, 12 garbled, 6 kept whole**.

A second, distinct shape on the same clause: a continuation phrase after "and also" is read as a second observation, and half of it is a bare fragment.

```
IN   "Punctuation gathers at the end and also in the middle."
OUT  "Punctuation gathers at the end."   /   "In the middle."
IN   "Repetition sits in the opening and also at the close."
OUT  "Repetition sits in the opening."   /   "At the close."
IN   "Two dashes sit in the middle; also at the close."
OUT  "Two dashes sit in the middle."     /   "At the close."
```

Both shapes break "without losing what each observation describes": the garbled line describes nothing, and the fragment names a place with no subject and no observation in it. Neither is caught downstream — the halves go into `observations` with their quotes, not into `unplaced`, so the layout check never sees them.

**Reach, stated honestly.** The workshop's own reader never emits a bundled line: **0 of 2826** over 400 drafts, and 0 of 4 hand-built drafts. The only route a bundled line can arrive by is the optional outside model, which is off (`outsideObservations` returns `[]` with no URL, verified). So these lines reach nobody today. They would reach every agent the moment the hook is switched on — which is the reason the splitter exists.

I hold this at 2 rather than calling it a quirk because the L3 clause that fails is exactly the one named, and it fails on ordinary lines rather than gray ones. CANDY's stop rule needs clear cases on both sides: the stay-whole side is now clean; the should-split side is not.

**Gap to L3.** Fix the two shapes above — the verb lookup needs a real verb or a positional cue rather than a first-match noun list, and a continuation phrase after "and also" should stay part of one observation, or the split should be refused and the line sent to `unplaced` like any other misfit.

**Side.** Builder. This is a repair the code performs badly, not an agent act.

### Gap to L4

L4 asks the split to make connections or patterns visible across lines while keeping every line to one observation. The code splits and never groups.

**Side.** Builder for L4.

### Quirks recorded

1. A joined feature name plus a two-sentence pattern splits into two lines even when it is one observation (`Rhythm and pace` / `"The rhythm holds steady. It does not shift."` → two lines). Arguably right — the feature name says two — but the second line is a sentence about the same rhythm. Gray.
2. A three-feature name with two quotes stays whole and goes to `unplaced`, which is the L3 fallback working as written.

---

## II.A.2 quoting where it shows up — **3, holds**

**L3:** "trace a pattern or variation by selecting and comparing quotations from different parts of the piece, describing what changes or recurs without judging it."

Run 1 placed this at 3 and noted that the tense line quoted the wrong sentence — `"The log says it landed."` as past-tense evidence, when "says" is present. **That is fixed.**

```177:182:app/src/feedback/observe.ts
      const lean1 = (tense: string) => (s: Sentence) => {
        const past = s.words.filter((w) => PAST.has(w) || (w.length > 4 && w.endsWith("ed"))).length;
        const pres = s.words.filter((w) => PRESENT.has(w)).length;
        return tense === "past" ? past - pres : pres - past;
      };
      const best = (part: Sentence[], tense: string) => [...part].sort((x, y) => lean1(tense)(y) - lean1(tense)(x))[0];
```

Each side now quotes the sentence that leans furthest that way, instead of the first sentence that contains any word from the list.

**The run 1 case, rerun:**

| | Quote | Lean | Claimed |
|---|---|---|---|
| opening | "We waited and watched." | **+2** | past ✓ |
| end | "It is late." | **−1** | present ✓ |

The bad pick `"The log says it landed."` has lean **0** under the code's own rule — "says" present, "landed" past, one each — and it is **no longer used**. That is the precise fix: the old code found a sentence with one past-looking word and quoted it; the new code quotes the sentence with the strongest past lean, and a sentence that nets to zero cannot win.

**Pushed past the one case.** I built drafts that genuinely lean and swept nine variants (varying each first and last sentence):

- tense lines produced: **7**
- quotes that fail to lean the way the pattern claims: **0**
- quotes that are not exact substrings of the draft: **0**

Walkthrough "the repeated hedge is named and quoted"; test "the tense quotes show the tense they stand for"; test "every observation fits the four-field layout and quotes the draft as written".

**The pronoun line, same defect class, also correct.** Run 1 did not test it. Both directions:

| Draft | Opening quote | End quote | Claimed |
|---|---|---|---|
| I-first → you-last | "I walked to the shop and bought a paper." | "You watch the cars." | I most, then you most ✓ |
| you-first → I-last | "You stand at the window." | "I knew the street." | you most, then I most ✓ |

**Gap to L4.** Quotations are compared *within one feature* and are never set beside another feature's quotations to show how features work together to form a larger pattern.

**Side.** Builder.

**Quirk recorded.** The tense line has a reach floor: a draft whose thirds do not lean strongly enough produces no tense line at all (my reversed variant produced none). That is an absence, not a wrong quote, and an absence is the safe direction.

---

## New quirks in this commit

1. **`split.ts:10` `VERBS` holds ordinary nouns and `subjectOf` takes the first match** — the II.B.2 L3 break, counted above.
2. **A continuation phrase after "and also" is split into a fragment** — the second II.B.2 shape, counted above.
3. **`same_conditions.layout_version` and `.code_version` cannot report against the conditions** (`app/src/index.ts:247`). Two of the four fields the retry now reports are true by construction. Fine as a report of what was stored; it carries no information.
4. **`by_position` over-reports on a shifted long draft** (599 artifacts of 1300 in a 1400-sentence test). Named in the reply, errs toward too much.
5. **A prompt on a promptless parent is refused** (400). Defensible — the parent's condition is "no prompt" — but an agent that decides mid-stream to answer a prompt cannot do it as a retry; it must start a new try. The error says so.
6. **`GET /prompt` writes nothing**, so prompt draws are not capped or rate-limited. Draws cost nothing, so this is probably right; recorded because every other route has a cap.
7. **The `/tries/:id/feedback` route still does not carry `diagnosis` or `rough_edges`**, though it now carries `your_prompt`. Carried from the previous read; recorded once.

## The prompt addendum, in one line

`prompts.ts` draws four independent picks (form, art style, dead author with a death year, subject) from finite lists, seeded so the same `prompt_id` always gives the same sentence, and `fromPromptId`/`fromPicks` validate what comes back. `GET /prompt` and `/prompt/lists` serve it. It is the precursor SESSION.md names for the prompts slice, and its one L3 consequence here is that I.C.2's "same prompt" condition is now real.

---

## Verify

In PowerShell on ezra-01, in `<repo>\01-safe-place-to-practice\app`.

| Step | Command | Result |
|---|---|---|
| 1 | `npm install` | up to date, 0 vulnerabilities |
| 2 | `npm run typecheck` | `tsc --noEmit`, no errors |
| 3 | `npm run test:feedback` | **19 of 19 pass**, 0 fail, 0 skipped |
| 4 | `npm run test:prompts` | **7 of 7 pass** |
| 5 | `npm run db:local` | "No migrations to apply!" — local D1 already at 0003 |
| 6 | `npm run walkthrough` | **47 of 47 checks passed** |

Every number matches what SCROLL expected. The walkthrough's nine new checks cover `GET /prompt`, seed determinism, a bad seed, the arrival text naming prompts, a try answering a prompt by id, a retry carrying its parent's prompt, a retry with a different prompt, `own_prompt`, and four named picks.

### Not run

- **Cloudflare Access JWT on `/admin/*`.** Still written and unexercised. Admin checks ran in `ACCESS_MODE=local-dev` only: no header → 403, wrong email → 403, keeper's email → 200.
- **The outside model reader.** Off, and left off. This is load-bearing for II.B.2: the splitter's defects reach nobody while it is off.
- **The two-hour idle end.** Not in the walkthrough. I ran it previously by ageing the `sessions` table and it fires; not re-run here.
- **Real agent tries.** None. SCROLL's try-out at 40d882f is the builder's own, which SESSION.md now labels as builder evidence rather than a cold arrival.
- **No deploy, no push, no commit.** `git diff --stat -- app/` is empty.

### Local state

My probes opened keys and tries in the local D1 (`wrangler dev --local` on ports 8821 and 8823, stopped afterwards). A fresh local database clears them; `db:local` and the walkthrough are unaffected and were run after the probes.
