import { useState } from 'react';
import { StatCards } from './StatCards';
import { EarningsChart } from './EarningsChart';
import { HoursDistributionChart } from './HoursDistributionChart';
import { PerformanceTable } from './PerformanceTable';
import { GoalsSection } from './GoalsSection';
import { ChevronLeft, ChevronRight, ChevronDown, Download } from 'lucide-react';

export function AnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('Last 30 days');
  const [earningsView, setEarningsView] = useState('Daily');
  const [hoursView, setHoursView] = useState('By Week');

  const quickFilters = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'This year'];

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[32px]">
        {/* Header Section */}
        <div className="flex flex-col gap-[24px]">
          {/* Title and Export Button */}
          <div className="flex items-center justify-between w-full gap-[7.99px]">
            <div className="flex-1">
              <h1 className="text-[#23201c] mb-[3.73px]">Reports & Analytics</h1>
              <p className="text-[#8c7d69] text-[14px] leading-[20px]">Track your performance, earnings, and work patterns</p>
            </div>
            
            <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.5px] py-[1.5px] h-[31.99px] flex items-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
              <span className="text-[#4b4137] text-[14px] leading-[20px]">Export Report</span>
              <Download className="w-[13.99px] h-[13.99px] text-[#4b4137]" strokeWidth={1.5} />
            </button>
          </div>

          {/* Date Picker and Quick Filters */}
          <div className="flex items-center justify-between w-full gap-[7.99px] flex-wrap">
            <div className="flex items-center gap-[8px]">
              <button className="rounded-[7px] w-[31.99px] h-[31.99px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <ChevronLeft className="w-[15.98px] h-[15.98px] text-[#4b4137]" strokeWidth={1.5} />
              </button>
              <span className="text-[#8c7d69] text-[14px] leading-[20px]">Jan 1 – Jan 31, 2024</span>
              <button className="rounded-[7px] w-[31.99px] h-[31.99px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
                <ChevronRight className="w-[15.98px] h-[15.98px] text-[#4b4137]" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center gap-[8px]">
              {quickFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedPeriod(filter)}
                  className={`bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.5px] py-[1.5px] h-[24px] flex items-center justify-center transition-colors ${
                    selectedPeriod === filter ? 'bg-[#fcf8f2]' : 'hover:bg-[#fcf8f2]'
                  }`}
                >
                  <span className="text-[#4b4137] text-[12px] leading-[16px]">{filter}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <StatCards />

        {/* Divider */}
        <div className="bg-[#ebe4d7] h-[0.98px] w-full" />

        {/* Charts Section */}
        <div className="flex gap-[24px] items-start justify-center w-full">
          <EarningsChart view={earningsView} setView={setEarningsView} />
          <HoursDistributionChart view={hoursView} setView={setHoursView} />
        </div>

        {/* Divider */}
        <div className="bg-[#ebe4d7] h-[0.98px] w-full" />

        {/* Performance Table */}
        <PerformanceTable />

        {/* Goals Section */}
        <GoalsSection />
      </div>
    </div>
  );
}
