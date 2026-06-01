import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AdminSettings() {
  const [hours, setHours] = useState([]);
  const [blocked, setBlocked] = useState([]);
  const [newDate, setNewDate] = useState('');
  const [reason, setReason] = useState('');

  const load = async () => {
    const [h, b] = await Promise.all([api.get('/business/hours'), api.get('/business/blocked-dates')]);
    const map = new Map((h.data.data.hours || []).map((x) => [x.day, x]));
    setHours(DAYS.map((_, d) => map.get(d) || { day: d, isOpen: false, openTime: '10:00', closeTime: '20:00', slotInterval: 30 }));
    setBlocked(b.data.data.dates);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    try { await api.put('/business/hours', { hours }); toast.success('Saved'); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const block = async () => {
    if (!newDate) return;
    await api.post('/business/blocked-dates', { date: newDate, reason });
    setNewDate(''); setReason(''); load();
  };
  const unblock = async (id) => { await api.delete(`/business/blocked-dates/${id}`); load(); };

  return (
    <div>
      <h1 className="text-3xl">Business settings</h1>
      <div className="card mt-6">
        <h3 className="text-xl">Hours of operation</h3>
        <div className="mt-4 grid gap-2">
          {hours.map((h, i) => (
            <div key={h.day} className="grid grid-cols-5 items-center gap-2 text-sm">
              <span>{DAYS[h.day]}</span>
              <label className="flex items-center gap-2"><input type="checkbox" checked={h.isOpen} onChange={(e) => { const c = [...hours]; c[i] = { ...c[i], isOpen: e.target.checked }; setHours(c); }} /> Open</label>
              <input className="input" type="time" value={h.openTime} onChange={(e) => { const c = [...hours]; c[i] = { ...c[i], openTime: e.target.value }; setHours(c); }} />
              <input className="input" type="time" value={h.closeTime} onChange={(e) => { const c = [...hours]; c[i] = { ...c[i], closeTime: e.target.value }; setHours(c); }} />
              <input className="input" type="number" min="5" step="5" value={h.slotInterval} onChange={(e) => { const c = [...hours]; c[i] = { ...c[i], slotInterval: Number(e.target.value) }; setHours(c); }} />
            </div>
          ))}
        </div>
        <button onClick={save} className="btn btn-primary mt-4">Save hours</button>
      </div>

      <div className="card mt-6">
        <h3 className="text-xl">Blocked dates</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <input className="input max-w-xs" type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
          <input className="input max-w-xs" placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
          <button onClick={block} className="btn btn-primary">Block date</button>
        </div>
        <ul className="mt-4 space-y-1 text-sm">
          {blocked.map((b) => (
            <li key={b._id} className="flex justify-between border-b border-sand py-2">
              <span>{new Date(b.date).toDateString()} {b.reason && <span className="text-muted">— {b.reason}</span>}</span>
              <button onClick={() => unblock(b._id)} className="text-rose hover:underline">Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
