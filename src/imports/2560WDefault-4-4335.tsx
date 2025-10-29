import svgPaths from "./svg-1z4jhfm3qc";

function Paragraph() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start leading-[0] left-[520px] not-italic right-[540px] text-nowrap top-[48px]" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[#23201c] text-[30px]">
        <p className="leading-[36px] text-nowrap whitespace-pre">Payslips</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">View and download your payment records</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] w-full">
        <p className="leading-[20px]">YTD Earnings</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-4.99%_-0.67px]" style={{ "--stroke-0": "rgba(175, 70, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 15">
              <path d="M0.665833 0.665833V13.9992" id="Vector" stroke="var(--stroke-0, #AF4600)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[20.83%] left-1/4 right-1/4 top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-7.13%_-8.32%]" style={{ "--stroke-0": "rgba(175, 70, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p2e65d180} id="Vector" stroke="var(--stroke-0, #AF4600)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
      <Container />
    </div>
  );
}

function Container2() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] w-full">
        <p className="leading-[24px]">£28,450.00</p>
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="basis-0 bg-[#fffdfa] grow min-h-px min-w-[192px] relative rounded-[7px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[7.3px] items-start min-w-inherit p-[25.333px] relative w-full">
          <Container1 />
          <Container2 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
            <p className="leading-[16px] whitespace-pre">Gross pay this year</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] w-full">
        <p className="leading-[20px]">YTD Tax</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.994%]" style={{ "--stroke-0": "rgba(200, 60, 45, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p11a77300} id="Vector" stroke="var(--stroke-0, #C83C2D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/2 left-[33.33%] right-[33.33%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.67px_-12.48%]" style={{ "--stroke-0": "rgba(200, 60, 45, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 2">
              <path d="M0.665833 0.665833H5.99917" id="Vector" stroke="var(--stroke-0, #C83C2D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
      <Container3 />
    </div>
  );
}

