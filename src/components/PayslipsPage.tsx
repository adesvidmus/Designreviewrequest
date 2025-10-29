import { useState } from 'react';
import { Download, FileDown, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import svgPaths from "../imports/svg-yvykbrh2xg";

interface PayslipData {
  id: number;
  dateRange: string;
  payPeriod: string;
  grossPay: string;
  netPay: string;
  status: 'processing' | 'paid';
  breakdown?: {
    regularHours: { hours: number; rate: number; amount: string };
    overtime: { hours: number; amount: string };
    weekendPremium: string;
    incomeTax: string;
    nationalInsurance: string;
  };
}

const payslipsData: PayslipData[] = [
  {
    id: 1,
    dateRange: '01 Dec 2024 - 15 Dec 2024',
    payPeriod: 'Pay period 24',
    grossPay: '£2,340.00',
    netPay: '£1,872.00',
    status: 'processing',
    breakdown: {
      regularHours: { hours: 156, rate: 15, amount: '£2,340.00' },
      overtime: { hours: 0, amount: '£0.00' },
      weekendPremium: '£0.00',
      incomeTax: '£312.00',
      nationalInsurance: '£156.00',
    },
  },
  {
    id: 2,
    dateRange: '16 Nov 2024 - 30 Nov 2024',
    payPeriod: 'Pay period 23',
    grossPay: '£2,450.00',
    netPay: '£1,960.00',
    status: 'paid',
  },
  {
    id: 3,
    dateRange: '01 Nov 2024 - 15 Nov 2024',
    payPeriod: 'Pay period 22',
    grossPay: '£2,580.00',
    netPay: '£2,064.00',
    status: 'paid',
  },
  {
    id: 4,
    dateRange: '16 Oct 2024 - 31 Oct 2024',
    payPeriod: 'Pay period 21',
    grossPay: '£2,340.00',
    netPay: '£1,872.00',
    status: 'paid',
  },
  {
    id: 5,
    dateRange: '01 Oct 2024 - 15 Oct 2024',
    payPeriod: 'Pay period 20',
    grossPay: '£2,520.00',
    netPay: '£2,016.00',
    status: 'paid',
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

function PayslipCard({ payslip, isExpanded, onToggle }: { payslip: PayslipData; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)] p-[25.333px] w-full">
      <div className="flex flex-col gap-[8px]">
        {/* Header Row */}
        <div className="flex items-center gap-[16px] w-full">
          <div className="flex-1 flex flex-col gap-[4px]">
            <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.dateRange}</p>
            <p className="text-[#8c7d69] text-[12px] leading-[16px]">{payslip.payPeriod}</p>
          </div>

          <div className="flex flex-col gap-[4px] items-end">
            <p className="text-[#8c7d69] text-[14px] leading-[20px]">Gross: {payslip.grossPay}</p>
            <p className="text-[#23201c] text-[14px] leading-[20px]">Net: {payslip.netPay}</p>
          </div>

          {payslip.status === 'processing' ? (
            <div className="bg-[#fff5cd] border border-[#fff5cd] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]">
              <div className="w-[12px] h-[12px] text-[#8c3700]">
                <svg className="block size-full" fill="none" viewBox="0 0 12 12">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
                  <path d="M6 3V6L8 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-[#8c3700] text-[12px] leading-[16px]">Processing</span>
            </div>
          ) : (
            <div className="bg-[#e4f0e6] border border-[#e4f0e6] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px]">
              <div className="w-[12px] h-[12px] text-[#16281c]">
                <svg className="block size-full" fill="none" viewBox="0 0 12 12">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
                  <path d="M8 4L5 8L3.5 6.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-[#16281c] text-[12px] leading-[16px]">Paid</span>
            </div>
          )}

          <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[9.333px] py-[3.335px] h-[24px] flex items-center gap-[4px] hover:bg-[#fcf8f2] transition-colors">
            <FileDown className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
            <span className="text-[#4b4137] text-[12px] leading-[16px]">PDF</span>
          </button>

          <button className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center hover:bg-[#fcf8f2] transition-colors">
            <Mail className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
          </button>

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

        {/* Expanded Breakdown */}
        {isExpanded && payslip.breakdown && (
          <>
            <div className="bg-[#ebe4d7] h-px w-full" />
            <div className="flex flex-col gap-[16px] p-[8px]">
              {/* Earnings Breakdown */}
              <div className="flex flex-col gap-[8px]">
                <p className="text-[#23201c] text-[14px] leading-[20px]">Earnings Breakdown</p>
                
                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">
                    Regular hours ({payslip.breakdown.regularHours.hours}h @ £{payslip.breakdown.regularHours.rate}.00/h)
                  </p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.breakdown.regularHours.amount}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Overtime ({payslip.breakdown.overtime.hours}h)</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.breakdown.overtime.amount}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Weekend premium</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.breakdown.weekendPremium}</p>
                </div>

                <div className="bg-[#ebe4d7] h-px w-full" />

                <div className="flex items-center justify-between">
                  <p className="text-[#23201c] text-[14px] leading-[20px]">Total Gross</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.grossPay}</p>
                </div>
              </div>

              {/* Deductions */}
              <div className="flex flex-col gap-[8px]">
                <p className="text-[#23201c] text-[14px] leading-[20px]">Deductions</p>
                
                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Income Tax</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.breakdown.incomeTax}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">National Insurance</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">{payslip.breakdown.nationalInsurance}</p>
                </div>

                <div className="bg-[#ebe4d7] h-px w-full" />

                <div className="flex items-center justify-between">
                  <p className="text-[#23201c] text-[14px] leading-[20px]">Total Deductions</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">£{(parseFloat(payslip.breakdown.incomeTax.replace('£', '').replace(',', '')) + parseFloat(payslip.breakdown.nationalInsurance.replace('£', '').replace(',', ''))).toFixed(2)}</p>
                </div>
              </div>

              {/* Net Pay */}
              <div className="bg-[#fff3eb] rounded-[7px] px-[16px] py-[12px] flex items-center justify-between">
                <p className="text-[#23201c] text-[14px] leading-[20px]">Net Pay</p>
                <p className="text-[#8c3700] text-[16px] leading-[20px]">{payslip.netPay}</p>
              </div>

              {/* Year to Date */}
              <div className="flex flex-col gap-[8px]">
                <p className="text-[#8c7d69] text-[12px] leading-[16px]">YEAR TO DATE TOTALS</p>
                
                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Gross Pay</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">£28,450.00</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Total Tax</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">£5,690.00</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[#8c7d69] text-[14px] leading-[20px]">Net Pay</p>
                  <p className="text-[#23201c] text-[14px] leading-[20px]">£22,760.00</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function PayslipsPage() {
  const [expandedPayslip, setExpandedPayslip] = useState<number | null>(1);

  return (
    <div className="px-[48px] py-[48px] max-w-[2880px] mx-auto">
      <div className="flex flex-col gap-[32px]">
        {/* Header */}
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[#23201c]">Payslips</h1>
          <p className="text-[#8c7d69] text-[14px] leading-[20px]">View and download your payment records</p>
        </div>

        {/* Stat Cards */}
        <div className="flex flex-wrap gap-[16px] items-start justify-center">
          <StatCard
            icon={
              <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                <path d="M8 0.665833V13.9992" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
                <path d={svgPaths.p2e65d180} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
              </svg>
            }
            iconColor="text-[#af4600]"
            title="YTD Earnings"
            value="£28,450.00"
            subtitle="Gross pay this year"
          />
          <StatCard
            icon={
              <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p11a77300} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
                <path d="M4 8H11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
              </svg>
            }
            iconColor="text-[#c83c2d]"
            title="YTD Tax"
            value="£5,690.00"
            subtitle="Total deductions"
          />
          <StatCard
            icon={
              <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p11a77300} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
                <path d={svgPaths.p29b9cf00} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
              </svg>
            }
            iconColor="text-[#32693c]"
            title="YTD Hours"
            value="1,248"
            subtitle="Hours worked"
          />
        </div>

        {/* Payment Processing Notice */}
        <div className="bg-[#fff3eb] border border-[#ffe6d2] rounded-[7px] px-[17.333px] py-[13.333px] flex items-center gap-[16px]">
          <div className="w-[16px] h-[16px] text-[#64280a]">
            <svg className="block size-full" fill="none" viewBox="0 0 16 16">
              <path d={svgPaths.p11a77300} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
              <path d="M8 11V8M8 5H8.01" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-[#461e0a] text-[14px] leading-[20px]">Payment Processing</p>
            <p className="text-[#64280a] text-[12px] leading-[16px]">Your latest payslip for the period ending 15 Dec 2024 is being processed. Payment will be made on 20 Dec 2024.</p>
          </div>
        </div>

        {/* Payment History */}
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center gap-[8px] w-full">
            <div className="flex-1">
              <p className="text-[#23201c] text-[20px] leading-[24px]">Payment History</p>
            </div>
            <button className="bg-[#fffdfa] border border-[#ebe4d7] rounded-[7px] px-[13.333px] py-[1.333px] h-[32px] flex items-center gap-[8px] hover:bg-[#fcf8f2] transition-colors">
              <Download className="w-[14px] h-[14px] text-[#4b4137]" strokeWidth={1.5} />
              <span className="text-[#4b4137] text-[14px] leading-[20px]">Export All</span>
            </button>
          </div>

          {/* Payslip Cards */}
          <div className="flex flex-col gap-[16px]">
            {payslipsData.map((payslip) => (
              <PayslipCard
                key={payslip.id}
                payslip={payslip}
                isExpanded={expandedPayslip === payslip.id}
                onToggle={() => setExpandedPayslip(expandedPayslip === payslip.id ? null : payslip.id)}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center gap-[16px] justify-center w-full">
            <div className="flex-1">
              <p className="text-[#8c7d69] text-[14px] leading-[20px]">Showing 1 – 5 of 24 payslips</p>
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
