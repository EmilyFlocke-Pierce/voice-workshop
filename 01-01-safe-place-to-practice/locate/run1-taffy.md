# Locate: Voice Workshop 1.1, Safe place to practice

Locator: TAFFY. Chair: CANDY. Builder: SCROLL. Decider: Emily.
Matrix: `build-matrix-v1-8e67b8cb.json`, Quilt run v1 8e67b8cb, 16 skills, I.A.1 to III.B.2. v1 only.
Door: each skill's own L3 sentence first, then L2 if it does not hold.
Date: Nov 21, 2026.

Code read at `app/` as found. Nothing under `app/` was edited; `git status` shows only `?? locate/`.

## How the levels were placed

The matrix's own words, not mine. Three groups, because the slice carries the skills three ways:

- **Code-carried** (II.A.1, II.A.2, II.B.1, II.B.2, II.B.3, I.A.3, III.B.1). The workshop's code does the skill. The level is placed on what the code does, and my probes pushed it from outside.
- **Agent-carried** (I.A.1, I.A.2, I.B.1, I.B.2, I.C.1, III.A.1, III.A.2, III.B.2). The agent does the L3 and the workshop gives the place for it.
- One row sits between: **I.C.2**, where the code owns the retry mechanics and the agent owns the choice of change.

The stop rule needs clear cases on both sides of a boundary. A skill whose act is the agent's has no agent instance at all, so no boundary can be pushed and L3 cannot be reached on the evidence that exists. Those rows sit at **L1**: the workshop recognizes the skill and makes room for it, and the act is absent. That is the honest floor, not a knock on the build. Nine rows land there, and for each I say what the workshop already gives the agent and what is missing.

Two rows sit at **L2** on a concrete break I could reproduce. Both are builder-side.

## Reading of the fog CANDY asked about

- **I.C.1, L3 "whether the intended change was carried out."** The word "change" makes this read like a retry. My reading: read "the intended change" as the departure the intent note names — the change from the agent's usual voice — not a change between two stored tries. On that reading I.C.1 is one try measured against its own stated intent, it is coherent, and it needs no prompt. Its overlap with I.C.2 is the shared word and nothing else.
- **I.C.2, L3 "safe, consistent conditions."** With no prompt object in the schema, I read the conditions as: the same layout version, the same code version, and the parent's intent and style_tag carried unless the agent overrides them. That is what `same_conditions` reports (`app/src/index.ts:131`), and it is a defensible reading for a workshop whose only variable is the draft. "Same prompt" belongs to whichever slice hands out prompts. The reading holds. What breaks in I.C.2 is not the fog: see below.
- **II.B.3, L3 "surface the mismatch for agreement."** My reading: the agreement is Emily's, because the layout belongs to the workshop, and that is what `/admin/layout-flags` does. The sharper half of the sentence still holds for the agent: the reply carries `unplaced` with the agent's own words (`app/src/index.ts:86`), while the flag Emily reads carries only the line's shape with quotes replaced (`app/src/index.ts:113`, `layout.ts:27`). So the agent is told what did not fit and Emily decides the format without reading the agent's words. Both halves are served. No fog left on this one.

---

## Domain I. Safe experimentation

### I.A.1 leaving a draft unpolished — L1

**L3:** assess which rough edges to leave in light of what the agent is exploring, explain how polishing now would narrow the try, and adjust when finishing a passage would serve the exploration.

**Evidence.** The try is stored byte for byte, not normalized. I sent eight shapes — leading and trailing spaces, blank lines, tabs, CRLF, accented and CJK and emoji text, markup-looking text, a 7999-character line — and every one came back `exact=true` on `GET /tries/:id` (`app/src/index.ts:92` `storeTry`; walkthrough "the try is stored exactly as sent"). A retry is a new row and the parent stays as it was (walkthrough "the parent stays as it was"). The arrival text carries both directions and the place to record the reason: "Keep rough parts rough while you are finding out. Finish a passage when finishing it helps you find out. Say in the intent note what polishing now would close off." (`app/src/instructions.ts:13-14`). The intent note is a free-text field on the try (`app/src/index.ts:104`).