function Container5() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] w-full">
        <p className="leading-[24px]">£5,690.00</p>
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="basis-0 bg-[#fffdfa] grow min-h-px min-w-[192px] relative rounded-[7px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[7.3px] items-start min-w-inherit p-[25.333px] relative w-full">
          <Container4 />
          <Container5 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
            <p className="leading-[16px] whitespace-pre">Total deductions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] w-full">
        <p className="leading-[20px]">YTD Hours</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.994%]" style={{ "--stroke-0": "rgba(50, 105, 60, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p11a77300} id="Vector" stroke="var(--stroke-0, #32693C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.48%_-24.97%_-12.49%_-24.97%]" style={{ "--stroke-0": "rgba(50, 105, 60, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 7">
              <path d={svgPaths.p29b9cf00} id="Vector" stroke="var(--stroke-0, #32693C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] w-full">
        <p className="leading-[24px]">1,248</p>
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="basis-0 bg-[#fffdfa] grow min-h-px min-w-[192px] relative rounded-[7px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[7.3px] items-start min-w-inherit p-[25.333px] relative w-full">
          <Container7 />
          <Container8 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
            <p className="leading-[16px] whitespace-pre">Hours worked</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[16px] items-start justify-center left-[520px] right-[540px] top-[136px]" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Container10() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-0.665px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#461e0a] text-[14px] w-full">
        <p className="leading-[20px]">Payment Processing</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-0.665px] pb-[0.665px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64280a] text-[12px] w-full">
        <p className="leading-[16px]">Your latest payslip for the period ending 15 Dec 2024 is being processed. Payment will be made on 20 Dec 2024.</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.994%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p11a77300} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[33.33%] left-1/2 right-1/2 top-1/2" data-name="Vector">
          <div className="absolute inset-[-24.97%_-0.67px]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.665833 3.3325V0.665833" id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[66.67%] left-1/2 right-[49.96%] top-[33.33%]" data-name="Vector">
          <div className="absolute inset-[-0.666px]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d="M0.665833 0.665833H0.6725" id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
      <Container12 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="absolute bg-[#fff3eb] box-border content-stretch flex flex-col items-start left-[520px] pl-[17.333px] pr-[13.333px] py-[13.333px] right-[540px] rounded-[7px] top-[286.67px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffe6d2] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] w-full">
        <p className="leading-[24px]">Payment History</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Export All</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">01 Dec 2024 - 15 Dec 2024</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">Pay period 24</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross: £2,340.00</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net: £1,872.00</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0" data-name="Container">
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container21() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c3700] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Processing</p>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#fff5cd] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#fff5cd] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-5%]" style={{ "--stroke-0": "rgba(140, 55, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p13e05000} id="Vector" stroke="var(--stroke-0, #8C3700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.5%_-25%]" style={{ "--stroke-0": "rgba(140, 55, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 5">
              <path d={svgPaths.p1d1e6940} id="Vector" stroke="var(--stroke-0, #8C3700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">PDF</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[62.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-14.28%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.pab83f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-11.1%_-5%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
              <path d={svgPaths.p3f80df80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[58.33%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.p236a8f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
              <path d={svgPaths.p1c277600} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Paragraph1 />
      <Container20 />
      <BackgroundBorder1 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container22 />
        <Container23 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container24 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container25 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Regular hours (156h @ £15.00/h)</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£2,340.00</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container27 />
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Overtime (0h)</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£0.00</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <Container31 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Weekend premium</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£0.00</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container33 />
      <Container34 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Total Gross</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£2,340.00</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Container37 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Earnings Breakdown</p>
      </div>
      <Container29 />
      <Container32 />
      <Container35 />
      <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
      <Container38 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Income Tax</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£312.00</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container40 />
      <Container41 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">National Insurance</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£156.00</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container43 />
      <Container44 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Total Deductions</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£468.00</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container46 />
      <Container47 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Deductions</p>
      </div>
      <Container42 />
      <Container45 />
      <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net Pay</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c3700] text-[16px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£1,872.00</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#fff3eb] relative rounded-[7px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-[16px] pr-[15.99px] py-[12px] relative w-full">
          <Container50 />
          <Container51 />
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross Pay</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£28,450.00</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container52 />
      <Container53 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Total Tax</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£5,690.00</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <Container56 />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net Pay</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">£22,760.00</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container58 />
      <Container59 />
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">YEAR TO DATE TOTALS</p>
      </div>
      <Container54 />
      <Container57 />
      <Container60 />
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[8px] relative w-full">
          <Container39 />
          <Container49 />
          <Background />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[25.333px] relative w-full">
          <Container26 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container62 />
        </div>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">16 Nov 2024 - 30 Nov 2024</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">Pay period 23</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross: £2,450.00</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net: £1,960.00</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0" data-name="Container">
      <Container63 />
      <Container64 />
    </div>
  );
}

function Container66() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Paid</p>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.31%_8.33%_8.36%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-5%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p21fb75c0} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[16.67%_8.33%_41.63%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-9.99%_-7.69%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 6">
              <path d={svgPaths.pdfa3100} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container66 />
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">PDF</p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[62.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-14.28%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.pab83f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-11.1%_-5%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
              <path d={svgPaths.p3f80df80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[58.33%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.p236a8f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d={svgPaths.p188ecbc0} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Paragraph2 />
      <Container65 />
      <BackgroundBorder2 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container67 />
        <Container68 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container69 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container70 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[25.333px] relative w-full">
          <Container71 />
        </div>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">01 Nov 2024 - 15 Nov 2024</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">Pay period 22</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross: £2,580.00</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net: £2,064.00</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0" data-name="Container">
      <Container72 />
      <Container73 />
    </div>
  );
}

function Container75() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Paid</p>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.31%_8.33%_8.36%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-5%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p21fb75c0} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[16.67%_8.33%_41.63%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-9.99%_-7.69%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 6">
              <path d={svgPaths.pdfa3100} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">PDF</p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[62.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-14.28%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.pab83f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-11.1%_-5%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
              <path d={svgPaths.p3f80df80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[58.33%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.p236a8f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d={svgPaths.p188ecbc0} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Paragraph3 />
      <Container74 />
      <BackgroundBorder3 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container76 />
        <Container77 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container78 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container79 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[25.333px] relative w-full">
          <Container80 />
        </div>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">16 Oct 2024 - 31 Oct 2024</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">Pay period 21</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross: £2,340.00</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net: £1,872.00</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0" data-name="Container">
      <Container81 />
      <Container82 />
    </div>
  );
}

function Container84() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Paid</p>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.31%_8.33%_8.36%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-5%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p21fb75c0} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[16.67%_8.33%_41.63%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-9.99%_-7.69%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 6">
              <path d={svgPaths.pdfa3100} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container84 />
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">PDF</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[62.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-14.28%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.pab83f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-11.1%_-5%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
              <path d={svgPaths.p3f80df80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[58.33%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.p236a8f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d={svgPaths.p188ecbc0} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Paragraph4 />
      <Container83 />
      <BackgroundBorder4 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container85 />
        <Container86 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container87 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container88 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[25.333px] relative w-full">
          <Container89 />
        </div>
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[14px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">01 Oct 2024 - 15 Oct 2024</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">Pay period 20</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Gross: £2,520.00</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Net: £2,016.00</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0" data-name="Container">
      <Container90 />
      <Container91 />
    </div>
  );
}

function Container93() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Paid</p>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.31%_8.33%_8.36%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-5%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p21fb75c0} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[16.67%_8.33%_41.63%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-9.99%_-7.69%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 6">
              <path d={svgPaths.pdfa3100} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container93 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-16.65%_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.p3009a580} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
              <path d={svgPaths.p2d101080} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-8.33%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 9">
              <path d="M0.582917 7.58292V0.582917" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">PDF</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[62.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-14.28%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.pab83f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-11.1%_-5%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
              <path d={svgPaths.p3f80df80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[58.33%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 6">
              <path d={svgPaths.p236a8f00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d={svgPaths.p188ecbc0} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Paragraph5 />
      <Container92 />
      <BackgroundBorder5 />
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container94 />
        <Container95 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container96 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
        <Container97 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow7() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[25.333px] relative w-full">
          <Container98 />
        </div>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
      <BackgroundBorderShadow5 />
      <BackgroundBorderShadow6 />
      <BackgroundBorderShadow7 />
    </div>
  );
}

function Container100() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] w-full">
        <p className="leading-[20px]">Showing 1 – 5 of 24 payslips</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Previous</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Next</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Container">
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container101 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container102 />
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container100 />
      <Container103 />
    </div>
  );
}

function Container105() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[520px] right-[540px] top-[373.33px]" data-name="Container">
      <Container17 />
      <Container99 />
      <Container104 />
    </div>
  );
}

export default function Component2560WDefault() {
  return (
    <div className="relative size-full" data-name="2560w default" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 253, 250) 0%, rgb(255, 253, 250) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Paragraph />
      <Container9 />
      <BackgroundBorder />
      <Container105 />
    </div>
  );
}