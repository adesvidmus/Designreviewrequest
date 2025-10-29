import { DollarSign, Calendar, Clock, Star } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  change: string;
  changeLabel: string;
  isPositive?: boolean;
}

function StatCard({ icon, title, value, change, changeLabel, isPositive = true }: StatCardProps) {
  return (
    <div className="flex-1 min-w-[176px] bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.5px]">
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[8px] w-full">
          {icon}
          <div className="flex-1 overflow-hidden">
            <p className="text-[#23201c] text-[14px] leading-[20px] truncate">{title}</p>
          </div>
        </div>
        
        <div className="overflow-hidden w-full">
          <p className="text-[#8c3700] text-[30px] leading-[36px] truncate">{value}</p>
        </div>
        
        <div className="flex items-center gap-[3.99px]">
          <span className={`text-[14px] leading-[20px] ${isPositive ? 'text-[#32693c]' : 'text-[#8c3700]'}`}>
            {change}
          </span>
          <span className="text-[#8c7d69] text-[12px] leading-[16px]">{changeLabel}</span>
        </div>
      </div>
    </div>
  );
}

export function StatCards() {
  return (
    <div className="flex flex-wrap gap-[16px] items-start justify-center w-full">
      <StatCard
        icon={
          <div className="w-[15.98px] h-[15.98px] text-[#af4600]">
            <DollarSign className="w-full h-full" strokeWidth={1.5} />
          </div>
        }
        title="Total Earnings"
        value="£4,825"
        change="+12.5%"
        changeLabel="vs last period"
        isPositive={true}
      />
      
      <StatCard
        icon={
          <div className="w-[15.98px] h-[15.98px] text-[#af4600]">
            <Calendar className="w-full h-full" strokeWidth={1.5} />
          </div>
        }
        title="Shifts Worked"
        value="28"
        change="+3"
        changeLabel="vs last period"
        isPositive={true}
      />
      
      <StatCard
        icon={
          <div className="w-[15.98px] h-[15.98px] text-[#af4600]">
            <Clock className="w-full h-full" strokeWidth={1.5} />
          </div>
        }
        title="Total Hours"
        value="224"
        change="+18 hrs"
        changeLabel="vs last period"
        isPositive={true}
      />
      
      <StatCard
        icon={
          <div className="w-[15.98px] h-[15.98px] text-[#af4600]">
            <Star className="w-full h-full" strokeWidth={1.5} />
          </div>
        }
        title="Average Rating"
        value="4.8"
        change="+0.2"
        changeLabel="vs last period"
        isPositive={true}
      />
    </div>
  );
}