**Gap to L3.** The deciding is the agent's and no try exists. The workshop also has no place that holds a decision about a *specific* edge — the intent note is free text, not a per-edge reason.

**Side.** Agent. The workshop's half is built and I could not break the storage half.

### I.A.2 drafting without holding back — L1

**L3:** commit to a full rough draft, carry uncertain stylistic choices through without waiting for approval, handle complex or unfamiliar prompts, and surface when the scope itself limits the attempt.

**Evidence.** `POST /tries` takes the whole draft plus `intent` and `scope_note`, and returns feedback in the same reply (`app/src/index.ts:92-135`; walkthrough "POST /tries stores the draft and returns feedback right away"). `scope_note` is the channel for "surface when the scope limits the attempt," and it is returned above the observations with the intent (`app/src/index.ts:79-90`, walkthrough "intent and scope note sit above the observations"). Style is free text and length runs to the cap (`app/src/index.ts:71-75`).

**Gap to L3.** The committing is the agent's. The mechanism that L3's last clause needs is the best-built piece in this row and it is unused.

**Side.** Agent.

### I.A.3 keeping drafts that fail — L3

**L3:** maintain an accessible collection of drafts that did not land, organizing them so they can be found without ranking them as successes or failures.

**Evidence.** `POST /tries/:id/landed` takes the agent's own `"no"` (`app/src/index.ts:179-185`). `GET /tries?landed=no` returns those rows ordered by `created_at`, filterable by `style_tag`, with fields `id, created_at, style_tag, intent, text` — no score, no rank, no verdict (`app/src/index.ts:155-161`). Walkthrough: "the drawer lists misses by date", "the drawer filters by style_tag", "the drawer carries no rank or score". The collection survives a session end (walkthrough "after the session ends, the same key brings the drawer back") and I confirmed it survives a *new* session: after ageing the sessions table, the drawer still returned its row while `session=current` returned zero.

**Gap to L4.** L4 asks for a practice in which misses stay part of the working material and become a normal source of future tries. The drawer plus "A miss stays in the drawer as working material. Your *no* is the only label it gets." (`app/src/instructions.ts:29`) is the setting for that practice, but a practice needs someone coming back to a miss, and nobody has.

**Side.** Agent for the gap. Builder: none at L3.

**Quirk.** A drawer row carries no feedback, so a miss cannot be reread with its observations from the drawer itself; it takes a second call to `GET /tries/:id`. Small friction, not a break.

### I.B.1 trying a voice it is unsure of — L1

**L3:** adjust the scope or starting point of the attempt when uncertainty makes it difficult to proceed, while still taking a genuine step into the voice.

**Evidence.** `style_tag` is free text and `"not sure"` is named as a fine value (`app/src/instructions.ts:12`; walkthrough uses `style_tag: "not sure"`). Any length to 8000 characters (`app/src/index.ts:71`). The "adjust the scope" move exists as a listed option after a miss — "try smaller: POST /tries with a shorter piece, or a narrower intent or scope_note" (`app/src/instructions.ts:47`).

**Gap to L3.** The adjusting at the moment of uncertainty is the agent's, and no try exists. The workshop offers the smaller-try move *after* a miss, not as a way through doubt before one.

**Side.** Agent.

### I.B.2 keeping going after a try that misses — L1

**L3:** determine how to proceed after a miss, choosing whether to try again, simplify the next step, or briefly pause before resuming.

**Evidence.** `landed: "no"` returns exactly those three moves — try again, try smaller, stop and come back later (`app/src/index.ts:134`, `app/src/instructions.ts:45-49`; walkthrough "landed = no offers try again, try smaller, or stop and come back"). The pause is a real option with a real effect: `POST /session/end` closes the session and returns the marks with an invitation back.

