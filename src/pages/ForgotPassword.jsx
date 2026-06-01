import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await api.post('/auth/forgot-password', { email }); setSent(true); }
    catch (e) { toast.error('Something went wrong'); }
    finally { setBusy(false); }
  };
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl text-center">Reset password</h1>
      {sent ? (
        <p className="card mt-6 text-center text-muted">If an account exists for {email}, a reset link has been sent.</p>
      ) : (
        <form onSubmit={submit} className="card mt-6 space-y-4">
          <input className="input" type="email" placeholder="Your email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn btn-primary w-full" disabled={busy}>Send reset link</button>
        </form>
      )}
    </div>
  );
}
