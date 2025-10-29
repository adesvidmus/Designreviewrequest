import { useState } from 'react';
import { useAppStore } from '../store';
import { Bookmark, MapPin, Calendar, Clock, Search, List, Map, X, Plus } from 'lucide-react';
import { Shift } from '../data/shifts';
import { PageTitle } from './ui/PageTitle';

function ShiftCard({ shift }: { shift: Shift }) {
  const { bookShift } = useAppStore();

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

        <div className="flex gap-[8px] w-full">
          <button
            onClick={() => bookShift(shift.id)}
            className="flex-1 bg-[#af4600] text-white rounded-[7px] h-[32px] flex items-center justify-center hover:bg-[#8c3700] transition-colors"
          >
            <span className="text-[14px] leading-[20px]">Book Shift</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function AvailableShiftsPage() {
  const { shifts } = useAppStore();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchLocation, setSearchLocation] = useState('');

  const activeFilters = [
    { icon: <MapPin className="w-[14px] h-[14px]" strokeWidth={1.5} />, label: 'Distance: 10 miles' },
    { icon: <Calendar className="w-[14px] h-[14px]" strokeWidth={1.5} />, label: 'Next 7 days' },
  ];

  const availableShifts = shifts.filter((shift) => shift.status === 'available');

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <PageTitle>Available Shifts</PageTitle>
      <div className="flex flex-col gap-[24px]">
        {/* Search Filters */}
        <div className="flex flex-wrap gap-[12px] items-center">
          <div className="flex-1 min-w-[240px] bg-[#f5f0e8] border border-[#f5f0e8] rounded-[7px] h-[32px] px-[9.333px] py-[1.333px] flex items-center gap-[4px]">
            <MapPin className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
            <input
              type="text"
              placeholder="Location"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="flex-1 bg-transparent text-[#23201c] text-[14px] leading-[20px] placeholder:text-[#b9aa96] outline-none"
            />
          </div>

          <button className="bg-[#af4600] text-white h-[32px] rounded-[7px] px-[12px] flex items-center gap-[8px] hover:bg-[#8c3700] transition-colors">
            <Search className="w-[14px] h-[14px]" strokeWidth={1.5} />
            <span className="text-[14px] leading-[20px]">Search</span>
          </button>
        </div>

        {/* Active Filters and View Toggle */}
        <div className="flex items-center justify-between flex-wrap gap-[16px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            {activeFilters.map((filter, index) => (
              <div key={index} className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]">
                <div className="text-[#4b4137]">{filter.icon}</div>
                <span className="text-[#4b4137] text-[12px] leading-[16px]">{filter.label}</span>
              </div>
            ))}
            <button className="h-[24px] px-[8px] py-[3.335px] rounded-[7px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
              <Plus className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
              <span className="text-[#4b4137] text-[12px] leading-[16px]">More Filters</span>
            </button>
          </div>

          <div className="bg-[#f5f0e8] rounded-[7px] p-[2px] flex gap-[2px]">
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
              onClick={() => setViewMode('map')}
              className={`h-[28px] px-[8px] rounded-[7px] flex items-center gap-[8px] transition-colors ${
                viewMode === 'map' ? 'bg-[#fffdfa]' : ''
              }`}
            >
              <Map className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
              <span className="text-[#8c7d69] text-[12px] leading-[16px]">Map</span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="bg-[#ebe4d7] h-px w-full" />

        {/* Results Count and Sort */}
        <div className="flex items-center justify-between">
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">{availableShifts.length} shifts available</p>
          <button className="h-[24px] px-[8px] py-[3.335px] rounded-[7px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[12px] leading-[16px]">Sort by: Best Match</span>
            <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14">
              <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="#4B4137" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[24px]">
          {availableShifts.map((shift) => (
            <ShiftCard key={shift.id} shift={shift} />
          ))}
        </div>
      </div>
    </div>
  );
}
