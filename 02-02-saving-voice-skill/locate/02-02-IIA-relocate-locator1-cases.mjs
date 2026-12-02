// Locate 02-02-IIA relocate, Locator 1.
// Re-runs DE II.A.1 / II.A.2 quirks and edges, plus fresh cases around the lift.
// Imports the clone's app/src/voice read-only. Writes nothing under app/.
import { checkVoiceReading } from "./vw-iia-relocate/app/src/voice/readings.ts";
import * as Q from "./vw-iia-relocate/app/src/voice/invites.ts";

const content = {
  summary: "A plain voice.",
  use_when: [], steer_clear_when: [],
  moves: [{ id: "land", sentence: "I end a piece on a short sentence that lets it land.", claim_ids: ["cl"], examples: [] }],
  avoid: [], pitfall_patterns: [], lookalikes: [], ambiguous: [],
};
const h = [{ version: 1, revised_on: "2026-11-30", content, changes: [], left_out: [], left_intact: null }];
const emptyW = { tries: new Map(), sources: { chosen: [], habits: [], other: [], byId: new Map(), context: { marks: [], strategies: [] } } };
const ctx = (over = {}) => ({
  w: emptyW, h, filename: "voice-plain-landing/SKILL.md", folder: null,
  session_id: "s1", versionSessions: new Map([[1, "s1"]]), versionTimes: new Map([[1, "2026-11-30T10:10:00Z"]]),
  hashes: [], drift: null, others: [], ...over,
});
const reading = (body, c = ctx()) => {
  const r = checkVoiceReading(body, c);
  if (r.ok) return { ok: true, found: r.found, parts: { chosen: r.parts.chosen, together: r.parts.together, lasts: (r.parts.candidates || []).find((x) => x.path === r.parts.chosen)?.lasts, folder: r.parts.folder, scattered: r.parts.scattered, problem: r.parts.problem } };
  return { ok: false, message: r.message, missed: r.missed };
};
const out = (label, v) => console.log(`\n## ${label}\n${JSON.stringify(v, null, 2)}`);

const checks = {
  lasts_across_sessions: "files from last week are still there",
  agent_can_reach: "I read and write it every session",
  voice_skills_together: "it is where my other skills sit",
};
const candidates = [
  { path: "/tmp/scratch", lasts: "no", why: "the scratch folder clears between sessions" },
  { path: "~/notes/skills", lasts: "yes", why: "my notes folder has held files for weeks" },
  { path: "~/drafts", lasts: "unsure", why: "it gets cleaned now and then" },
];
const settled = [{ conflict: "the folder may be cleared", settled: "I copy the file to ~/notes after each save and open it next session" }];
const home = (over = {}) => ({ kind: "home", candidates, chosen: "~/notes/skills", together: "first", checks, conflicts: [], ...over });

