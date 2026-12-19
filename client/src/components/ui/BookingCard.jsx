/*
 * WHY THIS FILE EXISTS: Shows one booking/work item with status and actions.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Props: booking, viewerRole, onConfirm/onCancel/onComplete. Status pill Pending/Confirmed/In Progress/Completed, date, acres, total paise formatted.
 * WHAT DOES NOT GO HERE: Lifecycle rules (backend bookings.service), direct API calls.
 * CONNECTED TO: Farmer MyWorkLand, Owner WorkPipeline
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

const STATUS_STYLE = {
  PENDING: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  IN_PROGRESS: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
  CANCELLED: 'bg-gray-200 text-gray-600',
};

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
  });
}

export default function BookingCard({ booking, personLabel, action }) {
  return (
    <div className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#1C2921]">{booking.equipment_name}</h3>
          <p className="text-sm text-[#728078]">{personLabel}</p>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[booking.status] || ''}`}>
          {booking.status.replace('_', ' ')}
        </span>
      </div>
      <p className="text-sm">
        {booking.work_type} • {Number(booking.quantity)} acre • {formatDate(booking.scheduled_date)}
        {' '}• {booking.start_time?.slice(0, 5)}–{booking.end_time?.slice(0, 5)}
      </p>
      <p className="text-lg font-extrabold text-[#0E5B24]">
        ₹{(Number(booking.total_paise) / 100).toLocaleString('en-IN')}
      </p>
      {booking.farmer_note && <p className="text-sm text-[#728078]">Note: {booking.farmer_note}</p>}
      {action && <div className="flex flex-wrap gap-2 pt-1">{action}</div>}
    </div>
  );
}