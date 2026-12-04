Repo (on this computer): C:\Users\hellz\Desktop\voice-workshop
Branch: main
HEAD and commit to read: f1fb735d268b0bf50e12aa23562d911a0a3bac82 (f1fb735)

Locate only these 5 skills from slice 02-02, Saving voice skill. They sit in three domains; locate each against its own row and its own code:

Domain I, Voice skill authoring, thread Make the skill usable:
- I.A.1 Keep the skill short

Domain II, Skill file saving, thread make file findable for humans:
- II.C.2 open the file with a plain summary of the voice

Domain III, Voice skill revision:
- III.B.2 Match examples to new moves (thread Update existing skill file)
- III.C.2 Identify source practice pieces (thread Document revision logic)
- III.C.3 Explain rationale for change (thread Document revision logic)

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

This is the framework’s intent for the domain, the thread, and each skill in scope. It describes what the work is for. It is not a hint about where the work sits.

| Part | Name | Intent |
|---|---|---|
| Domain I | Voice skill authoring | The voice is written as a skill a reader can pick up and use. |
| Thread I.A | Make the skill usable | The file stays short and clear enough to use on its own. |
| Skill I.A.1 | Keep the skill short | The skill stays brief, and what stays is what a reader needs to apply the voice. |
| Domain II | Skill file saving | The skill is saved where the agent and the humans it works with can find it. |
| Thread II.C | make file findable for humans | A human opening the file can see what voice to expect. |
| Skill II.C.2 | open the file with a plain summary of the voice | The file opens with a plain summary of the voice, so a reader knows the voice before the examples, and that summary stays true to the chosen repeats. |
| Domain III | Voice skill revision | The voice keeps growing, and the file grows with it on purpose. |
| Thread III.B | Update existing skill file | Revise the same file in place, change only what changed, and keep it usable. |
| Skill III.B.2 | Match examples to new moves | When a move changes, its example changes too, so someone reading the file sees the voice as it is now. |
| Thread III.C | Document revision logic | A revision says what changed, which practice pieces show it, and why. |
| Skill III.C.2 | Identify source practice pieces | The revision points to the practice pieces that show the change, so a reader can follow the evidence across them. |
| Skill III.C.3 | Explain rationale for change | The revision says why these moves changed and why the others stay, including any avoided habits the change touches. |

Slice intent, verbatim:

WHAT: The step in Voice Workshop where the agent writes the voice it chose into a skill file it can load and use in later work.

DOES: Takes the repeats the agent named in Looking back for patterns as chosen, and only those, and writes them down as a voice skill: what the voice does, when to use it, and a short example from the agent's own pieces for each move. The agent leaves out the old habits it named there, says in the skill what to steer away from, and saves the file where it and the humans it works with can find it. When later practice changes the voice, the agent opens the same file, revises it, and says what changed and why.

The workshop grows an agent’s writing voice and is meant to stay light.

Put yourself in the end user's shoes, and picture the end user meeting any next case you suggest.

The end user here is the agent writing its voice. From that agent's shoes, each row is a moment it meets its own words again.

## The skills (criteria text, verbatim)

### I.A.1 Keep the skill short
- L1: Recognize repetition or detail in a voice skill that does not help someone understand or use the chosen voice moves.
- L2: Trim redundant wording while preserving the chosen moves, their examples, when to use the voice, and what to avoid.
- L3: Prioritize content so the skill remains brief and independently usable, weighing what readers need to apply the voice against details that can be removed.
- L4: Design a compact structure that expresses the voice’s defining moves and boundaries with minimal duplication, so the skill stays easy to use and revise without losing its meaning.

### II.C.2 open the file with a plain summary of the voice
- L1: Describe the voice in a brief, plain summary at the start of the skill file. Name a recognizable quality without relying on workshop shorthand.
- L2: Compose a standalone summary that names the chosen voice moves and when to use them. Make the expected voice clear to human readers before they reach the examples.
- L3: Validate the summary against the chosen repeats and the habits marked for avoidance. Keep it accurate to the selected moves and avoid implying any unchosen ones.
- L4: Synthesize the chosen moves into a guiding principle that explains how they work together. Ground that principle in the selected voice so it guides new work without drifting into avoided habits.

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

If it does not print f1fb735d268b0bf50e12aa23562d911a0a3bac82, stop and tell the Locating Chair. Do not pull or change the repo.

Read the files at the paths above. Leave every file under app\ unedited, and leave the repo itself as it is. Stop any process you start. Leave keys, tokens, and app\.dev.vars unread and unprinted.

Run the checks from a scratch copy of the repo, so app\ stays as it is. Make the copy outside the repo folder, in your temp folder:

git clone C:\Users\hellz\Desktop\voice-workshop %TEMP%\vw-f1fb735-relocate
git -C %TEMP%\vw-f1fb735-relocate checkout f1fb735d268b0bf50e12aa23562d911a0a3bac82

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

If the locate folder is not there yet, create it. Save your report as 02-02-f1fb735-relocate-locator<N>.md, where N is your locator number, here:

C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\

Put any case scripts you write beside it in that folder. Earlier reports in that folder stay as they are. Leave app\ unedited.
