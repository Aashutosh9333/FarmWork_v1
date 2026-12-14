/*
 * WHY THIS FILE EXISTS: Business brain of equipment module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Owner CRUD tractors/implements, rate cards per acre/hour/trip, service radius/working hours, availability blocks, farmer search by village/service/date with verified badge.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment
 */

// TODO: implement service functions and invariants listed in header.
import { withTransaction } from '../../config/db.js';
import ApiError from '../../utils/ApiError.js';
import * as repo from './equipment.repository.js';

export async function createEquipment(ownerId, data) {
  const { name, brand, model, manufacturingYear, implements: impl, serviceRadiusKm, workingHours, rateCards } = data;
  if (!name?.trim()) throw new ApiError(400, 'VALIDATION_ERROR', 'Equipment name is required');
  if (!Array.isArray(rateCards) || rateCards.length === 0)
    throw new ApiError(400, 'VALIDATION_ERROR', 'At least one rate card is required');
  for (const rc of rateCards) {
    if (!rc.workType || !Number.isInteger(rc.ratePaise) || rc.ratePaise < 0)
      throw new ApiError(400, 'VALIDATION_ERROR', 'Each rate card needs workType and integer ratePaise');
  }
  const created = await withTransaction(async (client) => {
    const eq = await repo.createEquipment(client, ownerId, {
      name: name.trim(), brand: brand || null, model: model || null,
      manufacturingYear: manufacturingYear || null, implements: impl || [],
      serviceRadiusKm: serviceRadiusKm || null, workingHours: workingHours || null,
    });
    for (const rc of rateCards) {
      await repo.createRateCard(client, eq.id, {
        workType: rc.workType, ratePaise: rc.ratePaise, rateUnit: rc.rateUnit || 'PER_ACRE',
      });
    }
    return eq;
  });
  return repo.findById(created.id);
}

export async function listMine(ownerId) { return repo.listByOwner(ownerId); }

export async function browse(filters) { return repo.listAvailable(filters); }

export async function updateMine(ownerId, equipmentId, data) {
  const existing = await repo.findById(equipmentId);
  if (!existing || String(existing.owner_id) !== String(ownerId))
    throw new ApiError(404, 'EQUIPMENT_NOT_FOUND', 'Equipment not found');
  await repo.updateEquipment(equipmentId, {
    name: data.name?.trim() || null,
    isAvailable: typeof data.isAvailable === 'boolean' ? data.isAvailable : null,
    serviceRadiusKm: data.serviceRadiusKm || null,
    workingHours: data.workingHours || null,
  });
  return repo.findById(equipmentId);
}