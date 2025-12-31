'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { DashboardPage } from '@/components/DashboardPage';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { PayslipsPage } from '@/components/PayslipsPage';
import { TimesheetsPage } from '@/components/TimesheetsPage';
import { MyAvailabilityPage } from '@/components/MyAvailabilityPage';
import { BookingsPage } from '@/components/BookingsPage';
import { AvailableShiftsPage } from '@/components/AvailableShiftsPage';

export default function Home() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="flex min-h-screen" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 253, 250) 0%, rgb(255, 253, 250) 100%)" }}>
      <Sidebar activeItem={activePage} onNavigate={setActivePage} />
      <div className="flex-1 overflow-auto">
        {activePage === 'Dashboard' && <DashboardPage />}
        {activePage === 'Available Shifts' && <AvailableShiftsPage />}
        {activePage === 'Bookings' && <BookingsPage />}
        {activePage === 'My Availability' && <MyAvailabilityPage />}
        {activePage === 'Timesheets' && <TimesheetsPage />}
        {activePage === 'Reports' && <AnalyticsDashboard />}
        {activePage === 'Payslips' && <PayslipsPage />}
      </div>
    </div>
  );
}