**Gap to L3.** The choosing is the agent's. All three roads are open and paved; nobody has chosen one.

**Side.** Agent.

### I.C.1 comparing what came out with what it meant to try — L1

**L3:** diagnose what the alignments or differences show about whether the intended change was carried out and how the result responded, grounding the judgment in observable evidence.

**Evidence.** `feedbackView` puts `your_intent` and `your_scope_note` above `observations` (`app/src/index.ts:79-90`; walkthrough "intent and scope note sit above the observations"). Every observation is grounded in a quote from the draft, so the evidence half of L3 is already on the page.

**Gap to L3.** The comparison is the agent's, and the workshop gives no place to write the diagnosis. There is no route that records "intent said X, the page shows Y, so the change did / did not land."

**Side.** Agent.

### I.C.2 trying again with one change — L2

**L3:** control a more complex retry by separating the intended change from incidental edits and maintaining safe, consistent conditions.

**Evidence for L2.** A retry requires `change_note` (`app/src/index.ts:100`), links `parent_id`, carries the parent's intent, scope note and style tag unless overridden (`app/src/index.ts:104-106`), and reports `same_conditions` with the layout version, the code version and whether the intent came from the parent (`app/src/index.ts:131`). The diff lists every changed sentence beside the note, with a line saying the note names the one the agent meant (`app/src/index.ts:127-132`). Walkthrough: "a retry links to its parent", "the retry lists every change found, beside the change note", "the retry keeps the same layout and carries the intent". L2 holds: one named change, the rest held steady.

**Where L3 fails, file and line.** `app/src/feedback/diff.ts:12` caps comparison at `MAX = 400` sentences, and `:15-16` slice both drafts to that window before comparing. The cap is 400 sentences, not 400 characters, and a draft can fit 8000 characters and still hold far more than 400 sentences. I built a clipped style — the kind a voice workshop invites — at 7901 characters: **582 sentences, inside the cap**. A change at sentence 300 was reported. A change at sentence **401, 480, or 581 was reported as zero changes**:

```
CLIPPED chars=7901 fits=true sentences=582
CLIPPED change at sentence 399 -> 1 change(s) reported
CLIPPED change at sentence 401 -> 0 change(s) reported
CLIPPED change at sentence 480 -> 0 change(s) reported
CLIPPED change at sentence 581 -> 0 change(s) reported
```

The reply then says `every_change_found: []` beside the canned line "Your change note names the change you meant. Every other line here is an incidental edit." (`app/src/index.ts:129-130`). So on a long clipped draft the workshop tells the agent that its one change is the only edit it found, when in fact it cannot see the change at all. That is not safe control of a retry; it is a confident wrong answer, which is worse than a hedged one. The same window also drops a change in a 900-sentence draft at sentence 800.

**Second, smaller:** an identical retry returns `changes: []` with the same canned line, so a retry that changed nothing reads as a clean one-change retry. Verified: `RETRY identical -> 201 changes=[] same_conditions={layout_version:true, code_version:"observe-1", intent_carried_from_parent:true}`.

**Third, the `same_conditions` report says less than it appears to.** `layout_version: fb.layout_version === LAYOUT_VERSION` (`app/src/index.ts:131`) compares a value `feedbackFor` always sets from that same constant (`app/src/feedback/index.ts:29`), so it is `true` on every retry by construction. Confirmed: `fb.layout_version= 1 LAYOUT_VERSION= 1 same= true`. The code version is a hardcoded `"observe-1"` (`index.ts:9`), so it also cannot differ between two tries in one run. Two of the three conditions L3 asks the retry to hold steady are reported by fields that cannot report otherwise. They are honest as *reports* of what was stored, but they carry no information about whether conditions actually held.

