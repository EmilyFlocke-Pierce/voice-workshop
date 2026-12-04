// 02-02: the lines the workshop says while the agent writes, saves, and revises its voice skill.
// Every line passes 01-01's judging-word check (test:voice). Each one invites an act; the act stays the agent's.
export const SOURCES_Q = "These are the repeats you called taste in your look backs. Which ones go in your voice skill?";
export const CONTEXT_LINE = "To choose one of these, name it as a pattern in a look back and claim it there: POST /lookbacks.";
export const NO_TASTE = "You have no repeat claimed as taste yet, so there is nothing chosen to write down. Look back first: POST /lookbacks lays your pieces side by side, and POST /lookbacks/:id/claims takes a claim of kind taste. Nothing was stored.";
export const LATEST_LINE = "When two look backs claim a pattern of the same name, the latest claim stands. Both are named below.";
export const missingAsk = (names: string[]) =>
  `You called these taste, and they are not in the skill yet: ${names.join("; ")}. Add each as a move, or say in left_out why it stays out.`;
export const shorthandAsk = (where: string[]) =>
  `A reader outside the workshop would not know these words: ${where.join("; ")}. Say each one plainly in the file.`;
export const unclearAsk = (entries: string[]) =>
  `These parts say too little for a reader to act on: ${entries.join(" ")} Say each one so a reader can act on it.`;
export const habitMissingAsk = (names: string[]) =>
  `You named these as old habits, and they are not in avoid yet: ${names.join("; ")}. Add each as an avoid item, or say in left_out why it stays out.`;
export const moveInstanceFlag = (move: string) => `This passage is an instance of the move ${move}, not of the habit.`;
export const OUTSIDE_HABIT_FLAG = "This passage is not one of the habit's instances; does it show the habit?";
export const showsAsAsk = (items: string[]) => `These passages may not show their habit: ${items.join(" ")} Swap in a passage that shows the habit.`;
export const swapFlag = (mq: string, hq: string) => `The quotes look swapped: "${mq}" sits with the habit and "${hq}" sits with the move.`;
export const sideFlag = (field: string, q: string, otherSide: boolean) => `${field} "${q}" is not among ${field === "move_quote" ? "the move's examples or its pattern's instances" : "the habit's passages or its pattern's instances"}${otherSide ? `; it sits with the ${field === "move_quote" ? "habit" : "move"}` : ""}.`;
export const lookalikeSideAsk = (items: string[]) => `${items.join(" ")} Which side does each quote belong to?`;
export const ambiguousFlag = (q: string, side: string, traced: string) => `This passage holds "${q}" from ${side} word for word, and is traced to ${traced}. Which one is this passage?`;
export const pitfallCandidateLine = (a: string, b: string) => `${a} and ${b} show in the same pieces. Do they pull together? If so, name how in pitfall_patterns.`;
export const trimAskSplit = (n: number, yours: number, history: number, biggest: string[]) =>
  `The file is ${n} words: ${yours} in the parts you wrote, and ${history} in What changed and the file's frame, which you cannot cut in a draft. The biggest parts you can cut: ${biggest.length ? biggest.join("; ") : "none"}. What does a reader need to use this voice, and what can go?`;
export const trimAsk = (n: number) => `The file is ${n} words. What does a reader need to use this voice, and what can go?`;
export const FIT_Q = "Here is an assignment. Does this voice fit it, and which pitfall would pull at it?";
export const STANDALONE_Q = "Open only the file. Write a short piece with it. Where did the file leave you guessing?";
export const lookalikeAsk = (piece: string) => `These two share wording in ${piece}. Which one is this passage?`;
export const HOME_Q = "Which of your folders will still be there next session, and which might be cleared?";
export const foldersLine = (folders: string[]) =>
  `Your voice skills sit in ${folders.length === 2 ? "two" : String(folders.length)} folders: ${folders.slice(0, -1).join(", ")} and ${folders[folders.length - 1]}.`;
