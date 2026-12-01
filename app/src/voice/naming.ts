// The filename check: the agent's own convention, held to three things the matrix names.
// It holds the skill's name, its extension fits the format, and no other voice skill under the key has it.
import { EXT, type Format } from "./render.ts";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function filenameMisses(name: string, filename: string, format: Format, others: string[]): string[] {
  const out: string[] = [];
  const n = slug(name);
  if (!n) out.push('"name" holds letters or numbers.');
  else if (!slug(filename).includes(n)) out.push(`The filename holds the skill's name ("${n}" in some form), so you and your humans can find it by name.`);
  if (!filename.toLowerCase().endsWith(EXT[format])) out.push(`A ${format} file ends in ${EXT[format]}.`);
  if (others.some((o) => o.toLowerCase() === filename.toLowerCase())) out.push("Another voice skill under your key has this filename. Each voice skill gets its own.");
  return out;
}
