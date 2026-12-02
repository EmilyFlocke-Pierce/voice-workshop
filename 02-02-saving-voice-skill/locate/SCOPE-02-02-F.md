Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 4f0cca486023a2bc03e4dc8dc94dba6e596238ae

Locate only these 3 skills from slice 02-02, Saving voice skill, domain II (Skill file saving), thread make file findable for humans:

- II.C.1 tell the humans where the file is
- II.C.2 open the file with a plain summary of the voice
- II.C.3 point to it from where the humans already look

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/scripts/walkthrough.mjs
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/readings.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/render.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/check.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/shorthand.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/instructions.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/content.ts

Start wherever you judge best. Read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae.

## The skills (criteria text, verbatim)

### II.C.1 tell the humans where the file is
- L1 Recognize. Name the folder where the voice skill is saved so humans know where to start looking.
- L2 Execute. Specify the voice skill’s exact file name and saved path so humans can locate it without guesswork.
- L3 Discriminate (ship line). Provide the navigation or access details humans need to reach and open the saved voice skill on their own.
- L4 Synthesize. Maintain a dependable route to the current voice skill by updating its human-facing notice whenever the file is moved or its location changes.

### II.C.2 open the file with a plain summary of the voice
- L1 Recognize. Describe the voice in a brief, plain summary at the start of the skill file. Name a recognizable quality without relying on workshop shorthand.
- L2 Execute. Compose a standalone summary that names the chosen voice moves and when to use them. Make the expected voice clear to human readers before they reach the examples.
- L3 Discriminate (ship line). Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.
- L4 Synthesize. Synthesize the chosen moves into a guiding principle that explains how they work together. Ground that principle in the selected voice so it guides new work without drifting into avoided habits.

### II.C.3 point to it from where the humans already look
- L1 Recognize. Locate the established place where humans look for Voice Workshop materials and identify it as the place to point to the saved voice skill.
- L2 Execute. Link the saved voice skill from that place with a clear name, then verify that the link opens the file.
- L3 Discriminate (ship line). Publish a notice in the established human-facing place that points to the saved voice skill and briefly explains what it contains.
- L4 Synthesize. Design a durable discovery path that connects the human-facing entry point to the voice skill, keeping the pointer current as the skill changes and avoiding competing routes.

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

If the locate folder is not there yet, create it. Save your report as 02-02-F-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