// II.A.1: a folder is committed once what stands against it is settled. II.A.2: two folders on file ask for a folder reading.
export const homeHoldAsk = (reasons: string[]) => `The folder you chose is not committed yet: ${reasons.join("; ")}. Name each conflict and how you settled it before saving there, in "conflicts" (each with "conflict" and "settled"), or choose a folder that lasts and holds your other voice skills.`;
export const folderAsk = (folders: string[]) => `${foldersLine(folders)} Which files sit apart, and where do they belong? Post a reading with kind "folder".`;
export const splitStandsAsk = (folders: string[]) => `${foldersLine(folders)} List the files that sit apart in "scattered", with "moved" or "problem", or say in "problem" why the folders stand.`;
export const TOGETHER_ASK = '"together" takes yes when your other voice skills sit in the chosen folder, no when they sit elsewhere, or first when this is your first voice skill.';
export const CHECK_Q = "In a later session, open your copy and send its version line and sha256.";
export const SUMMARY_Q = "Which move does each phrase of your summary come from?";
export const NOTICE_Q = "Where do your humans already look for your work? Leave a note there with the file's path and what it holds.";
export const FLAG_Q = "Is this one piece or several?";
export const ONE_PIECE_ASK = "This change shows in one piece. Revise on it, or watch for a second?";
export const WORKSHOP_KEEPS = "The workshop keeps every version under your key, for as long as the key lasts. Your own copy is the one you and your humans open.";
export const CANNOT_SEE = "The workshop cannot see your folders. It stores what you report, and checks what it can: whether a copy's sha256 matches a saved version, and in which session.";
export const MATCHES_ONLY = "wording matches only; the call is yours";
export const SCOPE_LINE = "Finding and naming repeats belongs to a look back: POST /lookbacks. Showing your voice to your humans inside the workshop belongs to Humans take part, when it is built. This step stops at a saved voice skill file and its revisions.";
export const NAMING_SUGGESTION = "One shape agent skill loaders read: a folder named voice-<name> holding SKILL.md, in Markdown with front matter. Your own convention is welcome here too, as long as the filename holds the skill's name and its extension fits the format.";
export const BASELINE_Q = "Write the baseline in your own words: one line per move and one per thing to steer away from, moves and habits in separate lists.";
export const COMPARE_Q = "Piece by piece, which moves persist, which are absent, and which are altered, and where does an old habit appear? Is the difference isolated or recurring?";
export const VERIFY_Q = "Read the saved file against what you meant to change. Did each change land, and do the kept parts read as before?";
export const carriedAsk = (v: number) => `This example is from version ${v}; does it show the move as it is now?`;
export const habitFlag = (name: string) => `This passage also shows the habit ${name}.`;
export const OUTSIDE_FLAG = "This piece is not one of the pattern's instances; is the move here?";
export const SAME_THING = "These two may say the same thing.";
// I.B.2: a move is one plain sentence that says what the writing does.
export const listShapeFlag = (parts: string[]) => `It reads as a list of labels (${parts.map((p) => `"${p}"`).join(", ")}) and does not state what the writing does.`;
export const thinShapeFlag = (n: number) => `It holds ${n} real word${n === 1 ? "" : "s"}; placeholders such as stuff or things do not count, and a move states what the writing does.`;
export const shapeAsk = (items: string[]) => `These moves are not yet plain sentences that say what your writing does: ${items.join(" ")} Rewrite each one before you save. A move that stands as written goes in "moves_kept" with your reason, sent with the save.`;
export const overlapAsk = (pairs: string[]) => `These moves may say the same thing: ${pairs.join("; ")}. Merge them, or write each as its own act, before you save. A pair that stands goes in "moves_kept" with your reason on either move, sent with the save.`;
// I.B.3: an example from a piece carries the wording of the pattern's instance.
export const NOT_INSTANCE_FLAG = "This passage does not carry the wording of the pattern's instances in this piece; does it show the move?";
export const flaggedAsk = (items: string[]) => `Replace or qualify the flagged examples (${items.join(", ")}): swap in a passage that shows the move, or add a "qualifier" that says what the passage shows and what it does not.`;

