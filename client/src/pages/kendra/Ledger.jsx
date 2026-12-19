/*
 * WHY THIS FILE EXISTS: Kendra double-entry khatabook with Roznamcha + Talband.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Party-wise udhaar, daily Roznamcha, Talband summary, record/confirm payments linked to orders.
 * WHAT DOES NOT GO HERE: Inventory quantities, checkout logic.
 * CONNECTED TO: LedgerTable, ledgerService
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger, Phase 7 link orders
 */

import LedgerView from '../../components/ui/LedgerView.jsx';

export default function Ledger() {
  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Ledger / Khatabook</h1>
        <LedgerView />
      </div>
    </main>
  );
}