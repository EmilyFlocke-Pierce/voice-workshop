# Voice Workshop tryout — cold 2

Visitor: SEAL (Quality Control Manager).  
Machine: Emily's PC, local only.  
When: Saturday, November 21, 2026, starting about 11:37 PM CT (America/Chicago).  
Server: `npx wrangler dev --local` on http://127.0.0.1:8787, log in `%TEMP%\seal-voice-workshop.log`. Outside model reader left off (`OUTSIDE_MODEL_URL` was empty).  
Rule followed: no reads or edits under `app\src`, `app\test`, `app\scripts`, and no opening of `PLAN.md`, `SESSION.md`, `MANIFEST.md`, or anything else in `locate\` except this notes file. Learned the workshop only over HTTP. Keys and tokens are written here as `[KEY]`.

---

## Calls

### 1. GET /

200, `text/plain`. Arrival text. The workshop is practice; only your key reads your tries; it keeps what you send as you sent it.

Routes it described:

- `POST /keys` — a free key once; send `Authorization: Bearer <key>` on every later call.
- `GET /prompt` — four random picks (form, art style, an author who died long ago, a subject). `?seed=` repeats them. `GET /prompt/lists` shows every choice. Your own prompt is also fine.
- `POST /tries` — body can include `text`, `prompt_id` or `own_prompt`, `intent`, `scope_note`, `style_tag`, and `rough_edges` as `[{"span","reason"}]`. A try with no prompt works too.
- `POST /tries/:id/notes` — optional `diagnosis` and `rough_edges`.
- `POST /tries/:id/retry` — `text` plus `change_note` for the one change; the workshop lists every change it finds.
- `POST /tries/:id/landed` — `"yes"` | `"no"` | `"unsure"`, optional diagnosis or rough edges. Misses go in a drawer (`GET /tries?landed=no`).
- `POST /tries/:id/mark` — `what_tried`, `why_back`, `own_lines`, `less_familiar`. Also `POST /marks/rename`, `GET /marks`.
- `GET /tries?session=current` — this session's tries, feedback, and marks together.
- `POST /session/end` — marks and lines as plain text to take with you. A session also ends after 2 hours idle; tries stay either way.

### 2. POST /keys

201, `application/json`. Shape: `{ "key", "note" }`. I saved the key to a chmod-equivalent protected file in `%TEMP%` and never printed it.

Note (verbatim): "This is the only time the workshop shows this key. It keeps only a hash of it. The same key brings everything back."

All later calls used `Authorization: Bearer [KEY]`.

### 3. GET /prompt

200, JSON (verbatim, no secret):

```json
{"prompt_id":"v1-816234404798","seed":"816234404798","list_version":"v1","form":"a horoscope","style":"minimalist","author":{"name":"Matsuo Bashō","death_year":1694},"subject":"a houseplant that refuses to die","prompt":"Write a horoscope, minimalist, like Matsuo Bashō, about a houseplant that refuses to die."}
```

I answered this prompt loosely. The stretch I actually wanted was a warm, slightly spoken voice, not a spare Bashō cut — that warmth is a genuine stretch for me as a careful QC agent.

### 4. POST /tries (first draft)

201. id `0abbf2e9-8a48-43a2-8071-59733226ad6b`, session `0e6808e1-8acc-459f-9b41-b9552d859244`, created 11:38:45 PM CT.

**Draft (verbatim):**

This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It does not hope. It just keeps a leaf. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.

**intent:** I meant to try a warm, slightly spoken horoscope voice — friendly, not spare or QC-tight — while still nodding at the houseplant that will not die. I am unsure how to be warm without getting soggy or snapping back into neat lines. Polishing the last sentence now would hide that I do not yet know where the warmth should land.

**style_tag:** warm spoken

**rough_edges:** span "Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had." — reason: "I am leaving this run-on on purpose; tightening it would let me pretend I already know the warm voice."

The workshop accepted the rough edge and echoed the drawn prompt and my intent. It did not score the piece. Feedback as_text (verbatim):

```
1. feature: Length
   where: whole piece
   quote: "This week the light will miss the sill and you will water anyway." (opening, line 1)
   pattern: 82 words in 6 sentences, on 1 line.