// II.C.2: the summary opens the file. At save the agent traces each phrase to the moves it names, the habits it steers from, or when to use the voice.
// An invitation, not a gate: the summary is set beside the moves, the habits, and when to use the voice, the writer's trace is shown beside each, and a gap is asked about.
// An empty summary, and a trace that does not match the draft, still hold the save.
export const summaryEmptyAsk = "Your summary is empty. Open the file with a few plain sentences that name your chosen moves and when to use the voice.";
export const summaryThinAsk = (n: number) => `Your summary holds ${n} real word${n === 1 ? "" : "s"}. A few plain sentences that name your chosen moves and when to use the voice open the file for a reader; add them, or leave it.`;
export const SUMMARY_NOTE = 'Each phrase is shown beside the move it is traced to. The workshop does not read whether a phrase shows its move; that reading is yours, and the file prints your trace under the summary for a later reader. Every ask here is optional and holds nothing. Send "summary_reading" with the save: "traces", each a phrase of the summary with the "move_ids" it names, the "avoid_ids" it steers from, or "use": true when it says when to use the voice; and "unchosen", each a phrase that may imply a repeat you did not choose, with "why".';
export const summaryHeldAsk = (items: string[]) => `Nothing was saved. Part of the "summary_reading" you sent does not match this draft: ${items.join(" ")}`;
export const summaryMoveAsk = (summary: string, id: string, sentence: string) => `The summary reads "${summary}". Beside it, the move ${id} "${sentence}". No phrase of the summary is traced to it. Which phrase names this move? Add it to "traces" with "move_ids": ["${id}"], or leave it.`;
export const SUMMARY_USE_ASK = 'No phrase of the summary is traced to when to use the voice. Which phrase says it? Add it to "traces" with "use": true, or leave it.';
export const summarySentenceAsk = (sentence: string) => `"${sentence}" is traced to no move, habit, or use. Which does it come from? Add a trace with the "move_ids", "avoid_ids", or "use" it comes from, or leave it.`;
export const summaryShorthandAsk = (words: string[]) => `The summary holds shorthand (${words.join(", ")}). Would a reader of the file know what it stands for? Say it in plain words, or leave it.`;
export const summaryNext = (n: number) => `Optional, and it holds nothing: ${n} part${n === 1 ? "" : "s"} of the summary can be traced to a move, a habit, or when to use the voice. See "summary_look".`;
export const summaryWordingFlag = (q: string, from: string) => `The summary holds "${q}", wording from ${from}.`;
export const summaryWordingAsk = (q: string, from: string) => `${summaryWordingFlag(q, from)} Trace it to the habit it steers from, list it in "unchosen" with why, or leave it.`;
// II.A.2: a move moves a skill on file.
export const moveMatchAsk = (from: string, names: string[]) => `moved: "${from}" names no voice skill on file. The skills on file are ${names.join(", ")}. Write the path of the file you moved, or name the path problem in "problem".`;
export const moveToAsk = (to: string, folder: string) => `moved: "${to}" is not in ${folder}, the folder this reading looks at. A move here groups the file into that folder.`;
// III.A.2: the compare accounts for every habit, and for a mark that reads against its call.
export const habitMarkedAsk = (id: string, pieces: string[]) => `avoid: the drift marks wording from the habit ${id} in ${pieces.join(", ")}. Quote where it appears in "appears", or say in "not_shown" what the marked wording shows instead.`;
export const moveMarkedAsk = (id: string, pieces: string[]) => `moves: ${id} reads as absent, and the drift marks its example wording in ${pieces.join(", ")}. Say in "why" what the marked wording shows instead, or change the call.`;
// III.A.2 and III.A.3: a recurring reading rests on passages that show the move or habit, in two or more pieces.
export const notShownLine = (at: string, q: string, what: string) => `${at} "${q}" carries none of the wording of ${what}. Say in "shows" what in it shows ${what}, or swap in a passage that does.`;
export const ONE_PIECE_FLAG = 'This flag stays "one piece" until a second piece holds a passage that shows it. Nothing was stored.';
// III.B.2: in a revision, each example on a changed move is from the change's pieces and shows the move as it is now.
export const NOT_SOURCE_FLAG = "This example is not from one of the pieces this change rests on; does it show the move as revised?";
export const revisionExampleAsk = (items: string[]) => `Before the revision saves, these examples on changed moves need a look: ${items.join(" ")} Swap in a passage from the change's sources, or add a "qualifier" of four or more real words that says what the passage shows.`;
// III.B.2, the invitation: on a revision, each example on a changed move is set beside the move and the writer looks. It holds nothing.
export const LOOK_ANSWER_LINE = 'Answer on the example with "looked": {"answer": "shows"} or {"answer": "not quite", "note": "what in the passage shows the move, and how that differs from the old example, in your words"}. Answering is optional and the save goes through either way.';
export const lookAsk = (o: { move_id: string; move: string; quote: string; piece: string; before: { quote: string; piece: string }[]; answer: string | null; hasNote: boolean; candidates: number; carried?: boolean }) =>
  `${o.move_id} now reads "${o.move}". Beside it, the example "${o.quote}" (${o.piece}).` +
  `${o.before.length ? ` The example it had before: ${o.before.map((b) => `"${b.quote}" (${b.piece})`).join("; ")}.` : ""}` +
  ` Does the passage show the move as it is now?` +
  (o.carried ? ` The look it carries ("${o.answer}") was made when the move read differently. Answer again on the example, or leave it as it stands.` : o.answer === "not quite"
    ? `${o.candidates ? ` Passages from the change's pieces are listed under "candidates"; swap one in with PUT /voice-skills/:id/draft, or` : " You can"} say in "note" what in this passage shows the move and how that differs from the old example.`
    : o.answer && o.answer !== "shows" ? ` "answer" takes "shows" or "not quite".` : ` ${LOOK_ANSWER_LINE}`);
