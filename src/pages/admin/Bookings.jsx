import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';

const STATUSES = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show'];

export default function AdminBookings() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const load = () => api.get('/bookings', { params: status ? { status } : {} }).then((r) => setItems(r.data.data.bookings));
  useEffect(() => { load(); }, [status]);

  const updateStatus = async (id, s) => {
    try { await api.patch(`/bookings/${id}/status`, { status: s }); toast.success('Updated'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Bookings</h1>
        <select className="input max-w-xs" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted text-xs uppercase">
            <tr><th className="py-2">Ref</th><th>Client</th><th>Date</th><th>Time</th><th>Services</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b._id} className="border-t border-sand">
                <td className="font-mono text-xs">{b.bookingRef}</td>
                <td>{b.client?.name || b.guestName || '-'}<br/><span className="text-xs text-muted">{b.client?.email || b.guestEmail}</span></td>
                <td>{new Date(b.date).toDateString()}</td>
                <td>{b.startTime}</td>
                <td className="max-w-xs">{b.services.map((s) => s.name).join(', ')}</td>
                <td>₹{b.totalPrice}</td>
                <td>
                  <select className="input py-1 text-xs" value={b.status} onChange={(e) => updateStatus(b._id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
