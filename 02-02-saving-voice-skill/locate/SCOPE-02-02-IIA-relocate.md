Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 1a4c98b797087b318d0b6f4f583ac3f910d14a57

Locate only these 2 skills from slice 02-02, Saving voice skill, domain II (Skill file saving), thread select storage path:

- II.A.1 Choose persistent directory
- II.A.2 Keep skills together

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/app/src/voice/readings.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/1a4c98b797087b318d0b6f4f583ac3f910d14a57/app/scripts/walkthrough.mjs

Start wherever you judge best. Read the files at 1a4c98b797087b318d0b6f4f583ac3f910d14a57.

## The skills (criteria text, verbatim)

### II.A.1 Choose persistent directory
- L1: Identify which available directories appear persistent and which may disappear between sessions, and flag uncertainty about a candidate location.
- L2: Choose a directory the agent can access again in later sessions, avoiding locations known to be temporary.
- L3: Validate the directory against session persistence, agent access, and the need to keep voice skills together; resolve conflicts before committing to the location.
- L4: Architect a storage approach around continuity across sessions, so the directory remains a dependable home for voice skills as access needs or storage constraints change.

### II.A.2 Keep skills together
- L1: Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- L2: Group related voice skill files in the designated skills folder, following its existing organization.
- L3: Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- L4: Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

## How to work

Clone or pull https://github.com/EmilyFlocke-Pierce/voice-workshop, branch main, and read the files at 1a4c98b797087b318d0b6f4f583ac3f910d14a57. Use the links above, or the same paths in that clone. Do not read the Desktop copy of the repo for this locate.

Stay inside the clone. Leave every file under app/ unedited. Stop any process you start. Leave keys, tokens, and app/.dev.vars unread and unprinted.

A home reading includes a together field. It takes yes, no, or first.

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

If the locate folder is not there yet, create it. Save your report as 02-02-IIA-relocate-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
