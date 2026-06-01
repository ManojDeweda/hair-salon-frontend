import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AdminFeedback() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/feedback/admin').then((r) => setItems(r.data.data.reviews));
  useEffect(() => { load(); }, []);
  const update = async (id, body) => { await api.patch(`/feedback/${id}`, body); load(); };
  return (
    <div>
      <h1 className="text-3xl">Feedback</h1>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <div key={f._id} className="card">
            <div className="flex items-center justify-between">
              <p className="font-medium">{f.client?.name || f.guestName || 'Guest'} <span className="text-accent ml-2">{'★'.repeat(f.rating)}</span></p>
              <label className="text-sm flex items-center gap-2">
                <input type="checkbox" checked={f.isPublished} onChange={(e) => update(f._id, { isPublished: e.target.checked })} />
                Published
              </label>
            </div>
            <p className="mt-2 text-sm">{f.comment}</p>
            <textarea className="input mt-3" rows={2} placeholder="Admin reply" defaultValue={f.adminReply || ''} onBlur={(e) => e.target.value !== (f.adminReply || '') && update(f._id, { adminReply: e.target.value })} />
          </div>
        ))}
      </div>
    </div>
  );
}
