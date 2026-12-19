CREATE TABLE IF NOT EXISTS ledger_entries (
  id BIGSERIAL PRIMARY KEY,
  booking_id BIGINT UNIQUE REFERENCES bookings(id),
  payer_id BIGINT NOT NULL REFERENCES users(id),
  payee_id BIGINT NOT NULL REFERENCES users(id),
  amount_paise BIGINT NOT NULL CHECK (amount_paise >= 0),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ledger_payments (
  id BIGSERIAL PRIMARY KEY,
  entry_id BIGINT NOT NULL REFERENCES ledger_entries(id) ON DELETE CASCADE,
  amount_paise BIGINT NOT NULL CHECK (amount_paise > 0),
  method TEXT NOT NULL DEFAULT 'CASH' CHECK (method IN ('CASH','UPI')),
  status TEXT NOT NULL DEFAULT 'PENDING_CONFIRMATION'
    CHECK (status IN ('PENDING_CONFIRMATION','CONFIRMED','REJECTED')),
  recorded_by BIGINT NOT NULL REFERENCES users(id),
  confirmed_by BIGINT REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ledger_payer ON ledger_entries(payer_id);
CREATE INDEX IF NOT EXISTS idx_ledger_payee ON ledger_entries(payee_id);
CREATE INDEX IF NOT EXISTS idx_payments_entry ON ledger_payments(entry_id);