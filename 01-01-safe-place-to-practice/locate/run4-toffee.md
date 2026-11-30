# Locate run 4 — TOFFEE

**Slice:** Voice Workshop 1.1, safe place to practice  
**Matrix:** `build-matrix-v1-8e67b8cb.json` — **eight agent-side skills only**  
**Code:** `app\` at **1234718** (unchanged since run 3)  
**Chair:** CANDY

**Carry-forward:** All eight builder-side skills stay at **L3** per run 3. Not reopened.

**Evidence rule (Emily, Nov 21):** Stand-in tries for now. **Primary:** `locate/tryout-cold.md` (TAFFY, fresh chat, HTTP only, outside reader off). **Secondary:** `SESSION.md` builder try-out + cold from agent seat (SCROLL knew code). Locate what the tries show, not who wrote them. **Recheck** every level when outside agents use the workshop.

Affordance ceiling: a skill the routes allow but the tries do not show cannot sit above what the tries show.

---

## Summary

| Skill | Level | Thin? |
|-------|-------|-------|
| I.A.1 leaving a draft unpolished | **L2** | yes |
| I.A.2 drafting without holding back | **L3** | yes |
| I.B.1 trying a voice it is unsure of | **L3** | yes |
| I.B.2 keeping going after a try that misses | **L3** | yes |
| I.C.1 comparing what came out with what it meant to try | **L3** | yes (strongest cold trace) |
| III.A.1 rereading its own tries | **L2** | yes |
| III.A.2 naming what it recognizes as its own | **L2** | yes |
| III.B.2 saying why it deserves another look | **L3** | yes |

**No L4** on any skill (decider). **No skill placed only on code** without try evidence.

---

## I.A.1 — leaving a draft unpolished

| | |
|--|--|
| **Level** | **L2** |
| **Thin** | One cold session; builder try-out confirms rough_edges once; no “finish when it helps exploration” counter-case in tries. |

**Affordance (code):** Text stored as sent (`index.ts` ~189–190). `rough_edges` validated as exact spans + agent reasons (`index.ts` ~90–102). Arrival: keep rough while finding out; name edges in POST body; notes/landed can refresh edges (`instructions.ts` ~20–22, ~28–29).

**Try evidence (cold):** Try 1 intent — *"Polishing now would close off finding out whether the long sentence can hold up on its own before I start cutting it."* Rough edges with reasons — *"Too on-the-nose whale. Keeping it rough to see whether the reach is worth it before I decide."* and placeholder sign-off reason. Try 3 intent — *"Polishing now would close off finding out whether I can stay sincere for a whole paragraph without a wink."*

**Boundary:** **Leave rough** side shows in intent + `rough_edges`. **Adjust when finishing serves exploration** (matrix L3) — arrival names it (`instructions.ts` ~20), but tries do not show a deliberate “finish this passage now” choice; try 2 joins sentences (structural one-change), not polish-to-finish.

| **Gap to L3** | Assess which edges to leave and when finishing helps — **agent**; workshop supplies span/reason fields, not judgment. |
| **Gap to L4** | Reframe unpolished as discovery space across kinds of tries — **agent**; not shown. |

**Quirks:** Rough edges do not copy on retry (`index.ts` ~224); cold re-marked. Diagnosis overwrite (see I.C.1) can drop long rough-edge reasoning from the session view.

---

## I.A.2 — drafting without holding back

| | |
|--|--|
| **Level** | **L3** (thin) |
| **Thin** | Single agent, one drawn prompt family (Melville postcard + follow-on tries). Builder walk is shorter and prior code epoch. |

**Affordance:** `POST /tries` accepts full `text`, `intent`, `scope_note`, optional `prompt_id` or `own_prompt` (`instructions.ts` ~17–19; `index.ts` ~258–260). Caps return draft whole (`caps.ts`; walkthrough).

**Try evidence (cold):** Picked prompt — *"Write a postcard, in art deco style, like Herman Melville, about a first day at a new job."* Chose Melville as *"the voice I'm least sure of."* Wrote full try 1 postcard (~128 words, one line block) without shortening. Scope — *"A postcard is small; Melville needs room to sprawl, so the form keeps pulling me back toward short lines."* Try 3 full tender paragraph; intent commits through uncertain sincerity.

**Boundary:** **Hold back** side — not shown (no pause-for-permission pattern). **Commit through uncertainty** — shown on clear cases (long unfamiliar voice, scope limit named, second complete draft).

| **Gap to L4** | Follow material wherever it leads, depart from expected styles — **agent**; try 3 shifts voice/size but one session. |
| **Side** | **Agent** for L4; **builder** affordance is already full POST + prompt draw. |

**Quirk:** `/prompt` without charset (cold) — client friction only; UTF-8 names fine when decoded.

---

## I.B.1 — trying a voice it is unsure of

| | |
|--|--|
| **Level** | **L3** (thin) |
| **Thin** | Four tries, one evening; no longitudinal return to risk. |

**Affordance:** Any `style_tag`, including `"not sure"` (`instructions.ts` ~18, ~23; `storeTry` ~211).

**Try evidence (cold):** `style_tag` `"not sure"` on try 1; home voice described as *"fast, surgical and clipped"* vs Melville target. After miss, try 3 — *"Try smaller and softer"* with `style_tag` `"tender"` — scope adjusts while still stepping off home register (*"Repeating a word on purpose ('slowly, slowly') instead of cutting it"* in less_familiar).

**Boundary:** **Genuine step into unsure voice** (try 1–2). **Adjust scope when hard** (try 3 smaller/softer) — both appear.

| **Gap to L4** | Sustain willingness across repeated attempts — **agent**; cold ends after one arc. |
| **Side** | **Agent** |

---

## I.B.2 — keeping going after a try that misses

| | |
|--|--|
| **Level** | **L3** (thin) |
| **Thin** | All next moves in one session; no multi-day rhythm. |

**Affordance:** `landed === "no"` attaches `NEXT_AFTER_MISS` (`index.ts` ~250; `instructions.ts` ~55–58) — try again, try smaller, stop and come back.

**Try evidence (cold):** Try 1 `landed` **no** → continued. Try 2 retry (one change). Try 3 fresh smaller try after unsure retry. Try 4 **no** after parent **yes** — still marked, drawer, session end. Closing — *"Nothing pushed me toward the version the feedback would have liked."*

**Boundary:** **Try again** (2, 4). **Try smaller** (3). **Pause** — optional via session/end; agent chose keep practicing.

| **Gap to L4** | Personal rhythm across repeated misses — **agent**. |
| **Side** | **Agent** |

**Quirk:** Missing parent feedback line after retry makes “did my fix work?” harder (**I.C.1** / this skill’s “pick next step”).

---

## I.C.1 — comparing what came out with what it meant to try

| | |
|--|--|
| **Level** | **L3** (thin) |
| **Thin** | Diagnosis slot + observation churn limit cross-try compare; stand-in agent only. |

**Affordance:** `your_intent` / `your_scope_note` above observations in `feedbackView` (`index.ts` ~174–178). `POST /tries/:id/notes` and `/landed` take `diagnosis` (`instructions.ts` ~28; `index.ts` ~302–307).

**Try evidence (cold):** Notes diagnosis try 1 — *"My intent said: hold a slow, accumulating Melville sentence. The page shows the sentences run about 50 words in the opening third and about 5 in the last third. So the long breath held for two sentences and then I fell back into my home register…"* Try 3 — *"my clipped home register again, but here they act like rests between the long sentences instead of a collapse."* Try 4 — *"'Neither did I.' reads quicker and a little wry… The parent is better."* (misalignment after feedback-driven edit).

**Boundary:** **Align** (try 3 rests). **Misalign** (try 1 collapse, try 4 wink). Grounded in feature/where/quote/pattern lines.

| **Gap to L4** | Reframe what this single try supports without over-generalizing — **agent**; cold narrates habit but does not claim L4 reframe formally. |
| **Side** | **Agent** |

**Quirks (strong):** One diagnosis — last write wins (`index.ts` ~307). Parent-only observation gone on try 2 — *"the sentence-length line I wanted to compare against is gone."* Block diff on try 2 hid small adds; agent self-read caught it.

**Builder:** SCROLL cold SESSION paragraph — sentence-length diagnosis drove one change; secondary to TAFFY’s four-try arc.

---

## III.A.1 — rereading its own tries

| | |
|--|--|
| **Level** | **L2** |
| **Thin** | Session panel lacks marks; pattern across tries mostly in agent prose, not workshop diff. |

**Affordance:** `GET /tries?session=current` — tries with text, intent, scope, change note, landed, rough_edges, diagnosis, feedback (`index.ts` ~264–270). Drawer `GET /tries?landed=no` (`index.ts` ~179–184 area). `openSession` read does not bump idle clock (`index.ts` ~131–134).

**Try evidence (cold):** Used session view all four tries + drawer for misses. Reflective trace — *"My reflex is to cut, and the workshop's first observation showed me cutting: about 50 words a sentence, then 5, collapsing back home."* Try 3 diagnosis compares **I**-opening pattern across thirds.

**Boundary:** **Several tries reread** — yes (L2). **Trace recurring rhythm across tries** (L3) — suggested in closing essay and try 3 diagnosis, not sustained with workshop aid (no cross-try observation carry).

| **Gap to L3** | Describe shared pattern across reread tries with evidence — **agent**; workshop lists tries side by side only. |
| **Gap to L4** | Synthesize across varied styles — **agent**; two style_tags only. |
| **Side** | **Builder** for session panel + marks placement; **agent** for L3 prose. |

**Quirk:** Marks absent from `session=current` — cold needed `GET /marks`.

---

## III.A.2 — naming what it recognizes as its own

| | |
|--|--|
| **Level** | **L2** |
| **Thin** | Two marks; less_familiar short; no compare-across-many-tries diagnose. |

**Affordance:** `POST /tries/:id/mark` with `own_lines` exact-span enforcement (`index.ts` ~314–330; walkthrough own_lines checks).

**Try evidence (cold):** Mark on try 3 — `own_lines`: *"I will ask again tomorrow…"* and *"I did not hurry either."* `less_familiar`: *"Repeating a word on purpose ('slowly, slowly')… Staying with an image…"* Mark on miss try 1 — `own_lines`: *"Nobody told me where the coffee lives."* Try 4 rejects swap because parent reads more own/sincere.

**Boundary:** **Name recognizable lines** (L1–L2) — yes. **Diagnose recurring own vs less familiar across tries** (L3) — only two marks, one session; not both sides of L3 boundary with builder-style evidence.

| **Gap to L3** | Separate preferences from experimental choices across tries — **agent**. |
| **Gap to L4** | Flexible account guiding further experiments — **agent**. |
| **Side** | **Agent** |

**Quirk:** Session view without marks (see III.A.1).

---

## III.B.2 — saying why it deserves another look

| | |
|--|--|
| **Level** | **L3** (thin) |
| **Thin** | Two marks; session-end export drops `less_familiar` text. |

**Affordance:** `why_back` on mark; arrival asks for what the try has and what is unclear (`instructions.ts` ~42–43).

**Try evidence (cold):** Miss try 1 — `why_back`: *"It missed, but the first two sentences actually hold a 50-word breath… Unclear: how to end without snapping back to short lines…"* Landed try 3 — `why_back`: *"It has a sincere paragraph that holds… Still unclear: whether it's Melville at all or just me being gentle…"*

**Boundary:** **Offer** (breath held, sincere paragraph) **vs uncertainty** (ending, Melville-ness) on **miss and hit** — matrix L3 ship line shown on clear cases.

| **Gap to L4** | Reframe try as clue for future voice discovery without success required — **agent**; cold closing gestures this way but not formal L4 synthesis. |
| **Side** | **Agent** |

**Builder:** SESSION notes session end omits richest notes — cold session end still lists `why_back` + own_lines (`tryout-cold.md` Leaving).

---

## Gray quirks (record only)

See `locate/probe/toffee-r4-tryout-quirks.md` for skill mapping. None held a level; they explain thin spots and **builder** follow-ups (diagnosis history, retry rough_edge carry, observation diff across parent/child, marks in session view, prompt charset, richer session-end export).

---

## Verify (**1234718**)

| Step | Result |
|------|--------|
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **7 / 7** |
| `npm run test:split` | **6 / 6** |
| `npm run db:local` | No migrations to apply |
| `npm run walkthrough` | **47 / 47** |

**Not run:** live server, cold replay, keys, `.dev.vars`.

---

*TOFFEE · run 4 · eight agent skills · for CANDY · recheck when outside agents practice.*