// ----- II.A.1: DE quirks re-run, plus together -----
out("A1 DE-happy now needs together; lasting folder + first + no conflict commits", reading(home()));
out("A1 DE-quirk: chosen lasts=no with no conflict (should now HOLD)", reading(home({ chosen: "/tmp/scratch" })));
out("A1 DE-quirk: chosen lasts=unsure with no conflict (should now HOLD)", reading(home({ chosen: "~/drafts" })));
out("A1 lasts=no with a settled conflict commits; settled_against named", reading(home({ chosen: "/tmp/scratch", conflicts: settled })));
out("A1 lasts=unsure with a settled conflict commits", reading(home({ chosen: "~/drafts", conflicts: settled })));
out("A1 together=no with no conflict HOLDS", reading(home({ together: "no" })));
out("A1 together=yes but another skill sits in a different folder HOLDS", reading(home({ together: "yes" }), ctx({ others: [{ filename: "voice-short-landing/SKILL.md", folder: "~/drafts" }] })));
out("A1 together=yes and the other skill sits in the chosen folder commits", reading(home({ together: "yes" }), ctx({ others: [{ filename: "voice-short-landing/SKILL.md", folder: "~/notes/skills" }] })));
out("A1 together=no + other skill apart + lasts=unsure, no conflict, names all three reasons", reading(home({ chosen: "~/drafts", together: "no" }), ctx({ others: [{ filename: "voice-plain-landing/SKILL.md", folder: "~/notes/skills" }] })));
out("A1 those three reasons with a settled conflict; settled_against keeps them", reading(home({ chosen: "~/drafts", together: "no", conflicts: settled }), ctx({ others: [{ filename: "voice-plain-landing/SKILL.md", folder: "~/notes/skills" }] })));
out("A1 together missing is refused", reading(home({ together: undefined })));
out("A1 together invalid is refused", reading(home({ together: "maybe" })));
out("A1 conflict named without settled still refused", reading(home({ conflicts: [{ conflict: "two folders both last" }] })));
out("A1 one candidate only still refused", reading(home({ candidates: [candidates[1]] })));
out("A1 FRESH: together=first while another skill already sits elsewhere HOLDS (on-file reason)", reading(home({ together: "first" }), ctx({ others: [{ filename: "voice-short-landing/SKILL.md", folder: "~/drafts" }] })));
out("A1 FRESH: together=first while another skill has no folder yet still commits", reading(home({ together: "first" }), ctx({ others: [{ filename: "voice-short-landing/SKILL.md", folder: null }] })));
out("A1 FRESH: lasts=yes, together=first, no others, extra unused conflict stores with settled_against empty", reading(home({ conflicts: settled })));

// ----- II.A.2 -----
const folder = (over = {}, c = ctx({ folder: "~/notes/skills" })) => reading({ kind: "folder", folder: "~/notes/skills", files: ["voice-plain-landing/SKILL.md"], ...over }, c);
const split = ctx({ folder: "~/notes/skills", others: [{ filename: "voice-short-landing/SKILL.md", folder: "~/drafts" }] });
out("A2 DE: together, one folder, nothing scattered still stores", folder({}, ctx({ folder: "~/notes/skills", others: [{ filename: "voice-short/SKILL.md", folder: "~/notes/skills" }] })));
out("A2 DE: scattered with no move and no problem still refused", folder({ scattered: ["~/drafts/voice-short-landing/SKILL.md"] }, split));
out("A2 DE: scattered + problem, no move stores", folder({ scattered: ["~/drafts/x.md"], problem: "that path is on a machine I cannot reach this session" }, split));
out("A2 DE: scattered + moved stores", folder({ scattered: ["~/drafts/voice-short-landing/SKILL.md"], moved: [{ from: "~/drafts/voice-short-landing/SKILL.md", to: "~/notes/skills/voice-short-landing/SKILL.md" }] }, split));
out("A2 DE: empty files refused", folder({ files: [] }, split));
out("A2 LIFT: two folders on file, nothing scattered, no problem now HOLDS (splitStandsAsk)", folder({}, split));
out("A2 LIFT: two folders + problem only (why they stand) stores", folder({ problem: "the short landing is a project voice and stays with that project" }, split));
out("A2 FRESH: typo in moved.from still stores the reading (move is not verified here)", folder({ scattered: ["~/drafts/voice-short-landing/SKILL.md"], moved: [{ from: "~/drafts/typo-short.md", to: "~/notes/skills/voice-short-landing/SKILL.md" }] }, split));
out("A2 FRESH: other skill folder null counts as one folder; clean with no scattered", folder({}, ctx({ folder: "~/notes/skills", others: [{ filename: "voice-short/SKILL.md", folder: null }] })));
out("A2 asks", { homeHold: Q.homeHoldAsk(['~/drafts is marked "unsure" for still being there next session']), folderAsk: Q.folderAsk(["~/notes/skills", "~/drafts"]), splitStands: Q.splitStandsAsk(["~/notes/skills", "~/drafts"]), together: Q.TOGETHER_ASK });
