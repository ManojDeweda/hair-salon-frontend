import { Link, useParams } from 'react-router-dom';

export default function BookingConfirmation() {
  const { ref } = useParams();
  return (
    <div className="mx-auto max-w-xl px-6 py-20 text-center">
      <div className="mx-auto h-14 w-14 rounded-full bg-accent text-white grid place-items-center text-2xl">✓</div>
      <h1 className="mt-4 text-3xl">Booking confirmed</h1>
      <p className="mt-2 text-muted">Reference: <span className="font-mono">{ref}</span></p>
      <p className="mt-2 text-sm text-muted">A confirmation has been sent to your email & phone.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/my-bookings" className="btn btn-primary">My bookings</Link>
        <Link to="/" className="btn btn-ghost">Home</Link>
      </div>
    </div>
  );
}
