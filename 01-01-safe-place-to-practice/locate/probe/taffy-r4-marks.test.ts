// TAFFY run 4, probe 3: the marks the cold try-out made, and the block that hid two words.
import { test } from "node:test";
import { diffTries } from "../../../app/src/feedback/diff.ts";

const T1 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it. Nobody told me where the coffee lives. The org chart is a whale I have only seen the spout of. Write soon. Your son, at sea in an office.`;
const T2 = `Dear Mother -- Call me nobody yet; the badge says VISITOR in chrome letters, and the lobby is all sunburst brass and fanned glass, a great gilded scallop of a room, and I stood in it this morning the way a green hand stands on a quarterdeck, not knowing which rope is his. The elevator rose like something sounding in reverse, up through floors of black lacquer and stepped silver, and when the doors parted there was a desk, and on the desk a plant, and beside the plant a stapler of such gravity that I dared not lift it; and nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.`;

test("M1: the marks, checked against the try text", () => {
  // The cold try-out's own_lines, tried against the try they were attached to.
  const marksT3 = [
    "I will ask again tomorrow, which is a thing I am learning a person is allowed to do.",
    "I did not hurry either.",
  ];
  const T3 = `To whoever sits at this desk after me -- I found the drawer you left: one paperclip, bent into a small hook, as if you had been fishing in the long gray afternoons for something the building did not stock. I kept it. The windows here are tall and ribbed like the inside of a shell, and at four o'clock the light comes down them slowly, slowly, the way water finds the low places in a deck, and lies there, and does not hurry to be anywhere else. I did not hurry either. I learned three names and forgot one, and I am sorry, and I will ask again tomorrow, which is a thing I am learning a person is allowed to do.`;
  for (const l of marksT3) console.log(`M1 exact span in try 3: ${T3.includes(l)} :: ${JSON.stringify(l.slice(0, 60))}`);
  const marksT1 = ["Nobody told me where the coffee lives."];
  for (const l of marksT1) console.log(`M1 exact span in try 1: ${T1.includes(l)} :: ${JSON.stringify(l)}`);
  console.log(`M1 both are verbatim: the exact-span check would have passed them`);
});

test("M2: the block that hid two words", () => {
  const d = diffTries(T1, T2);
  const c = d.changes[0];
  console.log(`M2 one change, kind=${c.kind}`);
  console.log(`M2 place=${c.place}`);
  console.log(`M2 before length=${c.before!.length} after length=${c.after!.length}`);
  // The two additions the try-out said the diff hid:
  for (const phrase of ["and so", "and write long"]) {
    const inBefore = (c.before ?? "").includes(phrase);
    const inAfter = (c.after ?? "").includes(phrase);
    console.log(`M2 ${JSON.stringify(phrase)}: before=${inBefore} after=${inAfter} -> visible as a diff unit: ${!inBefore && inAfter ? "no, it sits inside a whole-sentence change" : "n/a"}`);
  }
  console.log(`M2 the change is 1 block because the whole second sentence was rewritten; a block shows the sentence, not the words`);
});

test("M3: would a word-level read have found them", () => {
  const a = "Nobody told me where the coffee lives. The org chart is a whale I have only seen the spout of. Write soon. Your son, at sea in an office.";
  const b = "nobody told me where the coffee lives, and the org chart is a whale I have only seen the spout of, and so write soon, and write long, to your son, at sea in an office.";
  const aw = a.split(/\s+/);
  const bw = b.split(/\s+/);
  const added = bw.filter((w) => !aw.includes(w));
  console.log(`M3 words in the retry not in the parent: ${JSON.stringify(added)}`);
  console.log(`M3 "and" and "write" and "long" appear: the words were there to find at word level`);
});
