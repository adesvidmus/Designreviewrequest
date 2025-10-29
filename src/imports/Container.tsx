import svgPaths from "./svg-u3vdg1smz5";

function Container() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container />
    </div>
  );
}

function Container1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">May 2024</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background />
      <Container1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.32%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 10">
              <path d={svgPaths.p3f718100} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.32%_-16.65%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 10">
              <path d={svgPaths.p291c4200} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[32px]" data-name="Component 3">
        <Container3 />
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[32px]" data-name="Component 3">
        <Container4 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[25.33px] right-[25.34px] top-[25.33px]" data-name="Container">
      <Container2 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Sunday</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Monday</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Tuesday</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Wednesday</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Thursday</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Friday</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0 w-[200.19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Saturday</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
      <Container9 />
      <Container10 />
      <Container11 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#fff5f2] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9aa96] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">28</p>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#fff5f2] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9aa96] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">29</p>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#fff5f2] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9aa96] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">30</p>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">1</p>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">2</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">3</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder1() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">4</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder />
      <BackgroundBorder1 />
      <BackgroundBorder2 />
      <BackgroundBorder3 />
      <BackgroundBorder4 />
      <ParagraphBackgroundBorder />
      <ParagraphBackgroundBorder1 />
    </div>
  );
}

function ParagraphBackgroundBorder2() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">5</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder3() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">6</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder4() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">7</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder5() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">8</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder6() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">9</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">10</p>
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">11</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <ParagraphBackgroundBorder2 />
      <ParagraphBackgroundBorder3 />
      <ParagraphBackgroundBorder4 />
      <ParagraphBackgroundBorder5 />
      <ParagraphBackgroundBorder6 />
      <BackgroundBorder5 />
      <BackgroundBorder6 />
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">12</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder7() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">13</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder8() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">14</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder9() {
  return (
    <div className="bg-[#fff5f2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2c8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#aa2d23] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">15</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c83c2d] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Blackout</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder10() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">16</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder11() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">17</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#645546] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Booked</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder12() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">18</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#645546] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Booked</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder7 />
      <ParagraphBackgroundBorder7 />
      <ParagraphBackgroundBorder8 />
      <ParagraphBackgroundBorder9 />
      <ParagraphBackgroundBorder10 />
      <ParagraphBackgroundBorder11 />
      <ParagraphBackgroundBorder12 />
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">19</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder13() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">20</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder14() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">21</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder15() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">22</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder16() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">23</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder17() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">24</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">25</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder8 />
      <ParagraphBackgroundBorder13 />
      <ParagraphBackgroundBorder14 />
      <ParagraphBackgroundBorder15 />
      <ParagraphBackgroundBorder16 />
      <ParagraphBackgroundBorder17 />
      <BackgroundBorder9 />
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="bg-[#fffdfa] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">26</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder18() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">27</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder19() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">28</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder20() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">29</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder21() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">30</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function ParagraphBackgroundBorder22() {
  return (
    <div className="bg-[#ffe6d2] box-border content-stretch flex flex-col gap-[4px] h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Paragraph+Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">31</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="bg-[#fff5f2] box-border content-stretch flex flex-col h-[64px] items-start p-[9.333px] relative rounded-[7px] shrink-0 w-[200.19px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9aa96] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">1</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder10 />
      <ParagraphBackgroundBorder18 />
      <ParagraphBackgroundBorder19 />
      <ParagraphBackgroundBorder20 />
      <ParagraphBackgroundBorder21 />
      <ParagraphBackgroundBorder22 />
      <BackgroundBorder11 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[25.33px] right-[25.34px] top-[72.67px]" data-name="Container">
      <Container14 />
      <Container15 />
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container21() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ffe6d2] relative rounded-[5px] shrink-0 size-[16px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[5px]" />
      </div>
      <Container21 />
    </div>
  );
}

