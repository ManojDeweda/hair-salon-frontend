import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await api.post('/contact', f); toast.success('Message sent!'); setF({ name: '', email: '', phone: '', subject: '', message: '' }); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setBusy(false); }
  };
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl text-center">Get in touch</h1>
      <p className="text-center text-muted mt-2">We'd love to hear from you.</p>
      <form onSubmit={submit} className="card mt-8 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input" placeholder="Name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input className="input" type="email" placeholder="Email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input" placeholder="Phone" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          <input className="input" placeholder="Subject" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />
        </div>
        <textarea className="input" rows={5} placeholder="Message" required value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
      </form>
    </div>
  );
}
