import svgPaths from "./svg-x5xzf9bng2";

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[30px] text-nowrap">
        <p className="leading-[36px] whitespace-pre">Available Shifts</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[12.5%_20.83%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-7.14%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 12">
              <path d={svgPaths.p27fdd980} id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Save Search</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container />
      <div className="bg-[#af4600] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9aa96] text-[14px] w-full">
        <p className="leading-[normal]">Location</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip px-0 py-[6px] relative shrink-0 w-full" data-name="Input">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-center px-[4px] py-0 relative size-full">
          <Input />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f5f0e8] h-[32px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] h-[32px] items-center px-[9.333px] py-[1.333px] relative w-full">
          <div className="relative shrink-0 size-[14px]" data-name="Component 1">
            <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
              <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
                  <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
              <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                  <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
          </div>
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-[240px] relative shrink-0" data-name="Label">
      <BackgroundBorder />
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px opacity-70 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] w-full">
        <p className="leading-[20px]">All Care Hubs</p>
      </div>
    </div>
  );
}

function Combobox() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Combobox">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-0 relative size-full">
          <div className="relative shrink-0 size-[14px]" data-name="Component 1">
            <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
              <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
                  <path d={svgPaths.pf9d5a00} id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[8.33%] left-[37.5%] right-[37.5%] top-3/4" data-name="Vector">
              <div className="absolute inset-[-24.98%_-16.65%]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 4">
                  <path d={svgPaths.p972eb20} id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-3/4 left-[33.33%] right-[66.63%] top-1/4" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-3/4 left-[66.67%] right-[33.29%] top-1/4" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-3/4 left-1/2 right-[49.96%] top-1/4" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[58.33%] left-1/2 right-[49.96%] top-[41.67%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[41.67%_33.29%_58.33%_66.67%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[41.67%_66.63%_58.33%_33.33%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[58.33%_66.63%_41.67%_33.33%]" data-name="Vector">
              <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
                  <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
          </div>
          <Container6 />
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

function BackgroundBorder1() {
  return (
    <div className="bg-[#f5f0e8] h-[32px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col h-[32px] items-start justify-center p-[1.333px] relative w-full">
          <Combobox />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-[192px] relative shrink-0" data-name="Container">
      <BackgroundBorder1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px opacity-70 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] w-full">
        <p className="leading-[20px]">Shift Type</p>
      </div>
    </div>
  );
}

