import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const link = ({ isActive }) =>
    `text-xs uppercase tracking-widest ${isActive ? 'text-accent' : 'text-muted hover:text-deep'}`;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-sand bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-serif text-2xl">Hair<span className="italic text-accent"> Salon</span></Link>
          <nav className="hidden md:flex gap-8">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/services" className={link}>Services</NavLink>
            <NavLink to="/book" className={link}>Book</NavLink>
            <NavLink to="/contact" className={link}>Contact</NavLink>
            {user && <NavLink to="/my-bookings" className={link}>My Bookings</NavLink>}
            {user && (user.role === 'admin' || user.role === 'staff') &&
              <NavLink to="/admin" className={link}>Admin</NavLink>}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            {user ? (
              <>
                <span className="hidden md:inline text-muted">Hi, {user.name.split(' ')[0]}</span>
                <button onClick={logout} className="btn btn-ghost py-1.5">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-muted hover:text-deep">Login</Link>
                <Link to="/register" className="btn btn-primary py-1.5">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-sand py-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} Hair Salon. All rights reserved.
      </footer>
    </div>
  );
}
