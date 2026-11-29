# Slice report notes

Process notes for adding a slice to a Quilt project and writing its slice report. These feed a future skill. Each rule is written as a move to make.

## Run 1: new slice for Review and voice skill (Nov 29, 2026, 5:08 PM CST onward)

Goal from Emily (t409u, t410u): add a slice under the section Review and voice skill as the review partner for 03 Layering and combining, get a new project version, then run the slice with its report.

Outcome: stopped before any change. The live add-section ask adds a new section. It has no move that adds a slice under a section that already exists. Quilt is unchanged: cut version 1, release 1.0.0, 3 sections, 8 slices.

### Steps taken

1. Read the repo's Quilt record. The root `quilt-source.json` holds the session id (1925caee), project id (ac746528), base URL, routes, and each slice folder with its slice run id and report file. Slice folders 01 to 08 exist, so a new slice takes folder 09.
2. Found the key. `QUILT_API_KEY` is set on the box. Every call sends it as `Authorization: Bearer`. The key never goes into a file, a log, or the chat.
3. Read the project's shape with `GET /api/core/sessions/{id}/cut`. It lists sections, slices with their section, and `cuts` with `cut_version` and `release`. This is the version to report before and after.
4. Read the history with `GET /api/phase2/api/phase2-monitor?session_id={id}`. The `posts` list shows every past ask and answer. The project run was posted once (Nov 17) and has had no add-section answers since.
5. Read the Quilt phase2 source snapshot on the box (`/workspace/qg/GO/phase2/edge`, files dated Nov 24). In it, a sliced project post asks add-section. `add` with a name copies the project to a minor release (1.0.0 to 1.1.0) and appends a new section with that name, then proposes slices for the new section. A finished slice edit copies the project as a patch release.
6. Probed the live answer route with an empty body. It answered 400 and listed the live answer words: yes, no, resend, back, edit, scratch, done, add, rename, cut, stay, topic, domain, thread, skill. The live server is newer than the snapshot and needed no `X-Session-Secret`.
7. Posted the project report (`project-report-voice-workshop.md`, unchanged) to `POST /api/phase2/sessions/{id}/project`. The stream sent one ask: kind `add-section`, labels add, rename, cut, stay, and an empty `text`.
8. Answered `{"answer":"stay"}`, because add would make a new section, and Emily ruled the slice goes inside Review and voice skill. The stream closed with "The sections and slices are recorded." The cut afterward still shows version 1, release 1.0.0.

### What to bring to Emily or the Quilt team

- Ask the Quilt team which move adds one slice inside an existing section and bumps the version. Candidates on the live ask are `cut` and `rename`, and neither is documented in the answer words skill.
- If the only path is a new section, Emily decides whether that is acceptable, and what the section is called. A new section would sit fourth, after Human teamwork and trust.

### Rules so far

- Read `GET .../cut` first and write down `cut_version` and `release`. That is the before.
- Read the monitor `posts` to learn how this project was built before posting anything.
- Probe answer words with an empty body. The 400 lists the words the live server takes, and nothing is recorded.
- Read each ask's `kind` and `proposal.labels`, then match them to the answer words skill before answering.
- Answer `stay` to close a project stream with no change when the ask offers no move that fits the decider's ruling.
- Check `GET .../cut` after every project answer to confirm what changed.
- Keep the key in the environment and send it only in the header.

### Draft slice report (not posted)

Written in the project's report shape so it is ready once the add path is clear. Emily reviews it before it goes to Quilt.

```
NAME: Looking back at layering and combining
WHAT: The step in Voice Workshop where the agent looks back over its own layered pieces to see how it combined styles.
DOES: Has the agent read each layered piece as one piece built in stages: each layer is a stage, and each rework of a layer is a newer version of that stage. The agent reads the notes it wrote while planning the layering (the order, how many styles, the foundation, the aim, and why it changed the plan) with its other reflections, and reads each layer's notes against the layer they build on.
FOR: An agent practicing in Voice Workshop that has layered styles in several pieces.
WHY: Layering is where the agent chooses how styles meet, and those choices show across the stack and the plan more than in any one layer. Looking back at the stack lets the agent see how it combines styles and carry that into the voice it saves.
BODY:
This is the art student laying out the stages of one painting side by side, the underpainting, each glaze, and the sketchbook page where they planned the order, and seeing how they built it. Writing the layers belongs to Layering and combining. Reading across single pieces for patterns belongs to Looking back for patterns. Writing what the agent found into a saved skill belongs to Saving voice skill. This slice stops at reading the layered pieces as stacks and naming how the agent combined styles, with the pieces and notes that show it.
```

