import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Book from './pages/Book.jsx';
import BookingConfirmation from './pages/BookingConfirmation.jsx';
import MyBookings from './pages/MyBookings.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Contact from './pages/Contact.jsx';

import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminServices from './pages/admin/Services.jsx';
import AdminBookings from './pages/admin/Bookings.jsx';
import AdminCalendar from './pages/admin/Calendar.jsx';
import AdminContacts from './pages/admin/Contacts.jsx';
import AdminFeedback from './pages/admin/Feedback.jsx';
import AdminSettings from './pages/admin/Settings.jsx';
import AdminStaff from './pages/admin/Staff.jsx';
import AdminClients from './pages/admin/Clients.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="book" element={<Book />} />
        <Route path="booking/:ref" element={<BookingConfirmation />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password/:token" element={<ResetPassword />} />
        <Route path="contact" element={<Contact />} />

        <Route element={<ProtectedRoute />}>
          <Route path="my-bookings" element={<MyBookings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['admin', 'staff']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="calendar" element={<AdminCalendar />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="feedback" element={<AdminFeedback />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="staff" element={<AdminStaff />} />
          <Route path="clients" element={<AdminClients />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
