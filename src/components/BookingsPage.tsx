import { useState } from 'react';
import { Filter, List, Calendar as CalendarIcon, MapPin, Clock, Navigation, Phone, CheckCircle2, AlertCircle, XCircle, Search } from 'lucide-react';

type BookingStatus = 'pending' | 'approved' | 'upcoming' | 'completed' | 'cancelled';

interface Booking {
  id: string;
  facilityName: string;
  facilityIcon: string;
  bookingRef: string;
  status: BookingStatus;
  role: string;
  date: string;
  time: string;
  location: string;
  payment: {
    total: string;
    rate: string;
    hours: number;
  };
  countdown?: string;
  statusMessage?: {
    title: string;
    description: string;
    type: 'warning' | 'info' | 'success' | 'error';
  };
}

const bookingsData: Booking[] = [
  {
    id: 'BK-1025',
    facilityName: 'Oakwood Care Hub',
    facilityIcon: '🏥',
    bookingRef: 'BK-1025',
    status: 'upcoming',
    role: 'Care Assistant',
    date: 'Today, May 20, 2024',
    time: '14:00 - 22:00',
    location: 'Ward 2A, London, SW1 4NP',
    payment: {
      total: '£132.00',
      rate: '£16.50/hr',
      hours: 8,
    },
    countdown: '2 hours 15 minutes',
  },
  {
    id: 'BK-1028',
    facilityName: 'Riverside Medical Center',
    facilityIcon: '🏥',
    bookingRef: 'BK-1028',
    status: 'upcoming',
    role: 'Registered Nurse',
    date: 'Wed, May 22, 2024',
    time: '07:00 - 19:00',
    location: 'ICU Department, London, E1 6AN',
    payment: {
      total: '£264.00',
      rate: '£22.00/hr',
      hours: 12,
    },
    countdown: '2 days',
  },
  {
    id: 'BK-1032',
    facilityName: 'Sunshine Care Home',
    facilityIcon: '🏥',
    bookingRef: 'BK-1032',
    status: 'pending',
    role: 'Healthcare Assistant',
    date: 'Fri, May 24, 2024',
    time: '09:00 - 17:00',
    location: 'Main Building, London, W1 2AB',
    payment: {
      total: '£148.00',
      rate: '£18.50/hr',
      hours: 8,
    },
    statusMessage: {
      title: 'Awaiting hub approval',
      description: 'The hub will review your booking within 24 hours',
      type: 'warning',
    },
  },
  {
    id: 'BK-1019',
    facilityName: 'Greenfield Hospital',
    facilityIcon: '🏥',
    bookingRef: 'BK-1019',
    status: 'completed',
    role: 'Registered Nurse',
    date: 'Mon, May 13, 2024',
    time: '23:00 - 07:00',
    location: 'Emergency Ward, London, NW3 2QG',
    payment: {
      total: '£176.00',
      rate: '£22.00/hr',
      hours: 8,
    },
    statusMessage: {
      title: 'Shift completed',
      description: 'Please submit your timesheet to receive payment',
      type: 'success',
    },
  },
  {
    id: 'BK-1015',
    facilityName: 'Lanesborough Care Hub',
    facilityIcon: '🏥',
    bookingRef: 'BK-1015',
    status: 'cancelled',
    role: 'Senior Care Worker',
    date: 'Thu, May 16, 2024',
    time: '08:00 - 20:00',
    location: 'Main Floor, London, W2 1NY',
    payment: {
      total: '£234.00',
      rate: '£19.50/hr',
      hours: 12,
    },
    statusMessage: {
      title: 'Booking cancelled by hub',
      description: 'Cancelled on May 14, 2024. Reason: Shift no longer needed',
      type: 'error',
    },
  },
];

