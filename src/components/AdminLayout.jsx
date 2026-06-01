import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const items = [
  ['/admin', 'Dashboard'],
  ['/admin/bookings', 'Bookings'],
  ['/admin/calendar', 'Calendar'],
  ['/admin/services', 'Services'],
  ['/admin/contacts', 'Contacts'],
  ['/admin/feedback', 'Feedback'],
  ['/admin/staff', 'Staff'],
  ['/admin/clients', 'Clients'],
  ['/admin/settings', 'Settings'],
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen flex bg-cream">
      <aside className="w-60 shrink-0 border-r border-sand bg-white px-4 py-6">
        <Link to="/" className="font-serif text-xl block mb-6">Hair<span className="italic text-accent"> Salon</span></Link>
        <nav className="flex flex-col gap-1">
          {items.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/admin'}
              className={({ isActive }) =>
                `rounded px-3 py-2 text-sm ${isActive ? 'bg-accent text-white' : 'text-deep hover:bg-sand/40'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 border-t border-sand pt-4 text-xs text-muted">
          <div>{user?.name}</div>
          <div className="capitalize">{user?.role}</div>
          <button onClick={logout} className="mt-2 text-accent hover:underline">Sign out</button>
        </div>
      </aside>
      <main className="flex-1 px-8 py-8"><Outlet /></main>
    </div>
  );
}
