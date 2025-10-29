import { useState } from 'react';
import { Clock, Calendar, CheckCircle2, AlertCircle, Download, Edit, Send, ChevronDown, ChevronUp } from 'lucide-react';

interface DailyEntry {
  date: string;
  day: string;
  location: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  totalHours: number;
}

interface TimesheetData {
  id: number;
  weekEnding: string;
  period: string;
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  status: 'pending' | 'submitted' | 'approved' | 'rejected';
  submittedDate?: string;
  dailyEntries?: DailyEntry[];
}

const timesheetsData: TimesheetData[] = [
  {
    id: 1,
    weekEnding: '15 Dec 2024',
    period: 'Week ending 15 Dec 2024',
    totalHours: 42,
    regularHours: 40,
    overtimeHours: 2,
    status: 'pending',
    dailyEntries: [
      { date: '09 Dec', day: 'Monday', location: 'Sunshine Care Home', startTime: '09:00', endTime: '17:30', breakMinutes: 30, totalHours: 8 },
      { date: '10 Dec', day: 'Tuesday', location: 'Riverside Care Center', startTime: '09:00', endTime: '17:30', breakMinutes: 30, totalHours: 8 },
      { date: '11 Dec', day: 'Wednesday', location: 'Sunshine Care Home', startTime: '09:00', endTime: '17:30', breakMinutes: 30, totalHours: 8 },
      { date: '12 Dec', day: 'Thursday', location: 'Greenwood Residence', startTime: '09:00', endTime: '17:30', breakMinutes: 30, totalHours: 8 },
      { date: '13 Dec', day: 'Friday', location: 'Sunshine Care Home', startTime: '09:00', endTime: '19:30', breakMinutes: 30, totalHours: 10 },
    ],
  },
  {
    id: 2,
    weekEnding: '08 Dec 2024',
    period: 'Week ending 08 Dec 2024',
    totalHours: 40,
    regularHours: 40,
    overtimeHours: 0,
    status: 'submitted',
    submittedDate: '08 Dec 2024',
  },
  {
    id: 3,
    weekEnding: '01 Dec 2024',
    period: 'Week ending 01 Dec 2024',
    totalHours: 38,
    regularHours: 38,
    overtimeHours: 0,
    status: 'approved',
    submittedDate: '01 Dec 2024',
  },
  {
    id: 4,
    weekEnding: '24 Nov 2024',
    period: 'Week ending 24 Nov 2024',
    totalHours: 45,
    regularHours: 40,
    overtimeHours: 5,
    status: 'approved',
    submittedDate: '24 Nov 2024',
  },
  {
    id: 5,
    weekEnding: '17 Nov 2024',
    period: 'Week ending 17 Nov 2024',
    totalHours: 40,
    regularHours: 40,
    overtimeHours: 0,
    status: 'approved',
    submittedDate: '17 Nov 2024',
  },
];

function StatCard({ icon, title, value, subtitle, iconColor }: { icon: React.ReactNode; title: string; value: string; subtitle: string; iconColor: string }) {
  return (
    <div className="flex-1 min-w-[192px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px]">
      <div className="flex flex-col gap-[7.3px]">
        <div className="flex items-center gap-[8px]">
          <div className={`w-[16px] h-[16px] ${iconColor}`}>
            {icon}
          </div>
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">{title}</p>
        </div>
        <p className="text-[#23201c] text-[20px] leading-[24px]">{value}</p>
        <p className="text-[#8c7d69] text-[12px] leading-[16px]">{subtitle}</p>
      </div>
    </div>
  );
}

