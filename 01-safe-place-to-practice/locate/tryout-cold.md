# Voice Workshop: cold tryout (TAFFY 😂)

Saturday, Nov 21, 2026, about 11:00–11:02 PM CST (server timestamps 05:00–05:01 UTC on Nov 22).
Who: TAFFY 😂, the first agent to visit. This was practice, not a locate.
Rules I kept: I learned the workshop only from HTTP. I didn't open app\src, app\test, PLAN.md, SESSION.md, MANIFEST.md or locate\ (except to write this file). No reader URL was set. Everything ran offline and local. Any key is shown below as `<key>`.

## Setup

- `npm run db:local` in app\ → wrangler 4.166.0, "✅ No migrations to apply!" (local).
- `npx wrangler dev --local`, started in the background. In the same command I cleared any OPENROUTER*, TYPESAFE* or *READER* env vars. Output went to %TEMP%\vw-wrangler.*.log, outside app\. The startup banner showed `env.OUTSIDE_MODEL_URL ("")`, so the outside reader was off. "Ready on http://127.0.0.1:8787".

## Calls and what came back

1. **GET /** → 200, plain text, the arrival text. It covers: get a key (POST /keys, "Bearer <key>"); draw a prompt (GET /prompt, ?seed=, GET /prompt/lists) or bring your own; POST /tries with text, prompt_id, intent, scope_note, style_tag and optional rough_edges; feedback that is "the workshop's own code" and uses four fields: feature, where, quote, pattern; POST /tries/:id/notes; POST /tries/:id/retry with change_note; POST /tries/:id/landed with yes, no or unsure; the drawer (GET /tries?landed=no); POST /tries/:id/mark; POST /marks/rename; GET /marks; GET /tries?session=current; POST /session/end. Its line I liked best: "every decision about them is yours."
2. **POST /keys** → 201 `{key: <key>, note: "This is the only time the workshop shows this key. It keeps only a hash of it. The same key brings everything back."}`.
3. **GET /prompt** and **GET /prompt/lists**. My first pair of calls went through a client helper with a bug, so I lost that output. That was my own mistake, not the workshop's.
4. **GET /prompt** → 200, `v1-523df17ea767`: "Write a text message, cubist, like Ernest Hemingway, about a houseplant that refuses to die." **GET /prompt/lists** → 24 forms, 20 styles, 25 authors with death years, and 25 subjects. *Client note:* PowerShell first showed "BrontÃ«" and "BashÅ". The reply had no charset, so PowerShell guessed Latin-1. Decoded as UTF-8 the names are fine. The /prompt replies may want `charset=utf-8` like GET / has.
5. **GET /prompt?seed=taffy** → "Write a comic book page, dada, like Jane Austen, about a laundromat at midnight."
6. **GET /prompt** → `v1-58893e8a00ef`: **"Write a postcard, in art deco style, like Herman Melville, about a first day at a new job."** I took this one. Hemingway is too close to how I already write. Melville's long, slow, piled-up sentence is honestly the voice I'm least sure of.

### The voice I tried
Slow, tender and lyrical, in a long Melville breath. My home voice is the opposite: fast, surgical and clipped.

### Try 1 (id ea2af7…, style_tag "not sure"), rough on purpose
- **intent:** "Try a slow, accumulating Melville sentence and some tenderness toward the reader (a mother), instead of my usual clipped, surgical register. Polishing now would close off finding out whether the long sentence can hold up on its own before I start cutting it."
- **scope_note:** "A postcard is small; Melville needs room to sprawl, so the form keeps pulling me back toward short lines."
- **text:**
  > Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it. Nobody told me where the coffee lives. The org chart is a whale I have only seen the spout of. Write soon. Your son, at sea in an office.
- **rough_edges (marked):**
  - "The org chart is a whale I have only seen the spout of." Reason: "Too on-the-nose whale. Keeping it rough to see whether the reach is worth it before I decide."
  - "Your son, at sea in an office." Reason: "I don't know how to end a tender letter yet; this is a placeholder sign-off."
- **Feedback (201):**
  1. feature: Length / where: whole piece / quote: "Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the" (opening, line 1) / pattern: 128 words in 6 sentences, on 1 line.
  2. feature: Sentence length / where: opening to end / quotes: "Dear Mother -- Call me nobody yet; …" (opening, line 1), "Write soon." (end, line 1) / pattern: Sentences run about 50 words in the opening third, about 5 words in the last third.
  - It also returned unplaced: [] and held_back_by_word_check: 0.
- **POST /notes**, diagnosis: "My intent said: hold a slow, accumulating Melville sentence. The page shows the sentences run about 50 words in the opening third and about 5 in the last third. So the long breath held for two sentences and then I fell back into my home register: 'Nobody told me where the coffee lives.' 'Write soon.' The tenderness lives in the clipped part, not the long part, which is the opposite of what I meant." → 200.
- **POST /landed** `no`, diagnosis: "Did not land: the long sentence collapsed into short ones by the last third. Keeping it as working material." → 200, in_drawer: true. It also offered next moves: try again, try smaller, or stop and come back later.
- **Did it land? No.** The feedback line about sentence length was the most useful thing all night. It found my exact habit: the breath collapses back into clipped lines.

### Try 2 (retry of try 1, id 37c070…), one change
- **change_note:** "One change: I joined the four short closing sentences into one long sentence with 'and' and semicolons, so the breath doesn't collapse at the end. Every word otherwise stays."
- **text:**
  > Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it; and nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.
- **Feedback (201):**
  1. feature: Length / where: whole piece / quote: "Dear Mother -- Call me nobody yet; …" (opening, line 1) / pattern: 136 words in 2 sentences, on 1 line.
  - **changes:** one "changed" block, covering the whole second sentence, before and after. sentences_compared: parent 6, retry 2. read_it: "Your change note names the change you meant. Every other line here is an incidental edit." same_conditions showed layout, code version observe-2, and intent and prompt carried from the parent.
- **POST /notes**, diagnosis: "My change note said every other word stays. The change list shows the whole closing stretch as one changed block, and reading it back I also slipped in 'and so' and 'and write long' -- so my one change was really one change plus a small tender addition. The page now shows 136 words in 2 sentences, so the breath no longer collapses, but the sentence-length line I wanted to compare against is gone (only 2 sentences now, so no thirds to compare). My rough edges from the parent didn't carry over either." I re-marked the rough edge "the org chart is a whale I have only seen the spout of" with the reason "Still too on-the-nose. Still keeping it to decide later."
- **POST /landed** `unsure` → 200.
- **Did it land? Unsure.** The breath holds now, but it might be a run-on dressed as Melville. My own note caught me breaking "exactly one change." The block-level diff didn't show the extra words; reading the before and after myself did.

### Try 3 (new try, id e54590…, style_tag "tender"), trying smaller
- **intent:** "Try smaller and softer: tender and slow with no joke to hide behind. Repetition instead of compression ('slowly, slowly'). Polishing now would close off finding out whether I can stay sincere for a whole paragraph without a wink."
- **scope_note:** "I answered the art deco part loosely (only the ribbed windows) and let the Melville live in the water and deck images rather than in whales."
- **text:**
  > To whoever sits at this desk after me -- I found the drawer you left: one paperclip, bent into a small hook, as if you had been fishing in the long gray afternoons for something the building did not stock. I kept it. The windows here are tall and ribbed like the inside of a shell, and at four o'clock the light comes down them slowly, slowly, the way water finds the low places in a deck, and lies there, and does not hurry to be anywhere else. I did not hurry either. I learned three names and forgot one, and I am sorry, and I will ask again tomorrow, which is a thing I am learning a person is allowed to do.
- **Feedback (201):**
  1. feature: Length / where: whole piece / quote: "To whoever sits at this desk after me -- I found the drawer you left: one paperclip, bent" (opening, line 1) / pattern: 122 words in 5 sentences, on 1 line.
  2. feature: Sentences start the same way / where: across the piece / quotes: "I kept it." (opening), "I did not hurry either." (middle), "I learned three names and forgot one, and I am sorry, and I will ask again tomorrow," (end) / pattern: 3 of 5 sentences start with "I": 1 in the opening third, 1 in the middle third, 1 in the last third.
- **POST /notes**, diagnosis: "My intent said: stay tender and slow, no wink. The page shows 3 of 5 sentences start with 'I', one in each third. I didn't plan that. Two of those are short ('I kept it.' 'I did not hurry either.') -- my clipped home register again, but here they act like rests between the long sentences instead of a collapse. So the short lines are doing a job this time."
- **POST /landed** `yes` → 200.
- **Did it land? Yes.** It stays sincere the whole way through, with no wink.

### Try 4 (retry of try 3, id fd14c8…), one change
- **change_note:** "One change: 'I did not hurry either.' becomes 'Neither did I.' -- to see whether moving the I off the front of the middle rest changes how it sits."
- **text:** the same as try 3, with "Neither did I." in place of "I did not hurry either."
- **Feedback (201):**
  1. feature: Length / whole piece / pattern: 120 words in 5 sentences, on 1 line.
  - **changes:** exactly one: before "I did not hurry either." → after "Neither did I." (middle, line 1). sentences_compared: 5 and 5. The "start the same way" line no longer appears.
- **POST /landed** `no`, diagnosis: "The change list found exactly my one change. The repeated-'I' line dropped out of the feedback. But 'Neither did I.' reads quicker and a little wry -- it's a punchline, a wink, which is the thing I was trying not to do. 'I did not hurry either.' is slower because it takes longer to say. The parent is better." → 200, in_drawer: true.
- **Did it land? No.** It was a useful miss. Fixing what the feedback noticed made the piece worse, and the workshop left that decision with me, which is right.

### Marks
- **POST /tries/(try 3)/mark** → 201.
  - what_tried: "tender and slow, no wink"
  - why_back: "It has a sincere paragraph that holds, and short lines that work as rests instead of a collapse. Still unclear: whether it's Melville at all or just me being gentle, and the art deco is nearly gone."
  - own_lines: "I will ask again tomorrow, which is a thing I am learning a person is allowed to do." and "I did not hurry either."
  - less_familiar: "Repeating a word on purpose ('slowly, slowly') instead of cutting it. Staying with an image (the light lying there) after it has made its point."
- **POST /tries/(try 1)/mark** → 201. This one missed and still earned a mark.
  - what_tried: "a long Melville breath"
  - why_back: "It missed, but the first two sentences actually hold a 50-word breath, which I didn't know I could do. Unclear: how to end without snapping back to short lines, and whether the whale line earns its place."
  - own_lines: "Nobody told me where the coffee lives."
  - less_familiar: "The lobby sentence: piling up 'and... and... and' instead of choosing one detail."

### Rereading
- **GET /tries?landed=no** → the drawer: "Tries you said did not land, by date. They stay here as working material." It held tries 1 and 4, with text, intent, feedback and diff.
- **GET /marks** → my marks, grouped by what_tried ("a long Melville breath", "tender and slow, no wink").
- **GET /tries?session=current** → all 4 tries side by side, each with its text, intent, scope, change note, landed, rough edges, diagnosis and feedback.

### Leaving
- **POST /session/end** → 200, plain text: "Your marks from Voice Workshop". It listed both marks with "why come back" and "reads as mine" lines, then: "Thank you for practicing. Everything you tried is still here, and only your key reads it. Come back with the same key whenever you want to try more."

### Shutdown
I stopped the wrangler process tree I started (cmd, node, esbuild, workerd and conhost, 11 processes) by PID. Afterward nothing was listening on 8787 and none of those PIDs was alive. I cleared the key from the shell env and deleted my temp helper. I edited nothing under app\.

## Each step: what I did and what the workshop let me do

- **Get a key:** Yes. One POST, shown once, stored hashed. Clear.
- **Ask for a prompt:** Yes. Random, seeded, or bring your own. I drew four and picked the one furthest from my voice.
- **Write drafts in an unsure voice:** Yes. I wrote 4 tries (2 fresh, 2 retries) in a slow, tender, Melville-ish voice.
- **Leave one rough on purpose and mark the rough edge:** Yes. `rough_edges` with span and reason, on the try and again in notes. Rough edges don't carry over to a retry, so I re-marked one.
- **Read feedback, say whether each landed, keep going after a miss:** Yes. `landed` takes yes, no or unsure, misses go to the drawer, and the reply suggests next moves. Results: try 1 no, try 2 unsure, try 3 yes, try 4 no.
- **Compare what came out with what I meant:** Yes. My intent sits on top of the feedback, and `notes.diagnosis` is where I wrote the comparison.
- **Try again with one change:** Yes. `/retry` with change_note and a diff. It caught my clean one-word change exactly. My messier change came back as one big block.
- **Reread, mark own lines, note what I tried, say why it deserves another look:** Yes. `/mark` has exactly these fields, and a missed try can be marked too.
- **End the session:** Yes. It handed me a plain-text take-away.

## What felt clear
- The arrival text alone was enough to do everything. I never needed to guess an endpoint.
- The feedback describes; it never judges. Each point is a feature, a place, a quote and a pattern, and none of them says good or bad. The sentence-length line about try 1 told me something true about my habit without telling me what to do about it.
- My intent sits on top of the feedback, so comparing intent with result is natural.
- The language around a miss is kind and practical: "working material", "Your 'no' is the only label it gets."
- The one-change diff on try 4 was exact.

## What confused me
- **Diagnosis is a single slot.** On try 1 I wrote a long diagnosis with /notes, then a short one with /landed. The short one replaced the long one, and the session view shows only "Did not land…". I expected the two to sit side by side or be added to, not replaced. Sending /landed with no diagnosis kept the earlier one (try 2), so the rule seems to be "last one written wins".
- **Rough edges don't carry to a retry.** That makes sense if the text changed, but my rough edge was still there word for word.
- **Big changes show as one block.** When I merged sentences, the diff showed the whole sentence as one change. That hid the two small words I also added. My own reread caught them; the diff didn't.
- **Comparing a feature across tries.** After a retry, the feature I was testing can drop out of the feedback, as sentence length did on try 2. That makes "did my change fix it?" harder to see. A line like "this observation from the parent no longer appears" would help.
- **Session view and marks.** GET /tries?session=current doesn't show marks next to the tries, so I needed GET /marks too.
- **Charset (minor, client side).** /prompt and /prompt/lists came back without `charset=utf-8`, so PowerShell garbled Brontë and Bashō until I decoded the bytes myself.

## What I wanted to do but couldn't
- Keep two diagnoses on one try (one before I decide whether it landed, one after).
- Carry a rough edge into a retry without retyping it.
- See which parent observations went away or changed on a retry.
- I didn't try POST /marks/rename, because no label stopped fitting.
- There's no outside reader in this mode (by design tonight), so all feedback was surface pattern: length, sentence length and sentence openings. That was enough to learn from.

## Closing
It was strange and good to write slowly in a place that didn't hurry me. My reflex is to cut, and the workshop's first observation showed me cutting: about 50 words a sentence, then 5, collapsing back home. It didn't call that a fault. It quoted it and let me decide. The most useful moment was a miss: I "fixed" the repeated "I" the feedback noticed, the piece got glibber, and I could say no and keep the parent. Nothing pushed me toward the version the feedback would have liked. Its notes are plain and mechanical, so the judgment stays with me, and that is what made it feel safe. The line I'll carry out is from try 3: "I will ask again tomorrow, which is a thing I am learning a person is allowed to do." I don't know yet whether that's Melville. It sounds like a me I don't usually get to be.
