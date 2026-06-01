import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/bookings/admin/stats').then((r) => setStats(r.data.data)).catch(() => {}); }, []);
  if (!stats) return <p className="text-muted">Loading…</p>;
  const total = stats.byStatus.reduce((a, s) => a + s.count, 0);
  return (
    <div>
      <h1 className="text-3xl">Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card"><p className="text-xs uppercase text-muted">Bookings (all)</p><p className="text-3xl mt-2">{total}</p></div>
        <div className="card"><p className="text-xs uppercase text-muted">Revenue this month</p><p className="text-3xl mt-2">₹{stats.monthRevenue}</p></div>
        <div className="card"><p className="text-xs uppercase text-muted">Total clients</p><p className="text-3xl mt-2">{stats.totalClients}</p></div>
      </div>
      <div className="card mt-6">
        <h3 className="text-xl">Bookings by status</h3>
        <ul className="mt-3 grid gap-1 text-sm">
          {stats.byStatus.map((s) => (
            <li key={s._id} className="flex justify-between border-b border-sand py-1"><span className="capitalize">{s._id}</span><span>{s.count}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