function TimesheetCard({ timesheet, isExpanded, onToggle }: { timesheet: TimesheetData; isExpanded: boolean; onToggle: () => void }) {
  const statusConfig = {
    pending: { bg: 'bg-[#fff5cd]', border: 'border-[#fff5cd]', text: 'text-[#8c3700]', label: 'Pending' },
    submitted: { bg: 'bg-[#e6f2ff]', border: 'border-[#e6f2ff]', text: 'text-[#0a3d64]', label: 'Submitted' },
    approved: { bg: 'bg-[#e4f0e6]', border: 'border-[#e4f0e6]', text: 'text-[#16281c]', label: 'Approved' },
    rejected: { bg: 'bg-[#ffe6e6]', border: 'border-[#ffe6e6]', text: 'text-[#8c0000]', label: 'Rejected' },
  };

  const config = statusConfig[timesheet.status];

  return (
    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] w-full">
      <div className="flex flex-col gap-[8px]">
        {/* Header Row */}
        <div className="flex items-center gap-[16px] w-full">
          <div className="flex-1 flex flex-col gap-[4px]">
            <p className="text-[#23201c] text-[14px] leading-[20px]">{timesheet.period}</p>
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">
              {timesheet.submittedDate && `Submitted ${timesheet.submittedDate}`}
            </p>
          </div>

          <div className="flex flex-col gap-[4px] items-end">
            <p className="text-[#8c7d69] text-[14px] leading-[20px]">Regular: {timesheet.regularHours}h</p>
            <p className="text-[#23201c] text-[14px] leading-[20px]">Total: {timesheet.totalHours}h</p>
          </div>

          <div className={`${config.bg} border ${config.border} rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]`}>
            {timesheet.status === 'pending' && (
              <AlertCircle className="w-[12px] h-[12px]" strokeWidth={1.5} />
            )}
            {timesheet.status === 'approved' && (
              <CheckCircle2 className="w-[12px] h-[12px]" strokeWidth={1.5} />
            )}
            {timesheet.status === 'submitted' && (
              <Clock className="w-[12px] h-[12px]" strokeWidth={1.5} />
            )}
            <span className={`${config.text} text-[12px] leading-[16px]`}>{config.label}</span>
          </div>

          {timesheet.status === 'pending' && (
            <button className="bg-[#8c3700] text-white border border-[#8c3700] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px] hover:bg-[#af4600] transition-colors">
              <Send className="w-[12px] h-[12px]" strokeWidth={1.5} />
              <span className="text-[12px] leading-[16px]">Submit</span>
            </button>
          )}

          {timesheet.status === 'pending' && (
            <button className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
              <Edit className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
            </button>
          )}

          <button 
            onClick={onToggle}
            className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
            ) : (
              <ChevronDown className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Expanded Daily Breakdown */}
        {isExpanded && timesheet.dailyEntries && (
          <>
            <div className="bg-[#ebe4d7] h-px w-full" />
            <div className="flex flex-col gap-[8px] p-[8px]">
              <p className="text-[#23201c] text-[14px] leading-[20px]">Daily Breakdown</p>
              
              {/* Table Header */}
              <div className="grid grid-cols-6 gap-[8px] pb-[8px] border-b border-[#ebe4d7]">
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Date</p>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Location</p>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Start Time</p>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">End Time</p>
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">Break</p>
                <p className="text-[#8c7d69] text-[12px] leading-[16px] text-right">Hours</p>
              </div>

              {/* Daily Entries */}
              {timesheet.dailyEntries.map((entry, index) => (
                <div key={index} className="grid grid-cols-6 gap-[8px] py-[4px]">
                  <div className="flex flex-col">
                    <p className="text-[#23201c] text-[14px] leading-[20px]">{entry.date}</p>
                    <p className="text-[#8c7d69] text-[12px] leading-[16px]">{entry.day}</p>
                  </div>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{entry.location}</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{entry.startTime}</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{entry.endTime}</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{entry.breakMinutes}min</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px] text-right">{entry.totalHours}h</p>
                </div>
              ))}

              <div className="bg-[#ebe4d7] h-px w-full mt-[8px]" />

              {/* Weekly Summary */}
              <div className="flex justify-between items-center mt-[8px]">
                <div className="flex gap-[24px]">
                  <div>
                    <p className="text-[#8c7d69] text-[12px] leading-[16px]">Regular Hours</p>
                    <p className="text-[#23201c] text-[14px] leading-[20px]">{timesheet.regularHours}h</p>
                  </div>
                  {timesheet.overtimeHours > 0 && (
                    <div>
                      <p className="text-[#8c7d69] text-[12px] leading-[16px]">Overtime</p>
                      <p className="text-[#8c3700] text-[14px] leading-[20px]">{timesheet.overtimeHours}h</p>
                    </div>
                  )}
                </div>
                <div className="bg-[#fff3eb] rounded-[7px] px-[16px] py-[8px]">
                  <p className="text-[#8c3700] text-[16px] leading-[20px]">{timesheet.totalHours} hours</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function TimesheetsPage() {
  const [expandedTimesheet, setExpandedTimesheet] = useState<number | null>(1);

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[32px]">
        {/* Header */}
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[#23201c]">Timesheets</h1>
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">Track and submit your working hours</p>
        </div>

        {/* Stat Cards */}
        <div className="flex flex-wrap gap-[16px] items-start justify-center">
          <StatCard
            icon={<Clock className="w-full h-full" strokeWidth={1.5} />}
            iconColor="text-[#af4600]"
            title="This Week"
            value="42h"
            subtitle="2h overtime"
          />
          <StatCard
            icon={<AlertCircle className="w-full h-full" strokeWidth={1.5} />}
            iconColor="text-[#8c3700]"
            title="Pending"
            value="1"
            subtitle="Awaiting submission"
          />
          <StatCard
            icon={<CheckCircle2 className="w-full h-full" strokeWidth={1.5} />}
            iconColor="text-[#32693c]"
            title="This Month"
            value="168h"
            subtitle="Approved hours"
          />
        </div>

        {/* Pending Submission Notice */}
        <div className="bg-[#fff3eb] border border-[#ffe6d2] rounded-[7px] px-[17.333px] py-[13.333px] flex items-center gap-[16px]">
          <div className="w-[16px] h-[16px] text-[#64280a]">
            <AlertCircle className="w-full h-full" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-[#461e0a] text-[14px] leading-[20px]">Action Required</p>
            <p className="text-[#64280a] text-[12px] leading-[16px]">You have 1 timesheet pending submission for the week ending 15 Dec 2024. Please review and submit before the deadline.</p>
          </div>
        </div>

        {/* Timesheet History */}
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center gap-[8px] w-full">
            <div className="flex-1">
              <p className="text-[#23201c] text-[20px] leading-[24px]">Timesheet History</p>
            </div>
            <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
              <Download className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
              <span className="text-[#4b4137] text-[14px] leading-[20px]">Export All</span>
            </button>
          </div>

          {/* Timesheet Cards */}
          <div className="flex flex-col gap-[16px]">
            {timesheetsData.map((timesheet) => (
              <TimesheetCard
                key={timesheet.id}
                timesheet={timesheet}
                isExpanded={expandedTimesheet === timesheet.id}
                onToggle={() => setExpandedTimesheet(expandedTimesheet === timesheet.id ? null : timesheet.id)}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center gap-[16px] justify-center w-full">
            <div className="flex-1">
              <p className="text-[#8c7d69] text-[14px] leading-[20px]">Showing 1 – 5 of 52 timesheets</p>
            </div>
            <div className="flex gap-[8px] items-center justify-center">
              <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <span className="text-[#4b4137] text-[14px] leading-[20px]">Previous</span>
              </button>
              <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <span className="text-[#4b4137] text-[14px] leading-[20px]">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