function Combobox1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Combobox">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-0 relative size-full">
          <div className="relative shrink-0 size-[14px]" data-name="Component 1">
            <div className="absolute inset-[8.333%]" data-name="Vector">
              <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                  <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
              <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(185, 170, 150, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
                  <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #B9AA96)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
                </svg>
              </div>
            </div>
          </div>
          <Container8 />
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

function BackgroundBorder2() {
  return (
    <div className="bg-[#f5f0e8] h-[32px] relative rounded-[7px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col h-[32px] items-start justify-center p-[1.333px] relative w-full">
          <Combobox1 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-[192px] relative shrink-0" data-name="Container">
      <BackgroundBorder2 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-6.25%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d={svgPaths.p180afe70} id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
          <div className="absolute inset-[-23.239%]" style={{ "--stroke-0": "rgba(255, 253, 250, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
              <path d={svgPaths.p2f991400} id="Vector" stroke="var(--stroke-0, #FFFDFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Search</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container7 />
      <Container9 />
      <div className="bg-[#af4600] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container10 />
        <Container11 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_8.33%_12.5%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.26%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p336a3380} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Distance: 10 miles</p>
      </div>
    </div>
  );
}

function Container15() {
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

function Container16() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Next 7 days</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-5%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 13">
              <path d="M0.582917 0.582917V12.2496" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[20.83%] left-1/4 right-1/4 top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
              <path d={svgPaths.p20cdefc0} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">£15 - £25/hr</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-[41.67%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
              <path d={svgPaths.p3807bb00} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[53.71%_29.17%_8.33%_29.17%]" data-name="Vector">
          <div className="absolute inset-[-10.97%_-9.99%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
              <path d={svgPaths.p3c993980} id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">My Qualifications</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.58px_-7.14%]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 2">
              <path d="M0.582917 0.582917H8.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[20.83%] left-1/2 right-1/2 top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-0.58px]" style={{ "--stroke-0": "rgba(75, 65, 55, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 10">
              <path d="M0.582917 0.582917V8.74958" id="Vector" stroke="var(--stroke-0, #4B4137)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">More Filters</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container13 />
        <Container14 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container15 />
        <Container16 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container17 />
        <Container18 />
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container19 />
        <Container20 />
      </div>
      <div className="box-border content-stretch flex gap-[4px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute bottom-3/4 left-[33.33%] right-[12.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-7.69%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 2">
              <path d="M0.582917 0.582917H8.16625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/2 left-[33.33%] right-[12.5%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.58px_-7.69%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 2">
              <path d="M0.582917 0.582917H8.16625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[33.33%] right-[12.5%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-7.69%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 2">
              <path d="M0.582917 0.582917H8.16625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[12.5%] right-[87.46%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/2 left-[12.5%] right-[87.46%] top-1/2" data-name="Vector">
          <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[12.5%] right-[87.46%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-0.583px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
              <path d="M0.582917 0.582917H0.58875" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">List</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p2a170300} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[37.5%] right-[62.5%] top-[12.5%]" data-name="Vector">
          <div className="absolute inset-[-6.66%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 10">
              <path d="M0.582917 0.582917V9.33292" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[12.5%] left-[62.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.66%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 10">
              <path d="M0.582917 0.582917V9.33292" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Map</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex gap-[1.99px] items-center overflow-clip p-[2px] relative rounded-[7px] shrink-0" data-name="Group">
      <div className="box-border content-stretch flex gap-[8px] h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 3">
        <Container24 />
        <Container25 />
      </div>
      <div className="box-border content-stretch flex gap-[8px] h-[28px] items-center justify-center pb-[6px] pt-[5.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 3">
        <Container26 />
        <Container27 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-center flex flex-wrap items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Group />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container29 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">48 shifts available</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-center text-nowrap">
        <p className="leading-[16px] whitespace-pre">Sort by: Best Match</p>
      </div>
    </div>
  );
}

function Container33() {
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

function Container34() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <div className="box-border content-stretch flex gap-[3.99px] h-[24px] items-center justify-center pb-[4px] pt-[3.335px] px-[8px] relative rounded-[7px] shrink-0" data-name="Component 2">
        <Container32 />
        <Container33 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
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
      <Container35 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Sunshine Care Home</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1024</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background />
      <Paragraph />
    </div>
  );
}

function Container37() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">95% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container37 />
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pt-[16px] px-[24px] relative w-full">
          <Container36 />
          <BackgroundBorder3 />
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Mon, May 6, 2024</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container38 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">09:00 - 17:00</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container40 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">2.3 miles away</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container42 />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container39 />
      <Container41 />
      <Container43 />
    </div>
  );
}

function Container45() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Registered Nurse</p>
      </div>
      <Container44 />
    </div>
  );
}

function Container46() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£18.50</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[373.8px] top-[-0.67px]" data-name="Container">
      <Container46 />
      <Container47 />
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container45 />
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">MedsTrained</p>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container50 />
    </div>
  );
}

function Container51() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">PMVA</p>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container51 />
    </div>
  );
}

function Container52() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Uniform Required</p>
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container52 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder4 />
      <BackgroundBorder5 />
      <BackgroundBorder6 />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container53 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container55 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container56 />
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container49 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container54 />
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-0 p-[1.333px] right-[1029.33px] rounded-[7px] top-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder />
      <Container58 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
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
      <Container59 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Oakwood Care Hub</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1025</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Paragraph1 />
    </div>
  );
}

function Container61() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">92% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container61 />
    </div>
  );
}

function BackgroundHorizontalBorder1() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pt-[16px] px-[24px] relative w-full">
          <Container60 />
          <BackgroundBorder7 />
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Tue, May 7, 2024</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container62 />
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">14:00 - 22:00</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container64 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">4.1 miles away</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container66 />
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container63 />
      <Container65 />
      <Container67 />
    </div>
  );
}

function Container69() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Care Assistant</p>
      </div>
      <Container68 />
    </div>
  );
}

