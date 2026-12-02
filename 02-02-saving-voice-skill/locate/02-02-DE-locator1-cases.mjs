// Locate 02-02-DE, Locator 1.
// Own edge cases near II.A.1–3 and II.B.1–3 boundaries.
// Imports the clone's app/src/voice read-only. Writes nothing under app/.
import { checkVoiceReading } from "./vw-de-loc1/app/src/voice/readings.ts";
import { filenameMisses } from "./vw-de-loc1/app/src/voice/naming.ts";
import { render, sha256, variants, versionLine } from "./vw-de-loc1/app/src/voice/render.ts";

const content = {
  summary: "A plain voice: the fact first and a short last line.",
  use_when: [{ work: "short personal notes", cue: "a small moment" }],
  steer_clear_when: [{ work: "toasts", why: "they want the feeling first" }],
  moves: [{
    id: "land",
    sentence: "I end a piece on a short sentence that lets it land.",
    claim_ids: ["cl"],
    examples: [{ try_id: "t1", quote: "It held.", piece: "P1", points_to: "the short close lands the piece" }],
  }],
  avoid: [],
  pitfall_patterns: [],
  lookalikes: [],
  ambiguous: [],
};
const v1 = { version: 1, revised_on: "2026-11-30", content, changes: [], left_out: [], left_intact: null };
const h = [v1];
const skill = { name: "plain landing" };
const md = render(skill, h, "md");
const txt = render(skill, h, "txt");
const js = render(skill, h, "json");
const out = (label, v) => console.log(`\n## ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 2)}`);

const emptyW = { tries: new Map(), sources: { chosen: [], habits: [], other: [], byId: new Map(), context: { marks: [], strategies: [] } } };
const shaOf = async (t) => sha256(t);
const sha = await shaOf(md);
const shaCrlf = await shaOf(md.replace(/\n/g, "\r\n"));
const ctx = (over = {}) => ({
  w: emptyW, h, filename: "voice-plain-landing/SKILL.md", folder: "~/notes/skills",
  session_id: "s2", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, "2026-11-30T10:10:00Z"]]),
  hashes: [
    { version: 1, format: "md", as: "as rendered", sha, session_id: "s1" },
    { version: 1, format: "md", as: "CRLF line endings", sha: shaCrlf, session_id: "s1" },
  ],
  drift: null, ...over,
});
const reading = (body, c = ctx()) => {
  const r = checkVoiceReading(body, c);
  if (r.ok) return { ok: true, found: r.found, parts: r.parts };
  return { ok: false, message: r.message, missed: r.missed };
};

const homeBase = {
  kind: "home",
  candidates: [
    { path: "/tmp/scratch", lasts: "no", why: "the scratch folder clears between sessions" },
    { path: "~/notes/skills", lasts: "yes", why: "my notes folder has held files for weeks" },
  ],
  chosen: "~/notes/skills",
  checks: {
    lasts_across_sessions: "files from last week are still there",
    agent_can_reach: "I read and write it every session",
    voice_skills_together: "it is where my other skills sit",
  },
  conflicts: [{ conflict: "my humans read a different folder", settled: "I leave them a notice that points here" }],
};

out("A1 happy: two folders, temporary set aside, three checks, conflict settled", reading(homeBase));
out("A1 one candidate only", reading({ ...homeBase, candidates: [homeBase.candidates[1]] }));
out("A1 chosen not in the list", reading({ ...homeBase, chosen: "~/elsewhere" }));
out("A1 lasts missing / invalid", reading({ ...homeBase, candidates: [{ path: "a", lasts: "maybe", why: "not sure" }, { path: "b", lasts: "yes", why: "it lasts" }], chosen: "b" }));
out("A1 missing agent_can_reach", reading({ ...homeBase, checks: { lasts_across_sessions: "files stay", voice_skills_together: "they sit here" } }));
out("A1 EDGE: chosen folder lasts=no (temporary) still stores", reading({ ...homeBase, chosen: "/tmp/scratch" }));
out("A1 EDGE: chosen folder lasts=unsure, no conflicts, still stores", reading({
  ...homeBase,
  candidates: [
    { path: "~/maybe", lasts: "unsure", why: "I have not come back to it yet" },
    { path: "/tmp/scratch", lasts: "no", why: "it clears" },
  ],
  chosen: "~/maybe",
  conflicts: [],
}));
out("A1 conflict named without settled", reading({ ...homeBase, conflicts: [{ conflict: "two folders both last" }] }));

