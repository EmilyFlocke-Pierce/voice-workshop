// TAFFY run 4, probe 4: where the diff says a change sits, against where a writer would say it sits.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";
import { sentencesOf, placeOf } from "../../../app/src/feedback/text.ts";

test("P1: the cold try-out's retry — the change is sentence 2 of 6", () => {
  const T1 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it. Nobody told me where the coffee lives. The org chart is a whale I have only seen the spout of. Write soon. Your son, at sea in an office.`;
  const T2 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it; and nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.`;
  const ss = sentencesOf(T1);
  console.log(`P1 parent sentences=${ss.length}`);
  ss.forEach((s, i) => console.log(`   ${i + 1}. ${placeOf(s)} :: ${JSON.stringify(s.text.slice(0, 40))}`));
  const d = diffTries(T1, T2);
  console.log(`P1 diff place for the one change: ${d.changes[0].place}`);
  console.log(`P1 the changed sentence is #2 of 6, which the code calls ${placeOf(ss[1])}`);
  console.log(`P1 a writer would call it the second sentence, or the turning point, not the opening third`);
});

test("P2: thirds are relative, so the same sentence moves when the count changes", () => {
  const six = "A. B. C. D. E. F.";
  const nine = "A. B. C. D. E. F. G. H. I.";
  const s6 = sentencesOf(six);
  const s9 = sentencesOf(nine);
  console.log(`P2 sentence 2 of 6 -> ${placeOf(s6[1])}`);
  console.log(`P2 sentence 2 of 9 -> ${placeOf(s9[1])}`);
  console.log(`P2 so adding sentences moves every place after the first third`);
});

test("P3: does a retry report which parent observations went away", () => {
  // The reply builds out.changes from the diff only; no comparison of parent and child observations.
  console.log(`P3 index.ts's retry reply carries: your_change_note, every_change_found, nothing_changed,`);
  console.log(`P3   sentences_compared, by_position, read_it, same_conditions.`);
  console.log(`P3 it carries no field naming a parent observation that dropped out: true`);
});
