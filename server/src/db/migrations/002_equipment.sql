CREATE TABLE equipment (
  id                 BIGSERIAL PRIMARY KEY,
  owner_id           BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name               VARCHAR(100) NOT NULL,
  brand              VARCHAR(50),
  model              VARCHAR(50),
  manufacturing_year INT,
  implements         TEXT[] DEFAULT '{}',
  service_radius_km  INT,
  working_hours      VARCHAR(50),
  is_available       BOOLEAN NOT NULL DEFAULT true,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE rate_cards (
  id           BIGSERIAL PRIMARY KEY,
  equipment_id BIGINT NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  work_type    VARCHAR(50) NOT NULL,
  rate_paise   BIGINT NOT NULL CHECK (rate_paise >= 0),
  rate_unit    VARCHAR(20) NOT NULL DEFAULT 'PER_ACRE'
               CHECK (rate_unit IN ('PER_ACRE','PER_HOUR','PER_TRIP')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (equipment_id, work_type, rate_unit)
);

CREATE INDEX idx_equipment_owner ON equipment(owner_id);
CREATE INDEX idx_equipment_available ON equipment(is_available);