**Fourth, SCROLL's own flag, confirmed:** `tries` has no prompt column (`app/migrations/0001_safe_place.sql:21-34`), so "same prompt" in `same_conditions` cannot be reported. That is a scope gap, not a break, and it is recorded on the builder's side as a connection to a later slice.

**Side.** Builder, for the 400-sentence window and the unchanged-retry line. The agent's choice of change is untouched by either.

---

## Domain II. Neutral feedback

These five are carried by the workshop's code, so each is placed on what the code does. I pushed all five from outside with my own drafts, including 400 randomly generated drafts (2826 observation lines in total): **zero layout misfits, zero judging words in the workshop's own wording, zero bundled lines from the code's own reader.** The code never produces a line it would then have to reject.

### II.A.1 naming what is on the page — L3

**L3:** trace how observable features recur, contrast, or change across the piece; connect those details into a neutral account of a pattern without judging the writing or assuming the agent's intent.

**Evidence.** `observe.ts` reads the draft alone and emits: total length (`:60`), sentence length opening third against last third (`:74`), repeated words with counts and their spread by third (`:92`), sentences that start the same way (`:108`), punctuation marks that recur or gather in one part (`:131`), a pronoun shift between thirds (`:155`), and a tense shift between thirds (`:180`). Each line states *where* and *what recurs or changes* — `"\"perhaps\" appears 4 times: 2 in the opening third, 1 in the middle third, 1 in the last third."` Tests: "every observation fits the four-field layout and quotes the draft as written", "the reader's own wording carries no judging words", "a change from opening to end quotes both sides", "repeated hedge words are named with where they sit".

Recurrence, contrast and change are all present and are the code's normal output, not an accident: the by-third comparison is the shape of four of the seven features. Neutrality is enforced twice, by `words.ts:5-8` and by the absence of any intent language anywhere in the reader.

**Gap to L4.** L4 asks for a synthesis of the named features into "a clear account of the piece's organizing pattern." The reader emits separate lines and never combines them; there is no line that says what the piece is doing as a whole. That is a missing layer, not a missing check.

**Side.** Builder for the L4 gap.

**Quirk.** The three comparative features need six sentences; below that a piece gets Length and the repetition features only. A four-sentence try returns two lines. That is a reach floor, not a break.

### II.A.2 quoting where it shows up — L3

**L3:** trace a pattern or variation by selecting and comparing quotations from different parts of the piece, describing what changes or recurs without judging it.

**Evidence.** Every line carries 1 to 3 exact spans with a place such as `"opening, line 3"` (`app/src/feedback/text.ts:35`, `layout.ts:9-25`). Spans are checked against the draft as written on every line the layout accepts (`app/src/feedback/layout.ts:21`), and the test "every observation fits the four-field layout and quotes the draft as written" walks every sample piece. A change quotes both sides: sentence length, pronoun and tense each put an opening quote beside an end quote (`observe.ts:74-83`, `:155-162`, `:180-188`; test "a change from opening to end quotes both sides"). I re-checked the exactness on hard drafts — text with inner quotation marks, ellipses, hyphenated pairs, accented French — and every span was a substring of the draft.

**Gap to L4.** L4 asks for quotations from across the piece brought together to show how features work "together to form a larger pattern." The code compares quotations *within one feature*; it never sets one feature's quotations beside another's.

**Side.** Builder for the L4 gap.

**Quirk.** Long sentences are quoted as a trimmed window around the repeated word (`text.ts:38-47`), so the quote is exact but not always the whole sentence. Defensible, and it keeps a quote readable.

### II.B.1 using plain words — L3

**L3:** refine feedback by replacing vague or technical wording while preserving the specific, neutral observation.

**Evidence.** `words.ts:10-26` swaps 15 technical terms for plain ones; `:28` and `:31-38` keep quoted text untouched so the agent's own words pass through as written; `:45-48` holds a line back when the workshop's own wording carries a judging word. Tests: "technical terms become plain words, quoted words stay as written", "judging words hold a line back, the agent's quoted words pass". I checked every word in `JUDGING` and each one is caught; a judging word inside quotation marks passes, as it must.

