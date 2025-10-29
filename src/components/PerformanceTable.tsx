import { ChevronDown, Clock, Star, MoreVertical } from 'lucide-react';

interface TableRowData {
  id: number;
  careHub: string;
  date: string;
  shiftType: 'Day Shift' | 'Night Shift' | 'Evening Shift';
  hours: number;
  earnings: string;
  rating: number;
}

const tableData: TableRowData[] = [
  {
    id: 1,
    careHub: 'Sunshine Care Home',
    date: 'Jan 28, 2024',
    shiftType: 'Day Shift',
    hours: 8,
    earnings: '£148',
    rating: 5.0,
  },
  {
    id: 2,
    careHub: 'Riverside Care Center',
    date: 'Jan 27, 2024',
    shiftType: 'Night Shift',
    hours: 10,
    earnings: '£195',
    rating: 4.8,
  },
  {
    id: 3,
    careHub: 'Greenwood Residence',
    date: 'Jan 26, 2024',
    shiftType: 'Day Shift',
    hours: 8,
    earnings: '£148',
    rating: 4.9,
  },
  {
    id: 4,
    careHub: 'Oak Tree Manor',
    date: 'Jan 25, 2024',
    shiftType: 'Evening Shift',
    hours: 6,
    earnings: '£115',
    rating: 5.0,
  },
  {
    id: 5,
    careHub: 'Maple Grove Home',
    date: 'Jan 24, 2024',
    shiftType: 'Day Shift',
    hours: 8,
    earnings: '£148',
    rating: 4.7,
  },
];

const shiftTypeColors = {
  'Day Shift': 'bg-[#ffe6d2] border-[#ffe6d2] text-[#64280a]',
  'Night Shift': 'bg-[#d2e6ff] border-[#d2e6ff] text-[#0a2864]',
  'Evening Shift': 'bg-[#e6d2ff] border-[#e6d2ff] text-[#28640a]',
};

export function PerformanceTable() {
  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Header */}
      <div className="flex items-center gap-[7.99px] w-full">
        <div className="flex-1">
          <p className="text-[#23201c] text-[16px] leading-[20px]">Performance Breakdown</p>
        </div>
        <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.5px] py-[1.5px] h-[31.99px] flex items-center gap-[7.99px] hover:bg-[#fcf8f2] transition-colors">
          <span className="text-[#4b4137] text-[14px] leading-[20px]">Sort by</span>
          <ChevronDown className="w-[13.99px] h-[13.99px] text-[#4b4137]" strokeWidth={1.5} />
        </button>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto pb-[0.75px]">
        <table className="w-full">
          {/* Header Row */}
          <thead>
            <tr className="border-b-[1.5px] border-[#ebe4d7]">
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Care Hub</span>
              </th>
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Date</span>
              </th>
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Shift Type</span>
              </th>
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Hours Worked</span>
              </th>
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Earnings</span>
              </th>
              <th className="px-[12px] py-[6px] text-left">
                <span className="text-[#8c7d69] text-[12px] leading-[16px]">Rating</span>
              </th>
              <th className="px-[12px] py-[6px]"></th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {tableData.map((row, index) => (
              <tr 
                key={row.id}
                className={`border-t-[1.5px] border-[#ebe4d7] hover:bg-[#fcf8f2] transition-colors ${
                  index === 0 ? 'border-t-0' : ''
                }`}
              >
                <td className="px-[12px] py-[14px]">
                  <span className="text-[#23201c] text-[14px] leading-[20px]">{row.careHub}</span>
                </td>
                <td className="px-[12px] py-[14px]">
                  <span className="text-[#8c7d69] text-[14px] leading-[20px]">{row.date}</span>
                </td>
                <td className="px-[12px] py-[14px]">
                  <div className={`inline-flex items-center px-[9.5px] py-[1.5px] h-[24px] rounded-[7px] border ${shiftTypeColors[row.shiftType]}`}>
                    <span className="text-[12px] leading-[16px]">{row.shiftType}</span>
                  </div>
                </td>
                <td className="px-[12px] py-[14px]">
                  <div className="flex items-center gap-[8px]">
                    <Clock className="w-[13.99px] h-[13.99px] text-[#8c7d69]" strokeWidth={1.5} />
                    <span className="text-[#23201c] text-[14px] leading-[20px]">{row.hours} hours</span>
                  </div>
                </td>
                <td className="px-[12px] py-[14px]">
                  <span className="text-[#23201c] text-[14px] leading-[20px]">{row.earnings}</span>
                </td>
                <td className="px-[12px] py-[14px]">
                  <div className="flex items-center gap-[3.99px]">
                    <Star className="w-[13.99px] h-[13.99px] text-[#8c7d69]" strokeWidth={1.5} />
                    <span className="text-[#23201c] text-[14px] leading-[20px]">{row.rating}</span>
                  </div>
                </td>
                <td className="px-[12px] py-[14px]">
                  <button className="w-[31.99px] h-[31.99px] rounded-[7px] flex items-center justify-center hover:bg-[#ebe4d7] transition-colors">
                    <MoreVertical className="w-[15.98px] h-[15.98px] text-[#4b4137]" strokeWidth={1.5} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
