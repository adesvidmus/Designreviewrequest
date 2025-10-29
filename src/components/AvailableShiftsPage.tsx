import { useState } from 'react';
import { Bookmark, MapPin, Calendar, Clock, Search, List, Map, X, Plus } from 'lucide-react';

interface Shift {
  id: string;
  facilityName: string;
  facilityIcon: string;
  shiftRef: string;
  matchPercentage: number;
  matchType: 'high' | 'medium' | 'low';
  role: string;
  date: string;
  time: string;
  distance: string;
  hourlyRate: string;
  requirements: string[];
}

const shiftsData: Shift[] = [
  {
    id: 'SH-1024',
    facilityName: 'Sunshine Care Home',
    facilityIcon: '🏥',
    shiftRef: 'SH-1024',
    matchPercentage: 95,
    matchType: 'high',
    role: 'Registered Nurse',
    date: 'Mon, May 6, 2024',
    time: '09:00 - 17:00',
    distance: '2.3 miles away',
    hourlyRate: '£18.50',
    requirements: ['MedsTrained', 'PMVA', 'Uniform Required'],
  },
  {
    id: 'SH-1025',
    facilityName: 'Oakwood Care Hub',
    facilityIcon: '🏥',
    shiftRef: 'SH-1025',
    matchPercentage: 92,
    matchType: 'high',
    role: 'Care Assistant',
    date: 'Tue, May 7, 2024',
    time: '14:00 - 22:00',
    distance: '4.1 miles away',
    hourlyRate: '£16.50',
    requirements: ['Basic Care Training', 'DBS Check'],
  },
  {
    id: 'SH-1026',
    facilityName: 'Riverside Medical Center',
    facilityIcon: '🏥',
    shiftRef: 'SH-1026',
    matchPercentage: 88,
    matchType: 'medium',
    role: 'Healthcare Assistant',
    date: 'Wed, May 8, 2024',
    time: '07:00 - 15:00',
    distance: '5.8 miles away',
    hourlyRate: '£17.00',
    requirements: ['Care Certificate', 'Manual Handling'],
  },
  {
    id: 'SH-1027',
    facilityName: 'Greenfield Hospital',
    facilityIcon: '🏥',
    shiftRef: 'SH-1027',
    matchPercentage: 90,
    matchType: 'high',
    role: 'Registered Nurse',
    date: 'Thu, May 9, 2024',
    time: '23:00 - 07:00',
    distance: '3.2 miles away',
    hourlyRate: '£22.00',
    requirements: ['NMC Registration', 'Night Shift Exp', 'ICU Training'],
  },
  {
    id: 'SH-1028',
    facilityName: 'Lanesborough Care Hub',
    facilityIcon: '🏥',
    shiftRef: 'SH-1028',
    matchPercentage: 85,
    matchType: 'medium',
    role: 'Senior Care Worker',
    date: 'Fri, May 10, 2024',
    time: '08:00 - 20:00',
    distance: '6.5 miles away',
    hourlyRate: '£19.50',
    requirements: ['Level 3 Diploma', 'Dementia Care'],
  },
  {
    id: 'SH-1029',
    facilityName: 'Westside Community Care',
    facilityIcon: '🏥',
    shiftRef: 'SH-1029',
    matchPercentage: 93,
    matchType: 'high',
    role: 'Support Worker',
    date: 'Sat, May 11, 2024',
    time: '10:00 - 18:00',
    distance: '1.9 miles away',
    hourlyRate: '£15.50',
    requirements: ['Basic Training', 'Flexible Hours'],
  },
];

