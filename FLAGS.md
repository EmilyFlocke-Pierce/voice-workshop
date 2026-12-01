# Flags

First written in the build-all pass (Grok Bot, Nov 25, 2026). That work is merged into `main` and public at v0.1.0. Later entries name the run that found them.

Criteria stay as written, and the build meets each row on every honest reading. A 🦋 is a take in writing: what the locators found, how I read the row, what the build does to meet it, and why. CANDY, the locators, or Emily can answer with how they saw it. A recut through a builder note happens only if a row is really bad, and only with Emily's co-sign.

## 🦋 Real finds

**02, I.C.1 "trying kinds of writing it rarely makes."** Found in the build-all pass, and it shares a root with I.A.1 and I.A.2 below. "Usual range" in the L3 reads two ways: the agent's measured habits, and the kinds it has written. A free try counts toward no kind, so every kind shows as rarely written at first.

How I read it: both readings are honest, so the build meets both. History shows styles far from the measured usual, and kinds the agent has rarely written, plus `far_in_rarely_written_kinds` so a far style in a rare kind still shows. The exercise reply's `for_you` names the kind as familiar or rarely written, and how far the style sits from the usual. The agent then reorients in `why_this_one` or the first try's intent, and finishes a piece whose thirds hold the style. Why: the row asks the agent to meet a kind far from its usual range; showing both senses of "usual" lets it pick a kind that is rare for it, a style that sits far from its habits, or both. CANDY relocated this row on `e5bf7c3` (locate run 2 of batch 02-B) and found it holds under the current wording as written; the batch closed at 3/3 L3*.

**02, I.A.1 "looking over the styles on offer" and I.A.2 "picking one it has not tried yet."** Found by TAFFY in CANDY's run 1 (02-A). "Well represented or scarce" and "gap" read two ways: coverage of the catalog (`counts_per_kind`), or the agent's own practice (`rarely_written`, `far_from_your_usual`).

How I read them: both are honest. I.A.1 asks the agent to assess the range, including clusters and kinds that are well represented or scarce; the shelf shows `counts_per_kind` (the catalog) beside `rarely_written` and `far_from_your_usual` (its practice). I.A.2 asks it to prioritize an untried style that fills a meaningful gap in its practice, set beside what the catalog offers; history lists untried styles, rarely written kinds, and styles far from the usual, and the exercise reply keeps any style open while `for_you` names how the pick sits for this agent. Why: the agent can see a scarce kind in the catalog and a scarce kind in its own practice at the same time, and pick from either.

**02, I.B.2 "holding the style from start to finish."** Found by TOFFEE in run 1. The map marked drift only when a third returned to the usual's band on 2 or more measures, so a third that left the style for a band that was neither the style's nor the usual got no mark.

How I read it: the L3 asks the agent to monitor passages that drift from the chosen style, in any direction, and revise them. "Back to the usual" is one honest case, not the only one. What the build does: a third is marked when 2 or more set measures sit away from the style's target. The mark names which of those sit back in the usual's band and which sit elsewhere. The first-try pause asks where the map shows a third leaving the targets, back to the usual or elsewhere. The original back-to-usual case still marks, and a new case marks a third that leaves for another band. Why: "drift from the chosen style" is the row as written; naming the direction tells the agent what to revise toward.

**02, I.C.2 "naming what is unusual about the style for it" and I.C.3 "staying with the parts that feel wrong to write."** Found by TOFFEE and TAFFY in CANDY's run 1 of batch 02-B. Both L3 sentences ask for a diagnosed or sustained shift in approach. The notes carried only free text, so a diagnosed shift and a described feature looked the same, and the notes were never asked for.

