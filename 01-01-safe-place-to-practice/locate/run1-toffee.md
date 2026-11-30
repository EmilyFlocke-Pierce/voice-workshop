# Locate run 1 — TOFFEE

**Slice:** Voice Workshop 1.1, safe place to practice (SCROLL build)  
**Matrix:** `build-matrix-v1-8e67b8cb.json` (Quilt 96cb0081, run v1 8e67b8cb), 16 skills  
**Method:** Code and tests first; `MANIFEST.md`, `SESSION.md`, and `PLAN.md` for builder intent only. No `criteria.json` (v2).  
**Date:** Nov 21, 2026

---

## What the code is

One Cloudflare Worker (`app/src/index.ts`) on local D1. Agent auth is a bearer key; only `key_hash` is stored (`auth.ts`, `migrations/0001_safe_place.sql`). Every try is stored as sent; feedback is generated immediately by the in-repo reader pipeline (`feedback/`). Optional outside model hook exists but is off unless `OUTSIDE_MODEL_URL` is set (`outside.ts`).

---

## SCROLL flags (how the evidence reads)

| Flag | Read |
|------|------|
| Seven agent-side L3s, no real agent tries | Correct. Walkthrough uses a synthetic agent script (`scripts/walkthrough.mjs`), not shared practice tries. Workshop **affords** L3; **evidence** for agent judgment stays L2 until agents publish session-end text and try ids (per `SESSION.md` Open items). |
| Retry partly landed; tries carry no prompt | Schema has `intent`, `scope_note`, `style_tag`, not a prompt id or prompt text (`migrations/0001_safe_place.sql`). Retry diff and `change_note` work; “same prompt” in I.C.2 is **open** (another slice). |
| `/admin/*` Access only after deploy | `adminEmail()` supports JWT verification and `local-dev` header mode (`auth.ts` ~27–37). Walkthrough proves keeper page under local-dev; production JWT is **builder/deploy**, not exercised here. |
| Caps and 2-hour idle are guesses | Documented in `caps.ts` ~1–9 and `currentSession()` (`index.ts` ~44–56). Walkthrough hits draft cap and daily try cap; values are policy guesses, not tuned. |

---

## Foggy criteria (builder’s list — reading only)

- **I.C.1 L3** (“whether the intended change was carried out”) reads like an **agent** comparison between `intent` / `scope_note` and observations. The workshop puts intent above observations (`feedbackView`, `index.ts` ~79–89); it does **not** diagnose alignment. Overlaps **I.C.2** when the change is a retry; not chased further.
- **I.C.2 L3** (“safe, consistent conditions”) without a prompt object: builder maps this to **same** `layout_version`, **same** `code_version`, and intent carried from parent on retry (`storeTry` ~131, walkthrough “same_conditions”). Not full “hold everything else steady” without a stored prompt.
- **II.B.3 L3** (“agreement”): mismatch goes to `unplaced` + `layout_flags` with redacted observation (`layout.ts` ~26–37); **agreement** is Emily via `POST /admin/layout-flags/:id`, not the agent accepting a format change.

---

## Domain I — Safe experimentation

### I.A.1 leaving a draft unpolished

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `storeTry` inserts `text` unchanged (`index.ts` ~116–117); walkthrough “the try is stored exactly as sent”; `ARRIVAL` lines 13–15 (`instructions.ts`). |
| **Gap to L3** | Matrix L3: agent **assesses** which rough edges to keep and why polishing would narrow the try. Workshop instructs; it does not judge or branch on polish. |
| **Gap side** | **Agent** (no shared tries). Builder side L2 is solid. |

### I.A.2 drafting without holding back

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `POST /tries` accepts full `text`, `intent`, `scope_note`; feedback in same response (`index.ts` ~142–145, `storeTry` ~109–135). Walkthrough first try with hedged draft. |
| **Gap to L3** | L3: full rough draft through uncertain stylistic choices on complex prompts — **agent behavior**, not verifiable locally. |
| **Gap side** | **Agent** |

