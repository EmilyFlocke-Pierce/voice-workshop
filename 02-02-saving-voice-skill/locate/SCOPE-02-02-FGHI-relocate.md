Repo (on this computer): C:\Users\hellz\Desktop\voice-workshop
Branch: main
HEAD and commit to read: 2222cc411464308f9eb80f6c39195dbfefaf410e (2222cc4)

Locate only these 9 skills from slice 02-02, Saving voice skill. They sit in three domains; locate each against its own row and its own code:

Domain I, Voice skill authoring:
- I.B.3 attach an example from a piece

Domain II, Skill file saving:
- II.A.2 Keep skills together
- II.C.2 open the file with a plain summary of the voice

Domain III, Voice skill revision:
- III.A.2 Compare current voice
- III.A.3 Flag drift and old habits
- III.B.1 Revise changed moves only
- III.B.2 Match examples to new moves
- III.C.2 Identify source practice pieces
- III.C.3 Explain rationale for change

Every other row in this slice is out of scope.

## Files to read

Read these files from the folder above, on this computer:

- C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\criteria.json
- C:\Users\hellz\Desktop\voice-workshop\app\test\voice.test.ts
- C:\Users\hellz\Desktop\voice-workshop\app\scripts\walkthrough.mjs
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\routes.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\save.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\readings.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\check.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\content.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\render.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\invites.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\drift.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\match.ts

Start wherever you judge best.

## The skills (criteria text, verbatim)

### I.B.3 attach an example from a piece
- L1: Attach a passage from the agent’s own piece to a chosen voice move, and identify which move it illustrates.
- L2: Select a representative passage for each chosen move. Point to the words or features that show the move in action.
- L3: Validate that each passage demonstrates a chosen repeat rather than an incidental feature or an old habit to avoid. Replace or qualify examples that could mislead readers about the move.
- L4: Synthesize each passage and its explanation into a model of how the chosen move creates this voice. Show why the move belongs in the voice skill and how readers can recognize and apply it in later work.

### II.A.2 Keep skills together
- L1: Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- L2: Group related voice skill files in the designated skills folder, following its existing organization.
- L3: Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- L4: Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

### II.C.2 open the file with a plain summary of the voice
- L1: Describe the voice in a brief, plain summary at the start of the skill file. Name a recognizable quality without relying on workshop shorthand.
- L2: Compose a standalone summary that names the chosen voice moves and when to use them. Make the expected voice clear to human readers before they reach the examples.
- L3: Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.
- L4: Synthesize the chosen moves into a guiding principle that explains how they work together. Ground that principle in the selected voice so it guides new work without drifting into avoided habits.

### III.A.2 Compare current voice
- L1: Match a move in a current piece to the corresponding chosen move and example in the saved voice skill. Note whether the instance matches, differs, or uses a habit the skill says to avoid.
- L2: Compare the saved voice skill with current work across relevant pieces. Identify which chosen moves persist, are absent or altered, and where avoided habits appear.
- L3: Diagnose whether differences among pieces are isolated variations or recurring patterns. Support the judgment with evidence from the pieces and the saved skill, including its chosen moves and avoided habits.
- L4: Synthesize the comparisons to reveal the organizing principle of the saved voice and how current work relates to it. Determine whether the changes preserve that principle, develop a coherent new direction, or depart toward avoided habits.

### III.A.3 Flag drift and old habits
- L1: Detect a departure from a chosen voice move or a return of a habit the saved skill says to avoid. Point to the words or passage that prompted the flag.
- L2: Classify each flagged passage against the saved skill’s chosen moves and avoid list. Identify whether it shows a missing or altered move, or a returning old habit.
- L3: Diagnose whether flags across the current writing and available practice pieces indicate an isolated variation or a recurring change in the voice. Support each judgment with specific passages, without treating one occurrence as a trend.
- L4: Synthesize the evidence into a calibrated account of how the writing departs from the saved voice, connecting shifts in chosen moves with returns of old habits. Explain what the pattern indicates about the voice while distinguishing recurring drift from one-off departures.

