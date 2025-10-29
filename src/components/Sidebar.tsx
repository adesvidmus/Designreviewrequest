import { Link, useLocation } from 'react-router-dom';
import svgPaths from "../imports/svg-aj1juh522s";
import imgY2Rsnhq3Mex4Auk54AyePng from "figma:asset/dda30f6218855b4ba60f53bbdbebcd3b5c5c1265.png";
import imgKwut7Rhuyivweg8TmyzlJpg from "figma:asset/eab9e25e25476429eb4c9b1a08d144a1d6fbd0c9.png";
import { LayoutDashboard, Calendar, Clock, FileText, BarChart3, Receipt, MoreVertical, Briefcase } from 'lucide-react';
import { useAppStore } from '../store';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
}

function NavItem({ icon, label, isActive = false }: NavItemProps) {
  return (
    <div
      className={`relative rounded-[7px] shrink-0 w-full cursor-pointer ${isActive ? 'bg-[#fff3eb]' : ''}`}
    >
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative w-full">
          <div className="relative shrink-0 size-[16px]">
            {icon}
          </div>
          <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0">
            <div className={`flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] w-full ${
              isActive ? 'text-[#8c3700]' : 'text-[#645546]'
            }`}>
              <p className="leading-[20px]">{label}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconSVG({ isActive = false }: { isActive?: boolean }) {
  const strokeColor = isActive ? 'rgba(140, 55, 0, 1)' : 'rgba(100, 85, 70, 1)';
  const strokeVar = isActive ? '#8C3700' : '#645546';

  return (
    <div className="relative shrink-0 size-[16px]">
      <div className="absolute inset-[8.32%_42.08%_90.92%_42.08%]">
        <div className="absolute inset-[-545.06%_-26.32%_-545.16%_-26.32%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 2">
            <path d={svgPaths.p3d3a3e00} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[15.46%_15.46%_73.29%_73.33%]">
        <div className="absolute inset-[-37.04%_-37.18%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p192ac280} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[42.08%_8.32%_42.08%_90.92%]">
        <div className="absolute inset-[-26.32%_-545.06%_-26.32%_-545.16%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
            <path d={svgPaths.p13732a40} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.33%_15.46%_15.46%_73.29%]">
        <div className="absolute inset-[-37.18%_-37.04%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.pd936000} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[90.92%_42.08%_8.32%_42.08%]">
        <div className="absolute inset-[-545.72%_-26.32%_-545.62%_-26.32%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 2">
            <path d={svgPaths.p17617f80} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.29%_73.33%_15.46%_15.46%]">
        <div className="absolute inset-[-37.04%_-37.18%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p2ee092a0} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[42.08%_90.92%_42.08%_8.32%]">
        <div className="absolute inset-[-26.32%_-545.16%_-26.32%_-545.06%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
            <path d={svgPaths.p23be0e5c} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[15.46%_73.29%_73.33%_15.46%]">
        <div className="absolute inset-[-37.18%_-37.04%]" style={{ "--stroke-0": strokeColor } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p25b48800} stroke={strokeVar} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const location = useLocation();
  const { activePage, setActivePage } = useAppStore();

  return (
    <div className="bg-[#fffdfa] relative h-screen w-[240px] flex-shrink-0 border-r border-[#ebe4d7]">
      <div className="box-border content-stretch flex flex-col items-start pl-0 pr-px py-0 relative size-full">
        {/* Logo */}
        <div className="relative shrink-0 w-full">
          <div className="size-full">
            <div className="box-border content-stretch flex flex-col items-start p-[24px] relative w-full">
              <div className="max-w-[239px] relative shrink-0 size-[24px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="Logo" className="absolute left-0 max-w-none size-full top-0" src={imgY2Rsnhq3Mex4Auk54AyePng} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="relative shrink-0 w-full border-t border-[#ebe4d7]">
          <div className="flex flex-row items-center size-full">
            <div className="box-border content-stretch flex gap-[16px] items-center pb-[24px] pt-[25px] px-[24px] relative w-full">
              <div className="basis-0 content-stretch flex gap-[8px] grow isolate items-start min-h-px min-w-px relative shrink-0">
                {/* Avatar */}
                <div className="bg-[#ffe6d2] overflow-clip relative rounded-[9999px] shrink-0 size-[32px] z-[2]">
                  <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip right-0 top-[9px]">
                    <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#64280a] text-[14px] text-center text-nowrap">
                      <p className="leading-[14px] whitespace-pre">A</p>
                    </div>
                  </div>
                  <div className="absolute left-0 size-[32px] top-0">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="User avatar" className="absolute left-0 max-w-none size-full top-0" src={imgKwut7Rhuyivweg8TmyzlJpg} />
                    </div>
                  </div>
                </div>

                {/* User Info */}
                <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]">
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[16px] not-italic relative shrink-0 text-[#23201c] text-[0px] text-[12px] text-nowrap whitespace-pre">
                    <p className="mb-0">Irvin</p>
                    <p className="font-['Inter:Regular',sans-serif] font-normal text-[#8c7d69]">Founder</p>
                  </div>
                </div>
              </div>

              {/* Menu Button */}
              <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]">
                <div className="content-stretch flex items-center relative shrink-0">
                  <div className="relative shrink-0 size-[14px]">
                    <div className="absolute inset-[45.833%]">
                      <div className="absolute inset-[-50%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
                          <path d={svgPaths.p1e3f9780} stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]">
                      <div className="absolute inset-[-50%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
                          <path d={svgPaths.p1e3f9780} stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]">
                      <div className="absolute inset-[-50%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
                          <path d={svgPaths.p1e3f9780} stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full overflow-auto">
          <div className="box-border content-stretch flex flex-col items-start p-[16px] relative size-full">
            {/* Main Navigation Items */}
            <Link to="/dashboard" className="w-full" onClick={() => setActivePage('Dashboard')}>
              <NavItem
                icon={<LayoutDashboard className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Dashboard"
                isActive={location.pathname === '/dashboard' || location.pathname === '/'}
              />
            </Link>
            <Link to="/available-shifts" className="w-full" onClick={() => setActivePage('Available Shifts')}>
              <NavItem
                icon={<Briefcase className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Available Shifts"
                isActive={location.pathname === '/available-shifts'}
              />
            </Link>
            <Link to="/bookings" className="w-full" onClick={() => setActivePage('Bookings')}>
              <NavItem
                icon={<Calendar className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Bookings"
                isActive={location.pathname === '/bookings'}
              />
            </Link>
            <Link to="/my-availability" className="w-full" onClick={() => setActivePage('My Availability')}>
              <NavItem
                icon={<Clock className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="My Availability"
                isActive={location.pathname === '/my-availability'}
              />
            </Link>
            <Link to="/timesheets" className="w-full" onClick={() => setActivePage('Timesheets')}>
              <NavItem
                icon={<FileText className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Timesheets"
                isActive={location.pathname === '/timesheets'}
              />
            </Link>
            <Link to="/reports" className="w-full" onClick={() => setActivePage('Reports')}>
              <NavItem
                icon={<BarChart3 className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Reports"
                isActive={location.pathname === '/reports'}
              />
            </Link>
            <Link to="/payslips" className="w-full" onClick={() => setActivePage('Payslips')}>
              <NavItem
                icon={<Receipt className="w-[16px] h-[16px]" strokeWidth={1.5} />}
                label="Payslips"
                isActive={location.pathname === '/payslips'}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
