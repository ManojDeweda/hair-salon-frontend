import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [services, setServices] = useState([]);
  useEffect(() => {
    api.get('/feedback/public').then((r) => setReviews(r.data.data.reviews.slice(0, 3))).catch(() => {});
    api.get('/services').then((r) => setServices(r.data.data.services.slice(0, 4))).catch(() => {});
  }, []);
  return (
    <div>
      <section className="px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">est. 2010</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-serif">Effortless beauty,<br/><em className="text-accent">expertly crafted.</em></h1>
        <p className="mx-auto mt-6 max-w-xl text-muted">Cuts, color, and care designed around you. Book your next chair time in under a minute.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/book" className="btn btn-primary">Book an appointment</Link>
          <Link to="/services" className="btn btn-ghost">View services</Link>
        </div>
      </section>

      <section className="border-t border-sand bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl">Signature services</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {services.map((s) => (
              <div key={s._id} className="card">
                <p className="text-xs uppercase tracking-widest text-accent">{s.category}</p>
                <h3 className="mt-2 text-xl">{s.name}</h3>
                <p className="mt-2 text-sm text-muted">{s.duration} min · ₹{s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl">What guests say</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <div key={r._id} className="card text-left">
                  <p className="text-accent">{'★'.repeat(r.rating)}</p>
                  <p className="mt-2 text-sm italic">"{r.comment}"</p>
                  <p className="mt-3 text-xs text-muted">— {r.client?.name || r.guestName || 'Guest'}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
