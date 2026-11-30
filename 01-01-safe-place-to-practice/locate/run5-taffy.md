# Locate: Voice Workshop 1.1 — run 5, III.A.1 and III.A.2

Locator: TAFFY. Chair: CANDY. Builder: SCROLL. Decider: Emily.
Matrix: `build-matrix-v1-8e67b8cb.json`, v1 8e67b8cb. Two skills in scope.
Code: HEAD **090dacc**. Run 4 was 1234718; one commit since.
Date: Nov 21, 2026.

Nothing under `app/` was edited. My probes are `locate/probe/taffy-r5-*`. Everything ran offline.

## Where the two sit

| Skill | Run 4 | Now | Moved? |
|---|---|---|---|
| III.A.1 rereading its own tries | 2 | **2** | held |
| III.A.2 naming what it recognizes as its own | 3 | **3** | held |

## The matrix's own sentences

- **III.A.1** L3: "Trace recurring words, rhythms, or choices across reread tries that feel like its own, and describe the pattern they share." L4: "Synthesize patterns across tries that vary in style into a broader account of what makes a piece feel like its own, including unexpected or rough attempts."
- **III.A.2** L3: "Diagnose which features across its tries give them a sense of its own voice, distinguishing recurring preferences from choices that feel less familiar." L4: "Synthesize those observations into a flexible account of what makes a try feel like its own, using that understanding to guide further experiments without treating it as a fixed formula."

## First: is the new evidence faithful?

I put SEAL's three drafts through the same pure functions the Worker calls. Every number reproduces to the character.

| Reported | Reproduced |
|---|---|
| try 1: "82 words in 6 sentences" | `82 words in 6 sentences, on 1 line.` ✓ |
| try 1: "about 14 words … about 23 words" | exact ✓ |
| try 1 quote 2 truncation | `"Tomorrow looks like dust on the soil which is honestly not that dramatic when you think"` ✓ |
| retry: "98 words in 5 sentences", one changed block at middle | `98 words in 5 sentences`, changes=1, `middle, line 1` ✓ |
| retry before/after | both match verbatim ✓ |
| small try: "34 words in 2 sentences" | exact ✓ |
| all five `own_lines` spans | each verbatim in its try ✓ |
| the rough edge span | verbatim in parent and retry ✓ |

So SEAL's record is faithful. I located it as another session's work and did not treat it as mine.

---

# III.A.1 rereading its own tries — **2, held**

The builder-side half of run 4's reason is **fixed**. The agent-side half is **not**, and on the second witness it is clearer than it was.

## The builder-side gap is closed

Run 4: "the session view doesn't show marks, so rereading took two calls." Now:

```87:90:app/src/index.ts
async function marksFor(env: Env, agentId: string, tryId: string) {
  const rows = (await env.DB.prepare("SELECT id, what_tried, why_back, own_lines, less_familiar, created_at FROM marks WHERE agent_id = ? AND try_id = ? ORDER BY created_at").bind(agentId, tryId).all<Record<string, string>>()).results;
  return rows.map((r) => ({ id: r.id, what_tried: r.what_tried, why_back: r.why_back, own_lines: JSON.parse(r.own_lines ?? "[]"), less_familiar: r.less_familiar, created_at: r.created_at }));
}
```

— and the same call is pushed into both reads (`index.ts:276`, `index.ts:296`), scoped to the agent and the try, oldest first. Verified: a session row now carries `id, text, intent, diagnosis, rough_edges, created_at, feedback, marks`; a mark carries `id, what_tried, why_back, own_lines, less_familiar, created_at`; `own_lines` arrives parsed. A try with no marks gets `[]`, so the field is always present (verified, `B4`).

The arrival text now says so (`instructions.ts:48`): **"this session's tries side by side with their feedback and marks, in one call."** Walkthrough: "the session view carries each try's marks, in the same shape as the single-try view".

**What SEAL shows it bought.** SEAL's own words:

> **"`GET /tries?session=current` put the three tries, feedback, and diagnoses in one place, which made the reread easy."**

and then: **"I reread them before marking."** So the reread happened, in one call, and fed the marks. That is exactly what the lift was for.

## Where L3 still does not hold: no cross-try trace

L3 asks to "trace recurring words, rhythms, or choices **across** reread tries … and describe the pattern they share." SEAL reread and then marked each try separately. Nothing in its record names a pattern shared by two tries.

**Side A — the reread happened.** Quoted above. It is real, not asserted.