function Container23() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Booked</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ffe6e1] relative rounded-[5px] shrink-0 size-[16px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      </div>
      <Container23 />
    </div>
  );
}

function Container25() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Blackout Date</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#fff5f2] relative rounded-[5px] shrink-0 size-[16px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border border-[#ffd2c8] border-solid inset-0 pointer-events-none rounded-[5px]" />
      </div>
      <Container25 />
    </div>
  );
}

function Container27() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Unavailable</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#fffdfa] relative rounded-[5px] shrink-0 size-[16px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border border-[#ffd2b4] border-solid inset-0 pointer-events-none rounded-[5px]" />
      </div>
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute box-border content-stretch flex gap-[16px] items-center left-[25.33px] pb-0 pt-[7.335px] px-0 right-[25.34px] top-[485.33px]" data-name="Container">
      <Container22 />
      <Container24 />
      <Container26 />
      <Container28 />
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-[#fffdfa] h-[534.67px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <Container6 />
      <Container20 />
      <Container29 />
    </div>
  );
}

function Container30() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-0.665px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#5f4114] text-[14px] w-full">
        <p className="leading-[20px]">Changes affect existing bookings</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-0.665px] pb-[0.665px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] w-full">
        <p className="leading-[16px]">Setting May 17-18 as unavailable will conflict with your confirmed shift at Oakwood Care Hub. Please contact the hub to cancel.</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <Container30 />
      <Container31 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative shrink-0 size-[16px]" data-name="Component 1">
        <div className="absolute inset-[12.44%_8.34%_12.5%_8.26%]" data-name="Vector">
          <div className="absolute inset-[-5.54%_-4.99%]" style={{ "--stroke-0": "rgba(120, 80, 18, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
              <path d={svgPaths.p2574c080} id="Vector" stroke="var(--stroke-0, #785012)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[45.83%] left-1/2 right-1/2 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-24.97%_-0.67px]" style={{ "--stroke-0": "rgba(120, 80, 18, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.665833 0.665833V3.3325" id="Vector" stroke="var(--stroke-0, #785012)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[29.17%] left-1/2 right-[49.96%] top-[70.83%]" data-name="Vector">
          <div className="absolute inset-[-0.666px]" style={{ "--stroke-0": "rgba(120, 80, 18, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d="M0.665833 0.665833H0.6725" id="Vector" stroke="var(--stroke-0, #785012)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33167" />
            </svg>
          </div>
        </div>
      </div>
      <Container32 />
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="bg-[#fffaeb] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#fff5cd] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[17.333px] pr-[13.333px] py-[13.333px] relative w-full">
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.55%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13">
              <path d={svgPaths.p19afc300} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container34 />
    </div>
  );
}

function Container35() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">Quick Set Patterns</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Container35 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Weekdays Only</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Weekends Only</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Full Week</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[33.333%]" data-name="Vector">
          <div className="absolute inset-[-12.491%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
              <path d={svgPaths.p2b067100} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[83.33%] left-1/2 right-1/2 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-49.96%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 3">
              <path d="M0.582917 0.582917V1.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[83.33%]" data-name="Vector">
          <div className="absolute inset-[-49.96%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 3">
              <path d="M0.582917 0.582917V1.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[20.54%_73.58%_73.58%_20.54%]" data-name="Vector">
          <div className="absolute inset-[-70.871%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d={svgPaths.p2e50b300} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[73.58%_20.54%_20.54%_73.58%]" data-name="Vector">
          <div className="absolute inset-[-70.871%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d={svgPaths.p2e50b300} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/2 left-[8.33%] right-[83.33%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.58px_-49.96%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 2">
              <path d="M0.582917 0.582917H1.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/2 left-[83.33%] right-[8.33%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.58px_-49.96%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 2">
              <path d="M0.582917 0.582917H1.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[73.58%_73.58%_20.54%_20.54%]" data-name="Vector">
          <div className="absolute inset-[-70.871%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d={svgPaths.p2b748d80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[20.54%_20.54%_73.58%_73.58%]" data-name="Vector">
          <div className="absolute inset-[-70.871%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d={svgPaths.p2b748d80} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Mornings Only</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p22781f70} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Evenings Only</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-center flex flex-wrap gap-[12px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#af4600] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container37 />
        <Container38 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container39 />
        <Container40 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container41 />
        <Container42 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container43 />
        <Container44 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container45 />
        <Container46 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[25.333px] relative w-full">
          <Container36 />
          <Container47 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
            <p className="leading-[16px] whitespace-pre">Apply patterns to all unbooked dates in the current month</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container48 />
    </div>
  );
}

function Container49() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">Default Working Hours</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background2 />
      <Container49 />
    </div>
  );
}

function Container51() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px opacity-70 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] w-full">
        <p className="leading-[20px]">09:00 AM</p>
      </div>
    </div>
  );
}

