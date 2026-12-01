import { pathToFileURL } from "node:url";
const A = "C:/Users/hellz/Desktop/voice-workshop/app/src/";
const imp = (p) => import(pathToFileURL(A + p).href);
const { readDraft } = await imp("voice/content.ts");
const { buildSources } = await imp("voice/sources.ts");
const { render } = await imp("voice/render.ts");
const { draftCheck } = await imp("voice/check.ts");
const { planSave } = await imp("voice/save.ts");
const at = (n) => `2026-11-30T10:${String(n).padStart(2, "0")}:00Z`;
const T = (id, text, n, session = "s1") => ({ id, text, created_at: at(n), session_id: session, style: "plain" });
const P = [
  T("t1", "The kettle boiled at six. I felt the morning start without me. It held.", 1),
  T("t2", "There is a crack in the cup. Maybe it was always there. The tea went cold while I read. I minded less than I thought. Enough.", 2),
  T("t3", "The bus was late again. I was glad of the quiet. It held.", 3),
  T("t4", "There is a dog asleep on the step. Maybe he waits for someone. Fine.", 4),
];
const claimRow = (id, pattern_id, kind, n, interpretation, fn = null) => ({ id, pattern_id, kind, function: fn, future_intent: null, evidence: "[]", interpretation, qualifiers: null, created_at: at(n) });
const rows = {
  patterns: [
    { id: "pl", lookback_id: "L1", name: "short landing", inclusion_rule: "short last line", instances: JSON.stringify([{ piece: "P1", quote: "It held." }, { piece: "P3", quote: "It held." }]) },
    { id: "pf", lookback_id: "L1", name: "plain fact first", inclusion_rule: "fact opens", instances: JSON.stringify([{ piece: "P1", quote: "The kettle boiled at six." }, { piece: "P3", quote: "The bus was late again." }]) },
    { id: "pt", lookback_id: "L1", name: "There is opening", inclusion_rule: "opens with There is", instances: JSON.stringify([{ piece: "P2", quote: "There is" }, { piece: "P4", quote: "There is" }]) },
    { id: "pm", lookback_id: "L1", name: "maybe softening", inclusion_rule: "Maybe", instances: JSON.stringify([{ piece: "P2", quote: "Maybe it was always there." }, { piece: "P4", quote: "Maybe he waits for someone." }]) },
    { id: "pu", lookback_id: "L1", name: "one-word ending", inclusion_rule: "one word", instances: JSON.stringify([{ piece: "P2", quote: "Enough." }]) },
  ],
  pieces: ["t1", "t2", "t3", "t4"].map((t, i) => ({ lookback_id: "L1", label: `P${i + 1}`, try_id: t })),
  claims: [
    claimRow("cl", "pl", "taste", 1, "a short last line lets the piece land"),
    claimRow("cf", "pf", "taste", 2, "the fact comes before the feeling"),
    claimRow("ct", "pt", "default", 3, "it puts the reader in a waiting room before anything happens", "a habit, not a choice"),
    claimRow("cm", "pm", "default", 4, "Maybe takes back what the fact just said"),
    claimRow("cu", "pu", "unclear", 5, "I cannot tell yet"),
  ],
  marks: [], strategies: [],
};
const tries = new Map(P.map((t) => [t.id, t]));
const W = { tries, sources: buildSources(rows, tries) };
const ex = (try_id, quote, points_to = "it shows the move", qualifier) => ({ try_id, quote, points_to, ...(qualifier ? { qualifier } : {}) });
const LAND = { id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [ex("t1", "It held.", "the short close lands the piece")] };
const FACT = { id: "fact", sentence: "I open with a plain fact before any feeling.", claim_ids: ["cf"], examples: [ex("t1", "The kettle boiled at six.", "the fact comes before any feeling")] };
const THERE = { id: "there", claim_ids: ["ct"], habit: "Opening with There is.", effect: { said: "a waiting room", as_pitfall: "The reader waits for the piece to start." }, shows_as: [{ try_id: "t2", quote: "There is a crack in the cup." }], steer: "Start on the thing happening." };
const MAYBE = { id: "maybe", claim_ids: ["cm"], habit: "Softening with Maybe.", effect: { said: "takes back what the fact just said", as_pitfall: "The fact loses its weight." }, shows_as: [{ try_id: "t4", quote: "Maybe he waits for someone." }], steer: "Keep the fact and cut the Maybe sentence." };
const BASE = { summary: "A plain voice: the fact first and a short last line.", use_when: [{ work: "short personal notes", cue: "a small moment I want to set down" }], steer_clear_when: [{ work: "toasts and speeches", why: "they want the feeling first" }], moves: [LAND, FACT], avoid: [THERE, MAYBE], pitfall_patterns: [] };
const run = (tag, body, show = {}) => {
  const r = readDraft(W, body);
  if (!r.ok) { console.log(`${tag}: REFUSED ->`, r.missed.join(" | ")); return null; }
  const c = draftCheck(r.content, W, null, 100);
  const s = planSave([], r.content, {}, W, () => false, () => false);
  const out = { next: c.next, save: s.ok ? `v${s.rec.version} saved` : `${s.status} ${s.message} ${s.ask ?? ""}`, unclear: c.unclear.map((u) => u.entry), standalone_steer: c.standalone.steer_away_from };
  if (show.flags) out.flags = c.examples.map((e) => `${e.move_id}:${e.flags.join("/")}`);
  if (show.cand) out.candidates = c.lookalike_candidates.map((l) => `${l.move_id}/${l.avoid_id} ${l.ask}`);
  if (show.avoid) out.avoid = c.avoid.map((a) => `${a.id} shares:${a.shares_pieces_with.join(",")}`);
  if (show.keys) out.check_keys = Object.keys(c).join(",");
  if (show.render) out.render = render({ name: "plain" }, [{ version: 1, revised_on: "2026-12-01", content: r.content, changes: [], left_out: [], left_intact: null }], "md").split("\n").filter((l) => show.render.test(l));
  console.log(`${tag}:`, JSON.stringify(out, null, 1));
};
console.log("== I.C.1");
run("C0 baseline", BASE);
run("C1 avoid cites taste cl", { ...BASE, avoid: [{ ...THERE, claim_ids: ["cl"] }] });
run("C1b avoid cites unclear cu", { ...BASE, avoid: [{ ...THERE, claim_ids: ["cu"] }] });
run("C2 habit text unrelated to claim ct", { ...BASE, avoid: [{ ...THERE, habit: "Piling up adjectives around every noun." }, MAYBE] }, { render: /adjectives|Steer clear/ });
run("C3 second avoid item on ct invents a habit", { ...BASE, avoid: [THERE, MAYBE, { ...THERE, id: "semi", habit: "Overusing semicolons.", shows_as: [], steer: "Use full stops instead of semicolons." }] }, { render: /semicolons/ });
run("C4 one of two named habits left out (no maybe)", { ...BASE, avoid: [THERE] });
run("C5 said 'a'", { ...BASE, avoid: [{ ...THERE, effect: { said: "a", as_pitfall: "The reader waits for the piece to start." } }, MAYBE] }, { render: /What I said/ });
run("C5b said 'waiting'", { ...BASE, avoid: [{ ...THERE, effect: { said: "waiting", as_pitfall: "The reader waits." } }, MAYBE] });
run("C6 said = function 'a habit, not a choice'", { ...BASE, avoid: [{ ...THERE, effect: { said: "a habit, not a choice", as_pitfall: "The reader waits." } }, MAYBE] }, { render: /What I said/ });
run("C7 as_pitfall 'x'", { ...BASE, avoid: [{ ...THERE, effect: { said: "a waiting room", as_pitfall: "x" } }, MAYBE] }, { render: /pitfall/ });
run("C7b as_pitfall 'stuff'", { ...BASE, avoid: [{ ...THERE, effect: { said: "a waiting room", as_pitfall: "stuff" } }, MAYBE] });
run("C7c steer 'x' (contrast)", { ...BASE, avoid: [{ ...THERE, steer: "x" }, MAYBE] });
run("C8 as_pitfall unrelated to said", { ...BASE, avoid: [{ ...THERE, effect: { said: "a waiting room", as_pitfall: "My sentences run too long and lose the reader." } }, MAYBE] });
console.log("== I.C.2");
run("D1 shows_as []", { ...BASE, avoid: [{ ...THERE, shows_as: [] }, { ...MAYBE, shows_as: [] }] }, { render: /Shows as|There is|Maybe/ });
run("D2 shows_as off-habit sentence from a habit piece", { ...BASE, avoid: [{ ...THERE, shows_as: [{ try_id: "t2", quote: "The tea went cold while I read." }] }, MAYBE] }, { flags: 1, cand: 1, render: /Shows as/ });
run("D2b shows_as a chosen fact instance", { ...BASE, avoid: [{ ...THERE, shows_as: [{ try_id: "t3", quote: "The bus was late again." }] }, MAYBE] }, { flags: 1, cand: 1 });
run("D3 two avoid items share t2, no pitfall_patterns", { ...BASE, avoid: [THERE, { ...MAYBE, shows_as: [{ try_id: "t2", quote: "Maybe it was always there." }, { try_id: "t4", quote: "Maybe he waits for someone." }] }] }, { avoid: 1 });
run("D4 pitfall pattern how_they_pull 'x' steer 'y'", { ...BASE, pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "x", steer: "y" }] }, { render: /Together/ });
run("D5 pattern over two items that share no piece, claiming they recur together", { ...BASE, pitfall_patterns: [{ avoid_ids: ["there", "maybe"], how_they_pull: "They always come together in the same piece.", steer: "Cut both." }] }, { avoid: 1 });
run("D6 one named habit recurring: pattern of one", { ...BASE, avoid: [THERE], pitfall_patterns: [{ avoid_ids: ["there"], how_they_pull: "It recurs in two pieces and each one waits.", steer: "Cut it." }] });
run("D7 pattern names the same id twice", { ...BASE, avoid: [THERE], pitfall_patterns: [{ avoid_ids: ["there", "there"], how_they_pull: "It recurs in two pieces and each one waits.", steer: "Cut it." }] }, { render: /Together/ });
console.log("== I.C.3");
const FACTQ = { ...FACT, examples: [ex("t2", "The tea went cold while I read.", "a plain fact", "this is mid-piece, not the opening")] };
run("E1 candidate from a shared piece, qualified example", { ...BASE, moves: [LAND, FACTQ] }, { flags: 1, cand: 1 });
const LK_OTHER = { move_id: "land", avoid_id: "maybe", move_quote: { try_id: "t1", quote: "It held." }, habit_quote: { try_id: "t4", quote: "Maybe he waits for someone." }, boundary: "A short line that settles is the move; a short line that hedges is the habit." };
run("E2 one lookalike on another pair silences the fact/there candidate", { ...BASE, moves: [LAND, FACTQ], lookalikes: [LK_OTHER] }, { cand: 1 });
run("E3 lookalike with quotes swapped", { ...BASE, lookalikes: [{ move_id: "fact", avoid_id: "there", move_quote: { try_id: "t2", quote: "There is a crack in the cup." }, habit_quote: { try_id: "t1", quote: "The kettle boiled at six." }, boundary: "The move starts on a thing that happens; the habit says a thing exists." }] }, { render: /The move:|The habit:/ });
run("E4 ambiguous: habit instance verbatim traced to the fact move", { ...BASE, ambiguous: [{ passage: { try_id: "t2", quote: "There is a crack in the cup." }, features: ["a plain present-tense fact"], traced_to: "fact", boundary: "A fact is the move." }] }, { keys: 1, render: /It is the/ });
run("E5 ambiguous: move example verbatim traced to the habit, features not in passage", { ...BASE, ambiguous: [{ passage: { try_id: "t1", quote: "It held." }, features: ["it opens with Maybe", "it rhymes"], traced_to: "maybe", boundary: "x" }] }, { render: /It is the/ });
run("E6 ambiguous: mid-piece sentence traced to the opening-fact move", { ...BASE, ambiguous: [{ passage: { try_id: "t3", quote: "I was glad of the quiet." }, features: ["a plain past-tense sentence"], traced_to: "fact", boundary: "A fact sentence is the move wherever it sits." }] });
console.log("== extra");
run("F1 habit 'x'", { ...BASE, avoid: [{ ...THERE, habit: "x" }, MAYBE] });
run("F2 lookalike boundary 'x'", { ...BASE, lookalikes: [{ move_id: "fact", avoid_id: "there", move_quote: { try_id: "t1", quote: "The kettle boiled at six." }, habit_quote: { try_id: "t2", quote: "There is a crack in the cup." }, boundary: "x" }] });
run("F3 two avoid items on the same claim, moves-side would say same thing", { ...BASE, avoid: [THERE, { ...THERE, id: "there2", habit: "Starting with a scene-setting line." }] }, { avoid: 1 });