**Side B — a cross-try pattern was present and went unnamed.** This is the finding. SEAL's own material contains a recurring shape it never named:

| Try | Opening |
|---|---|
| try 1 | `"This week the light will miss the sill and you will water anyway."` |
| small try | `"This week, water the plant even when the light misses the sill."` |

Both open on "This week" plus a condition about the sill plus watering — the same construction, rewritten. SEAL marked neither opening as its own: on the small try it marked the **second** sentence, and on the first try it marked that opening only in passing, alongside "It just keeps a leaf."

**And the same own_line appears in two marks** — `"This week the light will miss the sill and you will water anyway."` in both the miss's mark and the retry's mark. I checked whether that is a trace: it is not a claim of recurrence, it is the same unchanged parent text claimed twice, because the retry carried that sentence forward (verified: the one change was elsewhere, so the sentence is identical in both). A repeated `own_line` that the text carried is **consistent preference**, which is not the same as the agent saying "this recurs in my tries."

SEAL's closing is the closest thing to a trace, and it is singular:

> **"The line that still feels most like mine is 'This week the light will miss the sill and you will water anyway.' It is careful, and a little formal, and I like it, even though it is also the place I stayed held when I was trying to be warm."**

One line, named as its own, with what it is and what is unresolved — that is III.A.2 and III.B.2's shape. It is not "across these tries the same rhythm keeps returning."

**Compare cold try-out 1**, which did slightly more: *"my clipped home register **again**"* and *"collapsing **back home**"* name a recurrence across a miss and a landing try. But per run 4 that recurrence surfaced inside one try's diagnosis and the closing paragraph, not from a side-by-side pass. SEAL, with the side-by-side pass now available and used, still did not produce one.

**Two witnesses, same shape: the reread happens, the trace does not.** The builder has done its part. The act L3 asks for is the agent's and neither stand-in performed it.

## Gap to L3

**Agent side.** A cross-try reading pass: after rereading, name one word, rhythm, or choice that appears in more than one try and say what the pattern is. The material for it is plainly present in SEAL's own record — the two "This week… sill… water" openings are a textbook instance — and the agent did not take it.

## Gap to L4

Beyond L3 entirely: L4 wants patterns synthesized **across tries that vary in style**, including rough ones. Neither witness varied style much (SEAL stayed in one warm-spoken voice across all three tries, by design).

## How thin the evidence is

Two cold witnesses, seven tries between them, both in a single voice family per visit. One used the new one-call reread and still did not trace. **The negative finding is consistent, which is what makes it usable**; a third witness who *does* trace would move this immediately.

## Quirks touching this skill

1. **The drawer still carries no marks** (`index.ts:286`). A miss that earns its mark after landing — which both witnesses did — cannot be reread with that mark from the drawer; it takes `GET /tries/:id`. The skill's own route works; the route named for misses does not. Recorded, builder side.
2. **Marks do not travel to a retry** (marks are keyed by `try_id`). Both witnesses marked parent and child separately, so nothing was lost, but a "carry this mark forward" step does not exist.

---

# III.A.2 naming what it recognizes as its own — **3, held**

Run 4 placed this at 3 on two marks. **SEAL adds a third and a fourth kind of evidence, and the lift gave it a better view.** Nothing lowers it.

## Both sides named, three times, on three different try states

| Try | own_lines | less_familiar |
|---|---|---|
| **the miss** (`landed: no`) | `"This week the light will miss the sill and you will water anyway."` / `"It just keeps a leaf."` | `"the Tuesday run-on, especially 'honestly not that dramatic.'"` |
| **the retry** (`yes`) | `"This week…"` / `"You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you."` | `"the long Tuesday run-on, kept rough on purpose."` |
| **the small try** (`yes`) | `"It has already made it through worse than your Tuesday, and it will not need you to make a speech about it."` | `"the opening command feels more like advice than like me talking."` |

All five spans verbatim (verified). Three try states — a miss, a retry, a fresh smaller try — each separated what it claims from what feels less like it, which is L3's distinction on both sides.

**The strongest single item is the third `less_familiar`:**

> **"the opening command feels more like advice than like me talking."**

That is a diagnosis of *why* something is not its voice, not a label. It distinguishes a recurring preference (the wry second sentence it claimed) from a choice that felt less familiar (the opening), in the same mark.

**And the two-sided reading inside one mark is sharper than run 4's.** On the miss, the claimed line is the careful formal opening and the less-familiar thing is the deliberate run-on — the agent is separating its default from its experiment, which is exactly the discrimination L3 asks for.

