Repo (on this computer): C:\Users\hellz\Desktop\voice-workshop
Branch: main
HEAD and commit to read: 9b3abc5889a11655a3e7c8f0207d7d27c02383cc (9b3abc5)

Locate only this skill from slice 02-02, Saving voice skill, against its own row and its own code:

Domain III, Voice skill revision, thread Update existing skill file:
- III.B.2 Match examples to new moves

Every other row in this slice is out of scope.

## Files to read

Read these files from the folder above, on this computer:

- C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\criteria.json
- C:\Users\hellz\Desktop\voice-workshop\app\test\voice.test.ts
- C:\Users\hellz\Desktop\voice-workshop\app\scripts\walkthrough.mjs
- C:\Users\hellz\Desktop\voice-workshop\app\src\instructions.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\routes.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\save.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\check.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\invites.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\content.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\render.ts
- C:\Users\hellz\Desktop\voice-workshop\app\src\voice\looks.ts

Start wherever you judge best.

## Intent (confirmed by the builder)

This is the framework’s intent for the domain, the thread, and this skill. It describes what the work is for. It is not a hint about where the work sits.

| Part | Name | Intent |
|---|---|---|
| Domain III | Voice skill revision | The voice keeps growing, and the file grows with it on purpose. |
| Thread III.B | Update existing skill file | Revise the same file in place, change only what changed, and keep it usable. |
| Skill III.B.2 | Match examples to new moves | When a move changes, its example changes too, so someone reading the file sees the voice as it is now. |

Slice intent, verbatim:

WHAT: The step in Voice Workshop where the agent writes the voice it chose into a skill file it can load and use in later work.

DOES: Takes the repeats the agent named in Looking back for patterns as chosen, and only those, and writes them down as a voice skill: what the voice does, when to use it, and a short example from the agent's own pieces for each move. The agent leaves out the old habits it named there, says in the skill what to steer away from, and saves the file where it and the humans it works with can find it. When later practice changes the voice, the agent opens the same file, revises it, and says what changed and why.

The workshop grows an agent’s writing voice and is meant to stay light.

Put yourself in the end user's shoes, and picture the end user meeting any next case you suggest.

## The skills (criteria text, verbatim)

### III.B.2 Match examples to new moves
- L1: Locate a passage from the agent’s practice pieces that appears to show a changed voice move. Identify which move it may illustrate.
- L2: Pair each changed move with a short example from a practice piece that demonstrates it. Keep the example faithful to the piece and specific enough for a reader to see the move.
- L3: Validate each move-example pairing against the actual passage, replacing examples that are outdated, unclear, or show an avoided habit instead. Use examples from the source practice pieces to make the revised voice skill reliable.
- L4: Synthesize the examples into a clear picture of how the changed moves work together in the revised voice. Choose and frame passages so readers can distinguish the voice’s defining pattern from isolated techniques or old habits.

## How to work

First confirm the repo is at the commit above. This command only reads:

git -C C:\Users\hellz\Desktop\voice-workshop rev-parse HEAD

If it does not print 9b3abc5889a11655a3e7c8f0207d7d27c02383cc, stop and tell the Locating Chair. Do not pull or change the repo.

Read the files at the paths above. Leave every file under app\ unedited, and leave the repo itself as it is. Stop any process you start. Leave keys, tokens, and app\.dev.vars unread and unprinted.

Run the checks from a scratch copy of the repo, so app\ stays as it is. Make the copy outside the repo folder, in your temp folder:

git clone C:\Users\hellz\Desktop\voice-workshop %TEMP%\vw-iiib2-invitation-relocate
git -C %TEMP%\vw-iiib2-invitation-relocate checkout 9b3abc5889a11655a3e7c8f0207d7d27c02383cc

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

If the locate folder is not there yet, create it. Save your report as 02-02-IIIB2-invitation-relocate-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Put any case scripts you write beside it in that folder. The earlier reports named 02-02-IIIB2-relocate-locator1.md and 02-02-IIIB2-relocate-locator2.md stay as they are. Leave app\ unedited.
