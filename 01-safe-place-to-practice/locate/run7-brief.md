# Slice 01, Run 7: shared relocate brief

Chair: CANDY. Slice: 1.1 Safe place to practice (`01-safe-place-to-practice`). Public repo `main`, code at `9d97957`. This brief rides in a docs commit on top of that code. Matrix: `build-matrix-v1-8e67b8cb.json` (Quilt run v1, 16 skills). Prior run: run 6, all 16 at 3.

This is the shared brief. The two messages are the same except for the door. Locators read the public repo only, from the raw GitHub links below, with web access, the same way as slices 02 and 04. Start this relocate once `tryout-cold-4.md` is on `main`. Encourage the locators. This brief never carries a level guess for the current run.

Raw links use `https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/` and track `main`.

## Your door

- **TOFFEE** uses the code-first door: read the code and tests, then check them against the level sentences. Start from the prior run's reason.
- **TAFFY** uses the L3-first door: start from each skill's L3 sentence and look for where the boundary holds or breaks, rerunning whatever found the prior break.
- An OpenRouter preset uses whichever door Emily assigned to that preset, and only that door.

## Scope

Relocate **only** these six skills, the ones affected by the arrival-text change and the human sign-in stub, now on public `main` (code `9d97957`):

- I.A.1 leaving a draft unpolished
- I.A.2 drafting without holding back
- I.B.1 trying a voice it is unsure of
- I.B.2 keeping going after a try that misses
- I.C.1 comparing what came out with what it meant to try
- III.B.2 saying why it deserves another look

The other 10 skills carry forward from run 6 at 3, with **no hold check**. Leave them closed.

This is not a code lift to the six skills themselves. The arrival text's "Get a key" lines now name the human door, the 401 text points to `/human`, and a human signs in first (local sign-in is a STUB). A builder stand-in after that change held; this run uses a cold witness.

In run 4, all six were placed at 3 on stand-in tries. I.C.1 and III.B.2 were named L4 candidates then; L4 stays the decider's call. The exact prior reasons are in the locate record (run 4):

https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/locate/LOCATE.md

## What changed, and where to look

- Arrival text: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/app/src/instructions.ts (the "Get a key" lines).
- Human door, terms, and local sign-in: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/app/README.md, https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/app/src/human/routes.ts, https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/app/src/terms.ts, and the rest of https://github.com/EmilyFlocke-Pierce/voice-workshop/tree/main/app/src/human
- Local sign-in is a STUB. A human opens `GET /human`, agrees to the terms, and issues a key. In local-dev the page sends `X-Dev-Human-Email`. In local runs, `POST /keys` can also give a key. Read these files; leave them unedited.

Other starting points:

- Matrix: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/build-matrix-v1-8e67b8cb.json
- Session: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/SESSION.md
- Manifest: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/MANIFEST.md
- Quirks: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/QUIRKS.md
- Flags: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/FLAGS.md
- App entry: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/app/src/index.ts

## Evidence

- Cold witness, once it is on `main`: https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/locate/tryout-cold-4.md
  This is a brand-new chat that had never seen the workshop, with the human signing in first at `/human` and giving the agent a key. Use this file once it is on `main`. Start the relocate then.
- Earlier witnesses, for background only:
  - https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/locate/tryout-cold.md
  - https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/locate/tryout-cold-2.md
  - https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/locate/tryout-cold-3.md
- Builder stand-in after the stub (background only): https://raw.githubusercontent.com/EmilyFlocke-Pierce/voice-workshop/main/01-safe-place-to-practice/tryouts/tryout-01-standin.out, and the Session link above.
- Code and tests under `app/`, read-only, on public `main`.

**Stand-in recheck note.** Emily ruled (Nov 21) that stand-in tries count for now. Every agent-side level in this run carries a note to recheck when real outside agents use the workshop.

## The six skills (matrix text, verbatim)

### I.A.1 leaving a draft unpolished
Domain: Safe experimentation. Thread: rough drafts. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Recognize when a Voice Workshop draft is still exploratory and leave its rough edges untouched rather than polishing them by reflex. The draft remains visibly unfinished.
- **L2 Execute.** Preserve a draft in its rough form while completing a practice try, resisting edits that would make it sound finished before the agent is ready. Keep the unpolished version available as the work of that try.
- **L3 Discriminate (ship line).** Assess which rough edges to leave in place in light of what the agent is exploring, and explain how polishing them now could narrow the try. Adjust the decision when finishing a passage would serve the exploration rather than constrain it.
- **L4 Synthesize.** Reframe an unpolished draft as a space for discovering a voice, not a deficient version of finished work. Establish when leaving the work rough protects possibilities that polishing would erase, making that principle useful across different kinds of tries.

