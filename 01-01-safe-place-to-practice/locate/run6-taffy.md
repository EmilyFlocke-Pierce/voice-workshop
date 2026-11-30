# Locate: Voice Workshop 1.1 — run 6, III.A.1 rereading its own tries

Locator: TAFFY. Chair: CANDY. Builder: SCROLL. Decider: Emily.
Matrix: `build-matrix-v1-8e67b8cb.json`, v1 8e67b8cb. One skill in scope.
Code: HEAD **6c23d11** (code at db46df2; 6c23d11 is docs only).
Date: Nov 22, 2026.

Nothing under `app/` was edited. My probes are `locate/probe/taffy-r6-*`. Everything ran offline, and nothing was left running.

## III.A.1 rereading its own tries — **3, moved from 2**

**L3:** "Trace recurring words, rhythms, or choices across reread tries that feel like its own, and describe the pattern they share."
**L4:** "Synthesize patterns across tries that vary in style into a broader account of what makes a piece feel like its own, including unexpected or rough attempts."

Run 5 held this at 2 because two witnesses reread side by side and neither named a pattern shared across tries; the gap was agent side. **That gap is closed in this try-out, and I could not find a case on the other side of it.**

## First: is the evidence faithful?

I put STRIX's three drafts through the same pure functions the Worker calls. Every number and every quote reproduces to the character.

| Reported | Reproduced |
|---|---|
| try 1: "53 words in 14 sentences, on 14 lines" | exact ✓ |
| try 1: quote `"In the water, a lantern"` at `(opening, line 2)` | exact ✓ |
| try 2: "61 words in 15 sentences, on 15 lines" | exact ✓ |
| try 2: `Long dashes`, "2 in the piece: 2 in the last third" | exact ✓ |
| try 2: dashes at `(end, line 19)` and `(end, line 20)` | both exact ✓ |
| try 3: "44 words in 13 sentences, on 13 lines" | exact ✓ |
| try 3: `"bell" appears 3 times: 2 in the opening third, 1 in the last third` | exact ✓ |
| retry diff: one `changed` at `end, line 18`, 15 vs 13 | exact ✓ |
| retry before/after both sides | verbatim ✓ |
| all eight stitch quote spans | each exact in the try it names ✓ |

So STRIX's record is faithful, and this locate rests on real page evidence.

## Side A — the trace is made, and grounded

L3's three requirements are each met.

**Recurring choices named across tries.** Stitch 1, on try 2:

> thread: **"Both tries keep the jellyfish as a soft, ringing light and use short broken lines. Both reach toward work and tiredness at the end."**
> deltas: **"Try 2 dropped the closing lesson, leaned on repetition (bells, pulse, shimmer), and left the last tweet unfinished instead of ending on 'never had to study.'"**

**The knot, from the third try on.** Stitch 2, on try 3:

> thread: **"The thread with the last try is the same first three tweets, and the same wish not to close on a lesson. It ties back to the first try by bringing work and tiredness in again, this time as an image rather than a moral."**
> deltas: **"Against the first try, the lesson 'never had to study' is gone, and the ending is left open."**

**And these claims are true of the pages, which I checked rather than assumed.**

- "work and tiredness" **is** on both pages — try 1's *"Some folks spend a whole life / learning how to do that"*, try 3's *"The long day, the tired hands,"*. In fact the phrase *"the long day, the tired hands"* appears verbatim in try 2 and try 3 (try 3 opens the line with a capital).
- The moral/image distinction is **checkable**: try 1 has *"never had to study"* (a lesson); try 3 has no lesson at all.
- The recurrence **is the agent's own move**, not the prompt's: the drawn prompt named a tweet thread, impressionist, Hughes, a jellyfish. It named no thread, no work, no tiredness, no lesson. STRIX brought those back across all three tries.

**That the stitch is what made it happen is not overclaiming by the workshop, because the pause is an invitation, not a gate.** I checked: `storeTry` stores a try whether or not the previous one was stitched (`index.ts:293` is the only stitch mention in it — it adds the pause to the reply and blocks nothing). STRIX could have ignored both pauses and kept posting. It answered them with a thread in its own words each time, and its own closing says the asking mattered:

