/*
 * WHY THIS FILE EXISTS: Shows one tractor/implement in Book Equipment search results.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Props: equipment, owner, rate, village, availability, onBook. Photo, rate per acre/hour, verified badge.
 * WHAT DOES NOT GO HERE: Booking creation API call (page/service), price calculation (server).
 * CONNECTED TO: Farmer BookEquipment, equipmentService
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment/Bookings
 */

export function formatRate(ratePaise, rateUnit) {
  const rupees = (ratePaise / 100).toLocaleString('en-IN');
  const unit = { PER_ACRE: 'acre', PER_HOUR: 'hour', PER_TRIP: 'trip' }[rateUnit] || rateUnit;
  return `₹${rupees}/${unit}`;
}

export default function EquipmentCard({ equipment, action }) {
  return (
    <article className="bg-white rounded-2xl border border-[#E1EAE3] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#1C2921]">{equipment.name}</h3>
          <p className="text-sm text-[#728078]">
            {equipment.owner_name} · {equipment.owner_village}, {equipment.owner_district}
          </p>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${equipment.is_available ? 'bg-green-50 text-[#0E5B24]' : 'bg-red-50 text-red-700'}`}>
          {equipment.is_available ? 'Available' : 'Unavailable'}
        </span>
      </div>
      {equipment.implements?.length > 0 && (
        <p className="mt-2 text-sm">Implements: {equipment.implements.join(', ')}</p>
      )}
      <p className="mt-1 text-sm text-[#728078]">
        Service radius: {equipment.service_radius_km || '-'} km · {equipment.working_hours || ''}
      </p>
      <div className="mt-3 space-y-1">
        {equipment.rate_cards?.map((rc) => (
          <div key={rc.id} className="flex justify-between text-sm">
            <span>{rc.workType}</span>
            <span className="font-semibold text-[#0E5B24]">{formatRate(rc.ratePaise, rc.rateUnit)}</span>
          </div>
        ))}
      </div>
      {action && <div className="mt-4">{action}</div>}
    </article>
  );
}