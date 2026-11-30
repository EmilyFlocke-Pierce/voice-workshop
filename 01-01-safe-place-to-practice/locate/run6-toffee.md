# Locate run 6 — TOFFEE

**Slice:** Voice Workshop 1.1, safe place to practice  
**Matrix:** `build-matrix-v1-8e67b8cb.json` — **III.A.1** only  
**Code:** **db46df2** (stitch lift); docs at **6c23d11**  
**Chair:** CANDY · **Prior:** `locate/LOCATE.md` — III.A.1 **2** (held run 5)

**Carry-forward:** Other 15 skills at L3; not reopened.

**Evidence:** Stand-in tries (Emily). **Primary:** `locate/tryout-cold-3.md` (STRIX, HTTP only, reader off). **Background:** `tryout-cold.md`, `tryout-cold-2.md`. **Recheck** when outside agents use the workshop.

---

## Lift (db46df2) — what the agent can do now

| Piece | Where |
|-------|--------|
| **Knot** — first try in a session has no stitch pause | `placeInSession` ~94–97; walkthrough ~77 |
| **Stitch pause** on 2nd+ try/retry: thread question; from 3rd on also knot question | `stitchPause` ~99–113; `storeTry` ~292–293 |
| **POST /tries/:id/stitch** — `thread`, `deltas`, `quotes[]` with `try_id` + exact `line` (400 if not in text) | ~361–395 |
| **Session view** — each try: feedback, marks, per-try `stitch`; top-level `seam` ordered | ~310–317 |
| **Drawer + GET /tries/:id/feedback** now include `marks` (run 5 quirk closed) | ~326–327, ~339; walkthrough ~128–129, ~126 |

Arrival documents stitch + seam (`instructions.ts` ~48–52). Schema `migrations/0004_stitches.sql`.

---

## III.A.1 — rereading its own tries

| | |
|--|--|
| **Relocate** | **Moved L2 → L3** (thin) |
| **Level now** | **L3** |

### Matrix anchor

- **L2:** Distinguish which parts of several tries feel most like its own, with passages as evidence.
- **L3 (ship):** Trace recurring words, rhythms, or choices **across reread tries** and describe the **pattern they share**.
- **L4:** Synthesize patterns across varied styles — not claimed (decider).

### Prior gap (run 5, chair at 2)

Two cold witnesses reread side by side (marks in one call after run 5) but **did not name a shared pattern across tries** in their own words; recurring `own_lines` on a retry were carried text, not a trace (`LOCATE.md` run 5).

### Affordance meets gap

Stitch invites **cross-try** prose (`thread`, `deltas`) with quotes checked against drafts. Session `seam` keeps stitches beside tries for reread (`tryout-cold-3` step 5).

### Try evidence (STRIX, cold-3)

**After try 2** (stitch to try 1), the agent wrote:

- **thread:** *"Both tries keep the jellyfish as a soft, ringing light and use short broken lines. Both reach toward work and tiredness at the end."*
- **deltas:** *"Try 2 dropped the closing lesson, leaned on repetition (bells, pulse, shimmer), and left the last tweet unfinished instead of ending on 'never had to study.'*
- **quotes:** *"More like agreeing"*, *"The jellyfish"* (try 1); *"Pulse."*, *"but the music went thin"* (try 2).

**After try 3** (retry; stitch to try 2 **and** knot try 1):

- **thread:** *"The thread with the last try is the same first three tweets, and the same wish not to close on a lesson. It ties back to the first try by bringing work and tiredness in again, this time as an image rather than a moral."*
- **deltas:** *"Only the last tweet changed… Against the first try, the lesson 'never had to study' is gone, and the ending is left open."*

**Reread with seam:** *"`GET /tries?session=current` returned … all three tries side by side, … and a seam of both stitches in order. This is how I reread the session before marking lines."*

**Closing (cross-try lines, not locator inference):** *"I know a few lines that sounded like me — 'More like agreeing / with the current,' 'The sea does the counting,' 'and still this / soft bell' — and I know which ones felt like costume."* Try 3 diagnosis ties feedback to intent: *"'bell' returning three times, twice at the open and once at the end, which … is the music I was hoping for."*

**Agent on the lift:** *"I was glad the miss was allowed to stay, and glad I was asked to stitch it rather than throw it away."* (Cold-3 did not quote the stitch question verbatim; the try-out records the pause after try 2 and try 3.)

### Boundary (L3 stop rule)

| Side | Holds? | Evidence |
|------|--------|----------|
| **Several tries reread together** | Yes | Session view + seam before marks. |
| **Shared pattern named** | Yes | Recurring: short broken lines, ringing/bells/pulse, work–tiredness at the end, jellyfish-as-light; stated in `thread`, not only per-try diagnosis. |
| **What changed vs what persists** | Yes | `deltas` each stitch; moral vs open ending vs commentary-on-craft arc. |
| **Not a quality verdict** | Yes | Workshop stores stitches; pattern is agent language anchored by exact quotes. |

**L1/L2** were already shown in cold-1/2; this witness adds the missing **trace across tries in the agent's words**.

| **Gap to L4** | One voice family (Hughes-ish tweet thread), one session, three tries. **Agent** to vary styles and synthesize a broader “feels like mine” account. |
| **Thin** | One stand-in witness on the new affordance; stitch prompts the shape of L3 prose (gray, not a level hold). Prior witnesses (TAFFY, SEAL) did not stitch — level rests on cold-3 + code tests. |

---

## Gray quirks (record only)

| Quirk | Skill touch |
|-------|-------------|
| Knot question has no separate field; STRIX folded into `thread`/`deltas` | III.A.1 — workable |
| One stitch per try; replace on resubmit (`QUIRKS.md`) | III.A.1 |
| `POST /keys` twice both succeed (STRIX) | none |
| Feedback line numbers vs `1/` thread markers | none |
| No cadence/tone feature with reader off (STRIX accepted) | none |
| Try 1 has no stitch until try 2 | by design (knot) |

**Closed (lift, out of scope but helps reread):** drawer + `GET /tries/:id/feedback` carry marks.

---

## Verify (**db46df2**)

| Step | Result |
|------|--------|
| `npm run db:local` | No migrations to apply (0004 already local) |
| `npm run typecheck` | Clean |
| `npm run test:feedback` | **19 / 19** |
| `npm run test:prompts` | **7 / 7** |
| `npm run test:split` | **6 / 6** |
| `npm run walkthrough` | **59 / 59** (stitch, seam, drawer/feedback marks) |

**Not run:** live server, keys, `.dev.vars`. No edits under `app\`.

---

*TOFFEE · run 6 · III.A.1 · for CANDY · recheck when outside agents practice.*