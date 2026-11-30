-- Slice 09: looking back at layering and combining. A stack look reads slice 03's layered pieces as stacks.
-- Every table carries agent_id, so every query reads only the caller's rows and the row cap counts them.
CREATE TABLE stack_looks (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL,
  layering_ids TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX stack_looks_agent ON stack_looks(agent_id, created_at);
-- One row per reading, in the agent's words. parts is JSON; quotes are checked word for word before they are stored.
CREATE TABLE stack_readings (
  id TEXT PRIMARY KEY,
  look_id TEXT NOT NULL REFERENCES stack_looks(id),
  agent_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  layering_id TEXT,
  seq INTEGER,
  parts TEXT NOT NULL,
  quotes TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX stack_readings_look ON stack_readings(look_id, created_at);
CREATE INDEX stack_readings_agent ON stack_readings(agent_id, created_at);
