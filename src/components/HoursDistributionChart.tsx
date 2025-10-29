import { ChevronDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

interface HoursDistributionChartProps {
  view: string;
  setView: (view: string) => void;
}

const hoursData = [
  { week: '2015', biology: 60, business: 68, psychology: 85 },
  { week: '2016', biology: 65, business: 58, psychology: 65 },
  { week: '2017', biology: 68, business: 65, psychology: 72 },
  { week: '2018', biology: 52, business: 75, psychology: 78 },
  { week: '2019', biology: 50, business: 95, psychology: 95 },
  { week: '2020', biology: 58, business: 58, psychology: 68 },
  { week: '2021', biology: 75, business: 72, psychology: 105 },
  { week: '2022', biology: 80, business: 78, psychology: 108 },
];

export function HoursDistributionChart({ view, setView }: HoursDistributionChartProps) {
  return (
    <div className="flex-1 min-w-0 bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.5px]">
      <div className="flex flex-col gap-[24.01px]">
        {/* Header */}
        <div className="flex items-center gap-[7.99px] w-full">
          <div className="flex-1">
            <p className="text-[#23201c] text-[16px] leading-[20px]">Hours Distribution</p>
          </div>
          <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.5px] py-[1.5px] h-[31.99px] flex items-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
            <span className="text-[#4b4137] text-[14px] leading-[20px]">{view}</span>
            <ChevronDown className="w-[13.99px] h-[13.99px] text-[#4b4137]" strokeWidth={1.5} />
          </button>
        </div>

        {/* Chart */}
        <div className="w-full h-[319.99px] min-h-[200px] min-w-[300px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hoursData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="0" stroke="#E4E4E7" vertical={false} />
              <XAxis 
                dataKey="week" 
                stroke="#666666" 
                tick={{ fill: '#666666', fontSize: 12 }}
                axisLine={{ stroke: '#E4E4E7' }}
              />
              <YAxis 
                stroke="#666666"
                tick={{ fill: '#666666', fontSize: 12 }}
                axisLine={{ stroke: '#E4E4E7' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fffdfa', 
                  border: '1px solid #ebe4d7',
                  borderRadius: '7px',
                  padding: '8px 12px'
                }}
              />
              <Bar dataKey="biology" fill="#CC5500" radius={[4, 4, 0, 0]} />
              <Bar dataKey="business" fill="#FFD2B4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="psychology" fill="#AF4600" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="absolute right-[4.99px] top-[4.99px] pb-[15.98px]">
            <div className="flex items-center gap-[8px] justify-end">
              <div className="flex items-center gap-[7.99px]">
                <div className="w-[7.99px] h-[7.99px] rounded-[7.99px] bg-[#cc5500]" />
                <span className="text-zinc-500 text-[12px] leading-[18px]">Biology</span>
              </div>
              <div className="flex items-center gap-[7.99px]">
                <div className="w-[7.99px] h-[7.99px] rounded-[7.99px] bg-[#ffd2b4]" />
                <span className="text-zinc-500 text-[12px] leading-[18px]">Business</span>
              </div>
              <div className="flex items-center gap-[7.99px]">
                <div className="w-[7.99px] h-[7.99px] rounded-[7.99px] bg-[#af4600]" />
                <span className="text-zinc-500 text-[12px] leading-[18px]">Psychology</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
