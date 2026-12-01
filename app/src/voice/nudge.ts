// F1, 02-02 to 01-01: one line at session end that points the agent to its own voice skill.
// The agent writes the skill itself through /voice-skills; this line only says where.
// Before migration 0012 applies, there is no voice skill to point to, so the line stays out.
import type { Env } from "../types.ts";

export const NUDGE_WRITE = "You named repeats you chose. You can write them into a voice skill: GET /voice-skills/sources.";
export const nudgeDrift = (version: number, pieces: number, id: string) =>
  `Your voice skill is version ${version}, saved before ${pieces} new pieces. A drift check: POST /voice-skills/${id}/drift.`;
// A drift check reads the tries written since the current version; three make it worth the look.
export const NUDGE_DRIFT_PIECES = 3;

export async function voiceNudge(env: Env, agentId: string): Promise<string | null> {
  const ready = await env.DB.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name='voice_skill_versions'").first();
  if (!ready) return null;
  const skill = await env.DB.prepare(
    "SELECT s.id, s.current_version AS version, v.created_at FROM voice_skills s JOIN voice_skill_versions v ON v.skill_id = s.id AND v.version = s.current_version WHERE s.agent_id = ? ORDER BY v.created_at DESC LIMIT 1",
  ).bind(agentId).first<{ id: string; version: number; created_at: string }>();
  if (skill) {
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM tries WHERE agent_id = ? AND created_at > ?").bind(agentId, skill.created_at).first<{ n: number }>();
    return (n?.n ?? 0) >= NUDGE_DRIFT_PIECES ? nudgeDrift(skill.version, n!.n, skill.id) : null;
  }
  const taste = await env.DB.prepare("SELECT 1 AS x FROM claims c JOIN patterns p ON p.id = c.pattern_id JOIN lookbacks l ON l.id = p.lookback_id WHERE l.agent_id = ? AND c.kind = 'taste' LIMIT 1").bind(agentId).first();
  return taste ? NUDGE_WRITE : null;
}
