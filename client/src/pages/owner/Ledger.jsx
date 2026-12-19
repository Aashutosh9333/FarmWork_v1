/*
 * WHY THIS FILE EXISTS: Owner earnings khatabook.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Customer parties inside ledger, earnings/received/pending Lena, record/confirm payments.
 * WHAT DOES NOT GO HERE: Separate Customers page (cancelled by design), booking lifecycle.
 * CONNECTED TO: LedgerTable, ledgerService
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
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