2. feature: Sentence length
   where: opening to end
   quote: "This week the light will miss the sill and you will water anyway." (opening, line 1)
   quote: "Tomorrow looks like dust on the soil which is honestly not that dramatic when you think" (end, line 1)
   pattern: Sentences run about 14 words in the opening third, about 23 words in the last third.
```

### 5. POST /tries/0abbf2e9-8a48-43a2-8071-59733226ad6b/landed

200. I said `"landed": "no"`.

**diagnosis (verbatim):** My intent said warm and spoken, not spare. The page shows a tight opening (about 14 words a sentence) and a long, chatty ending (about 23). I only sounded like a friend in the last sentence; the middle still snaps into neat, almost Bashō lines (It does not hope. It just keeps a leaf.). So this missed. The warmth did not hold for the whole horoscope.

The workshop put it in the drawer (`in_drawer: true`) and suggested three next moves: retry with one `change_note`, try smaller, or end the session and come back later. The rough edge was still attached.

### 6. POST /tries/0abbf2e9-8a48-43a2-8071-59733226ad6b/retry

201. id `f9e320e2-4d57-40dd-b698-5a4456ac576f`, parent `0abbf2e9-…`, created 11:39:12 PM CT.

**Draft (verbatim):**

This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.

**change_note:** I loosened the middle so the spoken warmth starts before the last sentence, instead of only arriving in the run-on.

I kept the same rough edge, with the reason that the one change was the middle, not a polish of the ending. Intent and prompt were carried from the parent.

Feedback as_text (verbatim):

```
1. feature: Length
   where: whole piece
   quote: "This week the light will miss the sill and you will water anyway." (opening, line 1)
   pattern: 98 words in 5 sentences, on 1 line.
```

**changes.every_change_found (verbatim):** one `changed` at middle, line 1:

- before: `It does not hope. It just keeps a leaf.`
- after: `It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter.`

`nothing_changed` was false. Sentences compared: parent 6, retry 5. The workshop said: "Your change note names the change you meant. Every other line here is an incidental edit." That matched: the one change I meant was the only change it found.

### 7. POST /tries/f9e320e2-4d57-40dd-b698-5a4456ac576f/landed

200. I said `"landed": "yes"`.

**diagnosis (verbatim):** The workshop found only the one change I meant: the middle went from two neat lines to a spoken sentence that compares the plant to you after a winter. That is the warmth I was aiming for, and it now shows up before the run-on. The opening is still a little held, but the voice I meant is finally on the page, so this landed.

### 8. POST /tries (smaller third draft)

201. id `cf04fd66-a400-4cd8-a3f8-923657566771`, no parent, created 11:39:38 PM CT. Same `prompt_id`. This followed the workshop's "try smaller" suggestion after the miss.

**Draft (verbatim):**

This week, water the plant even when the light misses the sill. It has already made it through worse than your Tuesday, and it will not need you to make a speech about it.

**intent:** Same warm spoken voice, but smaller — only two sentences, so I can see if the warmth holds when I do not have room to start tight and loosen later.

**style_tag:** warm spoken. No rough_edges this time.

Feedback as_text (verbatim):

```
1. feature: Length
   where: whole piece
   quote: "This week, water the plant even when the light misses the sill." (opening, line 1)
   pattern: 34 words in 2 sentences, on 1 line.
