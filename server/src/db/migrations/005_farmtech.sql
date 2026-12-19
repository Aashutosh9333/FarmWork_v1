CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  kendra_id BIGINT NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  brand TEXT,
  unit TEXT NOT NULL DEFAULT 'BAG',
  price_paise BIGINT NOT NULL CHECK (price_paise >= 0),
  stock_qty INT NOT NULL DEFAULT 0 CHECK (stock_qty >= 0),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  farmer_id BIGINT NOT NULL REFERENCES users(id),
  kendra_id BIGINT NOT NULL REFERENCES users(id),
  total_paise BIGINT NOT NULL CHECK (total_paise >= 0),
  status TEXT NOT NULL DEFAULT 'PLACED'
    CHECK (status IN ('PLACED','CONFIRMED','DELIVERED','CANCELLED')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  price_paise_snapshot BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_kendra ON products(kendra_id);
CREATE INDEX IF NOT EXISTS idx_orders_farmer ON orders(farmer_id);
CREATE INDEX IF NOT EXISTS idx_orders_kendra ON orders(kendra_id);