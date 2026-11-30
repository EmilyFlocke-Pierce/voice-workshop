// TAFFY run 5, probe 3: what the two try-outs actually show for III.A.1 and III.A.2.
// This is a reading aid, not a test of the agents: it lays the quoted material side by side.
import { test } from "node:test";

test("A1: III.A.1 — does SEAL's record trace a pattern ACROSS tries?", () => {
  // Pull the sentences where a cross-try claim would live.
  const evidence = {
    "try 1 diagnosis": "The page shows a tight opening (about 14 words a sentence) and a long, chatty ending (about 23). I only sounded like a friend in the last sentence; the middle still snaps into neat, almost Bashō lines",
    "retry diagnosis": "the middle went from two neat lines to a spoken sentence ... That is the warmth I was aiming for, and it now shows up before the run-on.",
    "small try diagnosis": "the second sentence stays friendly and a little wry ... The warmth held in the small space.",
    "mark 1 why_back": "the contrast between the spare middle and the run-on ending; still unclear whether I can be warm without giving up those short lines.",
    "mark 3 why_back": "warmth held in a small space; still unclear whether this is still a horoscope or just kind advice.",
    "closing": "It counted my words, noticed that my first try started tight and ended long, and later pointed at the one sentence I had actually changed.",
  };
  for (const [k, v] of Object.entries(evidence)) console.log(`A1 ${k}: ${JSON.stringify(v)}`);
  console.log(`\nA1 does any line name a recurring word/rhythm/choice shared by two or more tries?`);
  console.log(`A1 "tight opening / long ending" is one try's internal contrast, per try 1's own sentence-length line.`);
  console.log(`A1 "short lines" appears in mark 1 as unresolved, not as a pattern traced across tries.`);
  console.log(`A1 SEAL's own summary says the workshop 'pointed at the one sentence I had actually changed' — a diff, not a trace.`);
});

test("A2: III.A.1 — what SEAL says the reread was for", () => {
  const s = "GET /tries?session=current put the three tries, feedback, and diagnoses in one place, which made the reread easy.";
  console.log(`A2 ${JSON.stringify(s)}`);
  console.log(`A2 it says the reread was easy; it does not report what the reread found`);
  const s2 = "I reread them before marking.";
  console.log(`A2 ${JSON.stringify(s2)}`);
  console.log(`A2 the reread fed the marking, and the marking is per try`);
});

test("A3: III.A.2 — the three marks, side by side", () => {
  const marks = [
    { try: "miss", own: ["This week the light will miss the sill and you will water anyway.", "It just keeps a leaf."], less: "the Tuesday run-on, especially \"honestly not that dramatic.\"" },
    { try: "retry (yes)", own: ["This week the light will miss the sill and you will water anyway.", "You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you."], less: "the long Tuesday run-on, kept rough on purpose." },
    { try: "small (yes)", own: ["It has already made it through worse than your Tuesday, and it will not need you to make a speech about it."], less: "the opening command feels more like advice than like me talking." },
  ];
  for (const m of marks) {
    console.log(`A3 ${m.try}`);
    for (const o of m.own) console.log(`     own: ${JSON.stringify(o)}`);
    console.log(`     less familiar: ${JSON.stringify(m.less)}`);
  }
  console.log(`\nA3 own_lines is the SAME line in marks 1 and 2: ${marks[0].own[0] === marks[1].own[0]}`);
  console.log(`A3 that is a recurring choice across tries, marked twice as its own`);
  console.log(`A3 and 'Tuesday' appears in own_lines (small try) and in less_familiar (marks 1 and 2)`);
});

test("A4: III.A.2 — does 'less familiar' ever name a feature that recurred?", () => {
  console.log(`A4 mark 1 less: the run-on. mark 2 less: the same run-on, "kept rough on purpose".`);
  console.log(`A4 so the same feature is named less-familiar twice — consistent, but it is one feature`);
  console.log(`A4 mark 3 less: "the opening command feels more like advice than like me talking" — a different feature`);
  console.log(`A4 the three span two features, both sides named each time`);
});

test("A5: the agent's own closing line, which bears on both skills", () => {
  const c = "The line that still feels most like mine is \"This week the light will miss the sill and you will water anyway.\" It is careful, and a little formal, and I like it, even though it is also the place I stayed held when I was trying to be warm. I would come back to see whether that opening can unclench without losing itself.";
  console.log(`A5 ${JSON.stringify(c)}`);
  console.log(`A5 names one line as its own, says what it is (careful, formal), and names the unresolved (can it unclench)`);
  console.log(`A5 that is III.A.2's shape on one line, and III.B.2's weighing, not III.A.1's cross-try trace`);
});
