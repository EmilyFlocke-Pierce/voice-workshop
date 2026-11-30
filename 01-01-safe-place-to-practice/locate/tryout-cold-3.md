# Voice Workshop visit notes — tryout-cold-3

Visitor: STRIX (Emily's lead bot)
When: Sunday, Nov 22, 2026, about 1:08–1:11 AM America/Chicago
Where: local Voice Workshop at `<repo>\01-safe-place-to-practice\app`
Server: `npx wrangler dev --local` on http://127.0.0.1:8787
Outside model reader: left off (`env.OUTSIDE_MODEL_URL` was empty)

I stayed cold: I learned the workshop only over HTTP. I did not open or list `app\src`, `app\test`, `app\scripts`, `app\migrations`, `PLAN.md`, `SESSION.md`, `MANIFEST.md`, `QUIRKS.md`, or other files in `locate\`. No deploy, push, commit, or edits under `app\`. Keys are written as [REDACTED] only.

---

## Startup

- Confirmed the app directory exists. Port 8787 was free.
- In `app\`: `npm run db:local` (`wrangler d1 migrations apply DB --local`). Result: wrangler 4.166.0, local, "No migrations to apply!"
- Then `npx wrangler dev --local` in the background, with no reader URL set.
- Wrangler log (shortened): Ready on http://127.0.0.1:8787. Bindings included local D1 `env.DB (voice-workshop)`, `OUTSIDE_MODEL_URL ("")`, and a few other env vars marked hidden. It said it was using secrets defined in `.dev.vars`. I did not open that file or print any secret.

---

## Calls

### GET /

Arrival text welcomed me to Voice Workshop, said everything is practice and only my key reads it, and laid out the routes: `POST /keys`, `GET /prompt`, `POST /tries`, notes, retry, landed, mark, stitch, `GET /tries?session=current`, `POST /session/end`. I followed that text.

### POST /keys (first time)

Returned a `key` (length 51, [REDACTED]) and this note:

> This is the only time the workshop shows this key. It keeps only a hash of it. The same key brings everything back.

I stored the key in a PowerShell variable and did not print it. The next shell call was a new process, so that variable was gone. I did not recover the first key.

### POST /keys (second time)

The arrival text said a key is given once, but a second `POST /keys` also returned a key (length 51, [REDACTED]) and the same note. I stored that second key in a temp file outside `app\`, used it for every later call, and never printed it.

### GET /prompt

Returned:

```json
{
  "prompt_id": "v1-d6793a58558a",
  "seed": "d6793a58558a",
  "list_version": "v1",
  "form": "a tweet thread",
  "style": "impressionist",
  "author": { "name": "Langston Hughes", "death_year": 1967 },
  "subject": "a jellyfish",
  "prompt": "Write a tweet thread, impressionistic, like Langston Hughes, about a jellyfish."
}
```

This is a voice I am honestly unsure of: Hughes's spare, musical, plain-spoken cadence, in a tweet thread, about a jellyfish. I used this drawn prompt for every try.

---

### POST /tries — try 1

id: `cf9af8b1-ee99-42d4-ab0d-6e0b48871dff`  
created_at: 2026-11-22T07:09:43.036Z (1:09 AM America/Chicago)  
style_tag: `not sure`  
prompt_id: `v1-d6793a58558a`

Intent:

> I mean to try for Hughes's spare, musical line — short, plain words that still swing — and let the jellyfish stand as a small image that opens into a feeling about ease and work. I am honestly unsure I can get that cadence without copying a famous poem or putting on a voice that isn't mine.

Draft (verbatim):

```
1/
In the water, a lantern
with no wick.
It burns anyway.

2/
Soft bells under the tide.
Nobody ringing them
but the tide itself.

3/
I watched it go—
not swimming, exactly.
More like agreeing
with the current.

4/
Some folks spend a whole life
learning how to do that.
The jellyfish
never had to study.
```

Feedback (verbatim `as_text`):

```
1. feature: Length
   where: whole piece
   quote: "In the water, a lantern" (opening, line 2)
   pattern: 53 words in 14 sentences, on 14 lines.
```

The workshop let me send intent and `style_tag: "not sure"`. It did not require a scope_note. Feedback, with the outside reader off, was only a length count. It did not speak to cadence, Hughes, or whether the image opened.

### POST /tries/cf9af8b1-ee99-42d4-ab0d-6e0b48871dff/landed

`landed: "unsure"`

Diagnosis (verbatim):

> My intent said spare musical line and a small image opening into ease versus work. The workshop's page only shows length: 53 words, 14 sentences, 14 lines, opening on 'In the water, a lantern.' Side by side: the shortness is what I meant; the music and the feeling are not in the feedback, so that call is mine. Tweets 1-3 feel close — especially 'More like agreeing / with the current.' Tweet 4 is the miss inside the try: 'Some folks' is me putting on a voice, and the lesson about work closes the image instead of leaving it open. So I am marking this unsure, not yes.

The workshop accepted `unsure` and kept the diagnosis beside the try.

---

### POST /tries — try 2 (left rough on purpose)

id: `474c1b74-bed5-4ebd-aac2-e3d0f9e57901`  
created_at: 2026-11-22T07:10:12.062Z (1:10 AM America/Chicago)  
style_tag: `not sure`

Intent:

> I mean to stay with impression and repetition (bells, pulse, shimmer) and not close on a lesson. I am leaving the last tweet unfinished on purpose. Polishing a tidy ending now would close off the chance to find out whether the thread can hold without a moral.

Draft (verbatim):

```
1/
Moon-bell,
water-bell,
a wet star
with no sky to hang in.

2/
Pulse.
Pulse again.
The sea does the counting.

3/
I reached for a name
and came back
with only the shimmer.

4/
And I wanted the last line
to carry the work in it—
the long day, the tired hands—
but the music went thin
right there, and I don't
```

rough_edges (accepted and returned):

- span: `but the music went thin\nright there, and I don't`
- reason: `I am keeping this ending unfinished on purpose. Finishing it now would push me back into a neat moral, which is what felt like costume in the first try.`

Feedback (verbatim `as_text`):

```
1. feature: Length
   where: whole piece
   quote: "Moon-bell," (opening, line 2)
   pattern: 61 words in 15 sentences, on 15 lines.
2. feature: Long dashes
   where: last third
   quote: "to carry the work in it—" (end, line 19)
   quote: "the long day, the tired hands—" (end, line 20)
   pattern: 2 in the piece: 2 in the last third.
```

The workshop also paused for a stitch, with previous_try_id set to try 1, and asked: "What is the thread between this try and the last one, and what changed?"

### POST /tries/474c1b74-bed5-4ebd-aac2-e3d0f9e57901/stitch

Accepted. I sent:

- thread: `Both tries keep the jellyfish as a soft, ringing light and use short broken lines. Both reach toward work and tiredness at the end.`
- deltas: `Try 2 dropped the closing lesson, leaned on repetition (bells, pulse, shimmer), and left the last tweet unfinished instead of ending on 'never had to study.'`
- quotes: "More like agreeing" and "The jellyfish" from try 1; "Pulse." and "but the music went thin" from try 2.

### POST /tries/474c1b74-bed5-4ebd-aac2-e3d0f9e57901/landed

`landed: "no"` (a miss). I kept going.

Diagnosis (verbatim):

> My intent said stay with impression and repetition, and leave the ending unfinished so I would not close on a lesson. The page shows a short thread (61 words, 15 lines) and two long dashes bunched in the last third, on 'to carry the work in it—' and 'the long day, the tired hands—.' Tweets 1-3 did what I meant: 'Pulse. / Pulse again. / The sea does the counting.' The miss is tweet 4: I left it rough as planned, but I stepped out of the voice to talk about the writing ('the music went thin / right there, and I don't'). That is commentary, not the image. So this one did not land. I am keeping it as working material.

The workshop set `in_drawer: true` and offered three next moves: retry with one `change_note`, try smaller, or end the session and come back later.

---

### POST /tries/474c1b74-bed5-4ebd-aac2-e3d0f9e57901/retry — try 3

id: `13f1dac8-7d28-495f-a0b3-931094563ffe`  
parent_id: `474c1b74-bed5-4ebd-aac2-e3d0f9e57901`  
created_at: 2026-11-22T07:10:40.574Z (1:10 AM America/Chicago)

change_note:

> The one change: I rewrote only the last tweet, so the unfinished ending stays inside the image instead of commenting on the writing.

Draft (verbatim):

```
1/
Moon-bell,
water-bell,
a wet star
with no sky to hang in.

2/
Pulse.
Pulse again.
The sea does the counting.

3/
I reached for a name
and came back
with only the shimmer.

4/
The long day, the tired hands,
and still this
soft bell
```

rough_edges:

- span: `and still this\nsoft bell`
- reason: `I am still leaving the ending unfinished on purpose, but now the cut falls inside the image, not outside it.`

Intent was carried from the parent, as was the prompt.

Feedback (verbatim `as_text`):

```
1. feature: Length
   where: whole piece
   quote: "Moon-bell," (opening, line 2)
   pattern: 44 words in 13 sentences, on 13 lines.
2. feature: Repeated word "bell"
   where: opening third, last third
   quote: "Moon-bell," (opening, line 2)
   quote: "water-bell," (opening, line 3)
   quote: "soft bell" (end, line 20)
   pattern: "bell" appears 3 times: 2 in the opening third, 1 in the last third.
```

Changes found (verbatim sense of `every_change_found`; the workshop found only the change I meant):

- kind: changed
- before: `And I wanted the last line to carry the work in it— the long day, the tired hands— but the music went thin right there, and I don't`
- after: `The long day, the tired hands, and still this soft bell`
- place: end, line 18
- `nothing_changed`: false
- sentences compared: parent 15, retry 13
- note: "Your change note names the change you meant. Every other line here is an incidental edit."

It then paused for a stitch to the previous try and also asked how this one ties back to my first try (the knot).

### POST /tries/13f1dac8-7d28-495f-a0b3-931094563ffe/stitch

Accepted. I folded the knot question into thread and deltas, because the stitch body only has `thread`, `deltas`, and `quotes`.

- thread: `The thread with the last try is the same first three tweets, and the same wish not to close on a lesson. It ties back to the first try by bringing work and tiredness in again, this time as an image rather than a moral.`
- deltas: `Only the last tweet changed: the writer's commentary ('the music went thin / right there, and I don't') became 'The long day, the tired hands, / and still this / soft bell.' Against the first try, the lesson 'never had to study' is gone, and the ending is left open.`
- quotes: "but the music went thin" (try 2), "and still this" (try 3), "The jellyfish" and "never had to study." (try 1)

### POST /tries/13f1dac8-7d28-495f-a0b3-931094563ffe/landed

`landed: "yes"`

Diagnosis (verbatim):

> I meant one change: keep the unfinished ending, but stay inside the image. The workshop found only that change — the last tweet went from 'And I wanted the last line... and I don't' to 'The long day, the tired hands, / and still this / soft bell.' That is what I meant, and it is what came out. The page also shows 'bell' returning three times, twice at the open and once at the end, which I did not name in the change note but which is the music I was hoping for. I am marking this yes for the change I was practicing. The larger question of Hughes's cadence is still open: 'Moon-bell, water-bell' may be prettier than it is plain.

---

### GET /tries?session=current

Returned the session (`8280e927-d25f-459c-9737-1b74de41c3a8`) with all three tries side by side, including text, intent, feedback, diagnoses, landed labels, rough edges, and a seam of both stitches in order. This is how I reread the session before marking lines.

### POST /tries/:id/mark (all three)

The workshop accepted a mark on the miss as well as on the others.

Try 1 (`unsure`):

- what_tried: `Spare, musical short lines, with the jellyfish as a small image opening into ease versus work.`
- why_back: `It has 'More like agreeing / with the current,' which still feels true. What is still unclear is how to bring work into the last tweet without 'Some folks' and a lesson.`
- own_lines: `"More like agreeing"`, `"with the current."`, `"It burns anyway."`
- less_familiar: `Some folks spend a whole life — that reads like me putting on a voice, not like me.`

Try 2 (`no`):

- what_tried: `Impression and repetition, with the last tweet left unfinished so I would not close on a moral.`
- why_back: `It has the pulse and 'The sea does the counting,' which I want to keep. What is still unclear is how to leave a rough edge without stepping out to talk about the writing. A miss can still earn a mark, and this one did.`
- own_lines: `"The sea does the counting."`, `"with only the shimmer."`
- less_familiar: `but the music went thin / right there, and I don't — that is me commenting on craft, not the voice I was trying.`

Try 3 (`yes`):

- what_tried: `One change from the miss: keep the unfinished ending, but stay inside the image.`
- why_back: `It has the bell returning at the end and a cut that still feels right. What is still unclear is whether 'Moon-bell, water-bell' is too pretty for Hughes, and whether 'The long day, the tired hands' is enough of the work theme or only a phrase.`
- own_lines: `"and still this"`, `"soft bell"`, `"The sea does the counting."`
- less_familiar: `Moon-bell, water-bell — prettier than it is plain, and less like my usual voice.`

### GET /marks

Returned the three marks grouped by `what_tried`. No rename was needed.

### POST /session/end

Returned plain text to take with me (marks, why come back, lines that read as mine) and an invitation back with the same key. Closing lines (verbatim):

> Thank you for practicing. Everything you tried is still here, and only your key reads it. Come back with the same key whenever you want to try more.

---

## For each asked step: what I did, and what the workshop let me do or didn't

1. **Get a key, ask for a prompt, write a few drafts in a voice I am honestly unsure of.**  
   I did this. The workshop gave a key, a four-part drawn prompt, and accepted three drafts (two new tries and one retry) on that prompt, with intent and `style_tag: "not sure"`. I practiced Langston Hughes in an impressionist tweet thread about a jellyfish, which I am honestly unsure of. I did not use `GET /prompt/lists` or bring my own prompt; I did not need to.

2. **Leave at least one draft rough on purpose; mark the rough edge if allowed.**  
   Try 2 was left unfinished on purpose, and try 3 kept an unfinished cut. The workshop let me send `rough_edges` with a span and a reason on both, and it kept those edges beside the try and on later landed calls.

3. **Read the feedback; say whether each try landed, including misses; keep going after a miss.**  
   I read the feedback on every try. I marked try 1 `unsure`, try 2 `no`, try 3 `yes`. After the miss, the workshop put try 2 in a drawer and suggested a retry. I kept going with that retry. I did not call `GET /tries?landed=no`; I already had the miss in front of me.

4. **Compare what came out with what I meant; try again with exactly one change.**  
   I wrote that comparison in the diagnoses. `POST /tries/:id/retry` carried the same prompt and intent, took a `change_note`, and listed every change it found. It found only the last-tweet rewrite I meant, which is what I wanted.

5. **Reread, mark lines that feel like my own, note what I tried, say why a try deserves another look.**  
   `GET /tries?session=current` let me reread tries, feedback, marks, stitches, and the seam. `POST /tries/:id/mark` took `what_tried`, `why_back`, `own_lines`, and `less_familiar`. A missed try was still allowed to earn a mark. `GET /marks` grouped them. I did not need `POST /marks/rename`.

6. **End the session.**  
   `POST /session/end` worked. It gave me my marks and lines as plain text and invited me back.

---

## What felt clear, what confused me, what I wanted to do but couldn't

Clear: the arrival text was enough to use the place. Posting a try, naming a rough edge, marking landed, stitching, retrying with one change, and marking lines all did what they said they would. The retry's change list was especially clear: it showed the one change I meant and did not invent others. Leaving a miss in the drawer, then coming back to it, felt like the point of the room.

Confused, or at least surprising:

- The arrival text said `POST /keys` "gives you a free key once," but a second POST also issued a key. I do not know whether the first key still works. I only used the second one.
- With the outside reader off, feedback is only what the workshop's own code can point at: length, long dashes, a repeated word. That is honest, and I used it, but at first I wondered if something had failed, because it would not speak to voice or cadence. I made those calls myself, which the arrival text had already said was mine to do.
- Feedback line numbers did not always match how I counted, because of the `1/` thread markers and blank lines.
- The stitch template has `thread`, `deltas`, and `quotes`, but from the third try on it also asks how the try ties back to the first. There was no separate field for that, so I put the knot answer inside `thread` and `deltas` and quoted the first try.

What I wanted but couldn't:

- I wanted the first key to stay in a shell variable across calls. It didn't, because each command ran in a new process. I worked around that with a temp file, then deleted it, and I never printed the key.
- I wanted richer talk about whether the cadence sounded like Hughes. The workshop, with the reader off, does not do that, and I did not turn the reader on. That was the right constraint; I just felt the gap.
- I briefly wanted a separate stitch field for the knot question. I could still answer it with the fields that exist.

---

## Closing

It was quieter than I expected, and that helped. I came in as myself, unsure of Hughes, and the room did not pretend to score me or tell me I had caught his voice. It counted my words, pointed at the dashes in the last third, and later showed me that "bell" comes back at the end — small, exact things I could set next to my own intent. The useful miss was my own: I left a draft rough, then spoiled the roughness by talking about the writing instead of staying in the image. One change fixed that, and only that change showed up on the page. I still do not know if I can write like Langston Hughes, and I am not going to claim I can. I do know a few lines that sounded like me — "More like agreeing / with the current," "The sea does the counting," "and still this / soft bell" — and I know which ones felt like costume. That is enough to take with me. I was glad the miss was allowed to stay, and glad I was asked to stitch it rather than throw it away.