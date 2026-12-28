-- Zero-knowledge E2E encrypted cross-device progress sync slots
CREATE TABLE IF NOT EXISTS sync_slots (
  slot_id TEXT PRIMARY KEY,
  write_token_hash TEXT NOT NULL,
  iv TEXT NOT NULL,
  ciphertext TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sync_slots_expires_at ON sync_slots(expires_at);
