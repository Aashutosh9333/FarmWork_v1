/*
 * WHY THIS FILE EXISTS: Database access for farmmarket; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

import { query, pool } from '../../config/db.js';

const SELECT_LISTING = `
  SELECT l.*, u.full_name AS seller_name,
    (SELECT COUNT(*) FROM enquiries e WHERE e.listing_id = l.id AND e.status = 'OPEN') AS open_enquiries
  FROM listings l JOIN users u ON u.id = l.seller_id`;

export async function createListing(seller, d) {
  const r = await query(
    `INSERT INTO listings (seller_id, title, category, description, price_paise, village, district)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [seller.id, d.title, d.category, d.description || null, d.pricePaise,
     d.village || seller.village, d.district || seller.district]
  );
  return r.rows[0];
}

export async function browse({ search, category } = {}) {
  const conditions = [`l.status = 'ACTIVE'`];
  const params = [];
  if (search) { params.push(`%${search}%`); conditions.push(`l.title ILIKE $${params.length}`); }
  if (category) { params.push(category); conditions.push(`l.category = $${params.length}`); }
  const r = await query(`${SELECT_LISTING} WHERE ${conditions.join(' AND ')} ORDER BY l.created_at DESC`, params);
  return r.rows;
}

export async function listMine(sellerId) {
  const r = await query(`${SELECT_LISTING} WHERE l.seller_id = $1 ORDER BY l.created_at DESC`, [sellerId]);
  return r.rows;
}

export async function findById(id) {
  const r = await query(`${SELECT_LISTING} WHERE l.id = $1`, [id]);
  return r.rows[0] || null;
}

export async function updateStatus(id, status) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('UPDATE listings SET status = $2, updated_at = now() WHERE id = $1', [id, status]);
    if (status === 'SOLD' || status === 'REMOVED') {
      await client.query(
        `UPDATE enquiries SET status = 'CLOSED' WHERE listing_id = $1 AND status = 'OPEN'`, [id]);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
  return findById(id);
}

export async function createEnquiry(listingId, buyerId, message) {
  const r = await query(
    'INSERT INTO enquiries (listing_id, buyer_id, message) VALUES ($1,$2,$3) RETURNING *',
    [listingId, buyerId, message]
  );
  return r.rows[0];
}

const SELECT_ENQUIRY = `
  SELECT e.*, l.title AS listing_title, l.price_paise AS listing_price_paise,
    b.full_name AS buyer_name, b.village AS buyer_village, s.full_name AS seller_name
  FROM enquiries e
  JOIN listings l ON l.id = e.listing_id
  JOIN users b ON b.id = e.buyer_id
  JOIN users s ON s.id = l.seller_id`;

export async function enquiriesSent(buyerId) {
  const r = await query(`${SELECT_ENQUIRY} WHERE e.buyer_id = $1 ORDER BY e.created_at DESC`, [buyerId]);
  return r.rows;
}

export async function enquiriesReceived(sellerId) {
  const r = await query(`${SELECT_ENQUIRY} WHERE l.seller_id = $1 ORDER BY e.created_at DESC`, [sellerId]);
  return r.rows;
}

export async function findEnquiryById(id) {
  const r = await query(`${SELECT_ENQUIRY} WHERE e.id = $1`, [id]);
  return r.rows[0] || null;
}

export async function closeEnquiry(id) {
  const r = await query(`UPDATE enquiries SET status = 'CLOSED' WHERE id = $1 RETURNING *`, [id]);
  return r.rows[0];
}