function ShiftCard({ shift }: { shift: Shift }) {
  const matchConfig = {
    high: { bg: 'bg-[#e4f0e6]', border: 'border-[#e4f0e6]', text: 'text-[#16281c]' },
    medium: { bg: 'bg-[#fff5cd]', border: 'border-[#fff5cd]', text: 'text-[#785012]' },
    low: { bg: 'bg-[#ffe6e1]', border: 'border-[#ffe6e1]', text: 'text-[#87231c]' },
  };

  const config = matchConfig[shift.matchType];

  return (
    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] overflow-hidden">
      {/* Header */}
      <div className="bg-[#fcf8f2] border-b border-[#ebe4d7] px-[24px] py-[16px] flex items-center justify-between">
        <div className="flex items-center gap-[12px]">
          <div className="bg-[#ffe6d2] rounded-full w-[32px] h-[32px] flex items-center justify-center text-[14px]">
            {shift.facilityIcon}
          </div>
          <div className="flex flex-col gap-[4px]">
            <p className="text-[#23201c] text-[16px] leading-[20px]">{shift.facilityName}</p>
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">{shift.shiftRef}</p>
          </div>
        </div>
        <div className={`${config.bg} border ${config.border} rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]`}>
          <svg className="w-[12px] h-[12px]" fill="none" viewBox="0 0 12 12">
            <path d="M6 0.5L0.5 6.5H5L4.5 10.5L9.5 4.5H5L6 0.5Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={`${config.text} text-[12px] leading-[16px]`}>{shift.matchPercentage}% Match</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-[24px] py-[16px] flex flex-col gap-[16px]">
        {/* Role and Rate */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-[12px]">
            <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.role}</p>
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-[8px]">
                <Calendar className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.date}</p>
              </div>
              <div className="flex items-center gap-[8px]">
                <Clock className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.time}</p>
              </div>
              <div className="flex items-center gap-[8px]">
                <MapPin className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.distance}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[7.3px] items-end">
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">Hourly Rate</p>
            <p className="text-[#af4600] text-[20px] leading-[24px]">{shift.hourlyRate}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#ebe4d7]" />

        {/* Requirements */}
        <div className="flex flex-col gap-[12px]">
          <p className="text-[#8c7d69] text-[12px] leading-[16px]">Requirements</p>
          <div className="flex flex-wrap gap-[8px]">
            {shift.requirements.map((req, index) => (
              <div key={index} className="bg-[#f5f0e8] border border-[#f5f0e8] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px]">
                <span className="text-[#4b4137] text-[12px] leading-[16px]">{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-[8px] w-full">
          <button className="flex-1 bg-[#af4600] text-white rounded-[7px] h-[32px] flex items-center justify-center hover:bg-[#8c3700] transition-colors">
            <span className="text-[14px] leading-[20px]">Book Shift</span>
          </button>
          <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[32px] px-[13.333px] py-[1.333px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[14px] leading-[20px]">Details</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function AvailableShiftsPage() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchLocation, setSearchLocation] = useState('');

  const activeFilters = [
    { icon: <MapPin className="w-[14px] h-[14px]" strokeWidth={1.5} />, label: 'Distance: 10 miles' },
    { icon: <Calendar className="w-[14px] h-[14px]" strokeWidth={1.5} />, label: 'Next 7 days' },
    { icon: <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14"><path d="M7 0.583V14M11 4.583H5C4.45 4.583 3.92 4.803 3.53 5.193C3.14 5.583 2.92 6.113 2.92 6.663C2.92 7.213 3.14 7.743 3.53 8.133C3.92 8.523 4.45 8.743 5 8.743H9C9.55 8.743 10.08 8.963 10.47 9.353C10.86 9.743 11.08 10.273 11.08 10.823C11.08 11.373 10.86 11.903 10.47 12.293C10.08 12.683 9.55 12.903 9 12.903H2.92" stroke="currentColor" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" /></svg>, label: '£15 - £25/hr' },
    { icon: <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14"><path d="M7 1.75V5.25L9.33 6.42" stroke="currentColor" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" /><circle cx="7" cy="7" r="5.83" stroke="currentColor" strokeWidth="1.17" /></svg>, label: 'My Qualifications' },
  ];

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[24px]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[#23201c]">Available Shifts</h1>
          <button className="bg-[#af4600] text-white h-[32px] rounded-[7px] px-[12px] flex items-center gap-[8px] hover:bg-[#8c3700] transition-colors">
            <Bookmark className="w-[14px] h-[14px]" strokeWidth={1.5} />
            <span className="text-[14px] leading-[20px]">Save Search</span>
          </button>
        </div>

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

          <div className="flex-1 min-w-[192px] bg-[#f5f0e8] border border-[#f5f0e8] rounded-[7px] h-[32px] px-[12px] py-[1.333px] flex items-center gap-[8px]">
            <svg className="w-[14px] h-[14px] text-[#b9aa96]" fill="none" viewBox="0 0 14 14">
              <rect x="1.17" y="1.75" width="11.67" height="10.5" rx="1.17" stroke="currentColor" strokeWidth="1.17" />
              <circle cx="3.5" cy="5.25" r="1.17" stroke="currentColor" strokeWidth="1.17" />
            </svg>
            <span className="flex-1 text-[#23201c] text-[14px] leading-[20px] opacity-70">All Care Hubs</span>
            <svg className="w-[14px] h-[14px] text-[#8c7d69]" fill="none" viewBox="0 0 14 14">
              <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="flex-1 min-w-[192px] bg-[#f5f0e8] border border-[#f5f0e8] rounded-[7px] h-[32px] px-[12px] py-[1.333px] flex items-center gap-[8px]">
            <Clock className="w-[14px] h-[14px] text-[#b9aa96]" strokeWidth={1.5} />
            <span className="flex-1 text-[#23201c] text-[14px] leading-[20px] opacity-70">Shift Type</span>
            <svg className="w-[14px] h-[14px] text-[#8c7d69]" fill="none" viewBox="0 0 14 14">
              <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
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
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">48 shifts available</p>
          <button className="h-[24px] px-[8px] py-[3.335px] rounded-[7px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[12px] leading-[16px]">Sort by: Best Match</span>
            <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14">
              <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="#4B4137" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Shifts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[24px]">
          {shiftsData.map((shift) => (
            <ShiftCard key={shift.id} shift={shift} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex items-center justify-center pt-[24px]">
          <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[14px] leading-[20px]">Load More Shifts</span>
          </button>
        </div>
      </div>
    </div>
  );
}
