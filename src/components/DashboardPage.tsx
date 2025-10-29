import { useState } from 'react';
import { Calendar, Clock, TrendingUp, Star, CalendarIcon, MapPin, DollarSign, ChevronLeft, ChevronRight, AlertCircle, FileText } from 'lucide-react';
import imgPhoto from "figma:asset/24c206c1d3e36d59743f4a88a82c19d57869f04a.png";
import { PageTitle } from './ui/PageTitle';

const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const upcomingShifts = [
  {
    id: 1,
    title: 'Morning Shift - Oakwood Care Home',
    status: 'Confirmed',
    date: 'Today, Mar 18',
    time: '7:00 AM - 3:00 PM',
    distance: '2.3 miles away',
    rate: '$18.50/hr',
  },
  {
    id: 2,
    title: 'Evening Shift - Riverside Medical Center',
    status: 'Confirmed',
    date: 'Tomorrow, Mar 19',
    time: '3:00 PM - 11:00 PM',
    distance: '4.7 miles away',
    rate: '$22.00/hr',
  },
  {
    id: 3,
    title: 'Night Shift - Greenfield Hospital',
    status: 'Confirmed',
    date: 'Wed, Mar 20',
    time: '11:00 PM - 7:00 AM',
    distance: '5.1 miles away',
    rate: '$24.50/hr',
  },
];

const notifications = [
  {
    id: 1,
    title: 'Urgent: Shift requires confirmation',
    description: 'Your shift at Oakwood Care Home tomorrow needs confirmation by 5:00 PM today',
    time: '2 hours ago',
    priority: 'high' as const,
    color: '#c83c2d',
  },
  {
    id: 2,
    title: 'Timesheet reminder',
    description: 'Please submit your timesheet for last week by end of day Friday',
    time: '5 hours ago',
    priority: 'medium' as const,
    color: '#cc5500',
  },
  {
    id: 3,
    title: 'New shifts available',
    description: '3 new shifts matching your preferences are now available to book',
    time: 'Yesterday at 3:45 PM',
    priority: 'normal' as const,
    color: '#af4600',
  },
];

