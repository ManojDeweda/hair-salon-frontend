import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext.jsx';

export default function Book() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [selected, setSelected] = useState(params.get('service') ? [params.get('service')] : []);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState([]);
  const [slot, setSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [guest, setGuest] = useState({ guestName: '', guestEmail: '', guestPhone: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => { api.get('/services').then((r) => setServices(r.data.data.services)); }, []);

  const totals = useMemo(() => {
    const chosen = services.filter((s) => selected.includes(s._id));
    return {
      price: chosen.reduce((a, s) => a + s.price, 0),
      duration: chosen.reduce((a, s) => a + s.duration, 0),
    };
  }, [selected, services]);

  useEffect(() => {
    if (!totals.duration || !date) { setSlots([]); return; }
    api.get('/bookings/slots', { params: { date, duration: totals.duration } })
      .then((r) => setSlots(r.data.data.slots));
  }, [date, totals.duration]);

  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  const submit = async (e) => {
    e.preventDefault();
    if (!selected.length || !slot) return toast.error('Choose services and a time');
    setBusy(true);
    try {
      const payload = {
        services: selected.map((id) => ({ serviceId: id })),
        date, startTime: slot, notes,
        ...(user ? {} : guest),
      };
      const { data } = await api.post('/bookings', payload);
      toast.success('Booked!');
      nav(`/booking/${data.data.booking.bookingRef}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-4xl px-6 py-12 grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-6">
        <section className="card">
          <h2 className="text-2xl">1. Pick services</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {services.map((s) => {
              const checked = selected.includes(s._id);
              return (
                <button type="button" key={s._id} onClick={() => toggle(s._id)}
                  className={`text-left rounded-md border px-3 py-2 text-sm ${checked ? 'border-accent bg-sand/40' : 'border-sand'}`}>
                  <div className="flex justify-between"><span>{s.name}</span><span>₹{s.price}</span></div>
                  <div className="text-xs text-muted">{s.duration} min · {s.category}</div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2 className="text-2xl">2. Pick a time</h2>
          <input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={(e) => setDate(e.target.value)} className="input mt-4 max-w-xs" />
          <div className="mt-4 flex flex-wrap gap-2">
            {slots.length === 0 && <p className="text-sm text-muted">Select services to see available slots.</p>}
            {slots.map((t) => (
              <button type="button" key={t} onClick={() => setSlot(t)}
                className={`badge px-3 py-1.5 ${slot === t ? 'bg-accent text-white' : 'bg-white border border-sand'}`}>{t}</button>
            ))}
          </div>
        </section>

        {!user && (
          <section className="card">
            <h2 className="text-2xl">3. Your details</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input className="input" placeholder="Full name" required value={guest.guestName} onChange={(e) => setGuest({ ...guest, guestName: e.target.value })} />
              <input className="input" type="email" placeholder="Email" required value={guest.guestEmail} onChange={(e) => setGuest({ ...guest, guestEmail: e.target.value })} />
              <input className="input" placeholder="Phone" value={guest.guestPhone} onChange={(e) => setGuest({ ...guest, guestPhone: e.target.value })} />
            </div>
          </section>
        )}

        <section className="card">
          <label className="text-sm text-muted">Notes (optional)</label>
          <textarea className="input mt-2" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </section>
      </div>

      <aside className="card h-fit md:sticky md:top-24">
        <h3 className="text-xl">Summary</h3>
        <ul className="mt-3 space-y-1 text-sm">
          {services.filter((s) => selected.includes(s._id)).map((s) => (
            <li key={s._id} className="flex justify-between"><span>{s.name}</span><span>₹{s.price}</span></li>
          ))}
        </ul>
        <div className="mt-4 border-t border-sand pt-3 text-sm">
          <div className="flex justify-between"><span>Duration</span><span>{totals.duration} min</span></div>
          <div className="flex justify-between font-medium"><span>Total</span><span>₹{totals.price}</span></div>
        </div>
        <button disabled={busy} className="btn btn-primary mt-4 w-full">{busy ? 'Booking…' : 'Confirm booking'}</button>
      </aside>
    </form>
  );
}