### Report writing notes

- Start from the slice's partner. A review slice names the workshop slice it reads back over, in WHAT and in BODY.
- Put the seed intent's concrete parts in DOES, in the decider's words where they fit.
- End BODY with where neighboring slices start and where this slice stops.

## Run 2: add with Vinton's note (Nov 29, 2026, 5:53 PM CST onward)

Vinton (Quilt team) answered through Emily (t412u).

### Steps taken

1. Read `GET .../cut` before posting: cut version 1, release 1.0.0, 8 slices.
2. Posted the same project report to `POST .../project`. The stream sent the add-section ask with labels add, rename, cut, stay and an empty `text`.
3. Answered `{"answer":"add","note":"add slice Looking back at layering and combining on Review and voice skill"}`. Quilt recorded it, and the stream closed with "The sections and slices are recorded." No slice-name ask came.
4. Read the cut again. It now lists two cuts: version 1 (1.0.0) and version 2 (1.1.0, id 881d400b). Version 2 has 9 slices: copies of 01 to 08 under new slice ids, plus Looking back at layering and combining (slice f9fca3ee) under Review and voice skill. Version 1 stays intact with its original ids.
5. Compared each copied slice's criteria export with its source run, leaving ids and timestamps out of the compare.
   - 02 to 08 match their recorded versions word for word.
   - 01 does not. Its copy in 1.1.0 matches 01 run v3 (3d33e6c7, status proposing), not the ready v2 (3a066cd9) the repo stores as primary. Three skills carry different L1 to L4 text.
   - 01 and 02 copies carry status proposing, because their latest runs were proposing. 02's criteria text still matches its ready v1.
6. Stopped before running the new slice, because the brief said to stop if the add did anything beyond adding the slice. Nothing was saved to 09 yet.

### Rules from run 2

- Compare every copied slice's criteria export with the version the repo records as primary, right after any project release step.
- Expect the release copy to take each slice's latest run, ready or not. Finish or close proposing runs before a release step when the copy should carry ready versions.
- Expect new slice ids in the new cut. Record both the old and new ids in quilt-source.json when saving.
- Expect no slice-name ask after add with a slice note. Go straight to the cut check.

## For the Quilt feedback file (numbered)

The repo has no Quilt feedback file yet, so these are held here.

1. The live add-section ask offers add, rename, cut, and stay. The answer words skill lists only add and stay for this ask.
2. The live answer route takes rename, cut, topic, domain, thread, and skill, which the answer words skill does not describe.
3. The add-section ask arrived with an empty `text`, so Eddie said nothing about what each label does.
4. The phase2 routes accepted the bearer key with no `X-Session-Secret`. The running-a-slice draft says phase2 calls need it.
5. There is no documented move to add one slice inside an existing section and get a new project version.

### Resolved by Vinton (t412u)

- Item 1 and 5: `add` with the one-line note `add slice <name> on <section>` adds a slice under an existing section and steps the release one minor version (1.0.0 to 1.1.0). `cut` is a different edit: it needs `section_id`, Julie and Rupert name a new slice list for that one section, and the list replaces the slices already there. `stay` records the project as it is.
- Item 2: the answer route accepts yes, no, resend, back, edit, scratch, done, add, rename, cut, stay, topic, domain, thread, and skill.
- Item 3: the add-section ask is stored with an empty `text`. Its choices are in `proposal.labels`: add, rename, cut, stay.
- Item 4: the session owner may omit `X-Session-Secret` when the user on the key is the user on the session and the organization matches. Any other caller sends the secret.

### Open from run 2

6. The 1.1.0 copy of slice 01 took run v3 (proposing) instead of the ready v2, and the copies of 01 and 02 carry status proposing. The release copy takes each slice's latest run rather than its last ready run.
7. No slice-name ask followed add with a slice note, though the answer words skill lists one.
