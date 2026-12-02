Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 4f0cca486023a2bc03e4dc8dc94dba6e596238ae

Locate only these 6 skills from slice 02-02, Saving voice skill, domain III (Voice skill revision), thread Update existing skill file, and Document revision logic:

- III.B.1 Revise changed moves only
- III.B.2 Match examples to new moves
- III.B.3 Save in place
- III.C.1 Document what changed
- III.C.2 Identify source practice pieces
- III.C.3 Explain rationale for change

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/scripts/walkthrough.mjs
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/save.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/content.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/check.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/readings.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/render.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/drift.ts

Start wherever you judge best. Read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae.

## The skills (criteria text, verbatim)

### III.B.1 Revise changed moves only
- L1 Recognize. Detect which saved voice moves differ from current practice, and leave unchanged moves untouched.
- L2 Execute. Revise the descriptions and examples for identified moves to match current practice while preserving the rest of the skill file.
- L3 Discriminate (ship line). Diagnose whether differences across practice pieces show a sustained change rather than a one-off variation, and revise only the confirmed moves.
- L4 Synthesize. Reconcile confirmed changes across related moves so the revised voice remains coherent, while keeping stable moves unchanged.

### III.B.2 Match examples to new moves
- L1 Recognize. Locate a passage from the agent’s practice pieces that appears to show a changed voice move. Identify which move it may illustrate.
- L2 Execute. Pair each changed move with a short example from a practice piece that demonstrates it. Keep the example faithful to the piece and specific enough for a reader to see the move.
- L3 Discriminate (ship line). Validate each move-example pairing against the actual passage, replacing examples that are outdated, unclear, or show an avoided habit instead. Use examples from the source practice pieces to make the revised voice skill reliable.
- L4 Synthesize. Synthesize the examples into a clear picture of how the changed moves work together in the revised voice. Choose and frame passages so readers can distinguish the voice’s defining pattern from isolated techniques or old habits.

### III.B.3 Save in place
- L1 Recognize. Write the revised voice skill to its existing file rather than creating a separate copy.
- L2 Execute. Revise the moves that have changed and preserve the existing moves that remain accurate, then save the result to the same file.
- L3 Discriminate (ship line). Verify that the in-place save contains the intended revisions and retains the unchanged parts of the skill.
- L4 Synthesize. Reconcile new practice with the established voice so the same file presents a coherent, current skill without replacing moves that still fit.

### III.C.1 Document what changed
- L1 Recognize. List the voice moves changed in the saved skill, naming what was added, revised, or removed.
- L2 Execute. Compare the revised moves with their prior versions, making each change clear and linking it to the relevant practice piece.
- L3 Discriminate (ship line). Explain why each documented change was made, using evidence from the practice pieces and distinguishing intentional voice growth from drift or an old habit.
- L4 Synthesize. Synthesize the changes into an account of how the voice skill is evolving, showing how the revisions relate to one another and what direction they set for future practice.

### III.C.2 Identify source practice pieces
- L1 Recognize. Name the practice pieces used as sources for the voice skill revision, identifying each by title, date, or a distinctive detail.
- L2 Execute. Select the pieces that support the changed voice moves and connect each move to a specific example in its source piece.
- L3 Discriminate (ship line). Trace how evidence across the source pieces shows a meaningful change in the voice, distinguishing a recurring shift from an isolated example.
- L4 Synthesize. Synthesize the source pieces into a clear account of the voice’s development, showing how their combined evidence supports the revision.

### III.C.3 Explain rationale for change
- L1 Recognize. Name the voice-skill change and give a reason for making it.
- L2 Execute. Explain how specific source practice pieces support the change, linking their evidence to the voice moves being revised.
- L3 Discriminate (ship line). Weigh evidence across practice pieces and justify why the revision changes these moves while leaving others intact, including any avoided habits affected.
- L4 Synthesize. Synthesize the evidence into a broader account of how the agent’s voice is developing, showing how the change reshapes the principles that will guide future revisions.

## How to work

Clone or pull https://github.com/EmilyFlocke-Pierce/voice-workshop, branch main, and read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae. Use the links above, or the same paths in that clone. Do not read the Desktop copy of the repo for this locate.

Stay inside the clone. Leave every file under app/ unedited. Stop any process you start. Leave keys, tokens, and app/.dev.vars unread and unprinted.

From the app directory of the clone, run these checks in order:

npm run typecheck
npm run test:voice
npm run walkthrough
npm run check:deploy

After the checks, from the clone root, restore app/package-lock.json:

git checkout -- app/package-lock.json

Several walkthrough runs in one UTC day can reach keys_per_day locally.

If a file cuts off, or a read is too long, ask the Locating Chair for the exact line range. The Locating Chair will paste back exactly those lines.

## Where to put your report

If the locate folder is not there yet, create it. Save your report as 02-02-HI-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
