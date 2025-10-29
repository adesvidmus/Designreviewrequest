import { useAppStore } from '../store';
import { Bookmark, MapPin, Calendar, Clock, Search, List, Map, X, Plus } from 'lucide-react';
import { Shift } from '../data/shifts';

function ShiftCard({ shift }: { shift: Shift }) {
  const { bookShift } = useAppStore();

  return (
    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] overflow-hidden">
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
  const availableShifts = shifts.filter((shift) => shift.status === 'available');

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[24px]">
        <div className="flex items-center justify-between">
          <h1 className="text-[#23201c]">Available Shifts</h1>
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
