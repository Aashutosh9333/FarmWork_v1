-- WHY THIS FILE EXISTS: First database migration: creates core FarmWork tables in dependency order.
-- WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Commented table groups + CREATE TABLE statements to write: users/profiles, land, equipment/rate_cards/availability, bookings, ledger_parties/entries/payments, products/stock_movements/orders/order_items, market_listings/images/enquiries, conversations/messages, chatx_*, reviews/complaints/notifications/admin_settings. Money BIGINT paise, FKs, unique mobile, indexes, status CHECK/enums.
-- WHAT DOES NOT GO HERE: Seed/demo data (seeds/), app business logic, secrets.
-- CONNECTED TO: config/db.js, all repositories
-- BUILD PHASE / TODO ORDER: Phase 2 Auth tables first, extend per module

-- TODO Phase 2: users (id, full_name, mobile UNIQUE, password_hash, role, village, taluka, district, pincode, language, status, created_at)
-- TODO: farmer_profiles, tractor_owner_profiles, kendra_profiles (user_id FK unique, role fields)
-- TODO Phase 3-4: equipment, rate_cards, equipment_availability, bookings (price snapshot paise, status)
-- TODO Phase 5: ledger_parties, ledger_entries (debit/credit pair, balance), payments (both-side confirmation)
-- TODO Phase 6: land_parcels
-- TODO Phase 7: products, stock_movements, orders, order_items (price snapshot)
-- TODO Phase 8: market_listings, listing_images, listing_enquiries
-- TODO Phase 9-10: conversations, messages, chatx_members, chatx_messages, chatx_reactions, chatx_reports, chatx_moderation_log, chatx_media
-- TODO Phase 11: reviews, complaints, notifications, admin_settings
-- Write real CREATE TABLE + INDEX statements here during each phase; never edit an applied migration, add a new numbered file.
--------------------------------------------------------------
-- FarmWork migration 001: Auth foundation tables
-- Money rule: always integer paise, never decimal rupees.

CREATE TABLE users (
  id            BIGSERIAL PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  mobile        VARCHAR(15)  NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  role          VARCHAR(20)  NOT NULL CHECK (role IN ('FARMER','TRACTOR_OWNER','KENDRA_OWNER','ADMIN')),
  village       VARCHAR(100),
  taluka        VARCHAR(100),
  district      VARCHAR(100),
  pincode       VARCHAR(6),
  language      VARCHAR(10)  NOT NULL DEFAULT 'en' CHECK (language IN ('mr','hi','en')),
  status        VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','BLOCKED')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE farmer_profiles (
  id               BIGSERIAL PRIMARY KEY,
  user_id          BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  total_land_acres NUMERIC(10,2),
  main_crops       TEXT[] DEFAULT '{}',
  irrigation_type  VARCHAR(30),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE tractor_owner_profiles (
  id                  BIGSERIAL PRIMARY KEY,
  user_id             BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  tractor_brand       VARCHAR(50),
  tractor_model       VARCHAR(50),
  manufacturing_year  INT,
  implements          TEXT[] DEFAULT '{}',
  service_radius_km   INT,
  base_rate_paise     BIGINT CHECK (base_rate_paise >= 0),
  rate_unit           VARCHAR(20) DEFAULT 'PER_ACRE',
  working_hours       VARCHAR(50),
  verification_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
                      CHECK (verification_status IN ('PENDING','VERIFIED','REJECTED')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE kendra_profiles (
  id                 BIGSERIAL PRIMARY KEY,
  user_id            BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  shop_name          VARCHAR(150),
  licence_number     VARCHAR(50),
  categories         TEXT[] DEFAULT '{}',
  shop_open_time     TIME,
  shop_close_time    TIME,
  home_delivery      BOOLEAN NOT NULL DEFAULT false,
  delivery_radius_km INT,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);