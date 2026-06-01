import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AdminContacts() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/contact').then((r) => setItems(r.data.data.contacts));
  useEffect(() => { load(); }, []);
  const update = async (id, status) => { await api.patch(`/contact/${id}`, { status }); load(); };
  return (
    <div>
      <h1 className="text-3xl">Contact messages</h1>
      <div className="mt-6 space-y-3">
        {items.map((c) => (
          <div key={c._id} className="card">
            <div className="flex justify-between">
              <div>
                <p className="font-medium">{c.name} <span className="text-muted text-sm">· {c.email}</span></p>
                {c.subject && <p className="text-sm">{c.subject}</p>}
              </div>
              <select className="input max-w-xs" value={c.status} onChange={(e) => update(c._id, e.target.value)}>
                {['new', 'read', 'replied', 'closed'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <p className="mt-2 text-sm whitespace-pre-wrap">{c.message}</p>
            <p className="mt-2 text-xs text-muted">{new Date(c.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
