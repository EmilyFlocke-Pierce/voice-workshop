# Locate run 2 — TOFFEE (relocate)

**Slice:** Voice Workshop 1.1, safe place to practice (SCROLL)  
**Matrix:** `build-matrix-v1-8e67b8cb.json` only  
**Code:** `app\` at **40d882f** (run 1 **724085d**; replaces prior run 2 record at **5e5bb33**)  
**Chair:** CANDY · **Prior:** `locate/LOCATE.md`, `locate/run1-toffee.md`, superseded `locate/run2-toffee.md` @ 5e5bb33

**Carry-forward:** All skills not named here keep the run 2 @ 5e5bb33 locate — **8 at L3**, **8 waiting** on agent tries, no L4. Not reopened.

**Commits since run 1 (relevant):** `5e5bb33` lifts (full diff, split, quirks); `557ac62` prompt addendum (`prompts.ts`, `migrations/0003_prompts.sql`, retry prompt carry + 400); `40d882f` SESSION only.

---

## I.C.2 — trying again with one change

| | |
|--|--|
| **Relocate** | **Holds L3** (lift from run 1 **L2** unchanged; builder boundary **strengthened** by prompt carry) |
| **Level** | **L3** |
| **Evidence** | Full draft compare: trim matching prefix/suffix, LCS middle, `by_position` when middle &gt; 1M cells (`src/feedback/diff.ts` ~24–96). Removals then additions at one spot → one `changed` (~77–94). Retry: `nothing_changed`, `sentences_compared`, `same_conditions` (`src/index.ts` ~234–248). **Prompt:** parent prompt wins on retry; body prompt must match parent or **400** (~202–206); `prompt_carried_from_parent` on `same_conditions` (~247). Tests: `a late change in a 500-plus sentence draft inside the cap is found`, `three sentences rewritten as one show as one change`, `an identical retry shows no change`, `a full rewrite at the cap compares well inside 50 ms`. Walkthrough: sentence 601, identical retry, `a retry carries its parent's prompt forward`, `a retry with a different prompt is pointed to a new try` (`scripts/walkthrough.mjs` ~129–146). |
| **Gap to next** | **L4:** agent reframes broad experimentation as bounded one-change practice across a life of tries — **agent**. **L3 remainder:** agent still picks the one intentional change among every line in `every_change_found` — **agent**. |
| **Boundary push** | Late edit in 640 sentences → one change, not silent past 400. Three-sentence rewrite → one `changed`. Identical retry → `nothing_changed` + plain `read_it`. Retry omitting prompt keeps parent prompt; different prompt → 400 naming new try. Choppy/long drafts covered by cap tests (no new probe beyond shipped tests). |
| **Side** | **Builder** at L3 for diff + held conditions (layout, code, intent/style carry, **prompt**). **Agent** for isolating intent vs incidental edits. |

---

## II.B.2 — one observation per line

| | |
|--|--|
| **Relocate** | **Holds L3** (lift from run 1 **L2** intact) |
| **Level** | **L3** |
| **Evidence** | Join-only cuts with quoted spans masked (`src/feedback/split.ts` ~2–4, ~38–60). Subject borrowing (`subjectOf`, ~22–34, ~78). Tests: `an 'also' inside one clause stays one line, as written` (Colons, rhythm, quoted `"also"`, repeated word lines); `two observations joined with 'also' become two lines, each with its subject`; `a line with two points becomes two lines`; `a two-point line with one quote stays whole for the layout flags`. |
| **Gap to next** | **L4:** connect observations across lines while keeping one point per line — **builder** (not built). |
| **Boundary push** | In-clause `Colons also appear…` and other natural `also` lines stay whole. Real two-point lines (`, and there are also`, `and also`, `; also`) split with subjects. |
| **Side** | **Builder** |

---

## II.A.2 — quoting where it shows up

| | |
|--|--|
| **Relocate** | **Holds L3** (run 1 **L3**; tense quote fix still does its job) |
| **Level** | **L3** |
| **Evidence** | Layout quote slots (`layout.ts`). Tense observation picks the sentence that **leans furthest** toward each side’s tense, not an arbitrary opening line (`src/feedback/observe.ts` ~176–192). Test `the tense quotes show the tense they stand for` (~133–137): opening quote is **not** `The log says it landed.` Other quote tests unchanged (opening/end length, technical vs plain). |
| **Gap to next** | **L4:** quotation-led synthesis across diverse pieces — **builder**. |
| **Boundary push** | Tense line wrong-quote miss from run 1 does not reproduce under fixed `lean1` / `best`. |
| **Side** | **Builder** |

---

## Gray quirks (record only — no level hold)

- **`by_position` retries:** Huge differing middles pair sentences by index; `read_it` says so (`diff.ts` ~62–74). Agent reads the flag.
- **Prompt optional on first try:** No `prompt_id` in body → `NO_PROMPT` columns; GET `/prompt` is arrival path (`SESSION.md` try-out notes). Retry still inherits parent (including empty prompt).
- **Custom prompt on first try:** Walkthrough `an agent's own prompt works too` — not the drawn GET path; still stored on the row.
- **Run 1 carry:** `same_conditions.layout_version` / `code_version` true within one deploy; diagnosis only via `/notes` or `/landed`; shared `/landed` + `/notes` handler — unchanged from prior run 2 quirk list.

---

## Verify (this locate, **40d882f**)

| Step | Result |
|------|--------|
| `npm install` | OK (0 vulnerabilities) |
| `.dev.vars` from example | OK (not logged) |
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **7 / 7** |
| `npm run db:local` | No migrations to apply (0003 already applied locally) |
| `npm run walkthrough` | **47 / 47** |

**Not run:** deploy, production Access JWT, outside model hook, live shared agent tries beyond SESSION builder try-out.

---

*TOFFEE · run 2 relocate · for CANDY*