function Container70() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£16.50</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[373.79px] top-[-0.67px]" data-name="Container">
      <Container70 />
      <Container71 />
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container69 />
      <Container72 />
    </div>
  );
}

function Container74() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Basic Care Training</p>
      </div>
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container74 />
    </div>
  );
}

function Container75() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">DBS Check</p>
      </div>
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder8 />
      <BackgroundBorder9 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container76 />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container78 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container79 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container73 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container77 />
          <Container80 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-[514.67px] p-[1.333px] right-[514.66px] rounded-[7px] top-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder1 />
      <Container81 />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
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
      <Container82 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Riverside Medical Center</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1026</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background2 />
      <Paragraph2 />
    </div>
  );
}

function Container84() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">88% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="bg-[#fff5cd] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#fff5cd] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(120, 80, 18, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #785012)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container84 />
    </div>
  );
}

function BackgroundHorizontalBorder2() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pt-[16px] px-[24px] relative w-full">
          <Container83 />
          <BackgroundBorder10 />
        </div>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Wed, May 8, 2024</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container85 />
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">07:00 - 15:00</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container87 />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">5.8 miles away</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container89 />
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container86 />
      <Container88 />
      <Container90 />
    </div>
  );
}

function Container92() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Healthcare Assistant</p>
      </div>
      <Container91 />
    </div>
  );
}

function Container93() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£17.00</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[373.79px] top-[-0.67px]" data-name="Container">
      <Container93 />
      <Container94 />
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container92 />
      <Container95 />
    </div>
  );
}

function Container97() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Care Certificate</p>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container97 />
    </div>
  );
}

function Container98() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Manual Handling</p>
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container98 />
    </div>
  );
}

function Container99() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder11 />
      <BackgroundBorder12 />
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container99 />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container101 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container102 />
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container96 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container100 />
          <Container103 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-[1029.33px] p-[1.333px] right-0 rounded-[7px] top-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder2 />
      <Container104 />
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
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
      <Container105 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Greenfield Hospital</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1027</p>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background3 />
      <Paragraph3 />
    </div>
  );
}

function Container107() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">90% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder13() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container107 />
    </div>
  );
}

function BackgroundHorizontalBorder3() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pl-[24px] pr-[23.99px] pt-[16px] relative w-full">
          <Container106 />
          <BackgroundBorder13 />
        </div>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Thu, May 9, 2024</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container108 />
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">23:00 - 07:00</p>
      </div>
    </div>
  );
}

function Container111() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container110 />
    </div>
  );
}

function Container112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">3.2 miles away</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container112 />
    </div>
  );
}

function Container114() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container109 />
      <Container111 />
      <Container113 />
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Registered Nurse</p>
      </div>
      <Container114 />
    </div>
  );
}

function Container116() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£22.00</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[371.59px] top-[-0.67px]" data-name="Container">
      <Container116 />
      <Container117 />
    </div>
  );
}

function Container119() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container115 />
      <Container118 />
    </div>
  );
}

function Container120() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">NMC Registration</p>
      </div>
    </div>
  );
}

function BackgroundBorder14() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container120 />
    </div>
  );
}

function Container121() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Night Shift Exp</p>
      </div>
    </div>
  );
}

function BackgroundBorder15() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container121 />
    </div>
  );
}

function Container122() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">ICU Training</p>
      </div>
    </div>
  );
}

function BackgroundBorder16() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container122 />
    </div>
  );
}

function Container123() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder14 />
      <BackgroundBorder15 />
      <BackgroundBorder16 />
    </div>
  );
}

function Container124() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container123 />
    </div>
  );
}

function Container125() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container125 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container126 />
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container119 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container124 />
          <Container127 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-0 p-[1.333px] right-[1029.33px] rounded-[7px] top-[389px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder3 />
      <Container128 />
    </div>
  );
}

function Container129() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container129 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Lanesborough Care Hub</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1028</p>
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background4 />
      <Paragraph4 />
    </div>
  );
}

function Container131() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#785012] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">85% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder17() {
  return (
    <div className="bg-[#fff5cd] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#fff5cd] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(120, 80, 18, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #785012)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container131 />
    </div>
  );
}

