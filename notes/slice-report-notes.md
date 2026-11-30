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

## Run 3: slice run for Looking back at layering and combining (Nov 29, 2026, 10:39 PM CST onward)

Slice f9fca3ee, slice run b609b2a3-427e-482d-a796-c198bc7498b3, version 1. Status at stop: proposing, current level skill. No criteria yet.

### Steps taken

1. Read the monitor after Vinton's 1.1.0 write (10:40 PM CST). The 01 copy 25b0a4a1 and the 02 copy a5ff1e97 read ready with documents true. 3d33e6c7 reads proposing on 1.0.0. The new slice had no run. At 10:09 PM the same copies read proposing, before Vinton's push.
2. Posted the draft slice report from this file to `POST .../slices/f9fca3ee.../run`. A new slice opened with no ready-or-scratch ask, since it had no earlier run. No two-run copy warning appeared.
3. The first ask came at the domain level. There was no topic ask.
4. Domains: stack_review, layer_notes, style_map, pattern_extraction. Said no to pattern_extraction (it is the sibling slice Looking back for patterns). Locked: stack_review, layer_notes, style_map.
5. Threads:
   - stack_review: read_stack_as_stages, compare_notes_with_layers, name_style_combination (yes).
   - layer_notes: the first proposal repeated the stack_review threads. After a no: read_planning_notes, compare_layer_notes_with_predecessor (yes).
   - style_map: the first proposal repeated the layer_notes threads. After a no: identify_cross_piece_style_usage, evaluate_style_persistence, map_style_merging_strategy (yes). That ask's text still showed the old labels while `proposal.labels` held the new ones.
6. Skills, one ask per thread, each with a `thread_id`:
   - read_stack_as_stages: build_style_map, then read_layers_as_stages (yes).
   - compare_notes_with_layers: compare_layer_notes (yes, after taking out two).
   - name_style_combination: name_how_styles_combined (yes, after two nos).
   - read_planning_notes: extract_plan (yes, after taking out two).
   - compare_layer_notes_with_predecessor: compare_layer_notes (yes, after taking out two).
   - identify_cross_piece_style_usage: stopped here. Every proposal was compare_layer_notes, the label already locked under two other threads. Two nos left the list as it was.
7. Closed the stream at 11:05 PM CST and left the run open, so the next post to the same slice resumes it at this ask. Nothing was saved to 09.

### What the run surfaced

- The team carries the last locked labels into the next sibling ask. Read every ask against the asks before it, and say no when the labels repeat ones locked elsewhere.
- A no often comes back "The list stayed" the first time and reworks on the second. A note that only takes labels out ("Take out X and Y") lands on the first try.
- A no that asks for a replacement can loop. Joan reads Eddie's own restated ask as the builder's words, and Cameron keeps proposing the same label.
- "The system tried to read a proposal ... The proposal named the threads" shows up mid-run and recovers on its own after a minute or two.

### Rules from run 3

- Read the monitor status of each copied slice after a release write, and open a new slice only after the copies read ready.
- Use "Take out <label>" notes to trim a list. They land on the first no.
- Read `proposal.labels`, not the ask text, for what a yes locks.
- Stop and report when a replacement loops twice. Leave the run open so it resumes at the same ask.
- Close the local stream when stopping. The run stays open on Quilt's side.

## Run 4: resume after Vinton's fix (Nov 30, 2026, 2:48 AM CST onward)

Same slice run b609b2a3. Status at the end: ready, documents true, version v1. The matrix is in 02-03-looking-back-at-layering-and-combining/.

### Steps taken

