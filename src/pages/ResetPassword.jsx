import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function ResetPassword() {
  const { token } = useParams();
  const nav = useNavigate();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await api.patch(`/auth/reset-password/${token}`, { password }); toast.success('Password reset'); nav('/login'); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setBusy(false); }
  };
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl text-center">Choose a new password</h1>
      <form onSubmit={submit} className="card mt-6 space-y-4">
        <input className="input" type="password" placeholder="New password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn btn-primary w-full" disabled={busy}>Update password</button>
      </form>
    </div>
  );
}