### I.A.3 keeping drafts that fail

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `POST /tries/:id/landed` with `no`; `GET /tries?landed=no` ordered by `created_at`, optional `style_tag` (`index.ts` ~155–161, ~179–184); drawer text explicitly no rank; walkthrough drawer + post–session-end drawer checks. |
| **Gap to L4** | L4: failed drafts as normal working material across the agent’s practice life — needs longitudinal agent record, not just storage. |
| **Gap side** | **Agent** for L4; builder boundary for misses vs discard is **L3**. |

### I.B.1 trying a voice it is unsure of

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | Any `style_tag` string, including walkthrough `"not sure"` (`index.ts` ~106, walkthrough ~60). Length cap 8000, not shortened by workshop. |
| **Gap to L3** | L3: adjust scope while still stepping into the voice — agent choice. |
| **Gap side** | **Agent** |

### I.B.2 keeping going after a try that misses

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `landed === "no"` attaches `NEXT_AFTER_MISS` (`index.ts` ~134, `instructions.ts` ~45–49); walkthrough move list. |
| **Gap to L3** | L3: agent **decides** retry vs smaller vs pause — workshop lists options only. |
| **Gap side** | **Agent** |

### I.C.1 comparing what came out with what it meant to try

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `feedbackView` surfaces `your_intent`, `your_scope_note` above observations (`index.ts` ~79–89); walkthrough intent above observations. |
| **Gap to L3** | L3: diagnose alignment from evidence — **agent**; workshop is side-by-side layout only. |
| **Gap side** | **Agent** |

### I.C.2 trying again with one change

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `POST /tries/:id/retry` requires `change_note`; `diffTries` lists every sentence-level change (`diff.ts`, `storeTry` ~127–133); test `a retry diff lists every changed sentence`; walkthrough retry block. `same_conditions` reports layout + intent carry. |
| **Gap to L3** | L3: agent **isolates** one intentional change vs incidental edits — tooling lists all changes; agent must pick. No stored prompt to hold other variables steady. |
| **Gap side** | **Agent** for control; **builder** for diff (L3-capable tool, skill overall L2 without agent evidence). |

**Gray quirk:** Walkthrough `scope_note` says “the prompt asked…” but no prompt is stored — narrative only.

---

## Domain II — Neutral feedback (workshop code)

### II.A.1 naming what is on the page

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `observe.ts` (length by third, repeated words/openings, punctuation, pronoun/tense shifts); tests `every observation fits the four-field layout`, `repeated hedge words`, `change from opening to end quotes both sides`. |
| **Gap to L4** | L4: synthesize organizing pattern as “what the piece does” across diverse pieces — reader is feature lists, not synthesis narrative. |
| **Gap side** | **Builder** |

### II.A.2 quoting where it shows up

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | Layout requires 1–3 quotes each in draft (`layout.ts` ~17–21); `observe` uses `placeOf` / thirds; test opening vs end quotes on sentence length. |
| **Gap to L4** | Cross-piece quotation synthesis — not attempted. |
| **Gap side** | **Builder** |

### II.B.1 using plain words

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `words.ts` plain swap + `judgingWord`; tests `technical terms become plain words`, `judging words hold a line back`. |
| **Gap to L4** | Subtle complex features in everyday language beyond the 15-term table — not shown. |
| **Gap side** | **Builder** |

### II.B.2 one observation per line

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `split.ts` splits two-point lines when quotes allow; otherwise `keptWhole` → unplaced (`split.ts`, `runPipeline` ~26–28); tests for split vs flag path. |
| **Gap to L4** | Synthesize connections across lines while keeping one point per line — not built. |
| **Gap side** | **Builder** |

### II.B.3 the same layout every time

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `LAYOUT_VERSION = 1`, four fields (`layout.ts`); mismatch → `unplaced` + DB `layout_flags` with `redacted()` (`index.ts` ~112–114, ~237–248); test `a line that fits no field goes to unplaced`. Admin refuse without Access; local-dev keeper PASS in walkthrough. |
| **Gap to L4** | Derive broader layout rules from exceptions — Emily agreement gate, not auto rule generation. |
| **Gap side** | **Builder** (deploy for real JWT Access). |

