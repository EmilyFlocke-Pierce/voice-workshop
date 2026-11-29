-- Slice 03: layering and combining. One piece built in layers. Each layer is a try in slice 01's retry chain.
-- Every table carries agent_id, so every query reads only the caller's rows and the row cap counts them.
CREATE TABLE layerings (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  base_style_id TEXT NOT NULL,
  own_styles TEXT NOT NULL DEFAULT '{}',
  foundation TEXT,
  aim TEXT,
  plan_order TEXT NOT NULL,
  order_note TEXT,
  count INTEGER NOT NULL,
  count_note TEXT,
  ranking TEXT,
  plan_values TEXT,
  exceptions TEXT,
  style_list_version TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL,
  finished_at TEXT
);
CREATE INDEX layerings_agent ON layerings(agent_id, created_at);
-- One row per layer version. seq 0 is the base. A rework is a new version at the same seq.
CREATE TABLE layers (
  layering_id TEXT NOT NULL REFERENCES layerings(id),
  seq INTEGER NOT NULL,
  version INTEGER NOT NULL,
  agent_id TEXT NOT NULL,
  style_id TEXT NOT NULL,
  try_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (layering_id, seq, version)
);
CREATE INDEX layers_agent ON layers(agent_id, created_at);
-- after_layer and recalibration notes, in the agent's words. parts is JSON; quotes are checked word for word.
CREATE TABLE layer_notes (
  id TEXT PRIMARY KEY,
  layering_id TEXT NOT NULL REFERENCES layerings(id),
  agent_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  try_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  parts TEXT NOT NULL,
  quotes TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL
);
CREATE INDEX layer_notes_layering ON layer_notes(layering_id, created_at);
-- A friction point: a quoted spot where styles pull different ways, and the agent's choice there.
CREATE TABLE frictions (
  id TEXT PRIMARY KEY,
  layering_id TEXT NOT NULL REFERENCES layerings(id),
  agent_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  try_id TEXT NOT NULL,
  quote TEXT NOT NULL,
  styles TEXT NOT NULL,
  what_differs TEXT NOT NULL,
  wants TEXT,
  serves TEXT,
  same_as TEXT NOT NULL DEFAULT '[]',
  choice TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX frictions_layering ON frictions(layering_id, created_at);
-- Every change to the order, the count, or the ranking, with the agent's reason.
CREATE TABLE plan_revisions (
  id TEXT PRIMARY KEY,
  layering_id TEXT NOT NULL REFERENCES layerings(id),
  agent_id TEXT NOT NULL,
  field TEXT NOT NULL,
  before TEXT,
  after TEXT,
  reason TEXT NOT NULL,
  at_seq INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX plan_revisions_layering ON plan_revisions(layering_id, created_at);
