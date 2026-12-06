CREATE TABLE IF NOT EXISTS feedback_submissions (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  topic_label TEXT NOT NULL,
  page_ref TEXT NOT NULL,
  content TEXT NOT NULL,
  contact TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  created_at_ms INTEGER NOT NULL,
  created_at_iso TEXT NOT NULL,
  email_sent INTEGER NOT NULL DEFAULT 0,
  email_note TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_feedback_ip_time
  ON feedback_submissions (ip_hash, created_at_ms);