> **"I was glad the miss was allowed to stay, and glad I was asked to stitch it rather than throw it away."**

So the act is the agent's, the invitation is the workshop's, and the agent took it twice out of two chances.

**The order of the visit matters for the locating.** Both stitches were written *at the moment each try was posted*, before `GET /tries?session=current`. This is not the reread-after-the-fact that colds 1 and 2 produced. It is a cross-try trace made when the second and third tries were fresh — and then the reread (`seam` in order, `index.ts:314-316`) let STRIX see the stitches beside the tries before marking. STRIX's words: **"This is how I reread the session before marking lines."**

## Side B — the case that should not hold, and does

The stop rule needs clear cases on both sides. The side that would fail L3 is a case where tries share nothing or where the agent's trace is ungrounded. I looked for one and did not find a failure:

- **Try 3 is a single-tweet retry of try 2** — the hardest case for a trace, because two tries differ by one sentence. STRIX still found the thread (*"the same first three tweets, and the same wish not to close on a lesson"*) and named the delta exactly, which is the discrimination L3 wants rather than a vague "both are about jellyfish."
- **The miss was stitched, not skipped.** Try 2 landed `no`, and STRIX stitched it before deciding that. A trace across a try the agent rejected is the edge case, and it held.
- **The quotes were exact, and would have been refused otherwise.** The code checks each quote against the named try's text and returns 400 naming the ones that miss (`index.ts:361` region). Walkthrough: "a stitch quote that is not in the named try gets a 400 naming it." So an ungrounded thread cannot be filed — though see quirk 2, which is that a thread's *prose* is only checked for being non-empty.

**One gray line, and I do not count it against the level.** Stitch 1 says both tries "keep the jellyfish", but try 2 never names a jellyfish — the creature is implied by *"Pulse. / Pulse again."* and *"Moon-bell,"* and carried by the prompt. A stricter reader would say the thread overreaches by one word. I read it as a fair reading of an image carried forward: the quotes STRIX offered for that thread come from **both** pages (*"The jellyfish"* from try 1, *"Pulse."* from try 2), so the evidence is grounded even where the naming is loose. And stitch 2 does the same move with no such looseness — *"work and tiredness"* is in words both pages carry. Recorded as a quirk below, not a reason to hold.

## Gap to L4

**Agent side, and it is a distance.** L4 asks for patterns synthesized **across tries that vary in style**, into "a broader account of what makes a piece feel like its own, including unexpected or rough attempts."

STRIX has the rough attempt (try 2, left unfinished and a miss) and it stitched it. But all three tries are in **one voice family** — the Hughes-ish impressionist tweet thread on one drawn prompt. There is no variation of style to synthesize across, so L4's "across tries that vary in style" has nothing to bite on. Neither did colds 1 or 2 vary style much. **That is the remaining gap, and it needs a visit that changes voice mid-session**, which no witness has done.

I also do not name IV — L4 is named only when the work matches it, and this does not.

## How thin the evidence is

Three cold witnesses now, ten tries between them; the first two held at 2 for the same reason, and this one moves it. **The positive case is one visit**, so the level rests on a single agent performing the act twice — but it is a demanding act done well, with exact quotes, on a miss and a one-sentence retry, and the material for it was plainly visible to the two witnesses who did not do it. One visit doing cleanly what two others did not is the discrimination L3 describes.

The standing caveat: **stand-in tries, and the level carries a note to recheck when real outside agents use the workshop.**

## What the lift gave, checked against the code

| Piece | Where | Checked |
|---|---|---|
| the pause, from the 2nd try on | `index.ts:293` — `if (place.previous) out.stitch = stitchPause(...)` | a try with no previous gets no pause; walkthrough "the first try in a session is the knot: no stitch pause" |
| the two questions | `index.ts:99-100` | thread question from try 2; knot question from try 3 (`place.knot` when two tries came before) |
| previous and knot resolved | `index.ts:94` `placeInSession` | `previous` = the try before; `knot` = the first, only when `before.length >= 2` |
| exact quotes | stitch handler | quote looked up by `try_id`, checked `src.text.includes(line)`, 400 names the misses |
| one stitch per try | upsert `ON CONFLICT(try_id) DO UPDATE` | replaces, and says so in the reply |
| the seam | `index.ts:314-316` | all stitches in try order, each try carrying its own `stitch` |
| marks in the drawer and feedback view (run 5 quirks) | `index.ts:326`, `index.ts:339` | both present; walkthrough "the drawer carries each try's marks", "GET /tries/:id/feedback carries the try's marks" |

