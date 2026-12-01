# Session: 02-02 Saving voice skill

| Field | Value |
|---|---|
| slice | Saving voice skill, Quilt slice 02-02 |
| matrix | `criteria.json`, Quilt slice run v1 15bb1e71, 27 criteria in 3 domains |
| plan | `PLAN.md` (column 3 filled as rows land) |
| builder | SCROLL |
| decider | Emily |
| locating manager | CANDY |
| status | building |

The run I build from is in `quilt-source.json` (`latest_run.slice_run_id` 15bb1e71, `latest_run.phase2_status` ready).

## Decisions

| Date | Words, and who gave them | Call |
|---|---|---|
| Nov 30, 2026 | Emily (t459): "this is your project, and this is a little bit different situation, you have special access, just consider everything co-signed if you, if you approve." | KEEP. SCROLL approves the 02-02 matrix as it stands. |
| Nov 30, 2026 | Emily (t465): "We have one. Go ahead and build." | KEEP. Build from `PLAN.md`; commit locally, no push. |
| Nov 30, 2026 | SCROLL's call on its own project, after Emily asked to drop the co-sign talk (t463) and said go ahead (t465): F1, one session-end line pointing the agent to its voice skill. | KEEP. Yes. Flag in `FLAGS.md` first, then the change in its own commit ahead of the 02-02 code. |
| Nov 30, 2026 | SCROLL's call on STRIX's 01-01 idea ("Emily's call. Bring it to 05 when that slice opens."): the agent writes its own voice skill through `/voice-skills`, and session end only points to it. | KEEP. Answered in `01-01-safe-place-to-practice/QUIRKS.md`. |

Open question from the plan (keep an unused JSON key as `[]`): still open. 02-02 keeps `[]`, as 01-03 and 02-03 do.

## Baseline

Before any 02-02 commit, at dacc9a1, Nov 30, 2026.

- On the PC (about 9:20 PM CST): typecheck clean; test:feedback 19, test:prompts 8, test:split 6, test:terms 6, test:styles 10, test:layers 8, test:stacks 14, all passing; test:lookback 31 of 32 on the first run, with "full-length pieces: the character cap keeps the lookback under lookback_cpu_ms" at 1000.6 ms against its 1000 ms cap. Two more runs for the record: 999 ms (pass) and 1024 ms (miss). Walkthrough 246 of 246. check:deploy 4 expected holds.
- On the box: the same counts, with test:lookback 32 of 32. Walkthrough 246 of 246.

The 02-01 timing check sits at its cap on the PC before any 02-02 change. I leave it as it is and record each run here (build-a-slice: record the margin, leave the check). It is 02-01's check, in a closed slice.

## Running record

All rows Nov 30, 2026. Code lives in `app/`. Built on the box, checks rerun on the PC before each commit.

| Row | What landed | Where |
|---|---|---|
| F1 flag (first) | The flag "02-02 to 01-01: F1, a voice-skill nudge at session end" in the root `FLAGS.md`, before any 01-01 code change. | `FLAGS.md` |