function BackgroundHorizontalBorder4() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pt-[16px] px-[24px] relative w-full">
          <Container130 />
          <BackgroundBorder17 />
        </div>
      </div>
    </div>
  );
}

function Container132() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Fri, May 10, 2024</p>
      </div>
    </div>
  );
}

function Container133() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container132 />
    </div>
  );
}

function Container134() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">08:00 - 20:00</p>
      </div>
    </div>
  );
}

function Container135() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container134 />
    </div>
  );
}

function Container136() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">6.5 miles away</p>
      </div>
    </div>
  );
}

function Container137() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container136 />
    </div>
  );
}

function Container138() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container133 />
      <Container135 />
      <Container137 />
    </div>
  );
}

function Container139() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Senior Care Worker</p>
      </div>
      <Container138 />
    </div>
  );
}

function Container140() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container141() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£19.50</p>
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[373.79px] top-[-0.67px]" data-name="Container">
      <Container140 />
      <Container141 />
    </div>
  );
}

function Container143() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container139 />
      <Container142 />
    </div>
  );
}

function Container144() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Level 3 Diploma</p>
      </div>
    </div>
  );
}

function BackgroundBorder18() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container144 />
    </div>
  );
}

function Container145() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Dementia Care</p>
      </div>
    </div>
  );
}

function BackgroundBorder19() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container145 />
    </div>
  );
}

function Container146() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder18 />
      <BackgroundBorder19 />
    </div>
  );
}

function Container147() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container146 />
    </div>
  );
}

function Container148() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container149() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container150() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container148 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container149 />
      </div>
    </div>
  );
}

function Container151() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container143 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container147 />
          <Container150 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-[514.67px] p-[1.333px] right-[514.66px] rounded-[7px] top-[389px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder4 />
      <Container151 />
    </div>
  );
}

function Container152() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p1de22400} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-5.55%_-12.49%]" style={{ "--stroke-0": "rgba(100, 40, 10, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
              <path d={svgPaths.pc846700} id="Vector" stroke="var(--stroke-0, #64280A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#ffe6d2] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Background">
      <Container152 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#23201c] text-[16px]">
        <p className="leading-[20px] text-nowrap whitespace-pre">Westside Community Care</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#8c7d69] text-[12px]">
        <p className="leading-[16px] text-nowrap whitespace-pre">SH-1029</p>
      </div>
    </div>
  );
}

function Container153() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background5 />
      <Paragraph5 />
    </div>
  );
}

function Container154() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#16281c] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">93% Match</p>
      </div>
    </div>
  );
}

function BackgroundBorder20() {
  return (
    <div className="bg-[#e4f0e6] box-border content-stretch flex gap-[4px] h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e4f0e6] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 size-[12px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5%_-5.56%]" style={{ "--stroke-0": "rgba(22, 40, 28, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
              <path d={svgPaths.p3172bf00} id="Vector" stroke="var(--stroke-0, #16281C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999969" />
            </svg>
          </div>
        </div>
      </div>
      <Container154 />
    </div>
  );
}

function BackgroundHorizontalBorder5() {
  return (
    <div className="bg-[#fcf8f2] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#ebe4d7] border-[0px_0px_1.332px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[17.333px] pt-[16px] px-[24px] relative w-full">
          <Container153 />
          <BackgroundBorder20 />
        </div>
      </div>
    </div>
  );
}

function Container155() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Sat, May 11, 2024</p>
      </div>
    </div>
  );
}

function Container156() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1739a240} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-24.98%_-0.58px]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
              <path d="M0.582917 0.582917V2.91625" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-5.55%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 2">
              <path d="M0.582917 0.582917H11.0829" id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container155 />
    </div>
  );
}

function Container157() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">10:00 - 18:00</p>
      </div>
    </div>
  );
}

function Container158() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.333%]" data-name="Vector">
          <div className="absolute inset-[-4.996%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p1ce61800} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-12.49%_-24.99%_-12.49%_-24.98%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
              <path d={svgPaths.p34ab55c0} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container157 />
    </div>
  );
}

function Container159() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">1.9 miles away</p>
      </div>
    </div>
  );
}