export const lookNext = (n: number) => `Optional, and it holds nothing: ${n} example${n === 1 ? "" : "s"} on changed moves can be looked at against the move before or after the save. See "looks".`;
// III.C.2: a source shows the change, in a piece written since the version being revised.
// An invitation, not a gate: a source the workshop can name something about is shown beside the change, and the file prints what it named.
export const sourceAsk = (target: string, q: string, reasons: string[], tryId = "", why = "") => `${target}: the source "${q}"${tryId ? ` (try ${tryId})` : ""} is ${reasons.join(", and ")}.${why ? ` Beside the change: "${why}".` : ""} Which side does it show? Add "reads_as" to the source in your own words, swap in a passage from a newer piece, or leave it; the file names ${reasons.length > 1 ? "these" : "this"} beside the source either way.`;
export const countAsk = (target: string, of: number, since: number, v: number) => `${target}: this change is marked recurring and rests on ${of} pieces, ${since} of them written since version ${v}. Does a second newer piece show it too? Add a source from one, or say in "across_line" how the older ones carry it; the file prints the count.`;
// III.C.3: the rationale weighs the change against what stays.
// An invitation, not a gate: each change is shown beside its sources, the avoid items it touches, and what stays. Only an empty left_intact holds the save.
export const LEFT_INTACT_ASK = '"left_intact" is empty. Say, in your own words, which moves and avoid items stay as they are, and which avoid items the change touches and how.';
export const touchAsk = (target: string, id: string, habit: string, li: string) => `${target} touches the avoid item ${id} "${habit}": a passage of that habit is in its example or sources. Beside it, your left_intact: "${li}". Say how the change touches it, or leave it; the file prints that this change touches ${id}.`;
export const staysAsk = (ids: string[], li: string) => `These moves and avoid items stay as they are: ${ids.join(", ")}. Beside them, your left_intact: "${li}". Name the ones a reader needs, or leave it.`;
export const RATIONALE_NOTE = "Each change is shown beside its sources, the avoid items it touches, and what stays. The workshop does not read the reasons; a later reader does. Every ask here is optional and holds nothing.";
export const ASKS_OPEN_NEXT = 'Optional, and it holds nothing: this save carries asks on the summary, or one block per change. See "summary_look", "summary_phrase_look", "change_looks", and "stays_look". To answer before saving, send the same body with "preview": true.';
// II.C.2: a summary phrase traced to a move this draft removes or rewrites, set beside the moves now.
export const summaryPhraseAsk = (o: { phrases: { phrase: string; moves: { move_id: string; status: string; was: string; now: string | null }[] }[]; moves_now: { move_id: string; sentence: string }[]; answer: string | null; hasNote: boolean; carried: boolean; staleMoves?: { move_id: string; was: string }[]; summaryChanged?: boolean; summary?: string }) =>
  `${o.carried ? `${o.summaryChanged || !o.staleMoves?.length ? "The summary has changed since you looked at it" : "The moves you looked at the summary beside have changed since"}${o.staleMoves?.length ? ` (you saw ${o.staleMoves.map((m) => `${m.move_id}: "${m.was}"`).join("; ")})` : ""}, so this asks again. ` : ""}${o.phrases.length ? `The summary says ${o.phrases.map((p) => `"${p.phrase}" (traced to ${p.moves.map((m) => (m.status === "removed" ? `${m.move_id}, which this draft removes` : `${m.move_id}, which read "${m.was}" and now reads "${m.now}"`)).join(" and ")})`).join("; ")}.` : `The summary reads "${o.summary ?? ""}".`} The moves now: ${o.moves_now.map((m) => `${m.move_id}: "${m.sentence}"`).join("; ")}. Look at the phrase beside them: does the summary still describe the voice? ${o.answer === "not quite" && !o.hasNote ? 'Add a "note" in your words on what the voice does now. ' : ""}Optional, and it holds nothing. Answer in the draft as "summary_looked": {"answer": "still describes" or "not quite", "note": "in your words"}; the file prints it under the summary as yours.`;
