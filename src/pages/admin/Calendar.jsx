import { useEffect, useMemo, useState } from 'react';
import api from '../../lib/api';

function weekStart(d = new Date()) { const x = new Date(d); x.setDate(x.getDate() - x.getDay()); x.setHours(0,0,0,0); return x; }

export default function AdminCalendar() {
  const [start, setStart] = useState(weekStart());
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/bookings/admin/calendar', { params: { start: start.toISOString() } })
      .then((r) => setBookings(r.data.data.bookings));
  }, [start]);

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start); d.setDate(d.getDate() + i); return d;
  }), [start]);

  const byDay = useMemo(() => {
    const m = {};
    bookings.forEach((b) => {
      const k = new Date(b.date).toDateString();
      (m[k] = m[k] || []).push(b);
    });
    return m;
  }, [bookings]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Calendar</h1>
        <div className="flex gap-2">
          <button onClick={() => { const d = new Date(start); d.setDate(d.getDate() - 7); setStart(d); }} className="btn btn-ghost py-1.5">‹ Prev</button>
          <button onClick={() => setStart(weekStart())} className="btn btn-ghost py-1.5">Today</button>
          <button onClick={() => { const d = new Date(start); d.setDate(d.getDate() + 7); setStart(d); }} className="btn btn-ghost py-1.5">Next ›</button>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-7 gap-3">
        {days.map((d) => (
          <div key={d.toISOString()} className="card min-h-[200px]">
            <p className="text-xs uppercase text-muted">{d.toLocaleDateString(undefined, { weekday: 'short' })}</p>
            <p className="text-lg">{d.getDate()}</p>
            <div className="mt-2 space-y-1">
              {(byDay[d.toDateString()] || []).map((b) => (
                <div key={b._id} className="rounded bg-sand/40 p-1.5 text-xs">
                  <div className="font-medium">{b.startTime}</div>
                  <div className="truncate">{b.client?.name || b.guestName}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
