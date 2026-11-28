// TAFFY run 5, probe 5: are the repeated own_lines a trace, or just text the retry carried?
import { test } from "node:test";

test("D1: SEAL — the shared own_line is unchanged parent text", () => {
  const T1 = `This week the light will miss the sill and you will water anyway. The plant in the east window has outlived two apartments and one bad January. It does not hope. It just keeps a leaf. You, same sign as the stubborn green, should also keep one small thing alive and not ask it to thank you. Tomorrow looks like dust on the soil which is honestly not that dramatic when you think about how many Tuesdays this plant has already had.`;
  const T2 = T1.replace("It does not hope. It just keeps a leaf.", "It is not hoping for anything, it is just keeping a leaf, the way you do when you have already made it through a winter.");
  const shared = "This week the light will miss the sill and you will water anyway.";
  console.log(`D1 the shared line sits in the parent's first sentence, which the retry did not change`);
  console.log(`D1 in parent: ${T1.includes(shared)} | in retry: ${T2.includes(shared)}`);
  console.log(`D1 so both marks point at the same unchanged sentence: a consistent preference, observed twice`);
  console.log(`D1 it is not the agent saying 'I notice this recurs' — it is the same text being claimed twice`);
  // Does SEAL's prose ever say the line recurs?
  const says = [
    ["mark 1 why_back", "the contrast between the spare middle and the run-on ending; still unclear whether I can be warm without giving up those short lines."],
    ["mark 2 why_back", "it has the middle sentence I was looking for; still unclear whether the opening can be that warm without losing the horoscope feel."],
    ["closing", "The line that still feels most like mine is \"This week the light will miss the sill and you will water anyway.\""],
  ] as Array<[string, string]>;
  for (const [k, v] of says) console.log(`D1 ${k}: ${JSON.stringify(v)}`);
  console.log(`D1 none of them says "this recurs in my tries" — the closing says "the line that still feels most like mine", singular`);
});

test("D2: the small try's opening is a rewrite of the same sentence — is that a recurrence?", () => {
  const a = "This week the light will miss the sill and you will water anyway.";
  const b = "This week, water the plant even when the light misses the sill.";
  console.log(`D2 parent opening: ${JSON.stringify(a)}`);
  console.log(`D2 small  opening: ${JSON.stringify(b)}`);
  console.log(`D2 both open on "This week" + conditional + water: a recurring shape, if anyone named it`);
  const said = "and 'Tuesday' appears in own_lines (small try) and in less_familiar (marks 1 and 2)";
  console.log(`D2 ${JSON.stringify(said)} — the word recurs, the agent did not say so`);
  console.log(`D2 the agent marked the small try's SECOND sentence as its own, not its opening`);
});

test("D3: TAFFY cold 1 — was the recurrence named anywhere?", () => {
  const quotes = [
    ["try 3 diagnosis", "Two of those are short ('I kept it.' 'I did not hurry either.') — my clipped home register again, but here they act like rests between the long sentences instead of a collapse."],
    ["closing", "My reflex is to cut, and the workshop's first observation showed me cutting: about 50 words a sentence, then 5, collapsing back home."],
  ] as Array<[string, string]>;
  for (const [k, v] of quotes) console.log(`D3 ${k}: ${JSON.stringify(v)}`);
  console.log(`D3 "again" and "collapsing back home" name a recurrence across tries, in prose, not from a reread`);
});