function Combobox() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Combobox">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-0 relative size-full">
          <Container51 />
          <div className="relative shrink-0 size-[14px]" data-name="Component 1">
            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
              <div className="absolute inset-[-16.65%_-8.33%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                  <path d={svgPaths.p1c277600} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder13() {
  return (
    <div className="bg-[#fffdfa] h-[32px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col h-[32px] items-start justify-center p-[1.333px] relative w-full">
          <Combobox />
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Start Time</p>
      </div>
      <BackgroundBorder13 />
    </div>
  );
}

function Container53() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px opacity-70 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] w-full">
        <p className="leading-[20px]">05:00 PM</p>
      </div>
    </div>
  );
}

function Combobox1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Combobox">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-0 relative size-full">
          <Container53 />
          <div className="relative shrink-0 size-[14px]" data-name="Component 1">
            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
              <div className="absolute inset-[-16.65%_-8.33%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                  <path d={svgPaths.p1c277600} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder14() {
  return (
    <div className="bg-[#fffdfa] h-[32px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col h-[32px] items-start justify-center p-[1.333px] relative w-full">
          <Combobox1 />
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">End Time</p>
      </div>
      <BackgroundBorder14 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container52 />
      <Container54 />
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">These hours will be applied to all available dates by default</p>
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="basis-0 bg-[#fffdfa] grow min-h-px min-w-[320px] relative rounded-[7px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start min-w-inherit p-[25.333px] relative w-full">
          <Container50 />
          <Container56 />
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%_58.33%_70.83%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p33641d40} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[54.17%] left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-19.99%_-5.55%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.pf7bbf00} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[58.33%_70.83%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p3b913940} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-[54.17%]" data-name="Vector">
          <div className="absolute inset-[-19.99%_-5.55%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 5">
              <path d={svgPaths.pbbf8a80} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container57 />
    </div>
  );
}

function Container58() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">Recurring Weekly Schedule</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background3 />
      <Container58 />
    </div>
  );
}

function Container60() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Apply</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container59 />
      <div className="box-border content-stretch flex h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <Container60 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Monday</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container64 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container65 />
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container63 />
      <Group />
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container62 />
          <Container66 />
        </div>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Tuesday</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container69 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container70 />
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container68 />
      <Group1 />
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container67 />
          <Container71 />
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Wednesday</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container74 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container75 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container73 />
      <Group2 />
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container72 />
          <Container76 />
        </div>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Thursday</p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container79 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container80 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container78 />
      <Group3 />
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container77 />
          <Container81 />
        </div>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Friday</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Available</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container84 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container85 />
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container83 />
      <Group4 />
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container82 />
          <Container86 />
        </div>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Saturday</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Unavailable</p>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container89 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container90 />
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="basis-0 content-stretch flex gap-[8.01px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container88 />
      <Group5 />
    </div>
  );
}