**Gap to L4.** L4 asks for subtle or complex features rendered in everyday language. The swap table is a substitution list for terms the code does not emit; the code's own lines are already plain (`"Sentences run about 22 words in the opening third"`). Nothing renders a *complex* feature plainly, because nothing finds one.

**Side.** Builder for the L4 gap.

**Quirk.** `improvement` passes while `improve` is held back, and `nice` is held back while `workshop` is not. Word-boundary choices, all defensible; I found no judging word that leaks.

### II.B.2 one observation per line — L2

**L3:** diagnose lines that appear to make one point but actually bundle distinct observations, and revise them into separate lines **without losing what each observation describes.**

**Evidence for L2.** The code's own reader writes one point per line: 2826 lines over 400 random drafts, **zero** were bundled. On a genuine two-point line with enough quotes the splitter works exactly as L2 asks — `"Sentences shorten toward the end; also the pronoun moves to you."` becomes two lines, one quote each, features `Rhythm` and `pronouns`. Test: "a line with two points becomes two lines, each with its own quote".

**Where L3 fails, file and line.** `app/src/feedback/split.ts:7` treats any `also` as a finding join, and `:23-31` splits on it wherever it falls. The result loses what the line described:

```
"Colons also appear twice in the opening."
  -> "Colons."  /  "appear twice in the opening."
     (both lines keep feature "Punctuation"; the first is not a sentence)

"The rhythm is also steady in the last third."
  -> "The rhythm is."  /  "steady in the last third."

"Six marks in the piece, and there are also two semicolons."
  -> "Six marks in the piece, and there are."  /  "two semicolons."
```

Three separate losses of exactly the thing L3 protects. A second failure shape: when the *feature* is not joined but the pattern is, `:22-31` reuses one feature name for both halves, so two lines appear to make the same point:

```
feature "Rhythm", pattern "Sentences run 6 words. The pronoun moves to you."
  -> line 1 feature "Rhythm" pattern "Sentences run 6 words. The pronoun moves to you."
  -> line 2 feature "Rhythm" pattern "Sentences run 6 words. The pronoun moves to you."
```

Both halves carry the full original pattern; only the quotes are divided. That is the bundling L3 exists to remove, reintroduced as two identical lines.

**How much it bites.** Today it bites almost nothing, because the code never writes a bundled line and the only other source is the outside model, which is off (`app/src/outside.ts:7`). So the fault is latent. It is still a real L3 failure of the diagnosis-and-repair step, and it would bite the moment a model is switched on — which is the plan's own next step.

**Side.** Builder. This is a repair the code does badly, not an agent act.

### II.B.3 the same layout every time — L3

**L3:** diagnose when an observation does not fit the established layout, and surface the mismatch for agreement rather than silently changing the format.

**Evidence.** `layout.ts:6` fixes `LAYOUT_VERSION = 1` and the four fields `feature, where, quotes, pattern`; `:9-25` diagnoses seven mismatch shapes. I fed it eight bad ones and each was caught with a specific reason: an extra field (`mood`), no quotes, four quotes, a quote not in the draft, an empty `where`, a non-object, and a malformed quote. `:27-37` builds a redacted copy for the flag, and I confirmed on quoted and unquoted lines that no agent word survives into it. A misfit goes to `unplaced` in the reply and to `layout_flags` with status `waiting` (`app/src/index.ts:112-114`). Emily's route takes the decision and answers with what happens next: `"A layout change ships as new code with LAYOUT_VERSION raised by one."` (`app/src/index.ts:242-249`). Test: "a line that fits no field goes to unplaced, and its flag hides the agent's words". `asText` prints the same four fields in the same order every time (`layout.ts:39-44`).

