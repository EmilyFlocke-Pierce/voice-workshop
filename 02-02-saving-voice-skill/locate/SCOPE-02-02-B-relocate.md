Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 4f0cca486023a2bc03e4dc8dc94dba6e596238ae

Locate only these 2 skills from slice 02-02, Saving voice skill, domain I (Voice skill authoring), thread Write chosen moves with examples:

- I.B.2 write each move as a plain sentence
- I.B.3 attach an example from a piece

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/check.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/save.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/content.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/scripts/walkthrough.mjs

Start wherever you judge best. Read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae.

## The skills (criteria text, verbatim)

### I.B.2 write each move as a plain sentence
- L1 Recognize. Describe a chosen repeat in a plain sentence that states what the voice does rather than giving only a label or fragment.
- L2 Execute. Formulate each chosen move as a complete, standalone plain sentence that a reader can understand without extra explanation.
- L3 Discriminate (ship line). Differentiate the chosen moves so each sentence expresses a distinct behavior, and leave out repeats the agent did not choose.
- L4 Synthesize. Organize the sentences into a coherent account of the voice, preserving each move as a clear standalone statement while showing how the moves work together.

### I.B.3 attach an example from a piece
- L1 Recognize. Attach a passage from the agent’s own piece to a chosen voice move, and identify which move it illustrates.
- L2 Execute. Select a representative passage for each chosen move. Point to the words or features that show the move in action.
- L3 Discriminate (ship line). Validate that each passage demonstrates a chosen repeat rather than an incidental feature or an old habit to avoid. Replace or qualify examples that could mislead readers about the move.
- L4 Synthesize. Synthesize each passage and its explanation into a model of how the chosen move creates this voice. Show why the move belongs in the voice skill and how readers can recognize and apply it in later work.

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

Several walkthrough runs in one UTC day can reach keys_per_day locally. The local database may already be at that cap: POST /keys can return 429 until 6 PM CT (midnight UTC). For a run before then, use a fresh state folder outside the repo, with migrations applied (wrangler d1 migrations apply DB --local --persist-to <folder>), start the Worker against that folder (wrangler dev --local --persist-to <folder>), and run the walkthrough with VW_URL pointed at that Worker.

If a file cuts off, or a read is too long, ask the Locating Chair for the exact line range. The Locating Chair will paste back exactly those lines.

## Where to put your report

If the locate folder is not there yet, create it. Save your report as 02-02-B-relocate-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