function HorizontalBorder5() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pb-[13.333px] pt-[12px] px-[16px] relative w-full">
          <Container87 />
          <Container91 />
        </div>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Sunday</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Unavailable</p>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">On</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Off</p>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="bg-[#ffe6e1] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container94 />
      </div>
      <div className="box-border content-stretch flex h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <Container95 />
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="basis-0 content-stretch flex gap-[8.01px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container93 />
      <Group6 />
    </div>
  );
}

function Container97() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative w-full">
          <Container92 />
          <Container96 />
        </div>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <HorizontalBorder />
      <HorizontalBorder1 />
      <HorizontalBorder2 />
      <HorizontalBorder3 />
      <HorizontalBorder4 />
      <HorizontalBorder5 />
      <Container97 />
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="basis-0 bg-[#fffdfa] grow min-h-px min-w-[320px] relative rounded-[7px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start min-w-inherit p-[25.333px] relative w-full">
          <Container61 />
          <Container98 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
            <p className="leading-[16px] whitespace-pre">This pattern will be applied to all future weeks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-start flex flex-wrap gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(135, 35, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
              <path d={svgPaths.p37b10700} id="Vector" stroke="var(--stroke-0, #87231C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(135, 35, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
              <path d={svgPaths.p33438300} id="Vector" stroke="var(--stroke-0, #87231C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#ffe6e1] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container100 />
    </div>
  );
}

function Container101() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">Blackout Dates</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background4 />
      <Container101 />
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.58px_-7.14%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 2">
              <path d="M0.582917 0.582917H8.74958" id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[20.83%] left-1/2 right-1/2 top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-0.58px]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 10">
              <path d="M0.582917 0.582917V8.74958" id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Add Blackout Date</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container102 />
      <div className="bg-[#af4600] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container103 />
        <Container104 />
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#87231c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Personal Leave</p>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Added 2 weeks ago</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ffe6e1] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <div aria-hidden="true" className="absolute border border-[#ffe6e1] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container106 />
      </div>
      <Container107 />
    </div>
  );
}

function Container109() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">May 15, 2024</p>
      </div>
      <Container108 />
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.25%_-7.14%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3a3b8600} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-12.49%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4">
              <path d={svgPaths.p3c350700} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder6() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16.01px] items-center pb-[17.333px] pt-[16px] px-[16px] relative w-full">
          <Container109 />
          <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
            <Container110 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container111() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#87231c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Vacation</p>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Added 1 month ago</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ffe6e1] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <div aria-hidden="true" className="absolute border border-[#ffe6e1] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container111 />
      </div>
      <Container112 />
    </div>
  );
}

function Container114() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">June 10-14, 2024</p>
      </div>
      <Container113 />
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.25%_-7.14%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3a3b8600} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-12.49%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4">
              <path d={svgPaths.p3c350700} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder7() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16.01px] items-center pb-[17.333px] pt-[16px] px-[16px] relative w-full">
          <Container114 />
          <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
            <Container115 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#87231c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Holiday</p>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Added 2 months ago</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ffe6e1] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 5">
        <div aria-hidden="true" className="absolute border border-[#ffe6e1] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container116 />
      </div>
      <Container117 />
    </div>
  );
}

function Container119() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">July 4, 2024</p>
      </div>
      <Container118 />
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.25%_-7.14%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3a3b8600} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-12.49%]" style={{ "--stroke-0": "rgba(170, 45, 35, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4">
              <path d={svgPaths.p3c350700} id="Vector" stroke="var(--stroke-0, #AA2D23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16.01px] items-center p-[16px] relative w-full">
          <Container119 />
          <div className="content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[24px]" data-name="Component 3">
            <Container120 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <HorizontalBorder6 />
      <HorizontalBorder7 />
      <Container121 />
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-[#fffdfa] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[25.333px] relative w-full">
          <Container105 />
          <Container122 />
        </div>
      </div>
    </div>
  );
}

export default function Container123() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorder12 />
      <BackgroundBorderShadow1 />
      <Container99 />
      <BackgroundBorderShadow4 />
    </div>
  );
}