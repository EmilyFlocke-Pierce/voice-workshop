# Run 4 — try-out quirks → skills (TOFFEE)

Evidence from `locate/tryout-cold.md` (TAFFY, cold HTTP) and code. Builder try-outs in `SESSION.md` weigh below cold.

| Quirk | Code / behavior | Skills touched |
|-------|-----------------|----------------|
| **One diagnosis slot** | `UPDATE tries SET diagnosis = COALESCE(?, diagnosis)` — last write wins (`index.ts` ~306–307). Try-out: long `/notes` diagnosis on try 1 replaced by short `/landed` text. | **I.C.1** (compare intent to outcome over time); minor **I.A.1** if diagnosis held rough-edge rationale. |
| **Rough edges not on retry insert** | `storeTry` binds `rough_edges` from body only; parent edges not copied (`index.ts` ~224). Try-out: re-marked whale line on try 2. | **I.A.1** (preserve rough across retry). |
| **Parent observation can vanish on retry** | Feedback regenerated from retry text only (`feedbackFor` + `observe`); no “dropped observation” flag. Try-out: sentence-length line gone on try 2 (2 sentences, no thirds). | **I.C.1** (did the change fix the feature under test?); **I.B.2** (pick next step from evidence). |
| **Block diff hides small incidental edits** | `diff.ts` collapses remove/add runs. Try-out: try 2 self-read caught `and so` / `and write long` beyond change_note. | **I.C.1** when retry is the evidence (I.C.2 is builder-closed at L3). |
| **Session view without marks** | `GET /tries?session=current` returns tries + feedback, not marks (`index.ts` ~264–270). Try-out: needed separate `GET /marks`. | **III.A.1**, **III.A.2**, **III.B.2** (reread tries alongside why_back / own_lines). |
| **`/prompt` missing charset** | GET / uses `charset=utf-8` (`index.ts` ~404); prompt routes not cited in try-out as fixed. Client garbled names. | **I.A.2**, **I.B.1** (read prompt comfortably — friction, not absence). |
| **Session end omits diagnosis, rough_edges, less_familiar** | `POST /session/end` exports marks: what_tried, why_back, own_lines only (`index.ts` ~359–367). SESSION builder notes same. | **I.C.1**, **I.A.1**, **III.A.2**, **III.B.2** on take-away richness — marks still carry why_back. |