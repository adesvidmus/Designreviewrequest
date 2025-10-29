import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './components/DashboardPage';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { PayslipsPage } from './components/PayslipsPage';
import { TimesheetsPage } from './components/TimesheetsPage';
import { MyAvailabilityPage } from './components/MyAvailabilityPage';
import { BookingsPage } from './components/BookingsPage';
import { AvailableShiftsPage } from './components/AvailableShiftsPage';

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 253, 250) 0%, rgb(255, 253, 250) 100%)" }}>
        <Sidebar />
        <main className="flex-1 overflow-auto p-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/available-shifts" element={<AvailableShiftsPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/my-availability" element={<MyAvailabilityPage />} />
            <Route path="/timesheets" element={<TimesheetsPage />} />
            <Route path="/reports" element={<AnalyticsDashboard />} />
            <Route path="/payslips" element={<PayslipsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