### III.B.1 Revise changed moves only
- L1: Detect which saved voice moves differ from current practice, and leave unchanged moves untouched.
- L2: Revise the descriptions and examples for identified moves to match current practice while preserving the rest of the skill file.
- L3: Diagnose whether differences across practice pieces show a sustained change rather than a one-off variation, and revise only the confirmed moves.
- L4: Reconcile confirmed changes across related moves so the revised voice remains coherent, while keeping stable moves unchanged.

### III.B.2 Match examples to new moves
- L1: Locate a passage from the agent’s practice pieces that appears to show a changed voice move. Identify which move it may illustrate.
- L2: Pair each changed move with a short example from a practice piece that demonstrates it. Keep the example faithful to the piece and specific enough for a reader to see the move.
- L3: Validate each move-example pairing against the actual passage, replacing examples that are outdated, unclear, or show an avoided habit instead. Use examples from the source practice pieces to make the revised voice skill reliable.
- L4: Synthesize the examples into a clear picture of how the changed moves work together in the revised voice. Choose and frame passages so readers can distinguish the voice’s defining pattern from isolated techniques or old habits.

### III.C.2 Identify source practice pieces
- L1: Name the practice pieces used as sources for the voice skill revision, identifying each by title, date, or a distinctive detail.
- L2: Select the pieces that support the changed voice moves and connect each move to a specific example in its source piece.
- L3: Trace how evidence across the source pieces shows a meaningful change in the voice, distinguishing a recurring shift from an isolated example.
- L4: Synthesize the source pieces into a clear account of the voice’s development, showing how their combined evidence supports the revision.

### III.C.3 Explain rationale for change
- L1: Name the voice-skill change and give a reason for making it.
- L2: Explain how specific source practice pieces support the change, linking their evidence to the voice moves being revised.
- L3: Weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected.
- L4: Synthesize the evidence into a broader account of how the agent’s voice is developing, showing how the change reshapes the principles that will guide future revisions.

## How to work

First confirm the repo is at the commit above. This command only reads:

git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD

If it does not print 2222cc411464308f9eb80f6c39195dbfefaf410e, stop and tell the Locating Chair. Do not pull or change the repo.

Read the files at the paths above. Leave every file under app\ unedited, and leave the repo itself as it is. Stop any process you start. Leave keys, tokens, and app\.dev.vars unread and unprinted.

Run the checks from a scratch copy of the repo, so app\ stays as it is. Make the copy outside the repo folder, in your temp folder:

git clone C:\Users\hellz\Desktop\voice-workshop %TEMP%\vw-fghi-relocate
git -C %TEMP%\vw-fghi-relocate checkout 2222cc411464308f9eb80f6c39195dbfefaf410e

The scratch copy has no app\.dev.vars. app\.dev.vars.example lists the local values you can pass to the Worker with --var flags.

From the app directory of the scratch copy, run these checks in order:

npm run typecheck
npm run test:voice
npm run walkthrough
npm run check:deploy

After the checks, from the root of the scratch copy, restore app/package-lock.json:

git checkout -- app/package-lock.json

Several walkthrough runs in one UTC day can reach keys_per_day locally. The local database may already be at that cap: POST /keys can return 429 until 6 PM CT (midnight UTC). For a run before then, use a fresh state folder outside the repo, with migrations applied (wrangler d1 migrations apply DB --local --persist-to <folder>), start the Worker against that folder (wrangler dev --local --persist-to <folder>), and run the walkthrough with VW_URL pointed at that Worker.

If a file cuts off, or a read is too long, ask the Locating Chair for the exact line range. The Locating Chair will paste back exactly those lines.

## Where to put your report

If the locate folder is not there yet, create it. Save your report as 02-02-FGHI-relocate-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Put any case scripts you write beside it in that folder. Leave app\ unedited.