function StatusBadge({ status }: { status: BookingStatus }) {
  const configs = {
    pending: {
      bg: 'bg-[#ffe6d2]',
      border: 'border-[#ffe6d2]',
      text: 'text-[#64280a]',
      icon: <Clock className="w-[12px] h-[12px]" strokeWidth={1.5} />,
      label: 'Pending',
    },
    approved: {
      bg: 'bg-[#e4f0e6]',
      border: 'border-[#e4f0e6]',
      text: 'text-[#16281c]',
      icon: <CheckCircle2 className="w-[12px] h-[12px]" strokeWidth={1.5} />,
      label: 'Approved',
    },
    upcoming: {
      bg: 'bg-[#e4f0e6]',
      border: 'border-[#e4f0e6]',
      text: 'text-[#16281c]',
      icon: <CheckCircle2 className="w-[12px] h-[12px]" strokeWidth={1.5} />,
      label: 'Approved',
    },
    completed: {
      bg: 'bg-[#e4f0e6]',
      border: 'border-[#e4f0e6]',
      text: 'text-[#16281c]',
      icon: <CheckCircle2 className="w-[12px] h-[12px]" strokeWidth={1.5} />,
      label: 'Completed',
    },
    cancelled: {
      bg: 'bg-[#ffe6e1]',
      border: 'border-[#ffe6e1]',
      text: 'text-[#87231c]',
      icon: <XCircle className="w-[12px] h-[12px]" strokeWidth={1.5} />,
      label: 'Cancelled',
    },
  };

  const config = configs[status];

  return (
    <div className={`${config.bg} border ${config.border} rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]`}>
      <div className={config.text}>{config.icon}</div>
      <span className={`${config.text} text-[12px] leading-[16px]`}>{config.label}</span>
    </div>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const isUpcoming = booking.status === 'upcoming';
  const isPending = booking.status === 'pending';
  const isCompleted = booking.status === 'completed';
  const isCancelled = booking.status === 'cancelled';

  const messageColors = {
    warning: { bg: 'bg-[#fffaeb]', border: 'border-[#fff5cd]', icon: 'text-[#785012]', title: 'text-[#5f4114]', desc: 'text-[#785012]' },
    info: { bg: 'bg-[#e6f2ff]', border: 'border-[#e6f2ff]', icon: 'text-[#0a3d64]', title: 'text-[#0a3d64]', desc: 'text-[#0a3d64]' },
    success: { bg: 'bg-[#f2f8f3]', border: 'border-[#e4f0e6]', icon: 'text-[#16281c]', title: 'text-[#122016]', desc: 'text-[#16281c]' },
    error: { bg: 'bg-[#fff5f2]', border: 'border-[#ffe6e1]', icon: 'text-[#87231c]', title: 'text-[#691e19]', desc: 'text-[#87231c]' },
  };

  return (
    <div className={`${isCancelled ? 'bg-[#fffdfa]' : 'bg-[#fffdfa]'} border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]`}>
      {/* Header */}
      <div className={`${isCancelled ? 'bg-[#ffe6e1] border-b-[#ffd2c8]' : 'bg-[#fff5f2]'} border-b border-[#ebe4d7] px-[24px] py-[16px] flex items-center justify-between`}>
        <div className="flex items-center gap-[12px]">
          <div className={`${isCancelled ? 'bg-[#ffe6e1]' : 'bg-[#ffe6d2]'} rounded-full w-[32px] h-[32px] flex items-center justify-center text-[14px]`}>
            {booking.facilityIcon}
          </div>
          <div className="flex flex-col gap-[4px]">
            <p className="text-[#23201c] text-[16px] leading-[20px]">{booking.facilityName}</p>
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">{booking.bookingRef}</p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Details */}
      <div className="px-[24px] py-[20px] flex flex-col gap-[16px]">
        {/* Job and Payment Info */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-[12px]">
            <p className="text-[#23201c] text-[14px] leading-[20px]">{booking.role}</p>
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-[8px]">
                <CalendarIcon className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{booking.date}</p>
              </div>
              <div className="flex items-center gap-[8px]">
                <Clock className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{booking.time}</p>
              </div>
              <div className="flex items-center gap-[8px]">
                <MapPin className="w-[14px] h-[14px] text-[#8c7d69]" strokeWidth={1.5} />
                <p className="text-[#23201c] text-[14px] leading-[20px]">{booking.location}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[7.3px] items-end">
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">{isCancelled ? 'Would have been' : 'Total Payment'}</p>
            <p className={`text-[20px] leading-[24px] ${isCancelled ? 'text-[#8c7d69] line-through' : 'text-[#af4600]'}`}>
              {booking.payment.total}
            </p>
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">
              {booking.payment.rate} × {booking.payment.hours}hrs
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px w-full ${isCancelled ? 'bg-[#ffd2c8]' : 'bg-[#ebe4d7]'}`} />

        {/* Status Message */}
        {booking.statusMessage && (
          <div className={`${messageColors[booking.statusMessage.type].bg} border ${messageColors[booking.statusMessage.type].border} rounded-[7px] px-[17.333px] py-[13.333px] flex items-center gap-[16px]`}>
            <AlertCircle className={`w-[16px] h-[16px] ${messageColors[booking.statusMessage.type].icon} flex-shrink-0`} strokeWidth={1.5} />
            <div className="flex-1">
              <p className={`${messageColors[booking.statusMessage.type].title} text-[14px] leading-[20px]`}>
                {booking.statusMessage.title}
              </p>
              <p className={`${messageColors[booking.statusMessage.type].desc} text-[12px] leading-[16px]`}>
                {booking.statusMessage.description}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {isUpcoming && (
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[4px]">
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Starts in</p>
              <p className="text-[#af4600] text-[14px] leading-[20px]">{booking.countdown}</p>
            </div>
            <div className="flex gap-[8px]">
              <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center hover:bg-[#fcf8f2] transition-colors">
                <span className="text-[#4b4137] text-[12px] leading-[16px]">View Details</span>
              </button>
              <button className="bg-[#af4600] text-white rounded-[7px] px-[8px] py-[3.335px] h-[24px] flex items-center gap-[4px] hover:bg-[#8c3700] transition-colors">
                <Navigation className="w-[14px] h-[14px]" strokeWidth={1.5} />
                <span className="text-[12px] leading-[16px]">Directions</span>
              </button>
            </div>
          </div>
        )}

        {isPending && (
          <div className="flex items-center gap-[8px]">
            <button className="flex-1 bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[24px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
              <span className="text-[#4b4137] text-[12px] leading-[16px]">Cancel Request</span>
            </button>
            <button className="flex-1 bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[24px] flex items-center justify-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
              <Phone className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
              <span className="text-[#4b4137] text-[12px] leading-[16px]">Contact Hub</span>
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="flex items-center gap-[8px]">
            <button className="w-[340px] bg-[#af4600] text-white rounded-[7px] h-[24px] flex items-center justify-center hover:bg-[#8c3700] transition-colors">
              <span className="text-[12px] leading-[16px]">Submit Timesheet</span>
            </button>
            <button className="w-[343px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[24px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
              <span className="text-[#4b4137] text-[12px] leading-[16px]">View Details</span>
            </button>
          </div>
        )}

        {isCancelled && (
          <button className="w-full bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[24px] flex items-center justify-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
            <Search className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
            <span className="text-[#4b4137] text-[12px] leading-[16px]">Find Similar Shifts</span>
          </button>
        )}

        {!isUpcoming && !isPending && !isCompleted && !isCancelled && (
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[4px]">
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Starts in</p>
              <p className="text-[#23201c] text-[14px] leading-[20px]">{booking.countdown}</p>
            </div>
            <div className="flex gap-[8px]">
              <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center hover:bg-[#fcf8f2] transition-colors">
                <span className="text-[#4b4137] text-[12px] leading-[16px]">View Details</span>
              </button>
              <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
                <Phone className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
                <span className="text-[#4b4137] text-[12px] leading-[16px]">Contact Hub</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function BookingsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  const tabs = [
    { id: 'all' as const, label: 'All' },
    { id: 'pending' as const, label: 'Pending' },
    { id: 'approved' as const, label: 'Approved' },
    { id: 'upcoming' as const, label: 'Upcoming' },
    { id: 'completed' as const, label: 'Completed' },
    { id: 'cancelled' as const, label: 'Cancelled' },
  ];

  const filteredBookings = activeTab === 'all' 
    ? bookingsData 
    : bookingsData.filter(b => b.status === activeTab);

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[24px]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[#23201c]">My Bookings</h1>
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

        {/* Divider */}
        <div className="bg-[#ebe4d7] h-px w-full" />

        {/* Count and Sort */}
        <div className="flex items-center justify-between">
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">
            {filteredBookings.length} {activeTab} booking{filteredBookings.length !== 1 ? 's' : ''}
          </p>
          <button className="h-[24px] px-[8px] py-[3.335px] rounded-[7px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[12px] leading-[16px]">Sort by: Date</span>
            <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14">
              <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="#4B4137" strokeWidth="1.16583" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Bookings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
          {filteredBookings.map(booking => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex items-center justify-center pt-[24px]">
          <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[14px] leading-[20px]">Load More Bookings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