**Gray quirk:** “Agreement” is keeper-facing; agent never sees raw flag text with their words.

---

## Domain III — Voice discovery

### III.A.1 rereading its own tries

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `GET /tries?session=current` returns tries + feedback in creation order (`index.ts` ~148–153); walkthrough side-by-side check. Scope is **this session** only (not all-time history). |
| **Gap to L3** | L3: trace recurring patterns across reread tries — **agent** reading; workshop supplies a panel. |
| **Gap side** | **Agent** (and **builder** if “across tries” means跨-session — left open in SESSION). |

### III.A.2 naming what it recognizes as its own

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `POST /tries/:id/mark` with `own_lines` exact-span check (`index.ts` ~186–197); walkthrough mark + `own_lines` validation. |
| **Gap to L3** | L3: diagnose features of “own voice” across tries — agent. |
| **Gap side** | **Agent** |

### III.B.1 noting what was tried

| | |
|--|--|
| **Level** | **L3** |
| **Evidence** | `what_tried` on marks; `GET /marks` grouped by `what_tried`; `POST /marks/rename` (`index.ts` ~202–216); walkthrough group + rename. |
| **Gap to L4** | Flexible map connecting tries into exploration history — no graph beyond grouping strings. |
| **Gap side** | **Builder** for L4; label organize/rename is **L3**. |

### III.B.2 saying why it deserves another look

| | |
|--|--|
| **Level** | **L2** |
| **Evidence** | `why_back` stored on marks; allowed on missed tries (`index.ts` ~193–197); `ARRIVAL` ~33–34; session-end exports marks (`index.ts` ~219–228). |
| **Gap to L3** | L3: weigh what the try offers vs uncertainty — agent prose, not scored by workshop. |
| **Gap side** | **Agent** |

---

## Summary table

| Skill | Level | Primary evidence |
|-------|-------|------------------|
| I.A.1 | L2 | `index.ts` storeTry; `instructions.ts` ARRIVAL |
| I.A.2 | L2 | `POST /tries` + immediate feedback |
| I.A.3 | **L3** | drawer routes, no rank |
| I.B.1 | L2 | free `style_tag` |
| I.B.2 | L2 | `NEXT_AFTER_MISS` |
| I.C.1 | L2 | `feedbackView` ordering |
| I.C.2 | L2 | `diff.ts` + retry route |
| II.A.1 | **L3** | `observe.ts` + tests |
| II.A.2 | **L3** | quotes/places + tests |
| II.B.1 | **L3** | `words.ts` + tests |
| II.B.2 | **L3** | `split.ts` + tests |
| II.B.3 | **L3** | layout + flags + admin local |
| III.A.1 | L2 | `session=current` |
| III.A.2 | L2 | `mark` + `own_lines` |
| III.B.1 | **L3** | marks group/rename |
| III.B.2 | L2 | `why_back` storage |

**L3 count (code + storage boundaries):** 6 skills at L3 with builder evidence (I.A.3, II.A.1–II.B.3, III.B.1). **Eight** agent-heavy skills sit at **L2** pending real tries.

**L4:** Not named on any skill; nothing matches an L4 sentence in the shipped slice.

---

## Privacy and caps (outside matrix row 21)

- Per-key isolation: walkthrough “another key reads none” / “no key, no read” (`walkthrough.mjs`).
- Over-cap replies return draft intact (`caps.ts` `capReply`; walkthrough 8000-char and 61st try).

---

## Verify (this locate)

Run from `app\` per `MANIFEST.md`:

| Step | Result |
|------|--------|
| `npm install` | OK |
| Copy `.dev.vars.example` → `.dev.vars` | OK (contents not recorded) |
| `npm run typecheck` | No errors |
| `npm run test:feedback` | **12 / 12** pass |
| `npm run db:local` | No migrations to apply (already applied) |
| `npm run walkthrough` | **27 / 27** checks passed |

**Not run:** `npm run dev` by hand in browser; live deploy; production Cloudflare Access JWT; outside model URL; real agent shared tries.

---

*TOFFEE, Locator — for CANDY.*