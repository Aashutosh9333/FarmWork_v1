CREATE TABLE bookings (
  id                   BIGSERIAL PRIMARY KEY,
  farmer_id            BIGINT NOT NULL REFERENCES users(id),
  owner_id             BIGINT NOT NULL REFERENCES users(id),
  equipment_id         BIGINT NOT NULL REFERENCES equipment(id),
  work_type            VARCHAR(50) NOT NULL,
  rate_unit            VARCHAR(20) NOT NULL DEFAULT 'PER_ACRE',
  rate_paise_snapshot  BIGINT NOT NULL CHECK (rate_paise_snapshot >= 0),
  quantity             NUMERIC(10,2) NOT NULL CHECK (quantity > 0),
  total_paise          BIGINT NOT NULL CHECK (total_paise >= 0),
  scheduled_date       DATE NOT NULL,
  start_time           TIME NOT NULL,
  end_time             TIME NOT NULL CHECK (end_time > start_time),
  status               VARCHAR(20) NOT NULL DEFAULT 'PENDING'
                       CHECK (status IN ('PENDING','CONFIRMED','IN_PROGRESS','COMPLETED','REJECTED','CANCELLED')),
  farmer_note          TEXT,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_bookings_farmer ON bookings(farmer_id);
CREATE INDEX idx_bookings_owner ON bookings(owner_id);
CREATE INDEX idx_bookings_equipment_date ON bookings(equipment_id, scheduled_date);