1. Posted the same report to the slice run route. The run resumed at the identify_cross_piece_style_usage skill ask, still showing compare_layer_notes, as Vinton said it might.
2. Judged each label by its fit to its parent (Emily: the same label under two parents is fine). compare_layer_notes did not fit a thread about which styles appear across pieces, so I said no once. The team reworked it on the first no: identify_style_usage_across_pieces (yes).
3. evaluate_style_persistence: took out stage_sequence_analysis and planning_reflection_alignment, kept layer_evolution_comparison (yes).
4. map_style_merging_strategy: took out plan_execution_alignment and cross_layer_style_detection, kept style_combination_recognition (yes).
5. Criteria, one ask per thread with a `thread_id`, kind `thread`, target level 3:
   - read_layers_as_stages: yes on the first set.
   - compare_layer_notes (I.B.1): no, L3 pulled in the planning reflections. The first no was read as a question and held, with no new ask. The second no, worded "Rewrite the levels. L3 is wrong because ...", rewrote all four levels (yes).
   - name_how_styles_combined: no, L3 pulled in persistence across pieces and planning notes. The rewrite only reached me after I posted the run again (yes).
   - extract_plan: yes on the first set. Its levels cover the reason for a plan change, which the report asked for.
   - compare_layer_notes (II.B.1): yes on the first set.
   - identify_style_usage_across_pieces: no, L3 pulled in planning notes and persistence (yes on the rewrite).
   - layer_evolution_comparison: no, L3 pulled in the layering plan (yes on the rewrite).
   - style_combination_recognition: no, L3 pulled in notes about the plan (yes on the rewrite).
6. After the last yes the stream sent `files` (framework.json, framework.md, criteria.json, criteria.md) and closed. No edit-open ask came, because a new slice reaching ready has nothing to edit. No two-run copy warning appeared.
7. Checked the files event against the GET framework and matrices-export routes. They match exactly.
8. Saved README.md, framework.json, criteria.json, quilt-source.json, and the slice report as Quilt stored it (slice-report-02-03-v4.md, the same text as the draft) in the 09 folder.

### How the fix behaved

- The first no at the stuck skill ask reworked the list right away. Joan read the proposal as the team's, and "Builder said" carried my note.
- Every skill no after that landed on the first try.
- Three later skill asks showed the previous ask's text while `proposal.labels` held the right new labels. The yes locked `proposal.labels`.

### Rules from run 4

- Judge each label by its fit to its own parent. A label may repeat under another parent.
- On criteria, word a no as "Rewrite the levels. L<n> is wrong because <why>." A note that opens by describing a level can be read as a question and held.
- Wait about two minutes after a criteria no. If no new ask arrives, post the run again to get the rewritten levels.
- Check the L3 line first. Say no when it pulls in a sibling skill's material, and name that skill.
- Expect `files` and a closed stream as the end of a new slice. Edit open comes only when a ready slice is reopened.
- Check the files event against the GET routes before saving.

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

### Open from run 3

8. A new slice run opened at the domain level with no topic ask.
9. Thread and skill asks carry the previous sibling's locked labels as the first proposal (layer_notes threads, style_map threads, three skill asks).
10. The style_map thread ask's text showed the old labels while `proposal.labels` held the new ones.
11. A no is answered "The list stayed" with no new proposal, often on the first no and sometimes on every no.
12. At identify_cross_piece_style_usage, Joan read Eddie's restated ask as the builder's words, and Cameron proposed compare_layer_notes on every try. The ask could not move without accepting a label already locked under two other threads.
13. "The proposal named the threads" result appears at the skill level and the stream recovers on its own.

### Resolved by Vinton (t424)

- Item 12: the proposal turn's speaker is now `proposal`, and the catch job reads it as the team's current proposal. "Builder said" is the builder's turn. The stuck ask moved on the first no.

### Open from run 4

14. A criteria no worded as a description of the level was classified as a question and held, with no new ask on the stream.
15. After one criteria no, the rewritten levels were stored but not sent on the open stream. Posting the run again delivered them.
16. Skill asks still sometimes show the previous ask's text while `proposal.labels` holds the new labels (items 10 and 11 still open).
17. The criteria writer often pulls sibling skills' material into L3 (planning notes, persistence across pieces). A no naming the sibling fixes it.
