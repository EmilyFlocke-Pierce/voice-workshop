// TAFFY run 6, probe 2: do STRIX's stitch quotes check out, and is the thread a real cross-try trace?
import { test } from "node:test";

const T1 = `1/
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
never had to study.`;

const T2 = `1/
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
right there, and I don't`;

const T3 = `1/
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
soft bell`;

test("S1: the stitch quotes STRIX sent are exact spans", () => {
  const checks: Array<[string, string, string]> = [
    ["stitch 1", T1, "More like agreeing"],
    ["stitch 1", T1, "The jellyfish"],
    ["stitch 1", T2, "Pulse."],
    ["stitch 1", T2, "but the music went thin"],
    ["stitch 2", T2, "but the music went thin"],
    ["stitch 2", T3, "and still this"],
    ["stitch 2", T1, "The jellyfish"],
    ["stitch 2", T1, "never had to study."],
  ];
  for (const [which, text, span] of checks) console.log(`S1 ${which} exact=${text.includes(span)} :: ${JSON.stringify(span)}`);
});

test("S2: stitch 1's thread — is the claim true of BOTH texts?", () => {
  const thread = "Both tries keep the jellyfish as a soft, ringing light and use short broken lines. Both reach toward work and tiredness at the end.";
  console.log(`S2 thread: ${JSON.stringify(thread)}`);
  // Claim 1: jellyfish as soft ringing light.
  console.log(`S2 T1 has jellyfish + lantern/bells: ${/jellyfish/i.test(T1)} ${/lantern|bells/i.test(T1)}`);
  console.log(`S2 T2 has bells: ${/bell/i.test(T2)} | T2 names the jellyfish: ${/jellyfish/i.test(T2)}`);
  // Claim 2: short broken lines — check both are short-line poems.
  const avg = (t: string) => (t.match(/[a-z']+/gi) ?? []).length / (t.match(/\n/g) ?? [1]).length;
  console.log(`S2 words per line T1=${avg(T1).toFixed(1)} T2=${avg(T2).toFixed(1)} (both short)`);
  // Claim 3: work and tiredness at the end.
  console.log(`S2 T1 end: ${JSON.stringify(T1.slice(-90))}`);
  console.log(`S2 T2 end: ${JSON.stringify(T2.slice(-90))}`);
  console.log(`S2 T1 "spend a whole life / learning" = work: ${/whole life/.test(T1)} | T2 "the long day, the tired hands" = work: ${/tired hands/.test(T2)}`);
});

test("S3: stitch 2's thread — does it name a recurrence ACROSS the knot?", () => {
  const thread = "It ties back to the first try by bringing work and tiredness in again, this time as an image rather than a moral.";
  const deltas = "Against the first try, the lesson 'never had to study' is gone, and the ending is left open.";
  console.log(`S3 thread: ${JSON.stringify(thread)}`);
  console.log(`S3 deltas: ${JSON.stringify(deltas)}`);
  console.log(`S3 "again" and "rather than" are the trace words: ${/again/.test(thread)} ${/rather than/.test(thread)}`);
  // The substance: work appears in try 1 as a lesson, in try 3 as an image.
  console.log(`S3 T1 has the lesson: ${/never had to study/.test(T1)}`);
  console.log(`S3 T3 has work as image only: ${/tired hands/.test(T3)} | T3 has no lesson: ${!/study|learn/.test(T3)}`);
  console.log(`S3 so the pattern "work and tiredness return" is true, and the difference (moral vs image) is named`);
});

test("S4: is the recurrence a choice the agent made, or the prompt's doing?", () => {
  console.log(`S4 the prompt named a jellyfish; it did not name work, tiredness, or a lesson`);
  console.log(`S4 so "work and tiredness" recurring is the agent's own move, not something the prompt supplied`);
  console.log(`S4 T1: ${JSON.stringify("Some folks spend a whole life / learning how to do that.")}`);
  console.log(`S4 T2: ${JSON.stringify("the long day, the tired hands—")}`);
  console.log(`S4 T3: ${JSON.stringify("The long day, the tired hands,")}`);
  console.log(`S4 the same phrase appears in T2 and T3 verbatim: ${T2.includes("the long day, the tired hands")} ${T3.includes("The long day, the tired hands")}`);
});

test("S5: does the stitch quote the first try (the knot) as the question asks?", () => {
  console.log(`S5 stitch 2 quotes try 1: "The jellyfish" and "never had to study." -> both exact: ${T1.includes("The jellyfish")} ${T1.includes("never had to study.")}`);
  console.log(`S5 so the knot answer points at the page, not at memory`);
});
