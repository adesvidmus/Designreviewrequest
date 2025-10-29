import { useAppStore } from '../store';
import { MapPin, Clock } from 'lucide-react';
import { Shift } from '../data/shifts';

function BookingCard({ shift }: { shift: Shift }) {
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
      </div>
    </div>
  );
}

export function BookingsPage() {
  const { shifts } = useAppStore();
  const bookedShifts = shifts.filter((shift) => shift.status === 'booked');

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[24px]">
        <div className="flex items-center justify-between">
          <h1 className="text-[#23201c]">My Bookings</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[24px]">
          {bookedShifts.map((shift) => (
            <BookingCard key={shift.id} shift={shift} />
          ))}
        </div>
      </div>
    </div>
  );
}
