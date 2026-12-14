/*
 * WHY THIS FILE EXISTS: Database access for auth; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 2 Auth - FIRST
 */

import { query } from '../../config/db.js';

export async function findUserByMobile(mobile) {
  const r = await query('SELECT * FROM users WHERE mobile = $1', [mobile]);
  return r.rows[0] || null;
}

export async function findUserById(id) {
  const r = await query(
    'SELECT id, full_name, mobile, role, village, taluka, district, pincode, language, status, created_at FROM users WHERE id = $1',
    [id]
  );
  return r.rows[0] || null;
}

export async function createUser(client, u) {
  const r = await client.query(
    `INSERT INTO users (full_name, mobile, password_hash, role, village, taluka, district, pincode, language)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     RETURNING id, full_name, mobile, role, village, district, language, status, created_at`,
    [u.fullName, u.mobile, u.passwordHash, u.role, u.village, u.taluka, u.district, u.pincode, u.language]
  );
  return r.rows[0];
}

export async function createFarmerProfile(client, userId, p) {
  await client.query(
    'INSERT INTO farmer_profiles (user_id, total_land_acres, main_crops, irrigation_type) VALUES ($1,$2,$3,$4)',
    [userId, p.totalLandAcres || null, p.mainCrops || [], p.irrigationType || null]
  );
}

export async function createOwnerProfile(client, userId, p) {
  await client.query(
    `INSERT INTO tractor_owner_profiles
     (user_id, tractor_brand, tractor_model, manufacturing_year, implements, service_radius_km, base_rate_paise, rate_unit, working_hours)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [userId, p.tractorBrand || null, p.tractorModel || null, p.manufacturingYear || null,
     p.implements || [], p.serviceRadiusKm || null, p.baseRatePaise || null, p.rateUnit || 'PER_ACRE', p.workingHours || null]
  );
}

export async function createKendraProfile(client, userId, p) {
  await client.query(
    `INSERT INTO kendra_profiles
     (user_id, shop_name, licence_number, categories, shop_open_time, shop_close_time, home_delivery, delivery_radius_km)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [userId, p.shopName || null, p.licenceNumber || null, p.categories || [],
     p.shopOpenTime || null, p.shopCloseTime || null, p.homeDelivery || false, p.deliveryRadiusKm || null]
  );
}