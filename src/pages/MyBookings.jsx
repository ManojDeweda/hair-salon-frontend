import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const load = () => api.get('/bookings/my').then((r) => setBookings(r.data.data.bookings));
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try { await api.patch(`/bookings/${id}/cancel`); toast.success('Cancelled'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const invoice = (id, ref) => {
    api.get(`/bookings/${id}/invoice`, { responseType: 'blob' }).then((r) => {
      const url = URL.createObjectURL(r.data);
      const a = document.createElement('a'); a.href = url; a.download = `${ref}.pdf`; a.click();
      URL.revokeObjectURL(url);
    }).catch(() => toast.error('Could not download invoice'));
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl">My bookings</h1>
      <div className="mt-6 space-y-3">
        {bookings.length === 0 && <p className="text-muted">No bookings yet.</p>}
        {bookings.map((b) => (
          <div key={b._id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-muted">{b.bookingRef}</p>
              <p className="text-lg">{b.services.map((s) => s.name).join(', ')}</p>
              <p className="text-sm text-muted">{new Date(b.date).toDateString()} · {b.startTime} · ₹{b.totalPrice}</p>
              <span className={`badge mt-1 ${b.status === 'cancelled' ? 'bg-rose/30' : 'bg-sand/60'}`}>{b.status}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => invoice(b._id, b.bookingRef)} className="btn btn-ghost py-1.5">Invoice</button>
              {!['cancelled', 'completed'].includes(b.status) &&
                <button onClick={() => cancel(b._id)} className="btn btn-ghost py-1.5">Cancel</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
