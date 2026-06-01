import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(form.email, form.password);
      toast.success('Welcome back');
      const dest = loc.state?.from || (u.role === 'admin' || u.role === 'staff' ? '/admin' : '/');
      nav(dest, { replace: true });
    } catch (e) {
      toast.error(e.response?.data?.message || 'Login failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl text-center">Welcome back</h1>
      <form onSubmit={submit} className="card mt-6 space-y-4">
        <div><label className="text-sm">Email</label><input className="input mt-1" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="text-sm">Password</label><input className="input mt-1" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <div className="flex justify-between text-sm">
          <Link to="/forgot-password" className="text-accent hover:underline">Forgot password?</Link>
          <Link to="/register" className="text-accent hover:underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}
