import { useState } from 'react';
import { useAppStore } from '../store';
import { MapPin, Clock, Filter, List, Calendar as CalendarIcon } from 'lucide-react';
import { Shift } from '../data/shifts';
import { PageTitle } from './ui/PageTitle';

function BookingCard({ shift }: { shift: Shift }) {
  return (
    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] overflow-hidden transition-transform duration-200 hover:scale-105">
      <div className="px-[24px] py-[16px] flex flex-col gap-[16px]">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-[12px]">
            <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.title}</p>
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-[8px]">
                <Clock className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.time}</p>
              </div>
              <div className="flex items-center gap-[8px]">
                <MapPin className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookingsPage() {
  const { shifts } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'booked'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  const tabs = [
    { id: 'all' as const, label: 'All' },
    { id: 'booked' as const, label: 'Booked' },
  ];

  const filteredBookings = activeTab === 'all'
    ? shifts.filter(s => s.status === 'booked')
    : shifts.filter(s => s.status === activeTab);

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <PageTitle>My Bookings</PageTitle>
      <div className="flex flex-col gap-[24px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[8px]">
            <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
              <Filter className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
              <span className="text-[#4b4137] text-[14px] leading-[20px]">Filter</span>
            </button>
            <div className="bg-[#ffe6e1] rounded-[7px] p-[2px] flex gap-[2px]">
              <button
                onClick={() => setViewMode('list')}
                className={`h-[28px] px-[8px] rounded-[7px] flex items-center gap-[8px] transition-colors ${
                  viewMode === 'list' ? 'bg-[#fffdfa]' : ''
                }`}
              >
                <List className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">List</span>
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`h-[28px] px-[8px] rounded-[7px] flex items-center gap-[8px] transition-colors ${
                  viewMode === 'calendar' ? 'bg-[#fffdfa]' : ''
                }`}
              >
                <CalendarIcon className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Calendar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center border-b border-[#ebe4d7]">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-[10px] py-[2px] h-[40px] flex items-center justify-center border-b transition-colors ${
                activeTab === tab.id
                  ? 'border-b-[#af4600] text-[#785012]'
                  : 'border-b-[#ebe4d7] text-[#8c7d69] hover:text-[#4b4137]'
              }`}
            >
              <span className="text-[14px] leading-[20px]">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[24px]">
          {filteredBookings.map((shift) => (
            <BookingCard key={shift.id} shift={shift} />
          ))}
        </div>
      </div>
    </div>
  );
}
