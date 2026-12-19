/*
 * WHY THIS FILE EXISTS: Database access for farmtech; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { query, pool } from '../../config/db.js';

const SELECT_PRODUCT = `
  SELECT p.*, u.full_name AS kendra_name, kp.shop_name, u.village AS kendra_village
  FROM products p
  JOIN users u ON u.id = p.kendra_id
  LEFT JOIN kendra_profiles kp ON kp.user_id = p.kendra_id`;

export async function createProduct(kendraId, d) {
  const r = await query(
    `INSERT INTO products (kendra_id, name, category, brand, unit, price_paise, stock_qty)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [kendraId, d.name, d.category, d.brand || null, d.unit || 'BAG', d.pricePaise, d.stockQty || 0]
  );
  return r.rows[0];
}

export async function listMine(kendraId) {
  const r = await query(`${SELECT_PRODUCT} WHERE p.kendra_id = $1 ORDER BY p.created_at DESC`, [kendraId]);
  return r.rows;
}

export async function browse({ search, category } = {}) {
  const conditions = ['p.is_active = true'];
  const params = [];
  if (search) { params.push(`%${search}%`); conditions.push(`p.name ILIKE $${params.length}`); }
  if (category) { params.push(category); conditions.push(`p.category = $${params.length}`); }
  const r = await query(
    `${SELECT_PRODUCT} WHERE ${conditions.join(' AND ')} ORDER BY p.created_at DESC`, params);
  return r.rows;
}

export async function addStock(kendraId, productId, qty) {
  const r = await query(
    `UPDATE products SET stock_qty = stock_qty + $3, updated_at = now()
     WHERE id = $1 AND kendra_id = $2 RETURNING *`,
    [productId, kendraId, qty]
  );
  return r.rows[0] || null;
}

export async function createOrder(farmerId, items) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let kendraId = null;
    let total = 0;
    const lines = [];
    for (const item of items) {
      const r = await client.query('SELECT * FROM products WHERE id = $1 FOR UPDATE', [item.productId]);
      const product = r.rows[0];
      if (!product || !product.is_active) throw Object.assign(new Error('Product not found'), { status: 404, code: 'PRODUCT_NOT_FOUND' });
      if (kendraId === null) kendraId = product.kendra_id;
      if (String(product.kendra_id) !== String(kendraId))
        throw Object.assign(new Error('All items must be from the same Kendra'), { status: 400, code: 'MIXED_KENDRA' });
      if (product.stock_qty < item.quantity)
        throw Object.assign(new Error(`Only ${product.stock_qty} left in stock for ${product.name}`), { status: 409, code: 'OUT_OF_STOCK' });
      await client.query('UPDATE products SET stock_qty = stock_qty - $2 WHERE id = $1', [product.id, item.quantity]);
      total += Number(product.price_paise) * item.quantity;
      lines.push({ product, quantity: item.quantity });
    }
    const orderRes = await client.query(
      'INSERT INTO orders (farmer_id, kendra_id, total_paise) VALUES ($1,$2,$3) RETURNING *',
      [farmerId, kendraId, total]
    );
    const order = orderRes.rows[0];
    for (const line of lines) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price_paise_snapshot) VALUES ($1,$2,$3,$4)',
        [order.id, line.product.id, line.quantity, line.product.price_paise]
      );
    }
    await client.query('COMMIT');
    return order;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

const SELECT_ORDER = `
  SELECT o.*, f.full_name AS farmer_name, k.full_name AS kendra_name,
    COALESCE((SELECT json_agg(json_build_object(
      'productId', oi.product_id, 'name', p.name,
      'quantity', oi.quantity, 'pricePaise', oi.price_paise_snapshot))
      FROM order_items oi JOIN products p ON p.id = oi.product_id
      WHERE oi.order_id = o.id), '[]') AS items
  FROM orders o
  JOIN users f ON f.id = o.farmer_id
  JOIN users k ON k.id = o.kendra_id`;

export async function listOrdersForFarmer(farmerId) {
  const r = await query(`${SELECT_ORDER} WHERE o.farmer_id = $1 ORDER BY o.created_at DESC`, [farmerId]);
  return r.rows;
}

export async function listOrdersForKendra(kendraId) {
  const r = await query(`${SELECT_ORDER} WHERE o.kendra_id = $1 ORDER BY o.created_at DESC`, [kendraId]);
  return r.rows;
}

export async function findOrderById(id) {
  const r = await query(`${SELECT_ORDER} WHERE o.id = $1`, [id]);
  return r.rows[0] || null;
}

export async function updateOrderStatus(id, status) {
  await query('UPDATE orders SET status = $2, updated_at = now() WHERE id = $1', [id, status]);
  return findOrderById(id);
}

export async function restoreStock(orderId) {
  await query(
    `UPDATE products p SET stock_qty = p.stock_qty + oi.quantity
     FROM order_items oi WHERE oi.order_id = $1 AND oi.product_id = p.id`,
    [orderId]
  );
}