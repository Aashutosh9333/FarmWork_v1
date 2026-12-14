/*
 * WHY THIS FILE EXISTS: Database access for equipment; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment
 */

import { query } from '../../config/db.js';

const SELECT_WITH_RATES = `
  SELECT e.*, u.full_name AS owner_name, u.village AS owner_village,
         u.district AS owner_district,
         COALESCE(json_agg(json_build_object(
           'id', r.id, 'workType', r.work_type,
           'ratePaise', r.rate_paise, 'rateUnit', r.rate_unit
         )) FILTER (WHERE r.id IS NOT NULL), '[]') AS rate_cards
  FROM equipment e
  JOIN users u ON u.id = e.owner_id
  LEFT JOIN rate_cards r ON r.equipment_id = e.id`;

export async function createEquipment(client, ownerId, d) {
  const r = await client.query(
    `INSERT INTO equipment (owner_id, name, brand, model, manufacturing_year, implements, service_radius_km, working_hours)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [ownerId, d.name, d.brand, d.model, d.manufacturingYear, d.implements, d.serviceRadiusKm, d.workingHours]
  );
  return r.rows[0];
}

export async function createRateCard(client, equipmentId, rc) {
  await client.query(
    'INSERT INTO rate_cards (equipment_id, work_type, rate_paise, rate_unit) VALUES ($1,$2,$3,$4)',
    [equipmentId, rc.workType, rc.ratePaise, rc.rateUnit]
  );
}

export async function findById(id) {
  const r = await query(`${SELECT_WITH_RATES} WHERE e.id = $1 GROUP BY e.id, u.full_name, u.village, u.district`, [id]);
  return r.rows[0] || null;
}

export async function listByOwner(ownerId) {
  const r = await query(
    `${SELECT_WITH_RATES} WHERE e.owner_id = $1 GROUP BY e.id, u.full_name, u.village, u.district ORDER BY e.created_at DESC`,
    [ownerId]
  );
  return r.rows;
}

export async function listAvailable({ search, workType, district }) {
  const conditions = ['e.is_available = true'];
  const params = [];
  if (search) { params.push(`%${search}%`); conditions.push(`(e.name ILIKE $${params.length} OR e.brand ILIKE $${params.length})`); }
  if (district) { params.push(district); conditions.push(`u.district = $${params.length}`); }
  if (workType) { params.push(workType); conditions.push(`EXISTS (SELECT 1 FROM rate_cards rc WHERE rc.equipment_id = e.id AND rc.work_type = $${params.length})`); }
  const r = await query(
    `${SELECT_WITH_RATES} WHERE ${conditions.join(' AND ')}
     GROUP BY e.id, u.full_name, u.village, u.district ORDER BY e.created_at DESC`,
    params
  );
  return r.rows;
}

export async function updateEquipment(id, d) {
  const r = await query(
    `UPDATE equipment SET name = COALESCE($2, name), is_available = COALESCE($3, is_available),
     service_radius_km = COALESCE($4, service_radius_km), working_hours = COALESCE($5, working_hours),
     updated_at = now() WHERE id = $1 RETURNING *`,
    [id, d.name, d.isAvailable, d.serviceRadiusKm, d.workingHours]
  );
  return r.rows[0];
}