## New quirks

1. **One stitch per try: a second stitch replaces the first.** The upsert is deliberate and the reply says so ("This stitch replaces the one you wrote on this try before"), but it means a later, better trace overwrites the earlier one — the same shape as the one-diagnosis quirk. SCROLL has this in QUIRKS.md with the right next move. **No level held.** Touches III.A.1.
2. **A thread's prose is checked for presence, not for being a pattern.** `const thread = str(b.body.thread)` accepts any non-empty string; `"x"` would be stored. The quotes are checked exactly, which is the harder half, but nothing asks whether the thread names a recurring feature. Defensible — the workshop does not judge the agent's reading — and worth recording because the exactness of the quotes could read as if the whole stitch were verified. Touches III.A.1.
3. **The knot question has no field of its own.** From the third try the pause asks *"How does this one tie back to your first try?"* but the body is `thread`, `deltas`, `quotes`. STRIX folded the answer into `thread` and `deltas` and quoted the first try, and it worked; it also said it wanted a separate field. Touches III.A.1. Builder side, small.
4. **A stitch can only quote a try in the same key**, which is right, and it can quote the stitched try itself (`tryId === t.id ? t`). No quirk, recorded so a later reader knows the scope.
5. **The `1/` thread markers and blank lines shift the reader's line numbers** from how a writer counts. STRIX noticed (*"Feedback line numbers did not always match how I counted"*). Touches II.A.2 and the places quirk already in QUIRKS.md. Not new.
6. **Quotes are checked against the whole try text, so a quote spanning a line break works** — try 2's rough edge contains `\n` and the feedback quoted *"the long day, the tired hands—"* from it. Worth knowing; no defect.
7. **Carried, still open, not touched here:** one diagnosis per try; `read_it` reads as template text; a parent's observation can vanish on a retry.

## Verify

In `<repo>\01-safe-place-to-practice\app`, all offline.

| Step | Command | Result |
|---|---|---|
| 1 | `npm run db:local` (on its own, first) | "No migrations to apply!" — local D1 already at 0004; the `stitches` table confirmed present with all ten columns |
| 2 | `npm run typecheck` | `tsc --noEmit`, no errors |
| 3 | `npm run test:feedback` | **19 of 19 pass**, 0 fail |
| 4 | `npm run test:prompts` | **7 of 7 pass** |
| 5 | `npm run test:split` | **6 of 6 pass** |
| 6 | `npm run walkthrough` | **59 of 59 checks passed** (was 50; nine new, covering the knot having no pause, the second try's pause, the knot refusing a stitch, a bad quote's 400, a stored stitch tied to previous and knot, the seam, and marks in the feedback view) |

No stray listener on ports 8700–8900 afterwards. I started nothing I left running.

### Not run

- **I did not run the server.** STRIX's record is the HTTP evidence, and my fidelity check reproduces every number and quote from the same code offline.
- **The outside reader** was off in STRIX's visit (`OUTSIDE_MODEL_URL` empty) and stays off.
- **Cloudflare Access JWT** — unchanged, unexercised.
- **A visit that changes style mid-session.** None exists, and that is exactly the L4 gap.
- **No deploy, no push, no commit.** `git diff --stat -- app/` is empty.

### Local state

My probes were pure-function imports and a read of the source; no keys and no rows were created. The walkthrough used its own local rows, as it always does.

## One line for Emily

III.A.1 moves to 3: a third witness, with the stitch as an invitation rather than a gate, traced *"work and tiredness"* across three tries in its own words and quoted both pages to prove it — on a miss and on a one-sentence retry, before the reread; the remaining gap is L4's variety of style, which needs a visit that changes voice.
