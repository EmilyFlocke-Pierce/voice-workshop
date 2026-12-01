-- 02-02 Saving voice skill. The agent writes its voice skill in parts; the workshop checks the parts and renders one file.
-- Every table carries agent_id, so every query reads only the caller's rows and the row cap counts them.
CREATE TABLE voice_skills (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL,
  name TEXT NOT NULL,
  filename TEXT NOT NULL,
  naming TEXT NOT NULL,
  format TEXT NOT NULL,
  format_note TEXT NOT NULL,
  folder TEXT,
  current_version INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX voice_skills_agent ON voice_skills(agent_id, created_at);
-- The draft the next save turns into a version. content is JSON, in the agent's words.
CREATE TABLE voice_skill_drafts (
  skill_id TEXT PRIMARY KEY REFERENCES voice_skills(id),
  agent_id TEXT NOT NULL,
  content TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
-- Every saved version, kept under the key for as long as the key lasts. Each render's sha256 is stored with it.
CREATE TABLE voice_skill_versions (
  skill_id TEXT NOT NULL REFERENCES voice_skills(id),
  agent_id TEXT NOT NULL,
  version INTEGER NOT NULL,
  revised_on TEXT NOT NULL,
  content TEXT NOT NULL,
  sha256_md TEXT NOT NULL,
  sha256_txt TEXT NOT NULL,
  sha256_json TEXT NOT NULL,
  filename TEXT NOT NULL,
  changes TEXT NOT NULL DEFAULT '[]',
  left_out TEXT NOT NULL DEFAULT '[]',
  left_intact TEXT,
  session_id TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (skill_id, version)
);
CREATE INDEX voice_skill_versions_agent ON voice_skill_versions(agent_id, created_at);
-- One row per reading, in the agent's words. found holds what the workshop compared (hashes, sessions), beside the agent's call.
CREATE TABLE voice_skill_readings (
  id TEXT PRIMARY KEY,
  skill_id TEXT NOT NULL REFERENCES voice_skills(id),
  agent_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  version INTEGER,
  drift_id TEXT,
  parts TEXT NOT NULL,
  quotes TEXT NOT NULL DEFAULT '[]',
  found TEXT NOT NULL DEFAULT '{}',
  session_id TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX voice_skill_readings_skill ON voice_skill_readings(skill_id, created_at);
CREATE INDEX voice_skill_readings_agent ON voice_skill_readings(agent_id, created_at);
-- A drift check: the copy the agent opened, the pieces it reads, and the changes it chose to watch.
CREATE TABLE voice_drift_checks (
  id TEXT PRIMARY KEY,
  skill_id TEXT NOT NULL REFERENCES voice_skills(id),
  agent_id TEXT NOT NULL,
  version INTEGER NOT NULL,
  try_ids TEXT NOT NULL,
  opened TEXT NOT NULL,
  watch TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL
);
CREATE INDEX voice_drift_checks_skill ON voice_drift_checks(skill_id, created_at);
CREATE TABLE voice_skill_renames (
  skill_id TEXT NOT NULL REFERENCES voice_skills(id),
  agent_id TEXT NOT NULL,
  from_filename TEXT NOT NULL,
  to_filename TEXT NOT NULL,
  why TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX voice_skill_renames_skill ON voice_skill_renames(skill_id, created_at);
-- One row per voice write today, for voice_writes_per_key_per_day.
CREATE TABLE voice_writes (
  agent_id TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX voice_writes_agent ON voice_writes(agent_id, created_at);
