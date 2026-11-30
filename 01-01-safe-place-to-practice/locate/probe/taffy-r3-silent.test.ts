// TAFFY run 3, probe 7: how often does a clearly two-point line pass silently?
import { test } from "node:test";
import { splitLine, bundled } from "../../../app/src/feedback/split.ts";

const two = [{ quote: "a", place: "opening" }, { quote: "b", place: "end" }];
const line = (pattern: string) => ({ feature: "Punctuation", where: "across the piece", quotes: two, pattern });

type Read = { kind: "split" | "flagged" | "silent"; out: string };
function read(p: string): Read {
  const r = splitLine(line(p) as never);
  if (r.lines.length >= 2) return { kind: "split", out: r.lines.map((l) => l.pattern).join(" || ") };
  if (r.keptWhole.length) return { kind: "flagged", out: r.why ?? "" };
  return { kind: "silent", out: p };
}

// Two-point lines whose second half is a genuinely separate observation.
// The second verbs are drawn widely, half inside the code's list and half outside.
const SECOND_VERBS_IN_LIST = ["shifts", "thins", "tightens", "gather", "changes", "shorten", "lengthen", "cluster", "fade", "swell", "recur", "vanish"];
const SECOND_VERBS_OUTSIDE = ["darkens", "fractures", "falters", "hiccups", "crackles", "murmurs", "wanders", "stutters", "brightens", "sags", "curdles", "spikes"];

const FIRSTS = [
  "The rhythm tightens",
  "Dashes appear in the opening",
  "The pronoun shifts",
  "Punctuation gathers at the end",
  "Sentence length drops",
];

test("N: two-point lines, second verb inside the list vs outside", () => {
  let inSplit = 0, inOther = 0, outSplit = 0, outFlagged = 0, outSilent = 0;
  const silent: string[] = [];
  for (const f of FIRSTS) {
    for (const v of SECOND_VERBS_IN_LIST) {
      const r = read(`${f} and also the mood ${v} at the close.`);
      if (r.kind === "split") inSplit++; else inOther++;
    }
    for (const v of SECOND_VERBS_OUTSIDE) {
      const r = read(`${f} and also the mood ${v} at the close.`);
      if (r.kind === "split") outSplit++;
      else if (r.kind === "flagged") outFlagged++;
      else { outSilent++; silent.push(`${f} and also the mood ${v} at the close.`); }
    }
  }
  console.log(`\nN verb inside the list: split=${inSplit} other=${inOther} of ${FIRSTS.length * SECOND_VERBS_IN_LIST.length}`);
  console.log(`N verb outside the list: split=${outSplit} flagged=${outFlagged} SILENT=${outSilent} of ${FIRSTS.length * SECOND_VERBS_OUTSIDE.length}`);
  console.log(`N silent rate outside the list: ${((outSilent / (FIRSTS.length * SECOND_VERBS_OUTSIDE.length)) * 100).toFixed(0)}%`);
  for (const s of silent.slice(0, 8)) console.log(`   SILENT ${JSON.stringify(s)}`);
});

test("O: is a silently-bundled line reported by bundled()/?", () => {
  const p = "The rhythm tightens and also the mood darkens at the close.";
  const r = splitLine(line(p) as never);
  console.log(`O bundled()=${bundled(line(p) as never)} lines=${r.lines.length} keptWhole=${r.keptWhole.length}`);
  console.log(`O so the pipeline treats it as a clean single observation`);
});

test("P: what a writer would most plausibly type", () => {
  // Ordinary feedback vocabulary, not built to defeat the list.
  const plausible = [
    "The rhythm tightens at the close and also the mood darkens.",
    "The sentences shorten toward the end and also the tone flattens.",
    "The pronoun shifts to you and also the register drops.",
    "The images crowd the middle and also the voice falters at the close.",
    "Dashes thin at the close and also the syntax loosens.",
    "The opening runs long and also the ending rushes.",
    "Repetition climbs in the middle and also the rhythm thins at the close.",
    "The tense holds past and also the address stays formal.",
  ];
  for (const p of plausible) {
    const r = read(p);
    console.log(`P ${r.kind.padEnd(7)} ${JSON.stringify(p)}${r.kind === "split" ? `\n          -> ${r.out}` : ""}`);
  }
});
