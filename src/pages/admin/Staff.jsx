import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';

export default function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'staff' });
  const load = () => api.get('/business/staff').then((r) => setStaff(r.data.data.staff));
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await api.post('/business/staff', form); toast.success('Added'); setForm({ name: '', email: '', phone: '', password: '', role: 'staff' }); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  return (
    <div>
      <h1 className="text-3xl">Staff</h1>
      <form onSubmit={submit} className="card mt-6 grid gap-3 md:grid-cols-5">
        <input className="input" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input" type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="staff">Staff</option><option value="admin">Admin</option>
        </select>
        <button className="md:col-span-5 btn btn-primary">Add staff</button>
      </form>
      <div className="card mt-6">
        <ul className="divide-y divide-sand text-sm">
          {staff.map((s) => (
            <li key={s._id} className="flex justify-between py-2">
              <span>{s.name} <span className="text-muted">· {s.email}</span></span>
              <span className="badge bg-sand/60 capitalize">{s.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
