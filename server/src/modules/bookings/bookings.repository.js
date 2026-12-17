/*
 * WHY THIS FILE EXISTS: Database access for bookings; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import { query } from '../../config/db.js';

const SELECT_BOOKING = `
  SELECT b.*, e.name AS equipment_name,
         f.full_name AS farmer_name, f.village AS farmer_village,
         o.full_name AS owner_name, o.village AS owner_village
  FROM bookings b
  JOIN equipment e ON e.id = b.equipment_id
  JOIN users f ON f.id = b.farmer_id
  JOIN users o ON o.id = b.owner_id`;

export async function findEquipmentForUpdate(client, equipmentId) {
  const r = await client.query('SELECT * FROM equipment WHERE id = $1 FOR UPDATE', [equipmentId]);
  return r.rows[0] || null;
}

export async function findRateCard(client, equipmentId, workType, rateUnit) {
  const r = await client.query(
    'SELECT * FROM rate_cards WHERE equipment_id = $1 AND work_type = $2 AND rate_unit = $3',
    [equipmentId, workType, rateUnit]
  );
  return r.rows[0] || null;
}

export async function findOverlap(client, equipmentId, date, startTime, endTime) {
  const r = await client.query(
    `SELECT id FROM bookings
     WHERE equipment_id = $1 AND scheduled_date = $2
       AND status IN ('PENDING','CONFIRMED','IN_PROGRESS')
       AND start_time < $4 AND end_time > $3
     LIMIT 1`,
    [equipmentId, date, startTime, endTime]
  );
  return r.rows[0] || null;
}

export async function createBooking(client, b) {
  const r = await client.query(
    `INSERT INTO bookings
     (farmer_id, owner_id, equipment_id, work_type, rate_unit, rate_paise_snapshot,
      quantity, total_paise, scheduled_date, start_time, end_time, farmer_note)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id`,
    [b.farmerId, b.ownerId, b.equipmentId, b.workType, b.rateUnit, b.ratePaiseSnapshot,
     b.quantity, b.totalPaise, b.scheduledDate, b.startTime, b.endTime, b.farmerNote]
  );
  return r.rows[0].id;
}

export async function findById(id) {
  const r = await query(`${SELECT_BOOKING} WHERE b.id = $1`, [id]);
  return r.rows[0] || null;
}

export async function listForFarmer(farmerId) {
  const r = await query(`${SELECT_BOOKING} WHERE b.farmer_id = $1 ORDER BY b.scheduled_date DESC, b.start_time`, [farmerId]);
  return r.rows;
}

export async function listForOwner(ownerId) {
  const r = await query(`${SELECT_BOOKING} WHERE b.owner_id = $1 ORDER BY b.scheduled_date DESC, b.start_time`, [ownerId]);
  return r.rows;
}

export async function updateStatus(id, status) {
  await query('UPDATE bookings SET status = $2, updated_at = now() WHERE id = $1', [id, status]);
  return findById(id);
}