const calendarDates = [
  [25, 26, 27, 28, 29, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
  [31, 1, 2, 3, 4, 5, 6],
];

const bookedDates = [5, 7, 11, 13, 15, 18, 19, 20, 22, 26, 29];
const todayDate = 18;

export function DashboardPage() {
  const [currentDate] = useState(new Date());

  const formatDate = () => {
    return currentDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = () => {
    return currentDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="px-[48px] py-[32px] max-w-[2880px] mx-auto">
      <PageTitle>Dashboard</PageTitle>
      <div className="flex flex-col gap-[24px]">
        {/* Welcome Header */}
        <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] relative">
          <div className="flex items-center gap-[16px]">
            {/* Avatar */}
            <div className="bg-[#ffe6d2] rounded-full w-[48px] h-[48px] overflow-hidden flex items-center justify-center relative">
              <div className="absolute inset-0">
                <img src={imgPhoto} alt="Jordan Davis" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-[9px] text-[#64280a] text-[14px]">
                JD
              </div>
            </div>

            {/* Welcome Text */}
            <div className="flex-1 flex flex-col gap-[4px]">
              <h1 className="text-[#23201c] text-[20px] leading-[24px]">Welcome back, Jordan Davis</h1>
              <div className="flex items-center gap-[8px] text-[#8c7d69] text-[14px] leading-[20px]">
                <CalendarIcon className="w-[12px] h-[12px]" strokeWidth={1.5} />
                <span>{formatDate()}</span>
                <span>•</span>
                <Clock className="w-[12px] h-[12px]" strokeWidth={1.5} />
                <span>{formatTime()}</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className="bg-[#e4f0e6] border border-[#e4f0e6] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]">
              <svg className="w-[12px] h-[12px]" fill="none" viewBox="0 0 12 12">
                <path d="M8.5 0.5L3 6L0.5 3.5" stroke="#16281C" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[#16281c] text-[12px] leading-[16px]">Available</span>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="flex flex-wrap gap-[16px] items-start justify-center">
          <div className="flex-1 min-w-[192px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] transition-transform duration-200 hover:scale-105">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center gap-[8px]">
                <div className="bg-[#ffe6d2] rounded-full w-[24px] h-[24px] flex items-center justify-center">
                  <CalendarIcon className="w-[12px] h-[12px] text-[#64280a]" strokeWidth={1.5} />
                </div>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Upcoming Shifts</p>
              </div>
              <p className="text-[#23201c] text-[20px] leading-[24px]">4</p>
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Next 7 days</p>
            </div>
          </div>

          <div className="flex-1 min-w-[192px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] transition-transform duration-200 hover:scale-105">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center gap-[8px]">
                <div className="bg-[#e4f0e6] rounded-full w-[24px] h-[24px] flex items-center justify-center">
                  <DollarSign className="w-[12px] h-[12px] text-[#16281c]" strokeWidth={1.5} />
                </div>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Weekly Earnings</p>
              </div>
              <p className="text-[#23201c] text-[20px] leading-[24px]">$1,240</p>
              <div className="bg-[#e4f0e6] border border-[#e4f0e6] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]">
                <TrendingUp className="w-[12px] h-[12px] text-[#16281c]" strokeWidth={1.5} />
                <span className="text-[#16281c] text-[12px] leading-[16px]">12% from last week</span>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-[192px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] transition-transform duration-200 hover:scale-105">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center gap-[8px]">
                <div className="bg-[#fff5cd] rounded-full w-[24px] h-[24px] flex items-center justify-center">
                  <Star className="w-[12px] h-[12px] text-[#8c3700]" strokeWidth={1.5} />
                </div>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Average Rating</p>
              </div>
              <p className="text-[#23201c] text-[20px] leading-[24px]">4.8</p>
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Based on 32 reviews</p>
            </div>
          </div>
        </div>

        {/* Main Content - Two Columns */}
        <div className="flex gap-[24px] items-start">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-[24px]">
            {/* Upcoming Shifts */}
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center justify-between">
                <p className="text-[#23201c] text-[20px] leading-[24px]">Upcoming Shifts</p>
                <button className="h-[24px] px-[8px] py-[3.335px] rounded-[7px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
                  <span className="text-[#8c3700] text-[12px] leading-[16px]">View all</span>
                  <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14">
                    <path d="M5.25 3.5L8.75 7L5.25 10.5" stroke="#8C3700" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-[12px]">
                {upcomingShifts.map((shift) => (
                  <div key={shift.id} className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[17.333px] transition-transform duration-200 hover:scale-105">
                    <div className="flex gap-[16px]">
                      <div className="bg-[#af4600] rounded-[7px] w-[4px] self-stretch" />
                      <div className="flex-1 flex flex-col gap-[11.335px]">
                        <div className="flex items-center justify-between">
                          <p className="text-[#23201c] text-[14px] leading-[20px]">{shift.title}</p>
                          <div className="bg-[#ffe6d2] border border-[#ffe6d2] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px]">
                            <span className="text-[#64280a] text-[12px] leading-[16px]">{shift.status}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-[16px] items-center">
                          <div className="flex items-center gap-[4px]">
                            <CalendarIcon className="w-[12px] h-[12px] text-[#8c7d69]" strokeWidth={1.5} />
                            <span className="text-[#23201c] text-[12px] leading-[16px]">{shift.date}</span>
                          </div>
                          <div className="flex items-center gap-[4px]">
                            <Clock className="w-[12px] h-[12px] text-[#8c7d69]" strokeWidth={1.5} />
                            <span className="text-[#23201c] text-[12px] leading-[16px]">{shift.time}</span>
                          </div>
                          <div className="flex items-center gap-[4px]">
                            <MapPin className="w-[12px] h-[12px] text-[#8c7d69]" strokeWidth={1.5} />
                            <span className="text-[#23201c] text-[12px] leading-[16px]">{shift.distance}</span>
                          </div>
                          <div className="flex items-center gap-[4px]">
                            <DollarSign className="w-[12px] h-[12px] text-[#8c7d69]" strokeWidth={1.5} />
                            <span className="text-[#23201c] text-[12px] leading-[16px]">{shift.rate}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Notifications */}
            <div className="flex flex-col gap-[16px]">
              <p className="text-[#23201c] text-[20px] leading-[24px]">Recent Notifications</p>
              <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]">
                {notifications.map((notification, index) => (
                  <div key={notification.id} className={`p-[16px] flex gap-[12px] ${index < notifications.length - 1 ? 'border-b border-[#ebe4d7]' : ''}`}>
                    <div className="p-[1.333px] rounded-full border" style={{ borderColor: notification.color }}>
                      <div className="w-[8px] h-[8px] rounded-full border border-[#fffdfa]" style={{ backgroundColor: notification.color }} />
                    </div>
                    <div className="flex-1 flex flex-col gap-[8px]">
                      <div className="flex items-center justify-between gap-[8px]">
                        <p className="text-[#23201c] text-[14px] leading-[20px] flex-1">{notification.title}</p>
                        <div className="bg-[#f5f0e8] border border-[#f5f0e8] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px]">
                          <span className="text-[12px] leading-[16px]" style={{ color: notification.priority === 'high' ? '#87231c' : notification.priority === 'medium' ? '#8c3700' : '#4b4137' }}>
                            {notification.priority === 'high' ? 'High Priority' : notification.priority === 'medium' ? 'Medium Priority' : 'Normal'}
                          </span>
                        </div>
                      </div>
                      <p className="text-[#23201c] text-[14px] leading-[20px]">{notification.description}</p>
                      <p className="text-[#8c7d69] text-[12px] leading-[16px]">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="w-[320px] flex flex-col gap-[24px]">
            {/* Quick Actions */}
            <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px]">
              <div className="flex flex-col gap-[16px]">
                <p className="text-[#23201c] text-[16px] leading-[20px]">Quick Actions</p>
                <div className="flex flex-col gap-[12px]">
                  <button className="bg-[#af4600] text-white h-[32px] rounded-[7px] px-[12px] flex items-center justify-center gap-[8px] hover:bg-[#8c3700] transition-colors">
                    <CalendarIcon className="w-[14px] h-[14px]" strokeWidth={1.5} />
                    <span className="text-[14px] leading-[20px]">Book Shift</span>
                  </button>
                  <button className="bg-[#fffdfa] border border-[#ebe4d7] h-[32px] rounded-[7px] px-[13.333px] py-[1.333px] flex items-center justify-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
                    <FileText className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
                    <span className="text-[#4b4137] text-[14px] leading-[20px]">Submit Timesheet</span>
                  </button>
                  <button className="bg-[#fffdfa] border border-[#ebe4d7] h-[32px] rounded-[7px] px-[13.333px] py-[1.333px] flex items-center justify-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
                    <Clock className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
                    <span className="text-[#4b4137] text-[14px] leading-[20px]">Update Availability</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Widget */}
            <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] relative">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-[16px]">
                <p className="text-[#23201c] text-[16px] leading-[20px]">March 2024</p>
                <div className="flex gap-[4px]">
                  <button className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                    <ChevronLeft className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
                  </button>
                  <button className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                    <ChevronRight className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-[4px] mb-[8px]">
                {daysOfWeek.map((day, idx) => (
                  <div key={idx} className="flex items-center justify-center">
                    <p className="text-[#8c7d69] text-[12px] leading-[16px] text-center">{day}</p>
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="flex flex-col gap-[4px]">
                {calendarDates.map((week, weekIdx) => (
                  <div key={weekIdx} className="grid grid-cols-7 gap-[4px]">
                    {week.map((date, dateIdx) => {
                      const isOtherMonth = (weekIdx === 0 && date > 20) || (weekIdx === 5 && date < 10);
                      const isToday = date === todayDate && !isOtherMonth;
                      const isBooked = bookedDates.includes(date) && !isOtherMonth;

                      return (
                        <div
                          key={dateIdx}
                          className={`h-[32px] rounded-[7px] flex items-center justify-center ${
                            isToday
                              ? 'bg-[#af4600]'
                              : isBooked
                              ? 'bg-[#ffe6d2]'
                              : ''
                          }`}
                        >
                          <p className={`text-[12px] leading-[16px] ${
                            isToday
                              ? 'text-[#fffdfa] font-medium'
                              : isBooked
                              ? 'text-[#8c3700] font-medium'
                              : isOtherMonth
                              ? 'text-[#b9aa96]'
                              : 'text-[#23201c]'
                          }`}>
                            {date}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex gap-[12px] items-center mt-[16px] pt-[7.335px]">
                <div className="flex items-center gap-[4px]">
                  <div className="w-[12px] h-[12px] bg-[#af4600] rounded-[5px]" />
                  <p className="text-[#8c7d69] text-[12px] leading-[16px]">Today</p>
                </div>
                <div className="flex items-center gap-[4px]">
                  <div className="w-[12px] h-[12px] bg-[#ffe6d2] rounded-[5px]" />
                  <p className="text-[#8c7d69] text-[12px] leading-[16px]">Booked</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