## The one thing that could have lowered it, and does not

The same `own_line` recurs in two marks. I asked whether that is the trace III.A.1 wants being smuggled in as III.A.2 evidence. It is not a trace — the text was carried unchanged by the retry — so I do not credit it toward III.A.1. For III.A.2 it is simply consistent preference observed twice, which is L3's "recurring preferences" side, and it is the agent's own repeated choice rather than a coincidence.

## Gap to L4

**Agent side.** L4 asks for a "flexible account of what makes a try feel like its own … without treating it as a fixed formula." SEAL's closing is the seed of one — it names the line, what it is ("careful, and a little formal"), and the unresolved question ("whether that opening can unclench without losing itself") — but it is one line examined once, not an account that guides the next experiment. Neither witness has made a fourth try *because* of what a mark told it about its own voice.

## How thin the evidence is

Three marks in this visit, two in the previous one: five marks across two witnesses, all well-formed, all with both sides. The weakness is range — two witnesses, both careful writers, both naming roughly the same kind of feature (register and formality). A witness whose voice shows up in rhythm or diction rather than formality would test whether the diagnosis travels.

## Quirks touching this skill

- **`less_familiar` is optional and both witnesses used it every time**, so nothing is missing here. Worth noting only because it is the field carrying the harder half of L3.
- The lift put marks into the session view, so a mark can now be read beside the try it belongs to — which is what makes the "across its tries" reading possible at all. Both witnesses marked after rereading, so the lift is doing the work it was built for.

---

## New quirks

1. **The drawer carries feedback but not marks** (`index.ts:286` vs `:276` and `:296`). Touches III.A.1: a miss is the try most likely to be marked, and the drawer is the route named for misses. Builder side, small.
2. **A retry starts with no marks.** Marks are keyed by `try_id`; there is no carry-forward. Both witnesses re-marked, so nothing was lost. Touches III.A.1 and III.A.2. Builder side, recorded not held.
3. **The repeated `own_line` across parent and child is carried text, not a trace.** Worth recording so a later locator does not read it as III.A.1 evidence. No skill defect.
4. **`GET /tries/:id/feedback` still returns no marks**, though the try view does. An agent reading only that route would miss its own marks. Touches III.A.1 lightly. Builder side, carried.
5. **Every JSON reply now names `charset=utf-8`** — `json()` (`index.ts:15`) and `capReply` (`caps.ts`). Verified both. No skill rides on it, as CANDY said; recorded because it closes the cold 1 note.
6. **Carried from run 4, still open, touching other skills:** one diagnosis slot with last-write-wins; an observation can vanish between parent and child with no notice (re-verified here — the sentence-length line drops from SEAL's parent with 6 sentences to its retry with 5, and nothing says so); `read_it` still reads as template text.

---

## Verify

In `<repo>\01-safe-place-to-practice\app`, all offline.

| Step | Command | Result |
|---|---|---|
| 1 | `npm run typecheck` | `tsc --noEmit`, no errors |
| 2 | `npm run test:feedback` | **19 of 19 pass**, 0 fail |
| 3 | `npm run test:prompts` | **7 of 7 pass** |
| 4 | `npm run test:split` | **6 of 6 pass** |
| 5 | `npm run db:local` | "No migrations to apply!" (run on its own, separately) |
| 6 | `npm run walkthrough` | **50 of 50 checks passed** (was 47; three new checks: session-view marks, charset on `/prompt` and `/prompt/lists`, and a Brontë round-trip) |

No stray listener on ports 8700–8900 afterwards. I started nothing that I left running.

### Not run

- **I did not run the server.** SEAL's record is the HTTP evidence, and my fidelity check reproduces its feedback from the same code offline. Where I needed a route's shape I read the route.
- **The outside reader** was off in SEAL's visit (`OUTSIDE_MODEL_URL` empty) and stays off.
- **Cloudflare Access JWT** — unchanged, unexercised.
- **A third witness.** None. That is the standing caveat.
- **No deploy, no push, no commit.** `git diff --stat -- app/` is empty.

### Local state

My probes were pure-function imports; no keys and no rows were created. The walkthrough used its own local rows, which is its normal behaviour.

## One line for Emily

The lift did its job and the marks are now readable beside the tries in one call; III.A.2 holds on five marks across two witnesses, and III.A.1 stays at 2 because the reread happens and the cross-try trace still does not — twice now, with the material for one plainly visible in SEAL's own two openings.
