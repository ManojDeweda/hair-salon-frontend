import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';

export default function Services() {
  const [services, setServices] = useState([]);
  const [cats, setCats] = useState([]);
  const [active, setActive] = useState('all');

  useEffect(() => {
    api.get('/services').then((r) => setServices(r.data.data.services));
    api.get('/services/categories').then((r) => setCats(r.data.data.categories));
  }, []);

  const filtered = active === 'all' ? services : services.filter((s) => s.category === active);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl">Our Services</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        <button onClick={() => setActive('all')} className={`badge px-3 py-1 ${active === 'all' ? 'bg-accent text-white' : 'bg-sand/50 text-deep'}`}>All</button>
        {cats.map((c) => (
          <button key={c} onClick={() => setActive(c)} className={`badge px-3 py-1 ${active === c ? 'bg-accent text-white' : 'bg-sand/50 text-deep'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s._id} className="card flex flex-col">
            <p className="text-xs uppercase tracking-widest text-accent">{s.category}</p>
            <h3 className="mt-2 text-xl">{s.name}</h3>
            {s.description && <p className="mt-2 text-sm text-muted">{s.description}</p>}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm">{s.duration} min · ₹{s.price}</span>
              <Link to={`/book?service=${s._id}`} className="btn btn-primary py-1.5">Book</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
