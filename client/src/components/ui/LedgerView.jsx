import { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth.js';
import ledgerService from '../../services/ledgerService.js';

const STATUS_STYLE = {
  OPEN: 'bg-amber-100 text-amber-800',
  PARTIALLY_PAID: 'bg-blue-100 text-blue-800',
  SETTLED: 'bg-green-100 text-green-800',
};

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function LedgerView() {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [amounts, setAmounts] = useState({});
  const [paymentsByEntry, setPaymentsByEntry] = useState({});

  async function load() {
    setLoading(true);
    try {
      const data = await ledgerService.mine();
      setEntries(data.entries);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function loadPayments(entryId) {
    try {
      const data = await ledgerService.payments(entryId);
      setPaymentsByEntry((p) => ({ ...p, [entryId]: data.payments }));
    } catch (err) { setError(err.message); }
  }

  async function record(entry) {
    const amount = Number(amounts[entry.id]);
    if (!amount || amount <= 0) { setError('Enter payment amount in rupees'); return; }
    try {
      await ledgerService.recordPayment(entry.id, {
        amountPaise: Math.round(amount * 100), method: 'CASH',
      });
      setAmounts((a) => ({ ...a, [entry.id]: '' }));
      loadPayments(entry.id);
      load();
    } catch (err) { setError(err.message); }
  }

  async function decide(paymentId, entryId, action) {
    try {
      if (action === 'confirm') await ledgerService.confirmPayment(paymentId);
      else await ledgerService.rejectPayment(paymentId);
      loadPayments(entryId);
      load();
    } catch (err) { setError(err.message); }
  }

  const toPay = entries
    .filter((e) => String(e.payer_id) === String(user?.id))
    .reduce((sum, e) => sum + Number(e.balance_paise), 0);
  const toReceive = entries
    .filter((e) => String(e.payee_id) === String(user?.id))
    .reduce((sum, e) => sum + Number(e.balance_paise), 0);

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[#E1EAE3] rounded-2xl p-4">
          <p className="text-sm text-[#728078]">You have to pay</p>
          <p className="text-2xl font-extrabold text-red-600">{rupees(toPay)}</p>
        </div>
        <div className="bg-white border border-[#E1EAE3] rounded-2xl p-4">
          <p className="text-sm text-[#728078]">You will receive</p>
          <p className="text-2xl font-extrabold text-[#0E5B24]">{rupees(toReceive)}</p>
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

      {loading ? <p>Loading ledger...</p>
        : entries.length === 0 ? <p className="text-[#728078]">No ledger entries yet. Complete a booking to see entries here.</p>
        : entries.map((e) => {
          const iAmPayer = String(e.payer_id) === String(user?.id);
          const payments = paymentsByEntry[e.id];
          return (
            <div key={e.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-[#1C2921]">
                    {iAmPayer ? `Pay to ${e.payee_name}` : `Receive from ${e.payer_name}`}
                  </h3>
                  <p className="text-sm text-[#728078]">{e.description}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[e.status]}`}>
                  {e.status.replace('_', ' ')}
                </span>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <span>Total: <b>{rupees(e.amount_paise)}</b></span>
                <span>Paid: <b>{rupees(e.paid_paise)}</b></span>
                <span>Balance: <b className={Number(e.balance_paise) > 0 ? 'text-red-600' : 'text-[#0E5B24]'}>
                  {rupees(e.balance_paise)}</b></span>
              </div>

              {iAmPayer && Number(e.balance_paise) > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <input type="number" min="1" placeholder="Amount ₹"
                    value={amounts[e.id] || ''}
                    onChange={(ev) => setAmounts((a) => ({ ...a, [e.id]: ev.target.value }))}
                    className={input} />
                  <button onClick={() => record(e)}
                    className="bg-[#0E5B24] text-white font-semibold rounded-lg px-4 py-2 text-sm">
                    Record Payment
                  </button>
                  <span className="text-xs text-[#728078]">Receiver must confirm</span>
                </div>
              )}

              <button onClick={() => loadPayments(e.id)} className="text-sm font-semibold text-[#0E5B24] underline">
                View payments
              </button>

              {payments && (
                payments.length === 0
                  ? <p className="text-sm text-[#728078]">No payments recorded yet.</p>
                  : (
                    <ul className="space-y-2">
                      {payments.map((p) => (
                        <li key={p.id} className="flex flex-wrap items-center gap-3 text-sm border-t border-[#E1EAE3] pt-2">
                          <span><b>{rupees(p.amount_paise)}</b> • {p.method}</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100">
                            {p.status.replace('_', ' ')}
                          </span>
                          {!iAmPayer && p.status === 'PENDING_CONFIRMATION' && (
                            <>
                              <button onClick={() => decide(p.id, e.id, 'confirm')}
                                className="bg-[#0B6E2E] text-white font-semibold rounded-lg px-3 py-1.5 text-xs">
                                Confirm Received
                              </button>
                              <button onClick={() => decide(p.id, e.id, 'reject')}
                                className="bg-red-600 text-white font-semibold rounded-lg px-3 py-1.5 text-xs">
                                Reject
                              </button>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  )
              )}
            </div>
          );
        })}
    </div>
  );
}