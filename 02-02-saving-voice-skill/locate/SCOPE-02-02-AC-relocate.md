Repo: C:\Users\hellz\Desktop\voice-workshop
Branch: main
HEAD and commit to read: c20e387

Locate only these 5 skills from slice 02-02, Saving voice skill, domain I (Voice skill authoring):

Thread Make the skill usable:
- I.A.1 Keep the skill short
- I.A.3 Check standalone usability

Thread Record what to avoid:
- I.C.1 identify old habits to exclude
- I.C.2 list voice pitfalls to steer away from
- I.C.3 contrast chosen moves against avoided ones

Every other row in this slice is out of scope.

## Files to read

These are on this computer. Open them by these paths, relative to the repo.

- 02-02-saving-voice-skill\criteria.json
- 02-02-saving-voice-skill\PLAN.md
- 02-02-saving-voice-skill\MANIFEST.md
- 02-02-saving-voice-skill\QUIRKS.md
- app\src\voice\check.ts
- app\src\voice\content.ts
- app\src\voice\save.ts
- app\src\voice\readings.ts
- app\src\voice\render.ts
- app\src\voice\drift.ts
- app\src\voice\invites.ts
- app\src\voice\routes.ts
- app\src\voice\shorthand.ts
- app\test\voice.test.ts
- app\scripts\walkthrough.mjs

Start wherever you judge best. Read the files at c20e387.

## The skills (criteria text, verbatim)

### I.A.1 Keep the skill short
- L1 Recognize. Recognize repetition or detail in a voice skill that does not help someone understand or use the chosen voice moves.
- L2 Execute. Trim redundant wording while preserving the chosen moves, their examples, when to use the voice, and what to avoid.
- L3 Discriminate (ship line). Prioritize content so the skill remains brief and independently usable, weighing what readers need to apply the voice against details that can be removed.
- L4 Synthesize. Design a compact structure that expresses the voice’s defining moves and boundaries with minimal duplication, so the skill stays easy to use and revise without losing its meaning.

### I.A.3 Check standalone usability
- L1 Recognize. Identify whether the voice skill names when to use it, states the chosen moves with examples, and lists habits to steer away from. Note any missing or unclear element.
- L2 Execute. Apply the saved skill to a new piece without relying on the Voice Workshop session or other background context. Check whether its instructions guide the agent to use the chosen voice and avoid the named old habits.
- L3 Discriminate (ship line). Diagnose where the saved skill’s instructions are insufficient for an agent or human to apply the chosen voice in new work using only the file. Specify which missing or unclear parts need clarification for reliable standalone use.
- L4 Synthesize. Synthesize the check into a judgment of whether the skill works as a complete, shared guide: its use conditions, chosen moves, examples, and exclusions should form a coherent voice that can be carried into new work without the original session.

### I.C.1 identify old habits to exclude
- L1 Recognize. Name an old habit the agent identified in its reflection and mark it for the voice skill’s avoid guidance.
- L2 Execute. Select the old habits the agent explicitly named, recording them as habits to steer away from without adding inferred ones.
- L3 Discriminate (ship line). Interpret the effect the agent said each named habit has on its voice, and express that effect as a specific pitfall to avoid.
- L4 Synthesize. Synthesize the named habits into clear guidance for avoiding them in future work, explaining how that guidance protects the intended voice without introducing unmentioned habits.

### I.C.2 list voice pitfalls to steer away from
- L1 Recognize. List the voice pitfalls the agent has already chosen to steer away from, using clear, specific names.
- L2 Execute. Describe how each listed pitfall appears in writing, so the agent can recognize when to avoid it during new work.
- L3 Discriminate (ship line). Assess how recurring or combined pitfalls can pull the writing away from the intended voice, and turn that pattern into practical guidance for steering clear.
- L4 Synthesize. Derive a general principle behind the listed pitfalls and use it to anticipate related ways the writing could drift in future work.

### I.C.3 contrast chosen moves against avoided ones
- L1 Recognize. Distinguish each chosen voice move from an avoided old habit that could look similar, using the agent’s named choices and exclusions.
- L2 Execute. Explain the difference between each lookalike pair in the voice skill, citing observable details from the agent’s pieces to show what belongs in the chosen move and what signals the old habit.
- L3 Discriminate (ship line). Diagnose ambiguous examples from the agent’s pieces by tracing whether their observable features express a chosen move or reproduce its lookalike old habit, and clarify the boundary between them.
- L4 Synthesize. Design practical boundaries for using each chosen move without slipping into its lookalike old habit, grounding the guidance in piece evidence so the voice skill directs both what to carry forward and what to avoid.

## How to work

Stay inside the repo. Leave every file under app\ unedited. Stop any process you start. Leave keys, tokens, and app\.dev.vars unread and unprinted.

From C:\Users\hellz\Desktop\voice-workshop\app, run these checks in order:

npm run typecheck
npm run test:voice
npm run walkthrough
npm run check:deploy

After the checks, from C:\Users\hellz\Desktop\voice-workshop, restore app\package-lock.json:

git checkout -- app/package-lock.json

Several walkthrough runs in one UTC day can reach keys_per_day locally.

If a file cuts off, or a read is too long, ask the Locating Chair for the exact line range. The Locating Chair will paste back exactly those lines.

## Where to put your report

If the locate folder is not there yet, create it. Save your report here, and leave app\ unedited:

- Locator 1: C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-AC-relocate-locator1.md
- Locator 2: C:\Users\hellz\Desktop\voice-workshop\02-02-saving-voice-skill\locate\02-02-AC-relocate-locator2.md