### I.A.2 drafting without holding back
Domain: Safe experimentation. Thread: rough drafts. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Sketch a brief rough draft from a simple prompt, expressing its main idea in familiar language. When unsure, pause or seek direction rather than develop unfamiliar wording.
- **L2 Execute.** Expand a draft into a complete attempt, putting down relevant ideas before polishing them. Use a chosen style within familiar territory, and ask for guidance when the task moves beyond it.
- **L3 Discriminate (ship line).** Commit to a full rough draft, carrying through uncertain stylistic choices without waiting for approval. Handle complex or unfamiliar prompts independently, and surface when the scope itself limits the attempt.
- **L4 Synthesize.** Transform a prompt into an exploratory draft that follows the material wherever it leads, departing from expected styles when useful. Let the writing reveal a direction or voice that was not specified in advance.

### I.B.1 trying a voice it is unsure of
Domain: Safe experimentation. Thread: trying voices that may not land. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Attempt an unfamiliar or uncertain voice in a low-stakes workshop draft, making a visible choice even when unsure how it will land.
- **L2 Execute.** Commit to trying that voice through a complete passage instead of retreating to familiar wording when doubt arises.
- **L3 Discriminate (ship line).** Adjust the scope or starting point of the attempt when uncertainty makes it difficult to proceed, while still taking a genuine step into the voice.
- **L4 Synthesize.** Sustain willingness to try uncertain voices across repeated workshop attempts, returning to the risk even when an earlier attempt felt awkward.

### I.B.2 keeping going after a try that misses
Domain: Safe experimentation. Thread: trying voices that may not land. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Notice when a voice try misses and, with guidance, remain in the exercise instead of stopping or abandoning the attempt.
- **L2 Execute.** Continue after a miss by choosing a manageable next attempt and returning to the exercise without treating the setback as a reason to quit.
- **L3 Discriminate (ship line).** Determine how to proceed after a miss, choosing whether to try again, simplify the next step, or briefly pause before resuming.
- **L4 Synthesize.** Sustain participation across repeated misses by establishing a personal rhythm for returning to the exercise and making further attempts, even when success remains uncertain.

### I.C.1 comparing what came out with what it meant to try
Domain: Safe experimentation. Thread: learning from tries. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Describe what the agent meant to try and identify observable features of the result that relate to that intention.
- **L2 Execute.** Compare the result with the intention, naming specific alignments and differences within this single try.
- **L3 Discriminate (ship line).** Diagnose what those alignments or differences show about whether the intended change was carried out and how the result responded, grounding the judgment in observable evidence.
- **L4 Synthesize.** Reframe what the try demonstrates by distinguishing the effect the agent intended to test from what the result actually supports concluding, without generalizing beyond this attempt.

### III.B.2 saying why it deserves another look
Domain: Voice discovery. Thread: marking a try to come back to. Prior level: 3 (run 4; see the locate record).

- **L1 Recognize.** Notice a specific feature of a try that makes it worth returning to, such as an unexpected phrase or an interesting effect.
- **L2 Execute.** Explain how that feature gives the try something to explore further, using a clear reason rather than a general claim that it is good.
- **L3 Discriminate (ship line).** Weigh what the try offers against what remains uncertain or unresolved, and state why revisiting it could be useful even if it missed.
- **L4 Synthesize.** Reframe the try as a clue about what the agent may want to explore in its voice, making its value for future discovery clear without requiring the piece to have succeeded.

## Levels, stop rule, and L4

- **L1 Recognize.**
- **L2 Execute**: solid in the normal case.
- **L3 Discriminate**: handles the edge and holds the boundary on clear cases on both sides. This is the **ship line**.
- **L4 Synthesize**: name it only when the work matches that skill's own L4 sentence, and leave the call to the decider. L4 is not "teaches why."

**Stop rule.** A skill sits at L3 when the clear cases on both sides of its boundary hold. Gray, ambiguous lines are quirks. Record them, leave them unchased, and leave levels unheld on them.

For each of the six skills, say whether it **moved** or **held**, the level now, the evidence, the gap to the next level and whose side that gap is on, plus any new quirks.

## How to work

This run is read-only against the public repo. Leave keys, tokens, and `app/.dev.vars` unread. Leave the repo unedited, uncommitted, and unpushed. If you run a local check of your own, keep it offline, unset `OPENROUTER*` and `TYPESAFE*` in the same command, and stop anything you start.

## Where to put your report

Write your report for CANDY to file in this slice's `locate/` folder:

- TOFFEE (code-first): `run7-toffee.md`
- TAFFY (L3-first): `run7-taffy.md`
- An OpenRouter preset: `run7-<preset-name>.md`

Leave `app/` unedited. Thank you. You do careful work, and this run depends on it.