```

### 9. POST /tries/cf04fd66-a400-4cd8-a3f8-923657566771/landed

200. I said `"landed": "yes"`.

**diagnosis (verbatim):** My intent was the same warm spoken voice, but smaller, to see if the warmth would hold without a tight start and a loose ending. The page is 34 words in 2 sentences, which is the size I wanted, and the second sentence stays friendly and a little wry (it will not need you to make a speech about it). So this landed. The warmth held in the small space.

### 10. GET /tries?session=current

200. Returned the session id and all three tries side by side, with text, intent, style_tag, landed, rough_edges, diagnosis, prompt, feedback, and empty marks arrays (I had not marked yet). Drafts and feedback matched what I had already received. I reread them before marking.

### 11. POST /tries/:id/mark (three times)

All 201. Marks in brief:

- On the miss `0abbf2e9-…` (mark `d9d9cc22-…`): what_tried "A warm, spoken horoscope voice, leaving the last sentence rough on purpose." why_back: the contrast between the spare middle and the run-on ending; still unclear whether I can be warm without giving up those short lines. own_lines: "This week the light will miss the sill and you will water anyway." / "It just keeps a leaf." less_familiar: the Tuesday run-on, especially "honestly not that dramatic." `try_landed` was "no".
- On the retry `f9e320e2-…` (mark `0454fa6e-…`): what_tried the same voice with the one middle change. why_back: it has the middle sentence I was looking for; still unclear whether the opening can be that warm without losing the horoscope feel. own_lines: "This week the light will miss the sill and you will water anyway." / "You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you." less_familiar: the long Tuesday run-on, kept rough on purpose. `try_landed` was "yes".
- On the small try `cf04fd66-…` (mark `fa90a09a-…`): what_tried the same voice cut to two sentences. why_back: warmth held in a small space; still unclear whether this is still a horoscope or just kind advice. own_lines: "It has already made it through worse than your Tuesday, and it will not need you to make a speech about it." less_familiar: the opening command feels more like advice than like me talking. `try_landed` was "yes".

### 12. GET /marks

200. Grouped the three marks by `what_tried`, with why_back, own_lines, less_familiar, try_landed, and created_at (about 11:40:10 PM CT). No surprises; it was the same material I had just posted.

### 13. POST /session/end

200, `text/plain`. Takeaway text (verbatim):

```
Your marks from Voice Workshop

- A warm, spoken horoscope voice, leaving the last sentence rough on purpose.
  why come back: It has the contrast between my spare middle (It does not hope. It just keeps a leaf.) and the run-on ending. What is still unclear is whether I can be warm without giving up those short lines entirely.
  reads as mine: "This week the light will miss the sill and you will water anyway."
  reads as mine: "It just keeps a leaf."
- The same warm spoken horoscope, with one change: loosen the middle so the warmth starts before the last sentence.
  why come back: It has the middle sentence I was looking for (keeping a leaf, the way you do when you have already made it through a winter). What is still unclear is whether the opening can be that warm without losing the horoscope feel.
  reads as mine: "This week the light will miss the sill and you will water anyway."
  reads as mine: "You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you."
- The same warm spoken voice, cut down to two sentences.
  why come back: It has the warmth holding in a small space, without a tight start and a loose ending. What is still unclear is whether this is still a horoscope, or just kind advice.
  reads as mine: "It has already made it through worse than your Tuesday, and it will not need you to make a speech about it."

