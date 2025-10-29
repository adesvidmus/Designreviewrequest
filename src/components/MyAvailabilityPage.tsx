import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, RefreshCw, X, Plus, AlertCircle } from 'lucide-react';

type DayStatus = 'available' | 'unavailable' | 'booked' | 'blackout' | 'other-month';

interface CalendarDay {
  date: number;
  status: DayStatus;
  label?: string;
}

interface BlackoutDate {
  id: number;
  date: string;
  label: string;
  addedAgo: string;
}

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function MyAvailabilityPage() {
  const [currentMonth] = useState('May 2024');
  const [selectedPattern, setSelectedPattern] = useState('Weekdays Only');
  const [startTime, setStartTime] = useState('09:00 AM');
  const [endTime, setEndTime] = useState('05:00 PM');
  
  const [weeklySchedule, setWeeklySchedule] = useState({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: true,
    Saturday: false,
    Sunday: false,
  });

  const [blackoutDates, setBlackoutDates] = useState<BlackoutDate[]>([
    { id: 1, date: 'May 15, 2024', label: 'Personal Leave', addedAgo: 'Added 2 weeks ago' },
    { id: 2, date: 'June 10-14, 2024', label: 'Vacation', addedAgo: 'Added 1 month ago' },
    { id: 3, date: 'July 4, 2024', label: 'Holiday', addedAgo: 'Added 2 months ago' },
  ]);

  // Calendar data for May 2024
  const calendarDays: CalendarDay[][] = [
    [
      { date: 28, status: 'other-month' },
      { date: 29, status: 'other-month' },
      { date: 30, status: 'other-month' },
      { date: 1, status: 'unavailable' },
      { date: 2, status: 'unavailable' },
      { date: 3, status: 'available', label: 'Available' },
      { date: 4, status: 'available', label: 'Available' },
    ],
    [
      { date: 5, status: 'available', label: 'Available' },
      { date: 6, status: 'available', label: 'Available' },
      { date: 7, status: 'available', label: 'Available' },
      { date: 8, status: 'available', label: 'Available' },
      { date: 9, status: 'available', label: 'Available' },
      { date: 10, status: 'unavailable' },
      { date: 11, status: 'unavailable' },
    ],
    [
      { date: 12, status: 'unavailable' },
      { date: 13, status: 'available', label: 'Available' },
      { date: 14, status: 'available', label: 'Available' },
      { date: 15, status: 'blackout', label: 'Blackout' },
      { date: 16, status: 'available', label: 'Available' },
      { date: 17, status: 'booked', label: 'Booked' },
      { date: 18, status: 'booked', label: 'Booked' },
    ],
    [
      { date: 19, status: 'unavailable' },
      { date: 20, status: 'available', label: 'Available' },
      { date: 21, status: 'available', label: 'Available' },
      { date: 22, status: 'available', label: 'Available' },
      { date: 23, status: 'available', label: 'Available' },
      { date: 24, status: 'available', label: 'Available' },
      { date: 25, status: 'unavailable' },
    ],
    [
      { date: 26, status: 'unavailable' },
      { date: 27, status: 'available', label: 'Available' },
      { date: 28, status: 'available', label: 'Available' },
      { date: 29, status: 'available', label: 'Available' },
      { date: 30, status: 'available', label: 'Available' },
      { date: 31, status: 'available', label: 'Available' },
      { date: 1, status: 'other-month' },
    ],
  ];

  const patterns = ['Weekdays Only', 'Weekends Only', 'Full Week', 'Mornings Only', 'Evenings Only'];

  const toggleDay = (day: string) => {
    setWeeklySchedule(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const removeBlackoutDate = (id: number) => {
    setBlackoutDates(prev => prev.filter(date => date.id !== id));
  };

  const getDayClasses = (day: CalendarDay) => {
    const baseClasses = "h-[64px] rounded-[7px] p-[9.333px] flex flex-col gap-[4px] cursor-pointer transition-colors";
    
    switch (day.status) {
      case 'available':
        return `${baseClasses} bg-[#ffe6d2] border border-[#ffd2b4] hover:bg-[#ffd2b4]`;
      case 'booked':
        return `${baseClasses} bg-[#ffe6e1] border border-[#ebe4d7]`;
      case 'blackout':
        return `${baseClasses} bg-[#fff5f2] border border-[#ffd2c8]`;
      case 'unavailable':
        return `${baseClasses} bg-[#fffdfa] border border-[#ffd2b4] hover:bg-[#fcf8f2]`;
      case 'other-month':
        return `${baseClasses} bg-[#fff5f2] border border-[#ebe4d7]`;
      default:
        return baseClasses;
    }
  };

  const getTextColor = (status: DayStatus) => {
    switch (status) {
      case 'available':
        return { date: 'text-[#785012]', label: 'text-[#af4600]' };
      case 'booked':
        return { date: 'text-[#4b4137]', label: 'text-[#645546]' };
      case 'blackout':
        return { date: 'text-[#aa2d23]', label: 'text-[#c83c2d]' };
      case 'other-month':
        return { date: 'text-[#b9aa96]', label: 'text-[#b9aa96]' };
      default:
        return { date: 'text-[#23201c]', label: 'text-[#23201c]' };
    }
  };

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[24px]">
        {/* Header */}
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[#23201c]">My Availability</h1>
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">Manage your schedule and availability preferences</p>
        </div>

        {/* Calendar */}
        <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] relative">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-[25.33px]">
            <div className="flex items-center gap-[12px]">
              <div className="bg-[#ffe6d2] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                <CalendarIcon className="w-[14px] h-[14px] text-[#64280a]" strokeWidth={1.5} />
              </div>
              <p className="text-[#23201c] text-[20px] leading-[24px]">{currentMonth}</p>
            </div>
            <div className="flex items-center gap-[4px]">
              <button className="w-[32px] h-[32px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <ChevronLeft className="w-[16px] h-[16px] text-[#4b4137]" strokeWidth={1.5} />
              </button>
              <button className="w-[32px] h-[32px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <ChevronRight className="w-[16px] h-[16px] text-[#4b4137]" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-[8px] px-[25.33px]">
            {daysOfWeek.map(day => (
              <div key={day} className="text-center">
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">{day}</p>
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="flex flex-col gap-[12px] px-[25.33px] py-[12px]">
            {calendarDays.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-cols-7 gap-[8px]">
                {week.map((day, dayIndex) => {
                  const colors = getTextColor(day.status);
                  return (
                    <div key={dayIndex} className={getDayClasses(day)}>
                      <p className={`text-[12px] leading-[16px] ${day.label ? 'font-medium' : ''} ${colors.date}`}>
                        {day.date}
                      </p>
                      {day.label && (
                        <p className={`text-[12px] leading-[16px] ${colors.label}`}>
                          {day.label}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-[16px] px-[25.33px] pb-[25.33px] pt-[7.335px]">
            <div className="flex items-center gap-[8px]">
              <div className="w-[16px] h-[16px] bg-[#ffe6d2] border border-[#ffd2b4] rounded-[5px]" />
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Available</p>
            </div>
            <div className="flex items-center gap-[8px]">
              <div className="w-[16px] h-[16px] bg-[#ffe6e1] border border-[#ebe4d7] rounded-[5px]" />
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Booked</p>
            </div>
            <div className="flex items-center gap-[8px]">
              <div className="w-[16px] h-[16px] bg-[#fff5f2] border border-[#ffd2c8] rounded-[5px]" />
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Blackout Date</p>
            </div>
            <div className="flex items-center gap-[8px]">
              <div className="w-[16px] h-[16px] bg-[#fffdfa] border border-[#ffd2b4] rounded-[5px]" />
              <p className="text-[#8c7d69] text-[12px] leading-[16px]">Unavailable</p>
            </div>
          </div>
        </div>

        {/* Warning Notice */}
        <div className="bg-[#fffaeb] border border-[#fff5cd] rounded-[7px] px-[17.333px] py-[13.333px] flex items-center gap-[16px]">
          <AlertCircle className="w-[16px] h-[16px] text-[#785012] flex-shrink-0" strokeWidth={1.5} />
          <div>
            <p className="text-[#5f4114] text-[14px] leading-[20px]">Changes affect existing bookings</p>
            <p className="text-[#785012] text-[12px] leading-[16px]">Setting May 17-18 as unavailable will conflict with your confirmed shift at Oakwood Care Hub. Please contact the hub to cancel.</p>
          </div>
        </div>

        {/* Quick Set Patterns */}
        <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px]">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <div className="bg-[#ffe6d2] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                <CalendarIcon className="w-[14px] h-[14px] text-[#64280a]" strokeWidth={1.5} />
              </div>
              <p className="text-[#23201c] text-[20px] leading-[24px]">Quick Set Patterns</p>
            </div>

            <div className="flex flex-wrap gap-[12px]">
              {patterns.map(pattern => (
                <button
                  key={pattern}
                  onClick={() => setSelectedPattern(pattern)}
                  className={`h-[32px] rounded-[7px] px-[12px] flex items-center gap-[8px] transition-colors ${
                    selectedPattern === pattern
                      ? 'bg-[#af4600] text-white'
                      : 'bg-[#fffdfa] border border-[#ebe4d7] text-[#4b4137] hover:bg-[#fcf8f2]'
                  }`}
                >
                  <CalendarIcon className="w-[14px] h-[14px]" strokeWidth={1.5} />
                  <span className="text-[14px] leading-[20px]">{pattern}</span>
                </button>
              ))}
            </div>

            <p className="text-[#8c7d69] text-[12px] leading-[16px]">Apply patterns to all unbooked dates in the current month</p>
          </div>
        </div>

        {/* Settings Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
          {/* Default Working Hours */}
          <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] min-w-[320px]">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center gap-[12px]">
                <div className="bg-[#ffe6d2] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                  <Clock className="w-[14px] h-[14px] text-[#64280a]" strokeWidth={1.5} />
                </div>
                <p className="text-[#23201c] text-[20px] leading-[24px]">Default Working Hours</p>
              </div>

              <div className="flex flex-col gap-[12px]">
                <div className="grid grid-cols-2 gap-[12px]">
                  <div className="flex flex-col gap-[4px]">
                    <p className="text-[#23201c] text-[12px] leading-[16px]">Start Time</p>
                    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[32px] px-[12px] flex items-center justify-between cursor-pointer hover:bg-[#fcf8f2]">
                      <span className="text-[#23201c] text-[14px] leading-[20px] opacity-70">{startTime}</span>
                      <ChevronRight className="w-[14px] h-[14px] text-[#8c7d69] rotate-90" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <p className="text-[#23201c] text-[12px] leading-[16px]">End Time</p>
                    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] h-[32px] px-[12px] flex items-center justify-between cursor-pointer hover:bg-[#fcf8f2]">
                      <span className="text-[#23201c] text-[14px] leading-[20px] opacity-70">{endTime}</span>
                      <ChevronRight className="w-[14px] h-[14px] text-[#8c7d69] rotate-90" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                <p className="text-[#8c7d69] text-[12px] leading-[16px]">These hours will be applied to all available dates by default</p>
              </div>
            </div>
          </div>

          {/* Recurring Weekly Schedule */}
          <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] min-w-[320px]">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <div className="bg-[#ffe6d2] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                    <RefreshCw className="w-[14px] h-[14px] text-[#64280a]" strokeWidth={1.5} />
                  </div>
                  <p className="text-[#23201c] text-[20px] leading-[24px]">Recurring Weekly Schedule</p>
                </div>
              </div>

              <div className="flex flex-col">
                {Object.entries(weeklySchedule).map(([day, isOn], index) => (
                  <div
                    key={day}
                    className={`flex items-center justify-between px-[16px] py-[12px] ${
                      index < 6 ? 'border-b border-[#ebe4d7]' : ''
                    }`}
                  >
                    <p className="text-[#23201c] text-[14px] leading-[20px] w-[96px]">{day}</p>
                    <div className="flex items-center gap-[8px]">
                      <p className="text-[#8c7d69] text-[12px] leading-[16px]">
                        {isOn ? 'Available' : 'Unavailable'}
                      </p>
                      <div className="bg-[#ffe6e1] rounded-[7px] p-[2px] flex gap-[1.99px]">
                        <button
                          onClick={() => !isOn && toggleDay(day)}
                          className={`h-[28px] px-[8px] rounded-[7px] text-[12px] leading-[16px] transition-colors ${
                            isOn ? 'bg-[#fffdfa] text-[#8c7d69]' : 'text-[#8c7d69]'
                          }`}
                        >
                          On
                        </button>
                        <button
                          onClick={() => isOn && toggleDay(day)}
                          className={`h-[28px] px-[8px] rounded-[7px] text-[12px] leading-[16px] transition-colors ${
                            !isOn ? 'bg-[#fffdfa] text-[#8c7d69]' : 'text-[#8c7d69]'
                          }`}
                        >
                          Off
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[#8c7d69] text-[12px] leading-[16px]">This pattern will be applied to all future weeks</p>
            </div>
          </div>
        </div>

        {/* Blackout Dates */}
        <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px]">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[12px]">
                <div className="bg-[#ffe6e1] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                  <X className="w-[14px] h-[14px] text-[#87231c]" strokeWidth={1.5} />
                </div>
                <p className="text-[#23201c] text-[20px] leading-[24px]">Blackout Dates</p>
              </div>
              <button className="bg-[#af4600] text-white h-[32px] rounded-[7px] px-[12px] flex items-center gap-[8px] hover:bg-[#8c3700] transition-colors">
                <Plus className="w-[14px] h-[14px]" strokeWidth={1.5} />
                <span className="text-[14px] leading-[20px]">Add Blackout Date</span>
              </button>
            </div>

            <div className="flex flex-col">
              {blackoutDates.map((blackout, index) => (
                <div
                  key={blackout.id}
                  className={`flex items-center justify-between px-[16px] py-[16px] ${
                    index < blackoutDates.length - 1 ? 'border-b border-[#ebe4d7]' : ''
                  }`}
                >
                  <div className="flex flex-col gap-[4px]">
                    <p className="text-[#23201c] text-[14px] leading-[20px]">{blackout.date}</p>
                    <div className="flex items-center gap-[8px]">
                      <div className="bg-[#ffe6e1] border border-[#ffe6e1] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px]">
                        <span className="text-[#87231c] text-[12px] leading-[16px]">{blackout.label}</span>
                      </div>
                      <p className="text-[#8c7d69] text-[12px] leading-[16px]">{blackout.addedAgo}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeBlackoutDate(blackout.id)}
                    className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors"
                  >
                    <X className="w-[14px] h-[14px] text-[#aa2d23]" strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