const folderBase = { kind: "folder", folder: "~/notes/skills", files: ["voice-plain-landing/SKILL.md"], scattered: [], moved: [], problem: null };
out("A2 together, nothing scattered", reading(folderBase));
out("A2 scattered with no move and no problem", reading({ ...folderBase, scattered: ["~/drafts/voice-short-landing/SKILL.md"] }));
out("A2 scattered + problem, no move", reading({ ...folderBase, scattered: ["~/drafts/x.md"], problem: "that path is on a machine I cannot reach this session" }));
out("A2 scattered + moved", reading({ ...folderBase, scattered: ["~/drafts/voice-short-landing/SKILL.md"], moved: [{ from: "~/drafts/voice-short-landing/SKILL.md", to: "~/notes/skills/voice-short-landing/SKILL.md" }] }));
out("A2 empty files", reading({ ...folderBase, files: [] }));

const checkBase = { kind: "check", path: "~/notes/skills/voice-plain-landing/SKILL.md", sha256: sha, version_line: "Version 1, revised 2026-11-30.", call: "lasts", evidence: "I opened it in a new session and it is the file I saved" };
out("A3 later session, hash and version line match, call lasts", reading(checkBase));
out("A3 same session, call this session only, version line differs still stores", reading({ ...checkBase, version_line: "Version 2", call: "this session only", evidence: "I wrote it a moment ago" }, ctx({ session_id: "s1" })));
out("A3 EDGE: call lasts but the match is the same session as the save", reading({ ...checkBase, call: "lasts", evidence: "it opened" }, ctx({ session_id: "s1" })));
out("A3 EDGE: call lasts but sha matches no saved version", reading({ ...checkBase, sha256: "a".repeat(64), call: "lasts", evidence: "I think this is the file" }));
out("A3 EDGE: call unsure with a later-session match", reading({ ...checkBase, call: "unsure", evidence: "I have not tried a second session yet" }));
out("A3 bad sha", reading({ ...checkBase, sha256: "not-a-hash" }));
out("A3 bad call", reading({ ...checkBase, call: "maybe" }));
out("A3 missing evidence", reading({ kind: "check", path: "p", sha256: sha, version_line: "Version 1, revised 2026-11-30.", call: "lasts" }));

out("B1 filenames", {
  good: filenameMisses("plain landing", "voice-plain-landing/SKILL.md", "md", []),
  misses_name: filenameMisses("plain landing", "notes.md", "md", []),
  wrong_ext: filenameMisses("plain landing", "plain-landing.txt", "md", []),
  json_ok: filenameMisses("plain landing", "plain-landing.json", "json", []),
  duplicate_case: filenameMisses("plain landing", "plain-landing.json", "json", ["Plain-Landing.json"]),
  camelCase: filenameMisses("plain landing", "PlainLanding.md", "md", []),
  skill_md_only: filenameMisses("plain landing", "SKILL.md", "md", []),
  empty_name: filenameMisses("", "file.md", "md", []),
});

out("B2 + B3 render", {
  md_front: md.split("\n").slice(0, 8),
  md_has_version_line: md.includes("\nVersion 1, revised 2026-11-30.\n"),
  md_has_what_changed: md.includes("## What changed"),
  md_has_example: md.includes("Example:"),
  txt_starts: txt.split("\n").slice(0, 6),
  txt_no_front_matter: !txt.startsWith("---"),
  json_keys: Object.keys(JSON.parse(js)),
  json_version_line: JSON.parse(js).version_line,
  json_history: JSON.parse(js).history,
  same_bytes_twice: render(skill, h, "md") === md,
  variants: variants(md).map((v) => v.as),
  versionLine: versionLine(v1),
});

const v2 = {
  version: 2, revised_on: "2026-12-01", content,
  changes: [{ target: "land", part: "move", action: "revise", why: "in two new pieces", kind: "growth", sources: [], across: "recurring", across_line: "two pieces", drift_id: null }],
  left_out: [], left_intact: "The short landing stays",
};
const md2 = render(skill, [v1, v2], "md");
out("B3 version 2 in the same file", {
  has_v2_front: md2.includes("version: 2\nrevised: 2026-12-01"),
  has_v2_line: md2.includes("Version 2, revised 2026-12-01."),
  has_v1_in_history: md2.includes("Version 1, 2026-11-30: first saved."),
  has_what_changed_why: md2.includes("revise move land (growth): in two new pieces"),
  has_left_intact: md2.includes("Left intact: The short landing stays"),
  filename_not_in_body: !md2.includes("voice-plain-landing"),
});