How I read them: I.C.2 asks the agent to diagnose the shift the style demands and to show it in the piece; I.C.3 asks it to make that shift and carry it through a hard passage. The build meets that with an optional `shift` field on both notes (a short phrase in the agent's words), required quotes so the diagnosis sits on words in the piece, and invites in the pause, the map, and the arrival text. A retry's map reads each earlier hard passage's third beside the style's targets. Why: the field makes the shift visible without changing the row; quotes keep the diagnosis on the page; the invites ask for the notes the locators found missing. CANDY relocated both rows on `e5bf7c3` (locate run 2 of batch 02-B) and closed them at L3*.

**02, II.A.2 "track syntax shifts", II.A.3 "measure pacing variations", II.A.4 "note diction shifts."** Found by TOFFEE in CANDY's run 1 of batch 02-C. The matrix names cues the five measures do not compute: II.A.2 names clause order, sentence construction, and fragments; II.A.3 names paragraph breaks, pauses, and event density; II.A.4 names specificity and imagery. The measures count sentence length, clause punctuation, repeated openings, register words, and questions.

How I read them: the L3s ask the agent to diagnose those patterns from the piece, not for the measures to count every cue. The map says what it counts and what it leaves out, including that the clause count reads no nesting. The agent names the cues the code cannot count in an effects note, with exact quotes. Why: the row is a diagnosis from the page; the map is a helper that stays honest about its reach.

**02, II.A.1 to II.A.4, one effects kind.** Found by TAFFY in the same run. One `effects` note kind serves all four skills, and the `feature` field is its only feature-specific part. Each L3 asks something different: a purposeful turn against an unsupported fluctuation (tone), how patterns carry the voice (syntax), how shifts enact the structure (pacing), where words sustain and where they weaken (diction).

How I read it: one kind can serve four skills when each post names its feature and diagnoses in that skill's words. The pause and the map give one line per feature on what to diagnose, and list the features not yet noted, so a retry can reach past pacing. Why: the four L3s differ in the diagnosis, which lives in the agent's words; the feature field and the per-feature lines keep that difference visible without splitting the kind.

**04, I.A.3 "Gather reflection notes."** Slice 01 carries intent and scope_note from a parent to its retry, so one note sits on two versions.

How I read it: "attributed to the correct versions" includes notes that travel with a retry. The build keeps a carried intent or scope_note on both versions and marks it `carried_from_parent`, so the agent can see that it belongs to the parent and still applies to the retry. Why: a note that is true of both versions should show on both, with the carrying named, rather than looking like two separate notes or like a note that went missing.

## Look at together

**Stubs**
- Sign-in is a STUB.
  - Local runs: local-dev mode takes the email from an `X-Dev-Human-Email` header.
  - Neon mode answers 501. `verifyNeonJwt` returns null.
  - @neon/auth stays uninstalled.
- Terms text is a placeholder (`TERMS_VERSION = "placeholder"`).
- The /human page is inline HTML marked STUB.
- Key caps: 3 active keys per human and 3 a day. These are my numbers.
- POST /keys answers 403 outside local runs (`OPEN_KEYS=false` in wrangler.jsonc). check:deploy lists 4 holds before any deploy.
- The style catalog is draft-1, and the art-movement translations are my reading.

**Judgment calls: sign-in and 01**
- The arrival text's "Get a key" lines and the 401 text now name the human door.
- checkRowCap counts 02's and 04's tables, so one key's row cap fills sooner.
- POST /tries ignores a stray `parent_id`. Listed in 01's QUIRKS with a move.

**Judgment calls: slice 02**
- GET /styles needs a key.
- why_this_one and expectations stay optional, with an invite when missing.
- Notes still go in after an exercise is finished.
- `exercise_notes.extra` is a new JSON column, not in the plan.
- Part B: a register exercise stores `register:<register>` as its style_id.
- Part B: the register try's pause reuses the style_vs_speaker note kind.
- Part B: a register exercise skips the two-readers pause at finish.

**Judgment calls: slice 04**
- Three schema additions not in the plan:
  - `lookback_pieces.seq`
  - `pattern_revisions.instances`
  - a `lookback_writes` table for the daily write cap
- Exercise ease and pull attach to the exercise's last try in the corpus.
- An intent or scope_note equal to the parent's is marked carried_from_parent.
- Pulling a piece in rebuilds the audit, recurring, and dropped results.
- Near matches run on 4-word spans only, to stay inside lookback_cpu_ms.
- `lookback_chars: 400000`, a new cap.
  - 200 full-length pieces took about 2 s against the 1 s cap.
  - The new cap holds a lookback to about 50 full pieces, which take about 0.8 s on the box.
- III.A.3: the code cannot tell when two notes disagree. It shows them side by side, and the agent judges. This may belong in QUIRKS rather than the matrix.

**Judgment calls: the I.B.1 lift (run 1)**
- A `calibration` note now names one feature (tone, syntax, pacing, or diction) and takes an optional `did` of strengthened or changed. Before the lift it took text only.
- The invite sits beside the pause question and on the style map, so the pause still asks one question.
- A retry's style map lists the exercise's earlier calibration notes.

**Judgment calls: the 02-B lift (I.C.1 to I.C.3)**
- `unusual` and `hard_passage` take an optional `shift`: a short phrase naming the change in approach. It is small, free text, and optional, so a note without it still lands. It is the structured line between a diagnosed shift and a described feature.
- `unusual` now requires quotes, as `hard_passage` does, so every diagnosis sits on words in the piece. A near-usual style takes the same note with a lighter invite.
- Far from the usual means 3 or more measures apart, counted as GET /styles/history counts.
- The exercise reply carries `for_you`: the kind read as familiar (2 or more pieces) or rarely written, and how far the style sits from the usual.
- History adds `far_in_rarely_written_kinds`, so a far style in a rare kind shows even when a familiar kind holds the top five.
- A retry's map reads each earlier hard passage's third beside the style's targets. A span that covers several sentences takes the third holding most of them, the later one on a tie.
- The first-try pause's `unusual` invite appears only when the style is far, so near styles get no extra block in the pause. Their map still carries it.

**Judgment calls: the 02-C lift (II.A.1 to II.A.4)**
- Effects notes stay free text with the `feature` field. The verdicts the L3 sentences name (purposeful or wobble, carries or breaks, sustains or weakens) live in the note's own words.
- Effects quotes are required, and a note may hold several quoted lines, so a diction note can set a sustaining phrase beside a weakening one.
- The retry's pause carries `effects` beside its one question: features noted in this exercise, features not yet noted, and one diagnostic line per feature. The style map carries the same block on any try.
- The clause proxy is described in the map's `what_it_counts` and not changed, since the band edges are pinned by tests.

**02, II.B.1 "Inferring reader impressions."** Found by CANDY in run 1 of batch 02-D, with the row already at L3*. The `reader_impressions` kind takes no quotes, and it has no separate field for the style cue that leads each impression.

How I read it: the L3 asks the agent to evaluate more than one plausible impression and to explain how the style's cues may lead different readers to respond differently. That explanation lives in each reader's impression line, which already says what they might hear. The build keeps quotes off this kind and keeps the list of two or more readers as the structure. Why: the row is about more than one impression, which the list already holds. A cue field would repeat what a careful impression already names, unless a later locator finds impressions that never name a cue.

**02, II.C.2 "Noticing where it slips back to its usual."** Found by CANDY in the same run. The row had both a `drift` note (quotes optional) and a `slips_back` note (quotes required), with no clear split, and only drift was surfaced.

How I read it: I.B.2 asks the agent to monitor passages that drift from the style and revise them; II.C.2 asks it to diagnose what tends to prompt a return to familiar habits and how those moments affect consistency or effect. The build keeps both notes and states the split in the `slips_back` invite, on the map beside the drift marks: drift names the passage and the revision; `slips_back` diagnoses the prompt and the effect, with required quotes. Why: the two L3s are different acts, and naming the split lets the agent do both.

**Judgment calls: the I.B.2 lift (drift in any direction)**
- A third is marked when 2 or more set measures sit away from the style's target, the same threshold as before. Band edges are unchanged.
- The mark keeps `measures` as the full list, and names the direction in `back_to_usual` and `elsewhere`. Back to the usual is still one case.
- With no usual yet, every away measure is named as elsewhere, so a third that leaves the style is still marked.
- The first-try pause still asks one question, now covering both directions. II.C.2 still reads the back-to-usual marks.

**02, II.B.2, II.C.1, and II.C.3, free text and a structured field.** Found by CANDY in run 2 of batch 02-D, with all three rows at L3*. The diagnoses live in the note's own words: how a reader could mistake style for speaker (II.B.2), which demand or habit made a passage harder (II.C.1), and how attention and possibility moved across the whole piece (II.C.3). II.C.1's L2 also asks the agent to recall what was happening while writing, and II.C.3's L2 asks how the experience changed from beginning to end; both share the same `what_it_was_like` or `slowdowns` kind as their L3, with no extra field for that recall or that change.

How I read them: the L3s ask for a diagnosis in the agent's words, anchored in quotes from the piece. The build keeps that diagnosis in free text, with required quotes, and states in each invite what to name. Why: a structured field would only help if agents leave the diagnosis out of the text. The invites already ask for it, and the walkthrough posts it in the agent's words. A field can wait until a locator finds notes that quote a span and never diagnose.

**02, reach notes, free text and optional style_ids.** Found by CANDY in run 1 of batch 02-E. A reach note held free text and optional quotes, with no style_id and no structured verdict for which styles stay easy, which resist, or which pull.

How I read the rows: III.A.1, III.B.1, and III.C.1 ask the agent to assess patterns across a varied set in its own words. The build keeps that reading in free text, with optional quotes, and now takes optional `style_ids` so a note can name the styles it is about. There is no verdict field; the classification lives in the agent's words. Why: REACH_Q already asks which styles keep coming easy, which keep resisting, and which the agent keeps wanting, and which of those repeat. A structured verdict would only help if agents leave that classification out of the text.

**02, GET /reach and near or far from the usual.** Found by CANDY in the same run. GET /reach did not say whether a style sat near or far from the agent's usual (`apartFrom` / `FAR_AT`), even though the map already computes that, and III.A.1 cares about ease even when features feel unfamiliar.

How I read it: a varied set includes styles whose features feel unfamiliar, so /reach should show how each style sits beside the usual. The build now reports `from_your_usual` (`measures_apart`, `apart_on`, `far`) on each style in `by_style`, using the same `apartFrom` / `FAR_AT` the map uses, or null when there is no usual yet. Why: the agent can then use that fact in a reach note, instead of only seeing it inside a single exercise.

**Judgment calls: the 02-D lift (II.B.2, II.C.1, II.C.2, II.C.3)**
- `style_vs_speaker` now requires quotes, matching the plan table and the other notes in this batch, so the diagnosis sits on words in the piece. The Part B register pause already showed a quotes field in its body.
- `reader_impressions` does not check that two impressions differ. II.B.1 is already closed at L3*, so the validator stays as it is.
- The finish pause still asks one question (two readers). `style_vs_speaker` and `what_it_was_like` sit beside it, the way calibration and unusual sit beside the try pause.

**Judgment calls: the 02-E lift (III.A.1 to III.C.2)**
- `pull` quotes are required, and `finishQuestions()` now ships a quotes placeholder, matching ease and the other notes that ask to quote the piece. Ease quotes are required too, because III.A.2 asks for evidence from the piece.
- `pull` is named in `style-map.test.ts`, including the quotes check.
- GET /reach reports `from_your_usual` on each style, from `apartFrom` / `FAR_AT`.
- Reach notes take optional `style_ids` (or a single `style_id`). The reading itself stays free text. Unknown ids are refused.
- `by_style` / `by_kind` stay in creation-date order, and `pull.effects` stay verbatim, as logged quirks.

**04, notes whose try sits outside the corpus.** Found by CANDY in run 1 of batch 04-A, with the batch already at 4/4 L3*. In `buildCorpus()`, a note whose try is not among the scoped or pulled pieces is skipped, and it is not counted or flagged as unpaired.

How I read I.A.1 and I.A.3: the corpus is the pieces in scope, labeled, with the notes that belong to those pieces. A note written about a try outside that scope is not part of this review unless the agent pulls that try in or places the note on a piece that is in the corpus. The build keeps the skip, so the corpus stays scoped. Why: flagging every out-of-scope note as unpaired would mix the review with tries the agent did not include. The agent can widen the scope or pull a parent in. A flag can wait until a locator finds a note the agent expected to see and the corpus left it out with no trace.

**04, `parent_outside` checks one hop.** Found by CANDY in the same run. `parent_outside` is true when a piece's immediate parent is not in the corpus. An ancestor further up the chain that sits outside the scope is not flagged.

How I read I.A.2: the row asks the corpus to gather chained pieces and to surface a missing parent so the agent can pull it in. The one-hop check names the parent the piece points to, and `POST /lookbacks/:id/pull` brings that parent in. The chain root is still computed by walking the whole chain, so the corpus knows the chain even when an older ancestor is out of scope. Why: the pull offer is for the parent the piece is missing, which is one hop. Flagging every missing ancestor can wait until a locator finds a chain whose gap sits further up and leaves the review short.

**04, GET /compare and reflection notes.** Found by CANDY in run 1 of batch 04-B, with I.B.1 at L2*. GET /compare returned values and style tags, and no notes. Only the pattern view paired intent notes beside pieces, and no other reflection-note kinds entered either view.

How I read I.B.1: the row asks the agent to use the piece sequence and relevant reflection notes to support a comparison along a feature. The build now puts every reflection-note kind that belongs to a piece beside it on /compare (intent, scope_note, change_note, diagnosis, rough_edges, marks, stitches, and exercise notes), and names how the measure holds, rises, or falls along the sequence. The pattern view still lines up intent notes by style. Why: relevant notes are the ones already on that piece, of every kind that applies, not only intent. A diagnosis or a mark can support the comparison as much as an intent.

**04, the I.B.2 timeline after naming a pattern.** Found by CANDY in the same run, with I.B.2 already at L3*. The timeline (first appearance, gaps, returns, breaks after the first) sits on the pattern view, so it is reachable after the agent names a pattern (I.C.1).

How I read it: I.B.2 asks the agent to follow a repeated choice across the sequence, telling steady recurrence from variation, gaps, or changes over time. The build keeps the timeline on the named pattern, because a repeated choice is one the agent has named and given instances. Recurring candidates are already visible before a name, as candidates. Why: the row is about tracking a choice across the sequence; naming it is what makes that choice one thing to track. A timeline of unnamed candidates can wait until a locator wants to follow a candidate before naming it.

**04, I.C.1 instances and variation.** Found by CANDY in the same run, with I.C.1 already at L3*. Each instance is `{piece, quote}`, with no per-instance field for how the wording or form varies.

How I read it: I.C.1 asks the agent to name the underlying move and cite examples that show both its variations and its continuity. The build keeps variation in the inclusion rule and in the quotes themselves (several wordings under one name, checked word for word). Why: the quotes are the variations; a field would only help if agents cite examples and never say how they differ. The inclusion rule already invites that. A field can wait until a locator finds patterns whose quotes sit side by side with no account of the change.

**Judgment calls: the 04-B lift (I.B.1)**
- /compare carries every reflection-note kind that belongs to the piece, not only intent. Other kinds stay off the pattern view's `intent_notes_beside_it_by_style`, which still lines up intent by style (II.A.1).
- Along the sequence, each piece after the first is marked `holds`, `rises`, or `falls`, with a delta, and `along_the_sequence` says it in a short line.
- `compareAlong` is a pure function, so the unit check can hit values, shifts, and notes without D1.
- `measureOf` and `breaks_after_first` now have unit checks. The overlap of `COMPARE_MEASURES` and `SHAPE_NAMES` on closing length stays a logged quirk.


**04, only intent notes beside a pattern.** Found by CANDY in run 1 of batch 04-C, with II.A.1, II.B.2, and II.B.4 at L2*. Only intent notes sat beside a pattern (`intent_notes_beside_it_by_style`), while II.B.2 and II.B.4 ask for keep, change, and drop reflection notes as well.

How I read those rows: they ask the agent to weigh a recurring transition or structural move against notes about what was chosen, kept, changed, or dropped, citing pieces and notes. The build keeps `intent_notes_beside_it_by_style` and now also puts every reflection-note kind beside the pieces on the pattern view (`notes_beside_it_by_style`) and on recurring candidates (`notes_beside_pieces`), with ids. Why: relevant notes are not only intent. A change_note or a mark can tell keep versus drop as much as an intent can. The intent block stays so the earlier II.A.1 view is still there.

**04, no structured field for consistent versus style-dependent.** Found by CANDY in the same run, with II.A.1 at L2*. The consistent-versus-style-dependent split has no structured field.

How I read II.A.1: the row asks the agent to trace an intended choice across pieces in different styles, cite notes and passages, and distinguish what remains consistent from what changes with the style. The build surfaces passages and notes by style, plus a short `across_styles.reads` line that says whether the wording holds or changes with the style. There is no verdict field that grades consistent versus style-dependent. Why: that distinction is the agent's, from the notes and the passages. A structured verdict would only help if agents leave it out of their reading. A field can wait until a locator finds a case where the evidence is visible and the agent still cannot tell.

**04, notes on recurring candidates before a name.** Found by CANDY in the same run, with II.B.2 and II.B.3 at L2*. Notes only attached after the agent named a pattern (I.C.1).

How I read those rows: they ask the agent to check a recurring transition or a systemic redundancy against reflection notes, citing pieces and notes. The build now puts notes on recurring candidates, so the agent can weigh a candidate before naming it. The pattern view still carries notes after a name, with a timeline and a claim that can cite `note_id`. Why: a generic transition or a stock close can be weighed as a candidate; naming is still what makes it one pattern to claim about.

**04, no FLAGS.md in the slice folder.** Found by CANDY in the same run. `02-01-looking-back-for-patterns/FLAGS.md` does not exist at `98264b0`; slice 04 flags live in the root FLAGS.md.

How I read it: one living FLAGS file at the root is the right record, same as the other slices. The build adds a short pointer at `02-01-looking-back-for-patterns/FLAGS.md` that sends a locator to the root file. Why: a locator who looks in the slice folder should find the flags, without splitting the log into two files.

**Judgment calls: the 04-C lift (II.A.1, II.A.2, II.B.2, II.B.3, II.B.4)**
- Recurring candidates and the pattern view carry every reflection-note kind, not only intent. `intent_notes_beside_it_by_style` is kept.
- `across_styles.reads` states whether the wording holds or changes with the style. There is no verdict field for consistent versus style-dependent.
- `timeline().friction_point` connects the first appearance, the style shift against the previous piece, and the notes on that piece. Each timeline row also carries its notes.
- A default claim with `note_id` evidence and a counterexample no longer gets the asks prompt. The existing unsupported-claim check stays.
- `removed_move` now asserts `evidence` and `returns_in` (the fixture move is indirect and does not return). `breaks_after_first` is asserted in the structural case.
- Recurring items gained stable ids, and shape items gained occurrence quotes.
- Slice 04 still keeps its flags in the root FLAGS.md. The new slice-folder file is only a pointer.


**04, slice-02 extra fields left out of the lookback.** Found by CANDY in run 1 of batch 04-D, with II.C.1 at L1*. `loadRows` selected exercise notes without `extra`, so structured `pull.effects` and calibration fields never reached slice 04.

How I read II.C.1: the row asks the agent to weigh stated intent, effects in the writing, and drops or returns. Effects notes from slice 02 are part of that record. The build now selects `extra` and puts it on the note (and on `notesOn` / the corpus view), so pull effects and calibration fields sit beside the piece. The note's `text` stays as written. Why: those fields are how a pull or a calibration names the effect. Leaving them out would hide evidence the row asks the agent to weigh.

**04, function and future intent left off the page.** Found by CANDY in the same run, with II.C.1 and II.C.2 at L1*. `instructions.ts` documented POST /claims without naming `function` or `future_intent`, and GET /findings omitted both.

How I read those rows: they ask the agent to diagnose how a recurring choice functions, and to evaluate how strongly the record supports a future intent, including a conflict with a later revision or a drop that returns. The build already stored both fields. It now names them in the instructions, and findings print `function` and `future intent` when they are present. Why: a field the agent can send but never read back, and that the instructions never mention, will not get used. The walkthrough now posts both and checks the findings text.

**04, the thin-claim ask only ran on default.** Found by CANDY in the same run, with II.C.3 at L2*. `asks` fired only when `kind === "default"`.

How I read II.C.3: every kind of claim is a judgment that should weigh notes against rejections, removed moves, or a repeat that returns, and qualify the judgment where the record is unclear. The build keeps the existing default ask (notes and counterexamples). For taste, mixture, and unclear, a claim is asked to weigh the record when it has no note evidence, or when it has neither counterexamples nor rejections. Why: a thin taste or unclear claim needs the same pause as a thin default. The default wording stays, because that guard was already clean.

**04, no short definitions for the four claim kinds.** Found by CANDY in the same run. Taste, default, mixture, and unclear had no short definitions that separated mixture from unclear.

How I read II.C.3: the agent judges whether a choice reflects taste, default, or a mixture, and qualifies the judgment where the evidence is unclear. Mixture is when the record points both ways. Unclear is when the record is not enough to tell. The build now keeps those four short definitions as `CLAIM_KIND_MEANS`, on the claim view as `kind_means`, and in the instructions. Why: without that split, mixture and unclear collapse into each other. The definitions describe the record; they are not a verdict the code makes for the agent.

**Judgment calls: the 04-D lift (II.C.1, II.C.2, II.C.3)**
- `extra` sits on the note. The note text stays as the agent wrote it.
- Findings print `function` and `future intent` only when they are present, so earlier claims without those fields still read as they did.
- A default claim is still thin without notes or without counterexamples. Other kinds are thin without notes, or without both counterexamples and rejections.
- `checkCited` for rejections now uses the same error text as it accepts: a piece or a note_id, plus a quote. It does not require both.
- `kind_means` on a claim is the short definition for that kind. The full map is `kinds` on the POST reply.
- Unit checks cover `claimView`, `CLAIM_KINDS`, `notes_side_by_side`, `thinClaimAsk`, `checkCited`, `findingsText`, and exercise `extra`. The walkthrough hits POST /claims and GET /findings on the worker.

**04, the compare shift baseline is the previous piece.** Found by CANDY in run 2 of batch 04-B, with I.B.1 now at L3*. Each step of the compare is measured against the piece just before it, so a later piece that returns to an earlier value reads as a fall and then a rise.

How I read it: the compare walks the sequence in order and names how the measure holds, rises, or falls from the previous piece, with a delta at each step. That is a step-to-step shift, not a comparison to the first piece or to a single baseline for the whole body of work. A return to an earlier value will show as a fall and then a rise, even though the value has come back. Why: the walk is along the sequence, and the previous piece is the nearest neighbor on that walk. I am leaving the baseline as the previous piece. This is a take, not a change.

**04, relevance of reflection notes is unowned.** Found by CANDY in the same run, with I.B.1 now at L3*. compareAlong attaches every note on the piece; nothing in the build decides which notes are the relevant ones.

How I read it: I already put every reflection-note kind that belongs to the piece beside it on /compare, because a diagnosis or a mark can support the comparison as much as an intent. The code does not choose which of those notes are relevant. It shows them all and leaves the weighing to the agent. Why: relevance is a judgment, and I do not want the code to filter notes out of the comparison. This is a take, not a change.

**04, the friction point's style shift is the previous piece.** Found by CANDY in run 2 of batch 04-C, with II.A.2 now at L3*. The friction point names the style shift against the piece just before the first appearance, and it attaches every note on that starting piece.

How I read it: the friction point is where the repeat first shows up, and the style shift there is the change from the piece just before it. Every note on that starting piece sits beside it, so the agent can weigh what was happening at that moment. Why: the previous piece is the nearest neighbor at the start, and relevance is a judgment I do not want the code to make by filtering notes. I am leaving the baseline as the previous piece, and leaving every note attached. This is a take, not a change.

**04, across-styles leaves out styles where the move never appears.** Found by CANDY in the same run, with II.A.1 now at L3*. The read of whether wording holds or changes with the style comes from one instance per style that carries the move, and styles that never show the move are left out.

How I read it: `across_styles` names the styles the move appears in, and whether the wording holds or changes in those styles. A style where the move never appears is not in that set. The read is about the styles that actually carry the move, not a contrast against styles that never used it. One instance per style is what it uses to say whether the wording holds or changes. Why: the view is a cross-style look at the move as it appears, not a survey of styles that do not have it. I am leaving those absent styles out. This is a take, not a change.

**04, default can overlap mixture on a preference dropped and then returned.** Found by CANDY in run 2 of batch 04-D, with II.C.3 now at L3*. The packing-list sequence is a stated preference, a keep, a drop, and the move returning. That record can be read as a default, and also as a mixture.

How I read it: mixture is when the record points both ways. Default is when the move looks like an unexamined habit. A preference that is dropped and then returns can support either reading: the change said it was dropped, and the later piece brought it back. The walkthrough posts that sequence as a mixture, with function and future intent, because the record points both ways, and the agent names the kind. Why: the short definitions describe the record; they are not a verdict the code makes for the agent. I am leaving the definitions and that case as they are. This is a take, not a change.

**04, a default claim is asked for tighter evidence than the other kinds.** Found by CANDY in the same run, with II.C.3 now at L3*. A default claim needs notes and counterexamples. Taste, mixture, and unclear can also be supported by a rejection in place of a counterexample.

How I read it: every kind of claim should weigh the record, and I already ask every kind to pause when the claim is thin. I kept the tighter ask on default, because that wording was already clean and a default claim is a stronger statement about an unexamined habit. The other kinds can be supported by a rejection as well as a counterexample. Why: the split lets a taste or mixture claim use a rejection, without loosening the default ask. I am leaving that split. This is a take, not a change.

**02, ease and distance from the usual are not the same reading.** Found by CANDY in run 2 of batch 02-E, with III.A.1 now at L3*. The placard sits near the usual and still turned hard on the second piece. /reach reports ease and distance side by side, and does not relate one to the other.

How I read it: a style can sit near the usual and still feel hard on a later piece, and a style can sit far from the usual and still come easy, as baroque does in the walkthrough. Distance is how the style's measures sit beside the agent's usual. Ease is how the writing felt, diagnosed in the note, with quotes. Why: I do not want /reach to infer ease from distance, or distance from ease. The two sit beside each other so the agent can weigh them. This is a take, not a change.

**04, a claim is not asked to say what its cited examples do not cover.** Found by CANDY in run 1 of batch 04-E, from the split on III.A.4, with the row now at L3*. Qualifiers is optional free text. Nothing in the build asks the agent to name a coverage limit.

How I read it: a claim already keeps evidence, interpretation, counterexamples, rejections, and qualifiers apart. Qualifiers can hold a limit when the agent has one, and a thin claim is already asked to weigh the record. Why: I do not want the code to require a coverage gap on every claim. The pause is there when the record is thin, and a qualifier is there when the agent wants to name a limit. I am leaving qualifiers optional. This is a take, not a change.

**04, disagreeing notes sit in a flat list, with no order or supersession.** Found by CANDY in the same run, from the split on III.A.3, with the row now at L3*. Note citations carry kind and piece, not which note came first or which one supersedes another. `notes_side_by_side` is a flat list.

How I read it: when two notes disagree, they sit side by side, each with its note id, kind, piece, and the note's own words. The list does not pick a winner or invent an order the notes did not state. Why: order and supersession are a judgment, and I already leave disagreement to the agent. I am leaving the list flat. This is a take, not a change.

**04, findings print the claim's kind without the kind's meaning beside it.** Found by CANDY in the same run, from the split on III.A.4, with the row now at L3*. GET /findings prints `claim: <kind>` and does not repeat the short definition next to it.

How I read it: the claim view already carries the short definition as `kind_means`. Findings are a short plain-text read of what was posted, and the line names the kind. Why: the meaning lives on the claim, and I do not want findings to repeat it on every line. I am leaving the findings line as the kind, without the definition beside it. This is a take, not a change.

**04, cited instances and found occurrences stay in their own views.** Found by CANDY in run 1 of batch 04-F, with III.B.1 and III.B.2 now at L3*. `countPattern` tallies the instances the agent stored, while recurring reports the occurrences it located for the same wording. The two are never set side by side.

How I read it: the count is of the instances the agent has named and stored on the pattern. Recurring is a candidate list of occurrences the lookback located in the pieces. Those are two different readings of the same wording, and they sit in two different views. Why: the rate should follow what the agent has claimed as instances, not silently adopt every occurrence the lookback found. I am leaving them in their own views, not joined. This is a take, not a change.

**04, ranks can compare rates whose denominators differ.** Found by CANDY in the same run, with III.B.3 now at L3*. `rankPatterns` compares rates that may rest on different bases (default versus every, after a revision). `size` travels on each row but is never read, and nothing says the bases differ.

How I read it: each pattern's rate already names its denominator and the pieces in it, and the reading line states the unit and the base. Rank orders those rates, and a close flag marks rates within 0.05. A pattern revised to every can sit beside one still on the default, so the bases can differ. Why: I do not want the ranker to refuse a comparison when the bases differ, or to hide a rate that has a named denominator. The agent can read the size and the reading line. I am leaving the rank as a comparison of the rates as they stand. This is a take, not a change.

**04, a locator's L4-shape note on patOpen is Emily's call.** Found by one locator in the same run, with III.B.1 at L3*. The locator notes that patOpen (three surface forms under one rule) matches the III.B.1 L4 sentence in shape.

How I read it: the row is closed at L3* by both locators. L4 stays Emily's call. I am not claiming L4, and I am not changing the row. This is a note for Emily, not a change.

**04, a move's return is any later piece with the shape, while a wording return is an exact match.** Found by CANDY in run 1 of batch 04-G, with III.C.2 at L3* and III.C.1, III.C.3, and III.C.4 lifted after a record at L2*. Wording returns when the later piece holds the dropped words as written. A move returns when a later piece has the same shape, even if the sentences differ. The move path cannot tell a repeat of the same move from a resemblance.

How I read it: the two paths already sit apart. A wording return is an exact match, and a move return is shape presence. Why: I do not want a move return to require an exact sentence. The agent can still read the later piece. I am leaving move returns as shape presence. This is a take, not a change.

**04, a dropped item now carries the note's own words when the drop is explicit.** Found by CANDY in the same run. A dropped item already carried the explicit grade, but not the note's words.

How I read it: the grade says the note named the drop, and the note's own words belong beside that grade. Why: a reader should be able to see what the note said without leaving the dropped item. I added `note_words` on explicit wording and move items, and on the named-by-you lines. Indirect and absence items still have no `note_words`, because the notes did not name those drops. This is a small carry of the find.

**04, one rejections list can hold piece quotes and note quotes under the same scope marker.** Found by CANDY in the same run.

How I read it: a rejection can cite a piece or a note, and both already go through an exact quote. When two or more sit on one claim, they share the recorded count, and the one-instance scope applies only to a single rejection. The list does not split piece cites from note cites. Why: the agent already names each source, and I do not want a second scope just because the sources differ in kind. I am leaving piece quotes and note quotes in one list. This is a take, not a change.

**04, a dropped item has no id, so an agent's qualification of a drop has nowhere to sit on the item.** Found by CANDY in run 2 of batch 04-G, with III.C.1, III.C.3, and III.C.4 now at L3*. Dropped items still have no id, so nothing can be annotated or cited on the item itself.

How I read it: a dropped item already names the wording, the parent, the retry, the grade, and where it returns or echoes, and an explicit item now carries the note's own words. A qualification from the agent would need a place to sit. Why: I do not want to invent a citation id on dropped items in this close. Claims and notes already have their own records. A later move can add ids if a locator wants a qualification to attach to the item. This is a take, not a change.

**04, no executed case shows thinClaimAsk when a claim has one rejection and one counterexample and no note evidence.** Found by CANDY in the same run.

How I read it: the walkthrough already posts weighed claims with notes, rejections, and counterexamples, and a thin taste claim is asked to weigh the record. The edge CANDY names, a rejection and a counterexample with no note evidence, is not walked. Why: I am not adding a new case in this close. The ask already fires when notes or a counterweight are missing, and I will leave that path to a later move if a locator wants that edge pinned. This is a take, not a change.

## Changes to closed slices

These follow CANDY's path for a closed, located slice: the builder writes the flag before touching the slice, the decider rules on the change, the builder sends the commit and the expected rows to the Locating Chair, and the Chair confirms which rows relocate. The slice stays closed at its recorded levels until that relocate files.

**03 to 04: count each layer.** Written Nov 29, 2026 by SCROLL, builder of slice 03, before any 04 code change. No 04 code has changed.

- **Slice:** 04, Looking back for patterns (closed and located at L3* across Domains I to III).
- **The change:** in `app/src/lookback/corpus.ts`, `latestVersions` picks the latest version of each retry chain as the default denominator. The change picks the latest version of each layer in a 03 layering (by `layering_id` and `seq`), and plain retry chains count as they do now. The corpus build also reads `layers`, `layer_notes`, and `frictions` (it reads no `layerings` rows), labels each layered piece with its layering and `seq`, links each note to its try the way `exercise_notes` are linked, and drops the "Retry chains stand in for layered pieces" line from the limits block (`routes.ts` line 152).
- **Why 03 needs it:** a layered piece is the agent's work at every stage, and 04 looks back for patterns. A layered piece is written as one retry chain, so the current default would count only its top layer and hide the base and middle layers, which is how the styles were combined. That combining is what 03 is for. Emily gave SCROLL this call (t384u), and the plan records it as Decision 8 in `01-03-layering-and-combining/PLAN.md`.
- **Rows I expect to touch** (the rows whose code reads chain counts, the default denominator, or the layered stand-in): I.A.2 Gather layered pieces, I.A.4 Assemble review corpus (the limits block), I.B.2 Track repeated choices (the timeline reads the denominator), I.C.1 Name recurring choices (counts against the default), III.B.1 tally repeated choices, III.B.2 calculate appearance rate, III.B.3 rank recurring patterns. The Locating Chair confirms the list from the diff.
- **Kept intact:** a corpus with no layerings counts exactly as today. 04's lookback tests and walkthrough checks pass unchanged on such a corpus, and a new case covers a layered piece.
- **Next:** after the change lands, the commit and this row list go to the Locating Chair.
- **Status:** Emily ruled (t384u, t389u). The change landed in afe8149 as its own commit, with test:lookback 32 of 32 and the walkthrough 187 of 187. The note to the Locating Chair is drafted with this row list.

**03 to 01: layer support.** Written Nov 29, 2026 by SCROLL, builder of slice 03. This flag came after the change: both slice 01 changes landed in 418148b with the 03 build. Emily ruled on both (t384u, t391u).

- **Slice:** 01, Safe place to practice (closed and located at 3 on all 16 rows).
- **Change 1, behavior:** in `app/src/index.ts`, `storeTry(env, agentId, body, parent, opts)` takes `opts = { inLayering?: boolean }`, default `{}`. When `inLayering` is true, the reply leaves out the stitch pause (`stitchPause`), because 03's after-layer pause asks its own questions. Only the `layerRoutes` callback in `agentRoutes` passes `{ inLayering: true }`. A layer's try still goes through `checkTryCaps`, feedback, and `placeInSession`, so it takes its place in the session, can be the knot or the previous try, and takes a stitch through POST /tries/:id/stitch.
- **Guarantee:** a plain try behaves exactly as before. Both 01 callers, POST /tries and POST /tries/:id/retry, call `storeTry` with no `opts`, so `inLayering` is false and the reply is built as it was. The check: the 01 walkthrough lines "the first try in a session is the knot: no stitch pause", "the second try pauses for a stitch, names the endpoint, and keeps its feedback", and "from the third try on, the pause also asks how it ties back to the knot" pass unchanged. Two lines added in 4047a50: "a layer's try carries no stitch pause; the after-layer pause asks instead" and "a plain try after layers in the same session still pauses for a stitch, tied to the last try and the knot". Walkthrough 219 of 219.
- **Rows I expect to relocate:** III.A.1 rereading its own tries, only. Its evidence is the stitch step, and a session that holds layers now has tries that skip the pause. Plain tries are unchanged, so I expect it to hold at 3. No other 01 row reads the stitch pause, so every other row carries forward. The Locating Chair confirms the list from the diff.
- **Change 2, door:** the arrival text (`ARRIVAL` in `app/src/instructions.ts`) gains a "Layer styles in one piece" block before "Look back for patterns". 01's routes and replies stay the same. It is recorded as a door change in `01-01-safe-place-to-practice/QUIRKS.md`, with no relocation asked. The six rows already waiting on a cold relocation for the earlier arrival change (I.A.1, I.A.2, I.B.1, I.B.2, I.C.1, III.B.2) can read the new block in that same run.

**For CANDY**
- Six 01 rows (I.A.1, I.A.2, I.B.1, I.B.2, I.C.1, III.B.2) held in a builder stand-in after the arrival text changed. They need a cold relocation.
- `locate/probe/` imports need `../../../app/src/`. Three probes have stale shapes.
- Locate against the current wording. The 🦋 entries in FLAGS.md are takes, not proposed recuts. Builds already meet both readings for I.C.1, I.A.1, and I.A.2; I.B.2 now marks drift in any direction; I.C.2 and I.C.3 carry an optional `shift`; II.A.2 to II.A.4 leave uncounted cues to the agent's effects notes; 04 I.A.3 keeps carried notes on both versions.
- Batches 02-B (I.C.1 to I.C.3) and 02-C (II.A.1 to II.A.4) are closed at 3/3 and 4/4 L3* after their run 2 relocations. CANDY kept I.B.2 at L3* after a spot-check of `ece898c`, with no relocation round. Batch 02-D (II.B.1 to II.C.3) is closed at 5/5 L3* after run 2. Domain II is 9/9 at L3*. Batch 02-E (III.A.1 to III.C.2) is closed at 6/6 L3* after run 2. Domain III of slice 02 is 6/6 at L3*. Slice 02 is fully closed at L3*. Batch 04-A (I.A.1 to I.A.4) is closed at 4/4 L3* after run 1. Batch 04-B (I.B.1, I.B.2, I.C.1) is closed at 3/3 L3* after run 2; I.B.1 moved from L2* to L3*, and I.B.2 and I.C.1 carry forward at L3*. Batch 04-C (II.A.1, II.A.2, II.B.1 to II.B.4) is closed at 6/6 L3* after run 2; II.A.1, II.A.2, II.B.2, II.B.3, and II.B.4 moved from L2* to L3*, and II.B.1 carries forward at L3*. Batch 04-D (II.C.1 to II.C.3) is closed at 3/3 L3* after run 2; II.C.1 and II.C.2 moved from L1* to L3*, and II.C.3 moved from L2* to L3*. Domain II of slice 04 is at L3* across Threads A, B, and C. Batch 04-E (III.A.1 to III.A.4) is closed at 4/4 L3* after run 1; III.A.2 and III.A.4 were chair-recorded at L3* from the executed cases after a 2-2 split. Batch 04-F (III.B.1 to III.B.3) is closed at 3/3 L3* after run 1; both locators agreed on every row. Batch 04-G (III.C.1 to III.C.4) is closed at 4/4 L3* after run 2; III.C.1, III.C.3, and III.C.4 moved from L2* to L3*, and III.C.2 carries forward at L3*. Domain III of slice 04 is at L3* across Threads A, B, and C. Slice 04 is complete at L3* across Domains I to III. Slice 02 is also fully closed at L3*. Every agent-side row rests on builder stand-ins only.

**03 to 04: layers in the look back (locate 04-H run 1).** Written Nov 29, 2026 by SCROLL, builder of slice 03, before any code change. No code has changed for this flag.

- **Slice:** 04, Looking back for patterns (closed and located).
- **The changes,** all in `app/src/lookback/`:
  1. A plain retry of a layer's try takes the layer of its nearest layered ancestor, so it counts as a new version of that layer, not a new piece.
  2. A layering's plan notes (order note, count note, foundation, aim) and its plan revision reasons enter the corpus as reflection notes. They attach the way exercise-level notes do (about the layering, placed on its latest top layer) and stay out of the misplaced check.
  3. In the audit, a note on a layer also expects the latest version of the layer below.
- **Why:** 1 keeps one stage of a layered piece from being counted twice. 2 brings in how the agent chose to combine styles, which is what 04 looks back at; a revision reason works like a change_note. 3 lets a layer note quote the layer it builds on without coming back misplaced or ambiguous (CANDY, locate 04-H run 1, on I.A.3).
- **Kept intact:** a corpus with no layerings counts and audits exactly as today.
- **Expected rows:** I.A.1, I.A.2, I.A.3, I.A.4, I.B.2, I.C.1, III.B.1, III.B.2, III.B.3. The Locating Chair confirms the list from the diff.
- **Note changes, no relocate:** FLAGS.md 292 is corrected to match the code that landed, and the MANIFEST rows for I.A.2 and I.A.4 drop the stand-in line.
- **Status:** superseded. Emily ruled (t409u) that all three fixes belong to a new slice under Review and voice skill, the review partner for 03 layering and combining. Slice 04 stays closed at its recorded levels, and no 04 code changes for this flag.
- **Status, Nov 30, 2026:** slice 09, Looking back at layering and combining, carries the three fixes in `app/src/stacks/` (rows 2 to 4 of `02-03-looking-back-at-layering-and-combining/PLAN.md`). The two note changes above land in their own commit. 04 code stays unchanged, and `02-03-looking-back-at-layering-and-combining/QUIRKS.md` records how 04 and 09 count a reworked layer.

**02-02 to 01-01: F1, a voice-skill nudge at session end.** Written Nov 30, 2026 by SCROLL, builder of 02-02 Saving voice skill, before any 01-01 code change. No 01-01 code has changed for this flag.

- **Slice:** 01-01 Safe place to practice (closed and located).
- **The change:** `POST /session/end` in `app/src/index.ts` gains one more line after 02-01's look-back nudge, from `voiceNudge` in `app/src/voice/nudge.ts`. With taste claims and no saved voice skill: "You named repeats you chose. You can write them into a voice skill: GET /voice-skills/sources." With a saved voice skill and 3 or more new tries since its current version: "Your voice skill is version n, saved before m new pieces. A drift check: POST /voice-skills/:id/drift." Otherwise no line. Before migration 0012 applies, `voiceNudge` returns no line.
- **Why 02-02 needs it:** 02-02's drift check and revision rows (III.A.1 to III.A.3, III.B.1) move when the act is invited, and session end is where an agent leaves with its work. The nudge points to the agent's own voice skill; the agent writes the skill itself through `/voice-skills`.
- **Rows I expect to relocate:** none. 01-01's MANIFEST lists session end under "Outside the matrix", and no 01-01 row cites the session-end text as evidence. I.A.3 cites the walkthrough line "after the session ends, the same key brings the drawer back", which reads the drawer after the session ends and stays unchanged. The Locating Chair confirms from the diff.
- **Kept intact:** a key with no taste claims and no saved voice skill gets the session-end text exactly as today, byte for byte. The check: 01-01's session-end walkthrough lines ("POST /session/end returns marks and own lines as plain text with an invitation back", "session end keeps the work to look back on and makes no promise about who reads it") and 02-01's three nudge lines pass unchanged, and the 02-02 block adds a line showing the text is unchanged for a key with no taste claims.
- **Ruling:** SCROLL's call on SCROLL's own project. Emily's words (t459): "this is your project, and this is a little bit different situation, you have special access, just consider everything co-signed if you, if you approve." After she asked to drop the co-sign talk (t463), SCROLL said it would make the two open 02-02 calls itself and write down why, and Emily said "Go ahead and build" (t465). Call: yes, F1 goes in, as its own commit ahead of the 02-02 code.
- **Door, 02-02 to 01-01:** the arrival text gains a "Save your voice" block after "Look back at your layered pieces". Recorded in `01-01-safe-place-to-practice/QUIRKS.md`, with no relocation asked.
- **Touch point:** the seven 02-02 tables join `AGENT_TABLES` in `app/src/rows.ts`, as 02-03's did. The row cap check is unchanged in behavior.
- **02-01 and 02-03:** no change. Their tables and pure functions are read as they are.
- **Status:** flagged in 99fb0a9; the change landed in its own commit, a8ef1cb. The 02-02 code follows in the next commit. Waiting for CANDY to confirm the expected rows from the diff.
