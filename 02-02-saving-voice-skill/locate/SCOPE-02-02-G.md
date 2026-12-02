Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 4f0cca486023a2bc03e4dc8dc94dba6e596238ae

Locate only these 3 skills from slice 02-02, Saving voice skill, domain III (Voice skill revision), thread Detect voice drift:

- III.A.1 Open saved voice skill
- III.A.2 Compare current voice
- III.A.3 Flag drift and old habits

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/scripts/walkthrough.mjs
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/drift.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/match.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/readings.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/content.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/sources.ts

Start wherever you judge best. Read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae.

## The skills (criteria text, verbatim)

### III.A.1 Open saved voice skill
- L1 Recognize. Open the saved voice skill from its persistent location and identify its plain-language summary of the voice.
- L2 Execute. Interpret the skill’s chosen moves, examples, and pitfalls to establish what voice it describes and what habits it excludes.
- L3 Discriminate (ship line). Integrate those instructions into a clear baseline for comparing current work, keeping chosen moves distinct from avoided habits.
- L4 Synthesize. Unify the moves and exclusions into the underlying voice principle, so the skill can guide drift checks even when a new piece differs from its examples.

### III.A.2 Compare current voice
- L1 Recognize. Match a move in a current piece to the corresponding chosen move and example in the saved voice skill. Note whether the instance matches, differs, or uses a habit the skill says to avoid.
- L2 Execute. Compare the saved voice skill with current work across relevant pieces. Identify which chosen moves persist, are absent or altered, and where avoided habits appear.
- L3 Discriminate (ship line). Diagnose whether differences among pieces are isolated variations or recurring patterns. Support the judgment with evidence from the pieces and the saved skill, including its chosen moves and avoided habits.
- L4 Synthesize. Synthesize the comparisons to reveal the organizing principle of the saved voice and how current work relates to it. Determine whether the changes preserve that principle, develop a coherent new direction, or depart toward avoided habits.

### III.A.3 Flag drift and old habits
- L1 Recognize. Detect a departure from a chosen voice move or a return of a habit the saved skill says to avoid. Point to the words or passage that prompted the flag.
- L2 Execute. Classify each flagged passage against the saved skill’s chosen moves and avoid list. Identify whether it shows a missing or altered move, or a returning old habit.
- L3 Discriminate (ship line). Diagnose whether flags across the current writing and available practice pieces indicate an isolated variation or a recurring change in the voice. Support each judgment with specific passages, without treating one occurrence as a trend.
- L4 Synthesize. Synthesize the evidence into a calibrated account of how the writing departs from the saved voice, connecting shifts in chosen moves with returns of old habits. Explain what the pattern indicates about the voice while distinguishing recurring drift from one-off departures.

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

If the locate folder is not there yet, create it. Save your report as 02-02-G-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