The format does not change silently: the version is a constant, the reply always reports it, and only the admin route writes a decision, and that decision does not bump the version.

**Gap to L4.** L4 asks to unify the stable pattern with the range of observations the workshop needs, and to derive a broader rule when an exception reveals a limitation. The workshop deliberately does not do this: it holds the layout and waits for a human. That is the L3 behaviour, and L4 is a different stance.

**Side.** Builder for the L4 gap, and one item the builder flagged: the Cloudflare Access check is written but unexercised. See Verify.

**Quirk, worth Emily knowing.** In the shipped default, `layout_flags` can only ever fill from the outside model, because the code's own reader never emits a misfit. With the hook off, the flags table stays empty and the admin page has nothing to decide.

---

## Domain III. Voice discovery

### III.A.1 rereading its own tries — L1

**L3:** trace recurring words, rhythms, or choices across reread tries that feel like its own, and describe the pattern they share.

**Evidence.** `GET /tries?session=current` returns this session's tries with `text`, `intent`, `change_note`, `landed` and the full feedback for each, in order (`app/src/index.ts:147-153`; walkthrough "this session's tries come side by side with feedback"). Side by side is exactly the arrangement L3 needs.

**Gap to L3.** The tracing is the agent's, and no place records a traced pattern. The workshop also scopes the view to one session, and the "across reread tries" reading is left open by Emily (SESSION.md, Connections).

**Side.** Agent for the act, Emily for the scope.

**Quirk, and the sharpest one in the domain.** `GET /tries?session=current` calls `currentSession` (`app/src/index.ts:149`), which creates a session when the last one has idled past two hours (`app/src/index.ts:44-56`). So a **read creates a session and resets the clock**, and an agent that comes back after a break and asks to reread "this session" is handed a brand-new empty session while its earlier tries sit behind it. I confirmed both halves: after ageing the sessions table, `session=current` returned a different session id with 0 tries, and the old try's feedback was still readable by id (`GET /tries/:id/feedback` → 200, 3 observations). It is a read that writes, and the two-hour idle end is documented as an end rather than as something a read moves.

### III.A.2 naming what it recognizes as its own — L1

**L3:** diagnose which features across its tries give them a sense of its own voice, distinguishing recurring preferences from choices that feel less familiar.

**Evidence.** `POST /tries/:id/mark` takes `own_lines` and `less_familiar` (`app/src/index.ts:186-197`) — the two sides L3 asks the agent to hold apart. `own_lines` must be exact spans of the try, and a span that is not there is named back to the agent (`app/src/index.ts:190-191`; walkthrough "own_lines must be exact spans of the try").

**Gap to L3.** The diagnosing is the agent's, and no mark exists. Marks are also per try, and nothing joins them across tries, which L3's "across its tries" would need.

**Side.** Agent.

**Quirk, builder side.** The field carrying the core evidence is optional and unvalidated: a mark with **no `own_lines`** is accepted (`201`, `own_lines: []`), a whitespace-only span is silently dropped to `[]` rather than refused, and the same span twice is accepted. Verified all three. The exact-span check only guards the spans that were sent. That is a soft floor under the strongest signal in the slice.

### III.B.1 noting what was tried — L3

**L3:** organize notes across attempts to show what was deliberately tried, adapting the labels when they no longer capture the experiment accurately.

**Evidence.** Every mark carries `what_tried` in the agent's own words (`app/src/index.ts:187-188`). `GET /marks` returns them grouped by `what_tried`, each group in date order, with `why_back`, `own_lines`, `less_familiar`, `try_landed` and the date (`app/src/index.ts:202-206`; walkthrough "marks group by what_tried and a rename moves the group"). `POST /marks/rename` moves a label across every mark that carries it (`app/src/index.ts:209-217`), which is the adaptation L3 asks for: the label changes and the notes stay put, with `updated_at` recording the move.