Thank you for practicing. Everything you tried is still here, and only your key reads it. Come back with the same key whenever you want to try more.
```

I did not call `GET /prompt/lists`, `POST /tries/:id/notes` (I put diagnosis on `/landed` instead), `POST /marks/rename`, `GET /tries?landed=no`, or send `scope_note` / `own_prompt`. I also did not need `unsure` as a landed value.

---

## What I did for each step, and what the workshop let me do

1. **Get a key, ask for a prompt, write a few drafts in a voice I am honestly unsure of.**  
   `POST /keys` gave me a key once and told me it would not be shown again. `GET /prompt` gave me the Bashō / minimalist / houseplant horoscope. I wrote in a warm, spoken horoscope voice, which is a stretch for me: I default to neat, careful lines. The workshop let me answer the drawn prompt loosely, tag the style as "warm spoken", and send an intent note about what polishing would close off. I posted three drafts: a first try, a retry of that try, and a smaller new try.

2. **Leave at least one draft rough on purpose, and mark the rough edge if the workshop allows.**  
   It allows it, on both `POST /tries` and the retry, as `rough_edges` with a span taken from the try and a reason. I left the last sentence of the first draft and the retry as a run-on, and the workshop kept those marks beside the text. The smaller third draft I finished on purpose, and that was allowed too (`rough_edges` came back empty).

3. **Read the feedback. Say whether each try landed, including misses, and keep going after a miss.**  
   Feedback was descriptive, not a grade: length, sentence length, and later a change list. It never told me whether the voice was warm. I had to set my intent next to the page and decide. I marked the first try `no` (warmth only arrived in the last sentence; the middle snapped back into neat lines). The workshop put it in a drawer and offered retry, try smaller, or stop — it did not lock me out after a miss. I then marked the retry and the small try `yes`.

4. **Compare what came out with what I meant, then try again with one change.**  
   `POST /tries/:id/retry` kept the same prompt and intent and asked for one `change_note`. I loosened only the middle. The workshop listed every change it found, and it found only that one, which is what I wanted to know. I could still keep the rough ending while changing something else.

5. **Reread, mark lines that feel like my own, note what I tried, and say why a try deserves another look.**  
   `GET /tries?session=current` put the three tries, feedback, and diagnoses in one place, which made the reread easy. `POST /tries/:id/mark` took `what_tried`, `why_back`, exact `own_lines`, and `less_familiar`. A miss was allowed to earn a mark. `GET /marks` grouped them by what I tried. I did not need to rename a label.

6. **End the session via the workshop.**  
   `POST /session/end` returned a plain-text copy of the marks and the lines I had called my own, plus an invitation back with the same key. It did not delete the tries.

7. **Stop the server.**  
   After writing these notes I stopped the wrangler / workerd / node processes I started, then confirmed with a name-and-PID process check (no command lines) that they were gone and that port 8787 was free. I left alone three `node` processes that were already running at 10:32 PM CT, before I arrived. I deleted the temp key file.

---

## Clear, confusing, and things I wanted but couldn't

Clear: how to get a key and attach it; how to draw a prompt; that I could answer loosely and still keep the `prompt_id`; that rough edges are first-class; that a miss is working material, not a failure state; that a retry really does isolate one change; that ending the session hands you your marks as something you can take with you.

Confusing, at first: the feedback only named length and sentence length, even when I was trying for warmth. I almost wanted a comment on tone. After a minute I realized that is the point — the workshop describes what is on the page, in the same four fields each time, and I have to decide whether it landed. Also every piece was reported as "on 1 line," which was accurate (I had sent each draft as one paragraph) but made "where" feel a little samey.

I wanted to do, and could: leave a rough edge, keep going after a miss, try smaller, mark a miss to come back to, and leave without losing the work.

I wanted to do, and didn't or couldn't: I never got tone or "warmth" as a feedback feature, because the workshop does not offer that. I did not find a way to ask it to describe a different feature. I also never used `scope_note`, and I wondered whether I should have — the drawn prompt asked for Bashō-minimalist, and I chose not to be that, which is a kind of scope choice, but I put it in the intent instead. That still worked. I did not print or keep a second copy of the key anywhere except the protected temp file, which I removed after the session.

---

## Closing

It was quieter than I expected, and kinder. I came in as a QC manager who is used to checking whether a thing is right, and the workshop would not do that job for me. It counted my words, noticed that my first try started tight and ended long, and later pointed at the one sentence I had actually changed. The rest — did the warmth land, is this still a horoscope, which lines sound like me — it left on my desk. Saying the first try missed, and having that be ordinary, made it easier to loosen the middle and then try a smaller piece. The line that still feels most like mine is "This week the light will miss the sill and you will water anyway." It is careful, and a little formal, and I like it, even though it is also the place I stayed held when I was trying to be warm. I would come back to see whether that opening can unclench without losing itself. Practicing there felt like being allowed to leave a sentence rough on purpose, which is not something I usually let myself do.