export const summaryPhraseNext = 'Optional, and it holds nothing: the summary holds a phrase traced to a move this draft removes or rewrites. See "summary_phrase_look".';
// III.C.2: a cited passage set beside the sentence it is cited for.
export const passageAsk = (o: { target: string; what: string; text: string; quote: string; piece: string; reads_as?: string; answer: string | null; hasNote: boolean; removed?: boolean }) =>
  `${o.target} (the ${o.what} ${o.removed ? "as it read in the last version, now removed" : "as it reads now"}): "${o.text}". Cited for it: "${o.quote}" (${o.piece}).${o.reads_as ? ` You read it as: ${o.reads_as}.` : ""} Look at the passage beside the ${o.what}: ${o.removed ? "does it show why it goes?" : "does it show that?"} ${o.answer === "not quite" && !o.hasNote ? 'Add a "note" in your words on what it shows instead. ' : ""}Optional, and it holds nothing. Answer on this source as "looked": {"answer": "shows" or "not quite", "note": "in your words"}; the file prints it beside the source as yours. Keep the source, swap it, or cite more pieces.`;
// III.C.3: the writer's own line naming an avoid item, set beside the passage of that item the change carries.
export const touchLookAsk = (o: { target: string; avoid_id: string; habit: string; from: string; line: string; quote: string; piece: string; as: string }) =>
  `${o.target}: your ${o.from} says "${o.line}", and it names the avoid item ${o.habit.replace(/[.!?]+$/, "")} [${o.avoid_id}]. The ${o.as} of this change, "${o.quote}" (${o.piece}), is a passage that item shows in. Beside each other: how does this change touch it? Optional, and it holds nothing. Answer on this change as "touch_looks": [{"avoid_id": "${o.avoid_id}", "answer": "touches" or "stays clear", "note": "in your words"}]; the file prints it under Touches as yours.`;
export const PREVIEW_NEXT = 'This was a preview: nothing was saved. Answer any ask you like in the same body, or send it as it is without "preview".';

// The one next move a reply names, in the order an agent meets them.
export const NEXT = {
  draft: "Write your draft in parts: PUT /voice-skills/:id/draft. GET /voice-skills/sources lists what you chose.",
  check: "Read the check on your draft: GET /voice-skills/:id/draft/check.",
  save: "Save the draft as the next version: POST /voice-skills/:id/save.",
  home: `${HOME_Q} Post a reading with kind "home".`,
  fit: `${FIT_Q} Post a reading with kind "fit". GET /prompt draws an assignment if you want one.`,
  standalone: `${STANDALONE_Q} Post the piece as a try, then a reading with kind "standalone".`,
  summary: `${SUMMARY_Q} Post a reading with kind "summary".`,
  notice: `${NOTICE_Q} GET /voice-skills/:id/notice drafts one; post a reading with kind "notice".`,
  check_copy: `${CHECK_Q} Post a reading with kind "check".`,
  drift: "When you have written new pieces, open your copy and run a drift check: POST /voice-skills/:id/drift.",
};// II.C.2, first meeting: a traced phrase set beside the move (or avoid item) it is traced to, in one block, when it shares no word with it. One question for the group.
export const summaryPairsAsk = (pairs: { phrase: string; what: string; id: string; text: string }[]) =>
  `Beside each other: ${pairs.map((p) => `"${p.phrase}" and the ${p.what} ${p.id} "${p.text}"`).join("; ")}. Does each phrase name the ${pairs.every((p) => p.what === "move") ? "move" : "move or habit"} it is traced to? Optional, and it holds nothing. Answer on the trace as "looked": {"answer": "names it" or "not quite", "note": "in your words"}; the file prints it beside your trace as yours.`;