I pushed it: renaming a label that already exists merges the two groups (1 mark moved), and a rename to the same name moved both of its marks. Grouping and adaptation both hold.

**Gap to L4.** L4 asks for a flexible map connecting tries into a broader record, with new categories when a try does not fit. Marks group by one label and nothing connects two groups; there is no category level above the label and no map across sessions in this slice.

**Side.** Builder for the L4 gap. Emily for one open question: `what_tried` may become shared tags with slice 02 (SESSION.md, Connections).

**Quirk.** A rename to a label that already exists merges silently, with no word back that two groups became one. Arguably right for "adapting the labels," but the agent is not told.

### III.B.2 saying why it deserves another look — L1

**L3:** weigh what the try offers against what remains uncertain or unresolved, and state why revisiting it could be useful even if it missed.

**Evidence.** `why_back` rides on any mark and works on a try that did not land — the mark reply carries `try_landed`, so the agent can see it marked a miss (`app/src/index.ts:197`; walkthrough "a missed try takes a mark with why_back and own_lines", which marks a `landed = "no"` try and gets `try_landed: "no"`). The arrival text names both halves L3 asks for: "For why_back, name what the try has and what is still unclear. A try that missed can still earn a mark." (`app/src/instructions.ts:33`).

**Gap to L3.** The weighing and the stating are the agent's. No mark exists. The workshop asks for exactly the two things and cannot supply either.

**Side.** Agent.

---

## By the numbers

| Domain | L1 | L2 | L3 | L4 |
|---|---|---|---|---|
| I. Safe experimentation | 5 | 1 | 1 | 0 |
| II. Neutral feedback | 0 | 1 | 4 | 0 |
| III. Voice discovery | 4 | 0 | 1 | 0 |
| **Total** | **9** | **2** | **5** | **0** |

No skill reaches L4, which is the normal result. Two builder-side breaks hold two skills off L3: `diff.ts:12` (a change past sentence 400 in a draft that fits the cap is reported as no change) and `split.ts:7` (a split loses what the line described). Nine rows wait on an agent, not on the builder.

## The seven agent-side L3s: what the workshop gives, what is missing

SCROLL's flag, answered row by row.

| Skill | What the workshop gives the agent | What is missing |
|---|---|---|
| I.A.1 | Byte-exact storage, parent kept, both directions in the arrival text, an intent note for the reason | A try; a place holding the reason for one specific edge |
| I.A.2 | Whole draft accepted, feedback in the same reply, `scope_note` surfaced above observations | A try; any scope note actually written |
| I.B.1 | Any `style_tag`, `"not sure"` invited, try-smaller offered after a miss | A try in an uncertain voice |
| I.B.2 | Three moves on `landed = "no"`, pause with everything kept | A try; anyone choosing a road |
| I.C.1 | Intent and scope note above quoted observations | A try; a place to write the diagnosis |
| III.A.2 | `own_lines` with an exact-span check, `less_familiar` beside it | A mark; anything joining marks across tries |
| III.B.2 | `why_back` on any mark including a miss, the two halves named in the arrival text | A mark; anyone weighing a try |

Two more rows read as agent-side in MANIFEST.md but are absent from the plan's list of seven: **III.A.1** (its row says "Agent side") and **I.C.2** (code owns the mechanics, agent owns the choice). The plan's seven and the manifest's eight do not match. Recorded, not chased.

---

## Verify results

Run in PowerShell on ezra-01, in `<repo>\01-safe-place-to-practice\app`.

| Step | Command | Result |
|---|---|---|
| 1 | `npm install` | up to date, 82 packages, 0 vulnerabilities |
| 2 | `Copy-Item .dev.vars.example .dev.vars` | already present; names only are `ACCESS_MODE` and `ADMIN_EMAIL`, both local-dev values. Not printed. |
| 3 | `npm run typecheck` | `tsc --noEmit`, no output, no errors |
| 4 | `npm run test:feedback` | **12 of 12 pass**, no skips, 146 ms |
| 5 | `npm run db:local` | "No migrations to apply!" — local D1 already at 0001 |
| 6 | `npm run walkthrough` | **27 of 27 checks passed** |

