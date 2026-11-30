// TAFFY run 6, probe 3: the one stitch claim that may outrun the page.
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

test("J1: does try 2 contain a jellyfish, or anything only a jellyfish would be?", () => {
  console.log(`J1 T2 names a jellyfish: ${/jellyfish/i.test(T2)}`);
  console.log(`J1 T2 words: ${JSON.stringify((T2.match(/[a-z']+/gi) ?? []).join(" "))}`);
  const jellyOnly = ["tentacle", "pulse", "bell", "shimmer", "drift", "sting", "float", "gel"];
  for (const w of jellyOnly) console.log(`J1 T2 has "${w}": ${new RegExp(w, "i").test(T2)}`);
  console.log(`J1 so the creature is implied by "Pulse. / Pulse again." and "Moon-bell" but never named`);
});

test("J2: is the stitch's claim an overreach or a fair reading?", () => {
  const claim = "Both tries keep the jellyfish as a soft, ringing light";
  console.log(`J2 claim: ${JSON.stringify(claim)}`);
  console.log(`J2 T1 states it: ${/The jellyfish/.test(T1)}`);
  console.log(`J2 T2 implies it: pulse, bells, shimmer, no name`);
  console.log(`J2 the claim is defensible as a reading of the image carried forward, but "keep the jellyfish" reads as if T2 names it`);
  console.log(`J2 the quote STRIX offered for the thread comes from T1 ("The jellyfish") and from T2 ("Pulse.") — so the evidence is on both pages, the naming is on one`);
});

test("J3: does the second stitch make the same move any better?", () => {
  const thread = "It ties back to the first try by bringing work and tiredness in again, this time as an image rather than a moral.";
  console.log(`J3 ${JSON.stringify(thread)}`);
  console.log(`J3 "work and tiredness" is on T1's page ("spend a whole life / learning") and on T3's ("The long day, the tired hands")`);
  console.log(`J3 the moral/image distinction is checkable: T1 has "never had to study", T3 has no lesson`);
  console.log(`J3 so the knot stitch names a pattern that is on both pages, in words both pages carry`);
});

test("J4: what the thread would need to be fully grounded", () => {
  console.log(`J4 a fully grounded thread would name the shared feature in words both tries carry, e.g. "short lines and water imagery"`);
  console.log(`J4 T1 water: ${/water|tide|current/.test(T1)} | T2 water: ${/water|sea|tide/.test(T2)}`);
  console.log(`J4 both carry water imagery, so a water-based thread would be exactly grounded`);
});
