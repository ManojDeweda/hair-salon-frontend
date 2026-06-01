import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';

const empty = { name: '', category: '', price: '', duration: '', description: '' };

export default function AdminServices() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);

  const load = () => api.get('/services/admin/all').then((r) => setItems(r.data.data.services));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const body = { ...form, price: Number(form.price), duration: Number(form.duration) };
    try {
      if (editing) await api.patch(`/services/${editing}`, body);
      else await api.post('/services', body);
      toast.success('Saved'); setForm(empty); setEditing(null); load();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const edit = (s) => { setEditing(s._id); setForm({ name: s.name, category: s.category, price: s.price, duration: s.duration, description: s.description || '' }); };
  const toggle = async (id) => { await api.patch(`/services/${id}/toggle`); load(); };
  const del = async (id) => { if (confirm('Deactivate this service?')) { await api.delete(`/services/${id}`); load(); } };

  return (
    <div>
      <h1 className="text-3xl">Services</h1>
      <form onSubmit={submit} className="card mt-6 grid gap-3 md:grid-cols-5">
        <input className="input md:col-span-2" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Category" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="input" type="number" placeholder="Price" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className="input" type="number" placeholder="Duration (min)" required value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
        <textarea className="input md:col-span-5" rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="md:col-span-5 flex gap-2">
          <button className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
          {editing && <button type="button" className="btn btn-ghost" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</button>}
        </div>
      </form>

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted text-xs uppercase">
            <tr><th className="py-2">Name</th><th>Category</th><th>Price</th><th>Duration</th><th>Active</th><th></th></tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <tr key={s._id} className="border-t border-sand">
                <td className="py-2">{s.name}</td>
                <td>{s.category}</td>
                <td>₹{s.price}</td>
                <td>{s.duration} min</td>
                <td><span className={`badge ${s.isActive ? 'bg-green-100' : 'bg-rose/30'}`}>{s.isActive ? 'Yes' : 'No'}</span></td>
                <td className="flex gap-2 py-2">
                  <button onClick={() => edit(s)} className="text-accent hover:underline">Edit</button>
                  <button onClick={() => toggle(s._id)} className="text-muted hover:underline">Toggle</button>
                  <button onClick={() => del(s._id)} className="text-rose hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