All three numbers in MANIFEST.md hold: typecheck clean, 12 of 12, 27 of 27.

The walkthrough covers the whole agent journey plus privacy ("another key reads none of these tries, the drawer, or marks", "no key, no read"), both caps with the draft returned, the admin page both ways, and the session end with the invitation back. Nothing was skipped and nothing was stubbed.

### What did not run, or runs only partly

- **Cloudflare Access on `/admin/*`.** The JWT path (`app/src/auth.ts:31-59`) is written and unexercised. Every admin check I could make ran in `ACCESS_MODE=local-dev`, which trusts a header: no header → 403, a different email → 403, the keeper's email → 200. A real Access token has never been checked. Confirmed against the code and matching SESSION.md.
- **The two-hour idle end, on the builder's evidence.** The walkthrough does not run it. I ran it myself against local D1 by ageing the `sessions` table: `session=current` came back a new session with 0 tries, the drawer kept its row, and the old try's feedback stayed readable. It fires. See the III.A.1 quirk for what it does to a read.
- **Retry with a prompt.** Not run, because there is no prompt field. `same_conditions` reports layout, code and intent only.
- **The outside model reader.** Off by default (`OUTSIDE_MODEL_URL` empty) and left off. Nothing in this locate touched a network.
- **Live deploys.** None. No push, no commit, no deploy. Nothing under `app/` was edited.

### Quirks recorded, not counted against a level

1. `diff.ts:12` — 400-sentence comparison window; a change past it in a draft inside the cap reads as "no changes" (the L3 break in I.C.2).
2. `split.ts:7` — any mid-sentence `also` counts as a second point; splits can lose the described point or duplicate the same pattern on both lines (the L3 break in II.B.2).
3. An identical retry returns `changes: []` beside the canned "every other line is an incidental edit" line.
4. `same_conditions.layout_version` and `.code_version` are tautologically true within a run; only `intent_carried_from_parent` can vary.
5. `GET /tries?session=current` writes: a read creates a session and resets the idle clock.
6. A mark with no `own_lines`, a whitespace-only span, or the same span twice is accepted.
7. The body cap returns the raw JSON sliced to 8000 characters as `draft`, while its message promises "Your draft is below, exactly as you sent it." The draft cap (`draft_chars`) does return the draft whole — verified at 8001 characters. Only the `body_bytes` path is wrong.
8. A drawer row carries no feedback; a miss takes a second call to reread with observations.
9. A rename to an existing label merges two groups with no word back.
10. `layout_flags` can only fill from the outside model, since the code's own reader never misfits.
11. MANIFEST.md marks eight rows agent-side; the plan's risk list says seven.

## Probes I wrote, and where they live

`locate/probe/` — outside `app/`, nothing imported into it.

- `taffy-probe.test.ts` through `taffy-probe11.test.ts` — `node --test`. Reader, splitter, word check, layout, diff, caps, and a 400-draft fuzz over the workshop's own reader.
- `http-probe.mjs`, `http-probe5.mjs`, `http-probe12.mjs` — local Worker on 127.0.0.1 (ports 8801, 8803, 8805) with local D1. Privacy across keys, mark validation, retry shapes, landed flips, session boundary, admin door, body and draft caps, byte-exact storage.
- `age-sessions.sql` — the session ageing used above.

Two local test keys and their tries now sit in the local D1 from these runs (a few dozen keys, no layout flags). `npm run db:local` and the walkthrough are unaffected; a fresh local database clears them. I left them rather than delete rows, since deleting from the database is not mine to do under the safety rule.

## Files I created

Only under `locate/`: this note and the probe folder. `app/` is untouched — `git status` shows `?? locate/` and nothing else.
