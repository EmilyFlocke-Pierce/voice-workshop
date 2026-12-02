Repo: https://github.com/EmilyFlocke-Pierce/voice-workshop
Branch: main
HEAD and commit to read: 4f0cca486023a2bc03e4dc8dc94dba6e596238ae

Locate only these 6 skills from slice 02-02, Saving voice skill, domain II (Skill file saving), thread select storage path, and define file name and format:

- II.A.1 Choose persistent directory
- II.A.2 Keep skills together
- II.A.3 Verify path survives sessions
- II.B.1 Set file naming convention
- II.B.2 Choose file format
- II.B.3 Add revision metadata

Every other row in this slice is out of scope.

## Files to read

These files are in the repository at the commit above. Open them at these links, or from the same paths in a clone of that commit. Do not read the Desktop copy of the repo for this locate.

- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/02-02-saving-voice-skill/criteria.json
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/test/voice.test.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/scripts/walkthrough.mjs
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/readings.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/routes.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/invites.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/render.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/naming.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/content.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/src/voice/save.ts
- https://github.com/EmilyFlocke-Pierce/voice-workshop/blob/4f0cca486023a2bc03e4dc8dc94dba6e596238ae/app/migrations/0012_voice_skills.sql

Start wherever you judge best. Read the files at 4f0cca486023a2bc03e4dc8dc94dba6e596238ae.

## The skills (criteria text, verbatim)

### II.A.1 Choose persistent directory
- L1 Recognize. Identify which available directories appear persistent and which may disappear between sessions, and flag uncertainty about a candidate location.
- L2 Execute. Choose a directory the agent can access again in later sessions, avoiding locations known to be temporary.
- L3 Discriminate (ship line). Validate the directory against session persistence, agent access, and the need to keep voice skills together; resolve conflicts before committing to the location.
- L4 Synthesize. Architect a storage approach around continuity across sessions, so the directory remains a dependable home for voice skills as access needs or storage constraints change.

### II.A.2 Keep skills together
- L1 Recognize. Identify voice skill files that belong together and notice when they are stored in separate locations; ask for guidance on where to group them.
- L2 Execute. Group related voice skill files in the designated skills folder, following its existing organization.
- L3 Discriminate (ship line). Diagnose whether the skills folder keeps related files together and remains usable across sessions; move scattered files or raise a path problem when the arrangement breaks down.
- L4 Synthesize. Design an organizing structure that groups voice skills by their meaningful relationships and keeps them findable as the collection grows, so agents and humans can reliably reuse them across sessions.

### II.A.3 Verify path survives sessions
- L1 Recognize. Identify the saved voice skill’s storage path and state whether its survival across sessions is confirmed, uncertain, or unknown.
- L2 Execute. Test the path by reopening the saved voice skill in a later session and confirming that the file is available and readable.
- L3 Discriminate (ship line). Diagnose persistence evidence across session boundaries, distinguishing durable storage from session-only access and reporting any failure or uncertainty.
- L4 Synthesize. Establish a repeatable verification standard for the voice skill’s availability in later work, using documented cross-session evidence to distinguish reliable persistence from access that may disappear.

### II.B.1 Set file naming convention
- L1 Recognize. Identify the required parts of a voice-skill filename, such as its voice or skill name and file extension, from a stated naming convention.
- L2 Execute. Apply a stated naming convention to name the saved voice skill clearly, keeping its filename stable when the skill is revised.
- L3 Discriminate (ship line). Design a consistent naming convention that distinguishes voice-skill files, supports reliable lookup by the agent and humans, and preserves the same file identity across revisions.
- L4 Synthesize. Unify the naming convention with the voice-skill storage and discovery approach, so filenames make each skill’s identity clear and durable as the collection and its contents evolve.

### II.B.2 Choose file format
- L1 Recognize. Identify a candidate file format for the voice skill and describe whether it is readable by people and loadable by the agent. Seek guidance when those needs are unclear.
- L2 Execute. Select a familiar format that supports the voice skill’s required content and can be read and reused in later work. Use the same format for the skill’s examples and revision notes.
- L3 Discriminate (ship line). Evaluate candidate formats against human readability, agent loading, and ongoing revision, then justify the choice by explaining the relevant tradeoffs. Keep the chosen format consistent with the skill’s intended use.
- L4 Synthesize. Design a format convention that brings human readability, reliable agent use, and future voice-skill revisions together without unnecessary complexity. Show how its structure supports the voice moves, examples, and change notes as one coherent skill file.

### II.B.3 Add revision metadata
- L1 Recognize. Add a revision date and version identifier to the voice skill file so readers can tell when it was updated and which version they are using.
- L2 Execute. Maintain the date and version identifier whenever the file changes, following a consistent format and advancing the version in sequence.
- L3 Discriminate (ship line). Validate that the revision date and version accurately describe the saved file and are clearly labeled and readable to both the agent and its human collaborators.
- L4 Synthesize. Design a compact metadata convention that stays clear and reliable across repeated updates, helping readers distinguish versions without confusing metadata with the voice guidance itself.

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

If the locate folder is not there yet, create it. Save your report as 02-02-DE-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Leave app\ unedited.