function Container160() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[14px]" data-name="Component 1">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5%_-6.25%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
              <path d={svgPaths.p32dc6700} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.655%]" style={{ "--stroke-0": "rgba(140, 125, 105, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
              <path d={svgPaths.p1fbace00} id="Vector" stroke="var(--stroke-0, #8C7D69)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16583" />
            </svg>
          </div>
        </div>
      </div>
      <Container159 />
    </div>
  );
}

function Container161() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Container156 />
      <Container158 />
      <Container160 />
    </div>
  );
}

function Container162() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 top-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#23201c] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Support Worker</p>
      </div>
      <Container161 />
    </div>
  );
}

function Container163() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Hourly Rate</p>
      </div>
    </div>
  );
}

function Container164() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.675px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#af4600] text-[20px] text-nowrap">
        <p className="leading-[24px] whitespace-pre">£15.50</p>
      </div>
    </div>
  );
}

function Container165() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.325px] items-end left-[373.79px] top-[-0.67px]" data-name="Container">
      <Container163 />
      <Container164 />
    </div>
  );
}

function Container166() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container162 />
      <Container165 />
    </div>
  );
}

function Container167() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Basic Training</p>
      </div>
    </div>
  );
}

function BackgroundBorder21() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container167 />
    </div>
  );
}

function Container168() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[0.665px] pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Flexible Hours</p>
      </div>
    </div>
  );
}

function BackgroundBorder22() {
  return (
    <div className="bg-[#f5f0e8] box-border content-stretch flex h-[24px] items-center pb-[4px] pt-[3.335px] px-[9.333px] relative rounded-[7px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f5f0e8] border-solid inset-0 pointer-events-none rounded-[7px]" />
      <Container168 />
    </div>
  );
}

function Container169() {
  return (
    <div className="content-center flex flex-wrap gap-[7.99px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorder21 />
      <BackgroundBorder22 />
    </div>
  );
}

function Container170() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8c7d69] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Requirements</p>
      </div>
      <Container169 />
    </div>
  );
}

function Container171() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffdfa] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Book Shift</p>
      </div>
    </div>
  );
}

function Container172() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Details</p>
      </div>
    </div>
  );
}

function Container173() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="basis-0 bg-[#af4600] grow h-[32px] min-h-px min-w-px relative rounded-[7px] shrink-0" data-name="Component 4">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border content-stretch flex h-[32px] items-center justify-center px-[12px] py-0 relative w-full">
            <Container171 />
          </div>
        </div>
      </div>
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container172 />
      </div>
    </div>
  );
}

function Container174() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[16px] relative w-full">
          <Container166 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container170 />
          <Container173 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="absolute bg-[#fffdfa] box-border content-stretch flex flex-col gap-[16.01px] items-start left-[1029.33px] p-[1.333px] right-0 rounded-[7px] top-[389px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[0px_1px_2px_0px_rgba(44,42,40,0.04)]" />
      <BackgroundHorizontalBorder5 />
      <Container174 />
    </div>
  );
}

function Container175() {
  return (
    <div className="h-[754px] relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
      <BackgroundBorderShadow5 />
    </div>
  );
}

function Container176() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b4137] text-[14px] text-center text-nowrap">
        <p className="leading-[20px] whitespace-pre">Load More Shifts</p>
      </div>
    </div>
  );
}

function Container177() {
  return (
    <div className="box-border content-stretch flex items-center justify-center pb-0 pt-[24px] px-0 relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#fffdfa] box-border content-stretch flex h-[32px] items-center justify-center px-[13.333px] py-[1.333px] relative rounded-[7px] shrink-0" data-name="Component 4">
        <div aria-hidden="true" className="absolute border border-[#ebe4d7] border-solid inset-0 pointer-events-none rounded-[7px]" />
        <Container176 />
      </div>
    </div>
  );
}

export default function Component2560WDefault() {
  return (
    <div className="relative size-full" data-name="2560w default" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 253, 250) 0%, rgb(255, 253, 250) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] items-start px-[520px] py-[32px] relative size-full">
          <Container30 />
          <div className="bg-[#ebe4d7] h-px shrink-0 w-full" data-name="Horizontal Divider" />
          <Container34 />
          <Container175 />
          <Container177 />
        </div>
      </div>
    </div>
  );
}