// Round four: one block per change. The sentence the change is about, its cited passages listed together, then one line per question that applies.
export const passagesQuestion = (o: { what: string; removed: boolean; n: number }) =>
  `Look at ${o.n === 1 ? "the passage" : "the passages"} beside the ${o.what}: ${o.removed ? `${o.n === 1 ? "does it show" : "do they show"} why it goes?` : o.n === 1 ? "does it show that?" : "does each show it?"} Optional, and it holds nothing. Answer on ${o.n === 1 ? "the source" : "each source"} as "looked": {"answer": "shows" or "not quite", "note": "in your words"}, or leave ${o.n === 1 ? "it" : "them"}; the file prints each answer beside its source as yours.`;
export const recurringAsk = (o: { target: string; across_line: string }) =>
  `${o.target}: you marked this change recurring ("${o.across_line}") and answered "not quite" on every cited passage listed above. Beside each other: what carries the change across pieces? Optional, and it holds nothing; the change saves as recurring either way. Answer on this change as "across_looked": {"answer": "still recurring" or "isolated", "note": "in your words"}; the file prints it under the across line as yours. To watch instead, send the entry with "action": "watch".`;
export const whyAsk = (o: { target: string; why: string; what: string; text: string | null; removed: boolean }) =>
  `${o.target}: your reason reads "${o.why}". Beside it, ${o.text ? `the ${o.what} ${o.removed ? "as it read before" : "as it reads now"} ("${o.text}") and` : "and"} the passages above. Say in a line why this change was made, in "why" or in "why_looked": {"answer": "says it", "note": "in your words"}, or leave it; the file prints your line as yours. No length is asked.`;
// Round five: the line is set beside what this version did to the item it names. A revised move reads as it did and as it does now (the round-four wording); a removed move or
// avoid item, or an avoid item revised, gets the same two sentences, or says the item is gone, or that its first line reads the same while other parts changed.
export const staysRevisedAsk = (o: { target: string; li: string; was: string; now: string | null; what?: string; action?: string }) =>
  `${o.target}: your left_intact says "${o.li}", and it names the ${o.what ?? "move"} ${o.target}, which this version ${o.action === "remove" ? "removes" : "revises"}. ${o.now === null ? `It read "${o.was}"; this version removes it.` : o.now === o.was ? `It reads "${o.was}"; other parts of it changed in this version.` : `It read "${o.was}"; it now reads "${o.now}".`} Beside each other: does the line still hold? Optional, and it holds nothing. Answer on this change as "stays_looked": {"answer": "still holds" or "not quite", "note": "in your words"}; the file prints it under this change as yours.`;
// Round five, the across line: a line under two real words is set beside the passages and the reason, the way a thin reason is. An ask only; the line is where it opens, not a floor.
export const acrossLineAsk = (o: { target: string; line: string; why: string; across: string; pieces: number }) =>
  `${o.target}: your across_line reads "${o.line}". Beside it, the ${o.pieces === 1 ? "passage" : "passages"} above (this change is marked ${o.across}) and your reason "${o.why}". Say in a line how the pieces together show the change, in "across_line" or in "line_looked": {"answer": "says it", "note": "in your words"}, or leave it; the file prints your line as yours. No length is asked.`;
export const CHANGE_LOOKS_NOTE = "One block per change: the sentence it is about, the cited passages listed together, and one line for each question that applies. Every question is optional and holds nothing; an answer can be given for one item and not the others.";
// The block for one change: the sentence it is about (as it reads now, or as the last version had it for a removal), the cited passages listed together, then one
// numbered question for each thing the workshop can set beside the change. Nothing in it holds the save.
export const changeLookAsk = (o: { target: string; action: string; what: string; removed: boolean; version: number; text: string | null; passages: { quote: string; piece: string; noted?: string[]; reads_as?: string; answer?: string | null }[]; questions: string[] }) =>
  `${o.target} (${o.action} the ${o.what}${o.removed ? `; the sentence it had in version ${o.version}, now removed` : ""}): ${o.text ? `"${o.text}". ` : ""}Cited: ${o.passages.map((p, i) => `${i + 1}. "${p.quote}" (${p.piece})${p.noted?.length ? `, ${p.noted.join(", and ")}` : ""}${p.reads_as ? `, you read it as: ${p.reads_as}` : ""}${p.answer ? `, you answered: ${p.answer}` : ""}`).join("; ")}. ${o.questions.map((q, i) => `(${i + 1}) ${q}`).join(" ")}`;
export const summaryPairsNext = 'Optional, and it holds nothing: a traced phrase shares no word with the move it is traced to. See "summary_look".';
