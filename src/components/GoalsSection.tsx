import { Target } from 'lucide-react';

export function GoalsSection() {
  return (
    <div className="w-full bg-[#fcf8f2] border border-[#ebe4d7] rounded-[7px] px-[25.5px] py-[17.5px]">
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-[3.73px]">
          <p className="text-[#23201c] text-[14px] leading-[20px]">Goals & Progress</p>
          <p className="text-[#8c7d69] text-[12px] leading-[16px]">Track your monthly targets and achievements</p>
        </div>
        
        <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.5px] py-[1.5px] h-[31.99px] flex items-center gap-[7.99px] hover:bg-[#fcf8f2] transition-colors">
          <Target className="w-[13.99px] h-[13.99px] text-[#4b4137]" strokeWidth={1.5} />
          <span className="text-[#4b4137] text-[14px] leading-[20px]">View Goals</span>
        </button>
      </div>
    </div>
  );
}
