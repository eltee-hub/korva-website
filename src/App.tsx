const assetPathPrefix = "/assets";
const imgGeminiGeneratedImageWndo32Wndo32Wndo1 = `${assetPathPrefix}/aad63.png`;
const imgGeminiGeneratedImageYvxc1Yyvxc1Yyvxc1 = `${assetPathPrefix}/60de4.png`;
const imgImage16 = `${assetPathPrefix}/cd8f1.png`;
const imgGroup = `${assetPathPrefix}/05ed1.svg`;
const imgContainer = `${assetPathPrefix}/322ff.svg`;
const imgContainer1 = `${assetPathPrefix}/b4057.svg`;
const imgContainer2 = `${assetPathPrefix}/2a375.svg`;
const imgContainer3 = `${assetPathPrefix}/e5cb8.svg`;
const imgContainer4 = `${assetPathPrefix}/741e3.svg`;
const imgContainer5 = `${assetPathPrefix}/8c3e2.svg`;
const imgContainer6 = `${assetPathPrefix}/4fa1c.svg`;
const imgContainer7 = `${assetPathPrefix}/9c6b0.svg`;
const imgContainer8 = `${assetPathPrefix}/b49f9.svg`;
const imgBackground = `${assetPathPrefix}/b3769.svg`;
const imgContainer9 = `${assetPathPrefix}/e0fc5.svg`;
const imgContainer10 = `${assetPathPrefix}/d9612.svg`;
const imgContainer11 = `${assetPathPrefix}/d0d64.svg`;
const imgSvg = `${assetPathPrefix}/ae61d.svg`;
import { useState, type ReactNode } from 'react';

function Artwork({ width, className = '', children }: { width: number; className?: string; children: ReactNode }) {
  return <div className={`artwork min-w-0 ${className}`} style={{ maxWidth: width }}>
    <div style={{ width, zoom: `min(1, calc(100cqw / ${width}px))` }}>{children}</div>
  </div>;
}

function DesignImage({ src, className }: { src: string; className: string }) {
  const [failed, setFailed] = useState(false);
  const alt = src === imgGeminiGeneratedImageYvxc1Yyvxc1Yyvxc1 ? 'Personal finance in Lagos'
    : src === imgImage16 ? 'An independent business in Lagos' : '';
  return failed ? <span className={`${className} grid place-items-center bg-[#2b3a67] text-sm text-white`} role="img" aria-label="Artwork unavailable">{src.endsWith('.png') ? 'Artwork unavailable' : '•'}</span>
    : <img alt={alt} className={className} src={src} onError={() => setFailed(true)} />;
}

function PreviewButton({ topic, children, ...props }: { topic: string; children: ReactNode; className?: string; 'data-node-id'?: string; 'data-name'?: string }) {
  return <button type="button" {...props} onClick={() => {
    const dialog = document.querySelector<HTMLDialogElement>('#preview-dialog');
    if (!dialog) return;
    dialog.querySelector('h2')!.textContent = topic;
    dialog.showModal();
  }}>{children}</button>;
}

function Header() {
  return (
    <header className="bg-[#0b1220] border-[#404757] border-b border-solid content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-node-id="1120:25" data-name="Header - 1. STICKY NAV">
      <div className="min-h-[80px] max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:26" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] px-[80px] relative size-full">
          <a href="#home" className="site-action content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1120:27" data-name="Link - KORVA Home">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="1124:743" data-name="KORVA_submark_volt 3">
              <div className="absolute inset-[23%_27.63%_23%_27.62%]" data-node-id="1124:744" data-name="Group">
                <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:30" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.6px] whitespace-nowrap" data-node-id="1120:31">
                <p className="leading-[30px]">KORVA</p>
              </div>
            </div>
          </a>
          <nav id="primary-nav" aria-label="Primary" className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="1120:32" data-name="Nav - Primary">
            <a href="#personal" className="site-action content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:33" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[15px] whitespace-nowrap" data-node-id="1120:34">
                <p className="leading-[20px]">Personal</p>
              </div>
            </a>
            <a href="#business" className="site-action content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:35" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[15px] whitespace-nowrap" data-node-id="1120:36">
                <p className="leading-[20px]">Business</p>
              </div>
            </a>
            <a href="#features" className="site-action content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:37" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[15px] whitespace-nowrap" data-node-id="1120:38">
                <p className="leading-[20px]">Features</p>
              </div>
            </a>
            <a href="#about" className="site-action content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:39" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[15px] whitespace-nowrap" data-node-id="1120:40">
                <p className="leading-[20px]">About</p>
              </div>
            </a>
          </nav>
          <div className="nav-actions content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="1120:41" data-name="Right Actions">
            <PreviewButton topic="Log in" className="site-action content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:42" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:43">
                <p className="leading-[20px]">Log in</p>
              </div>
            </PreviewButton>
            <a href="#getting-started" className="site-action bg-[#c8f135] content-stretch flex items-center justify-center px-[24px] py-[10px] relative rounded-[9999px] shrink-0" data-node-id="1120:44" data-name="Button - COMPONENT: button-primary-compact">
              <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="1120:45" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] text-center whitespace-nowrap" data-node-id="1120:46">
                  <p className="leading-[20px]">Get started</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
      <MobileMenu />
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="bg-[#0b1220] content-stretch flex flex-col items-start pb-[112px] pt-[80px] relative shrink-0 w-full" data-node-id="1120:48" data-name="Section - 2. HERO (Midnight Ink)">
      <div className="gap-x-[40px] gap-y-[40px] grid grid-cols-[repeat(12,minmax(0,1fr))] max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:49" data-name="Container">
        <div className="col-[1/span_6] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:50" data-name="Left Copy">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="1120:51">
            <p className="leading-[16px]">FINANCE, MOVING FORWARD.</p>
          </div>
          <h1 className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:52" data-name="Heading 1">
            <span className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:53" data-name="Container">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[92px] text-white tracking-[-2.5px] whitespace-nowrap" data-node-id="1120:54">
                <span className="leading-[96px]">Your money.</span>
              </span>
            </span>
            <span className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:55" data-name="Container">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#c8f135] text-[92px] tracking-[-2.5px] whitespace-nowrap" data-node-id="1120:56">
                <span className="leading-[96px] mb-0">Moving</span>
                <span className="leading-[96px]">forward.</span>
              </span>
            </span>
          </h1>
          <div className="content-stretch flex flex-col items-start max-w-[520px] pr-[17.34px] relative shrink-0" data-node-id="1120:57" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] whitespace-nowrap" data-node-id="1120:58">
              <p className="leading-[28px] mb-0">Take control of your money, understand your spending and</p>
              <p className="leading-[28px]">build better financial habits, all in one place.</p>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[16px] items-center pt-[8px] relative shrink-0" data-node-id="1120:59" data-name="Container">
            <a href="#getting-started" className="site-action bg-[#c8f135] content-stretch flex items-center justify-center px-[32px] py-[16px] relative rounded-[9999px] shrink-0" data-node-id="1120:60" data-name="Button - COMPONENT: button-primary">
              <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="1120:61" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] text-center whitespace-nowrap" data-node-id="1120:62">
                  <p className="leading-[20px]">Get started</p>
                </div>
              </div>
            </a>
            <a href="#features" className="site-action border border-[#404757] border-solid content-stretch flex items-center justify-center px-[33px] py-[17px] relative rounded-[9999px] shrink-0" data-node-id="1120:63" data-name="Button - COMPONENT: button-secondary">
              <div className="relative shrink-0" data-node-id="1120:64" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="1120:65">
                    <p className="leading-[20px]">Explore KORVA</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
        <Artwork width={620} className="w-full col-[7/span_6] justify-self-stretch row-1 self-center"><div className="w-full content-stretch flex h-[600px] items-center justify-center min-h-[600px] pl-[118px] pr-[182px] relative shrink-0" data-node-id="1120:66" data-name="Right Visual: Portrait Photo + Phone Mockup + Floating Cards">
          <div className="absolute bg-[#151b2a] border border-[#404757] border-solid content-stretch flex flex-col h-[480px] items-start justify-center overflow-clip p-px right-0 rounded-[24px] top-[16px] w-[360px]" data-node-id="1120:67" data-name="Portrait Photo Behind Phone">
            <div className="flex-[1_0_0] min-h-px opacity-80 relative rounded-[20px] w-full" data-node-id="1120:68" data-name="Young Nigerian professional in Lagos">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
                <div className="absolute h-[478px] left-0 rounded-[20px] top-0 w-[358px]" data-node-id="1128:747" data-name="Gemini_Generated_Image_wndo32wndo32wndo 1">
                  <DesignImage className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgGeminiGeneratedImageWndo32Wndo32Wndo1} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#151b2a] border-2 border-[#404757] border-solid content-stretch flex flex-col gap-[16px] items-start p-[22px] relative rounded-[32px] shrink-0 w-[320px]" data-node-id="1120:70" data-name="Phone Mockup">
            <div className="-translate-x-1/2 absolute bg-[rgba(255,255,255,0)] bottom-[-2px] left-1/2 rounded-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] top-[-2px] w-[320px]" data-node-id="1120:71" data-name="Phone Mockup:shadow" />
            <div className="relative shrink-0 w-full" data-node-id="1120:72" data-name="Phone Status Bar">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:73" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:74">
                    <p className="leading-[18px]">9:41</p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="1120:75" data-name="Container">
                  <div className="bg-[#c8f135] relative rounded-[9999px] shrink-0 size-[6px]" data-node-id="1120:76" data-name="Background" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:77" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="1120:78">
                      <p className="leading-[16px]">KORVA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0b1220] border border-[#404757] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:79" data-name="Balance Block">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[17px] pt-[21px] px-[17px] relative size-full">
                <div className="relative shrink-0 w-full" data-node-id="1120:80" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:81">
                      <p className="leading-[18px]">Total balance</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="1120:82" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[32px] text-white tracking-[-0.6px] w-full" data-node-id="1120:83">
                      <p className="leading-[38px]">₦235,000.00</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="1120:84" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center pt-[12px] relative size-full">
                    <div className="bg-[#c8f135] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0" data-node-id="1120:85" data-name="Background">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[13px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="1120:86">
                        <p className="leading-[18px]">Send</p>
                      </div>
                    </div>
                    <div className="bg-[#2a3040] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0" data-node-id="1120:87" data-name="Background">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-center text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:88">
                        <p className="leading-[18px]">Add money</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#2b3a67] h-[98px] relative rounded-[16px] shrink-0 w-full" data-node-id="1120:89" data-name="Savings Goal Card">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                <div className="absolute content-stretch flex items-center justify-between left-[16px] right-[16px] top-[16px]" data-node-id="1120:90" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:91" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:92">
                      <p className="leading-[18px]">Laptop fund</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:93" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:94">
                      <p className="leading-[18px]">60%</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#0b1220] h-[8px] left-[16px] overflow-clip right-[16px] rounded-[9999px] top-[42px]" data-node-id="1120:95" data-name="Background">
                  <div className="absolute bg-[#c8f135] inset-[0_40%_0_0] rounded-[9999px]" data-node-id="1120:96" data-name="Background" />
                </div>
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] left-[16px] not-italic text-[#dbe1ff] text-[14px] top-[70.5px] whitespace-nowrap" data-node-id="1120:97">
                  <p className="leading-[20px]">₦180,000 of ₦300,000</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="1120:98" data-name="Recent Transactions">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:99" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:100">
                    <p className="leading-[18px]">Recent activity</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1120:101" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:102" data-name="Container">
                    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="1120:103" data-name="Container">
                      <div className="bg-[#2a3040] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-node-id="1120:104" data-name="Background">
                        <div className="relative shrink-0 size-[16px]" data-node-id="1120:105" data-name="Container">
                          <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:107" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:108" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:109">
                            <p className="leading-[18px]">Salary</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:110" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:111">
                            <p className="leading-[20px]">Monthly credit</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:112" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:113">
                        <p className="leading-[18px]">+₦320,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:114" data-name="Container">
                    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="1120:115" data-name="Container">
                      <div className="bg-[#2a3040] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-node-id="1120:116" data-name="Background">
                        <div className="relative shrink-0 size-[16px]" data-node-id="1120:117" data-name="Container">
                          <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer1} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:119" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:120" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:121">
                            <p className="leading-[18px]">Chioma Eze</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:122" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:123">
                            <p className="leading-[20px]">Transfer</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:124" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:125">
                        <p className="leading-[18px]">+₦45,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:126" data-name="Container">
                    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="1120:127" data-name="Container">
                      <div className="bg-[#2a3040] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-node-id="1120:128" data-name="Background">
                        <div className="relative shrink-0 size-[16px]" data-node-id="1120:129" data-name="Container">
                          <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer2} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:131" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:132" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:133">
                            <p className="leading-[18px]">Transport</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:134" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:135">
                            <p className="leading-[20px]">Lagos commute</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:136" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:137">
                        <p className="leading-[18px]">-₦3,500</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#0b1220] border border-[#404757] border-solid content-stretch flex gap-[12px] items-center left-[8px] px-[17px] py-[13px] rounded-[16px] top-[80px]" data-node-id="1120:138" data-name="Floating Card 1: Payment Received">
            <div className="absolute bg-[rgba(255,255,255,0)] inset-[-1px] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-node-id="1120:139" data-name="Floating Card 1: Payment Received:shadow" />
            <div className="bg-[#c8f135] relative rounded-[9999px] shrink-0 size-[10px]" data-node-id="1120:140" data-name="Background" />
            <div className="relative shrink-0" data-node-id="1120:141" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:142" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:143">
                    <p className="leading-[18px]">Payment received</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:144" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:145">
                    <p className="leading-[26px]">₦45,000.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#0b1220] border border-[#c8f135] border-solid bottom-[56px] content-stretch flex gap-[12px] items-center px-[17px] py-[13px] right-0 rounded-[16px]" data-node-id="1120:146" data-name="Floating Card 2: Laptop Fund">
            <div className="absolute bg-[rgba(255,255,255,0)] inset-[-1px] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-node-id="1120:147" data-name="Floating Card 2: Laptop Fund:shadow" />
            <div className="relative shrink-0" data-node-id="1120:148" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:149" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:150">
                    <p className="leading-[18px]">Laptop fund</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:151" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#c8f135] text-[20px] tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:152">
                    <p className="leading-[26px]">60%</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 size-[20px]" data-node-id="1120:153" data-name="Container">
              <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer3} />
            </div>
          </div>
        </div></Artwork>
      </div>
    </section>
  );
}

function ValueStrip() {
  return (
    <section className="bg-[#f4f6f8] border-[#dce2f3] border-b border-solid content-stretch flex flex-col items-start pb-[81px] pt-[80px] relative shrink-0 w-full" data-node-id="1120:155" data-name="Section - 3. VALUE STRIP (Cloud)">
      <div className="max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:156" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[56px] items-start max-w-[inherit] px-[80px] relative size-full">
          <h2 className="content-stretch flex flex-col items-start max-w-[780px] relative shrink-0 w-full" data-node-id="1120:157" data-name="Heading 2">
            <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[48px] tracking-[-1.2px] whitespace-nowrap" data-node-id="1120:158">
              <span className="leading-[54px] mb-0">Money management,</span>
              <span className="leading-[54px]">without the confusion.</span>
            </span>
          </h2>
          <div className="border-[#dce2f3] border-solid border-t content-stretch flex gap-[32px] items-start justify-center pt-[33px] relative shrink-0 w-full" data-node-id="1120:159" data-name="HorizontalBorder">
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:160" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="1120:161" data-name="Container">
                  <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer4} />
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:163" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[16px] w-full" data-node-id="1120:164">
                    <span className="leading-[24px]">Simple everyday payments</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:165" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:166">
                    <p className="leading-[24px] mb-0">Send and receive naira in seconds</p>
                    <p className="leading-[24px]">with clear receipts.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:167" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="1120:168" data-name="Container">
                  <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:170" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[16px] w-full" data-node-id="1120:171">
                    <span className="leading-[24px]">Smarter saving habits</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:172" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:173">
                    <p className="leading-[24px] mb-0">Dedicated goals that keep your targets</p>
                    <p className="leading-[24px]">separate from spending.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:174" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="1120:175" data-name="Container">
                  <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:177" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[16px] w-full" data-node-id="1120:178">
                    <span className="leading-[24px]">Clear spending insights</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:179" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:180">
                    <p className="leading-[24px] mb-0">Automatic categories for food, bills,</p>
                    <p className="leading-[24px]">transport, and shopping.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:181" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="1120:182" data-name="Container">
                  <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer7} />
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:184" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[16px] w-full" data-node-id="1120:185">
                    <span className="leading-[24px]">Tools for growing businesses</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:186" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:187">
                    <p className="leading-[24px] mb-0">Track revenue and expenses side by</p>
                    <p className="leading-[24px]">side without spreadsheets.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  return (
    <section id="features" className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:188" data-name="Section - 4. PRODUCT SHOWCASE">
      <div className="bg-[#f4f6f8] content-stretch flex flex-col items-start pb-[56px] pt-[80px] relative shrink-0 w-full" data-node-id="1120:189" data-name="Showcase Header (Cloud)">
        <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:190" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:191" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:192">
              <p className="leading-[16px]">THE KORVA EXPERIENCE</p>
            </div>
          </div>
          <h2 className="content-stretch flex flex-col items-start max-w-[760px] relative shrink-0 w-full" data-node-id="1120:193" data-name="Heading 2">
            <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[56px] tracking-[-1.5px] whitespace-nowrap" data-node-id="1120:194">
              <span className="leading-[62px] mb-0">Everything your money</span>
              <span className="leading-[62px]">needs. In one place.</span>
            </span>
          </h2>
        </div>
      </div>
      <section id="payments" className="bg-[#0b1220] content-stretch flex flex-col items-start py-[80px] relative shrink-0 w-full" data-node-id="1120:195" data-name="Block 1: Digital Payments (Midnight Ink — Text Left, Transfer Confirmation UI Right)">
        <div className="gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(12,minmax(0,1fr))] max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:196" data-name="Container">
          <div className="col-[1/span_5] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:197" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:198" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:199">
                <p className="leading-[16px]">DIGITAL PAYMENTS</p>
              </div>
            </div>
            <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:200" data-name="Heading 3">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[48px] text-white tracking-[-1.2px] w-full" data-node-id="1120:201">
                <span className="leading-[54px] mb-0">Move money</span>
                <span className="leading-[54px]">without the friction.</span>
              </span>
            </h3>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:202" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] w-full" data-node-id="1120:203">
                <p className="leading-[28px] mb-0">Send to any Nigerian bank account or KORVA tag in one</p>
                <p className="leading-[28px] mb-0">tap. Instant confirmation, transparent fees, and clean</p>
                <p className="leading-[28px]">records every time.</p>
              </div>
            </div>
          </div>
          <Artwork width={560} className="w-full col-[6/span_7] justify-self-stretch row-1 self-center justify-self-end"><div className="content-stretch flex h-[403px] items-start justify-end relative shrink-0" data-node-id="1120:204" data-name="Container">
            <div className="bg-[#151b2a] border border-[#404757] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start max-w-[560px] min-w-px p-[33px] relative rounded-[24px]" data-node-id="1120:205" data-name="Background+Border">
              <div className="border-[#404757] border-b border-solid relative shrink-0 w-full" data-node-id="1120:206" data-name="HorizontalBorder">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[25px] relative size-full">
                  <div className="relative shrink-0" data-node-id="1120:207" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
                      <div className="bg-[#c8f135] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-node-id="1120:208" data-name="Background">
                        <div className="relative shrink-0 size-[20px]" data-node-id="1120:209" data-name="Container">
                          <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:211" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:212" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:213">
                            <p className="leading-[26px]">Transfer sent</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:214" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:215">
                            <p className="leading-[20px]">Instant NIP settlement</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#2a3040] relative rounded-[9999px] shrink-0" data-node-id="1120:216" data-name="Background">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[4px] relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:217">
                        <p className="leading-[18px]">Completed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="1120:218" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:219" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:220">
                      <p className="leading-[18px]">Amount sent</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:221" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#c8f135] text-[48px] tracking-[-1.2px] w-full" data-node-id="1120:222">
                      <p className="leading-[54px]">₦45,000.00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#0b1220] border border-[#404757] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:223" data-name="Background+Border">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[__42px_42px] p-[21px] relative size-full">
                  <div className="col-1 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="1120:224" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:225" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:226">
                          <p className="leading-[18px]">Recipient</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:227" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white w-full" data-node-id="1120:228">
                          <p className="leading-[20px]">Chioma Eze</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="1120:229" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:230" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:231">
                          <p className="leading-[18px]">Reference</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:232" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white w-full" data-node-id="1120:233">
                          <p className="leading-[20px]">KRV-904281</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="1120:234" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:235" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:236">
                          <p className="leading-[18px]">From</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:237" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white w-full" data-node-id="1120:238">
                          <p className="leading-[20px]">Balance (₦235,000.00)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="1120:239" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:240" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:241">
                          <p className="leading-[18px]">Fee</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:242" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[15px] w-full" data-node-id="1120:243">
                          <p className="leading-[20px]">₦0.00</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div></Artwork>
        </div>
      </section>
      <section id="savings" className="bg-[#f4f6f8] border-[#dce2f3] border-b border-solid content-stretch flex flex-col items-start pb-[81px] pt-[80px] relative shrink-0 w-full" data-node-id="1120:244" data-name="Block 2: Smart Savings (Cloud — Goal Progress UI Left, Text Right)">
        <div className="max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:245" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(12,minmax(0,1fr))] max-w-[inherit] px-[80px] relative size-full">
            <div className="col-[1/span_7] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:246" data-name="Container">
              <Artwork width={560} className="w-full "><div className="bg-white border border-[#dce2f3] border-solid content-stretch flex flex-col gap-[24px] items-start max-w-[560px] p-[33px] relative rounded-[24px] shrink-0 w-[560px]" data-node-id="1120:247" data-name="Background+Border">
                <div className="relative shrink-0 w-full" data-node-id="1120:248" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="1120:249" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:250" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="1120:251">
                          <p className="leading-[16px]">SAVINGS GOAL</p>
                        </div>
                      </div>
                      <h4 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:252" data-name="Heading 4">
                        <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[32px] tracking-[-0.6px] whitespace-nowrap" data-node-id="1120:253">
                          <span className="leading-[38px]">Laptop fund</span>
                        </span>
                      </h4>
                    </div>
                    <div className="bg-[#2b3a67] content-stretch flex flex-col items-start px-[16px] py-[6px] relative rounded-[9999px] shrink-0" data-node-id="1120:254" data-name="Background">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:255">
                        <p className="leading-[18px]">60% reached</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="1120:256" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
                    <div className="[word-break:break-word] h-[31px] leading-[0] relative shrink-0 w-full whitespace-nowrap" data-node-id="1120:257" data-name="Paragraph">
                      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center left-0 text-[#0b1220] text-[24px] top-[15px] tracking-[-0.4px]" data-node-id="1120:258">
                        <p className="leading-[30px]">₦180,000</p>
                      </div>
                      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular'] font-normal justify-center left-[346.59px] not-italic text-[#404754] text-[16px] top-[19px]" data-node-id="1120:259">
                        <p className="leading-[24px]">of ₦300,000 target</p>
                      </div>
                    </div>
                    <div className="bg-[#f4f6f8] border border-[#dce2f3] border-solid h-[12px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:260" data-name="Background+Border">
                      <div className="absolute bg-[#2b3a67] inset-[0_calc(40.04%-0.2px)_0_calc(0.2%-1px)] rounded-[9999px]" data-node-id="1120:261" data-name="Background" />
                    </div>
                  </div>
                </div>
                <div className="border-[#dce2f3] border-solid border-t relative shrink-0 w-full" data-node-id="1120:262" data-name="HorizontalBorder">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start justify-center pt-[25px] relative size-full">
                    <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:263" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:264" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:265">
                            <p className="leading-[18px]">Auto-save</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:266" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] w-full" data-node-id="1120:267">
                            <p className="leading-[20px]">₦15,000 / wk</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:268" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:269" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:270">
                            <p className="leading-[18px]">Remaining</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:271" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] w-full" data-node-id="1120:272">
                            <p className="leading-[20px]">₦120,000</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:273" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:274" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:275">
                            <p className="leading-[18px]">Pace</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:276" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[15px] w-full" data-node-id="1120:277">
                            <p className="leading-[20px]">On track</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div></Artwork>
            </div>
            <div className="col-[8/span_5] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:278" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:279" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:280">
                  <p className="leading-[16px]">SMART SAVINGS</p>
                </div>
              </div>
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:281" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[48px] tracking-[-1.2px] w-full" data-node-id="1120:282">
                  <span className="leading-[54px] mb-0">Give your goals</span>
                  <span className="leading-[54px]">a place to grow.</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:283" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[18px] w-full" data-node-id="1120:284">
                  <p className="leading-[28px] mb-0">Create dedicated pockets for rent, a new laptop, or your</p>
                  <p className="leading-[28px] mb-0">emergency buffer. Automate weekly top-ups and watch</p>
                  <p className="leading-[28px]">your progress clearly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="insights" className="bg-[#0b1220] content-stretch flex flex-col items-start py-[80px] relative shrink-0 w-full" data-node-id="1120:285" data-name="Block 3: Spending Insights (Midnight Ink — Editorial Top + Wide Category Breakdown & Chart)">
        <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:286" data-name="Container">
          <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] relative shrink-0 w-full" data-node-id="1120:287" data-name="Container">
            <div className="col-[1/span_7] content-stretch flex flex-col gap-[12px] items-start justify-self-stretch relative row-1 self-end shrink-0" data-node-id="1120:288" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:289" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:290">
                  <p className="leading-[16px]">SPENDING INSIGHTS</p>
                </div>
              </div>
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:291" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[48px] text-white tracking-[-1.2px] w-full" data-node-id="1120:292">
                  <span className="leading-[54px]">Know where your money goes.</span>
                </span>
              </h3>
            </div>
            <div className="col-[8/span_5] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-end shrink-0" data-node-id="1120:293" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] whitespace-nowrap" data-node-id="1120:294">
                <p className="leading-[28px] mb-0">Every naira is sorted automatically,so you see what</p>
                <p className="leading-[28px] mb-0">goes to food, bills, transport, and shopping before the</p>
                <p className="leading-[28px]">month ends.</p>
              </div>
            </div>
          </div>
          <Artwork width={1280} className="w-full "><div className="bg-[#151b2a] border border-[#404757] border-solid gap-x-[40px] gap-y-[40px] grid grid-cols-[repeat(12,minmax(0,1fr))] p-[33px] relative rounded-[24px] shrink-0 w-full" data-node-id="1120:295" data-name="Background+Border">
            <div className="col-[1/span_6] justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:296" data-name="Category Breakdown List">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start relative size-full">
                <div className="border-[#404757] border-b border-solid content-stretch flex items-center justify-between pb-[13px] relative shrink-0 w-full" data-node-id="1120:297" data-name="HorizontalBorder">
                  <div className="relative shrink-0" data-node-id="1120:298" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:299">
                        <p className="leading-[18px]">Monthly spending</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0" data-node-id="1120:300" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#c8f135] text-[24px] tracking-[-0.4px] whitespace-nowrap" data-node-id="1120:301">
                        <p className="leading-[30px]">₦123,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:302" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:303" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:304" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:305">
                        <p className="leading-[20px]">Food</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:306" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:307">
                        <p className="leading-[20px]">₦48,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0b1220] h-[10px] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:308" data-name="Background">
                    <div className="absolute bg-[#c8f135] inset-[0_22%_0_0] rounded-[9999px]" data-node-id="1120:309" data-name="Background" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:310" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:311" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:312" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:313">
                        <p className="leading-[20px]">Bills</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:314" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:315">
                        <p className="leading-[20px]">₦35,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0b1220] h-[10px] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:316" data-name="Background">
                    <div className="absolute bg-[#2b3a67] inset-[0_43%_0_0] rounded-[9999px]" data-node-id="1120:317" data-name="Background" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:318" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:319" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:320" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:321">
                        <p className="leading-[20px]">Transport</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:322" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:323">
                        <p className="leading-[20px]">₦22,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0b1220] h-[10px] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:324" data-name="Background">
                    <div className="absolute bg-[#a4abbe] inset-[0_64%_0_0] rounded-[9999px]" data-node-id="1120:325" data-name="Background" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:326" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:327" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:328" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:329">
                        <p className="leading-[20px]">Shopping</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:330" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="1120:331">
                        <p className="leading-[20px]">₦18,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0b1220] h-[10px] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:332" data-name="Background">
                    <div className="absolute bg-[#ff6b57] inset-[0_71%_0_0] rounded-[9999px]" data-node-id="1120:333" data-name="Background" />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0b1220] border border-[#404757] border-solid col-[7/span_6] justify-self-stretch relative rounded-[16px] row-1 self-center shrink-0" data-node-id="1120:334" data-name="Vertical Bar Chart">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start p-[25px] relative size-full">
                <div className="relative shrink-0 w-full" data-node-id="1120:335" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:336" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:337">
                        <p className="leading-[18px]">6-month spending trend</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:338" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:339">
                        <p className="leading-[18px]">Lagos · NGN</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[192px] relative shrink-0 w-full" data-node-id="1120:340" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-end pt-[16px] relative size-full">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:341" data-name="Container">
                      <div className="bg-[#2a3040] h-[96px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-node-id="1120:342" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:343" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:344">
                          <p className="leading-[18px]">Jul</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:345" data-name="Container">
                      <div className="h-[112px] relative shrink-0 w-full" data-node-id="1120:346" data-name="Background">
                        <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgBackground} />
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:347" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:348">
                          <p className="leading-[18px]">Aug</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:349" data-name="Container">
                      <div className="bg-[#2b3a67] h-[128px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-node-id="1120:350" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:351" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:352">
                          <p className="leading-[18px]">Sep</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:353" data-name="Container">
                      <div className="bg-[#2a3040] h-[80px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-node-id="1120:354" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:355" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:356">
                          <p className="leading-[18px]">Oct</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:357" data-name="Container">
                      <div className="bg-[#2b3a67] h-[144px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-node-id="1120:358" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:359" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:360">
                          <p className="leading-[18px]">Nov</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative" data-node-id="1120:361" data-name="Container">
                      <div className="bg-[#c8f135] h-[112px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-node-id="1120:362" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:363" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:364">
                          <p className="leading-[18px]">Dec</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div></Artwork>
        </div>
      </section>
      <section id="business" className="bg-[#f4f6f8] border-[#dce2f3] border-b border-solid content-stretch flex flex-col items-start pb-[81px] pt-[80px] relative shrink-0 w-full" data-node-id="1120:365" data-name="Block 4: KORVA Business (Cloud — Wide Desktop Dashboard Mockup)">
        <div className="max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:366" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(12,minmax(0,1fr))] max-w-[inherit] px-[80px] relative size-full">
            <div className="col-[1/span_4] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:367" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:368" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:369">
                  <p className="leading-[16px]">KORVA BUSINESS</p>
                </div>
              </div>
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:370" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[48px] tracking-[-1.2px] w-full" data-node-id="1120:371">
                  <span className="leading-[54px] mb-0">Better visibility</span>
                  <span className="leading-[54px] mb-0">for every</span>
                  <span className="leading-[54px]">business move.</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:372" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[18px] w-full" data-node-id="1120:373">
                  <p className="leading-[28px] mb-0">Separate your business cashflow from</p>
                  <p className="leading-[28px] mb-0">personal funds. Monitor monthly revenue and</p>
                  <p className="leading-[28px]">operating expenses from one clear desk.</p>
                </div>
              </div>
            </div>
            <Artwork width={837} className="w-full col-[5/span_8] justify-self-stretch row-1 self-center"><div className="bg-white border border-[#dce2f3] border-solid content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[24px] shrink-0" data-node-id="1120:374" data-name="Background+Border">
              <div className="border-[#dce2f3] border-b border-solid relative shrink-0 w-full" data-node-id="1120:375" data-name="Window Chrome">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[21px] relative size-full">
                  <div className="relative shrink-0" data-node-id="1120:376" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
                      <div className="bg-[#dce2f3] relative rounded-[9999px] shrink-0 size-[10px]" data-node-id="1120:377" data-name="Background" />
                      <div className="bg-[#dce2f3] relative rounded-[9999px] shrink-0 size-[10px]" data-node-id="1120:378" data-name="Background" />
                      <div className="bg-[#dce2f3] relative rounded-[9999px] shrink-0 size-[10px]" data-node-id="1120:379" data-name="Background" />
                      <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-node-id="1120:380" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:381">
                          <p className="leading-[18px]">KORVA Business · Studio Lagos</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#dbe1ff] relative rounded-[9999px] shrink-0" data-node-id="1120:382" data-name="Background">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[4px] relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:383">
                        <p className="leading-[18px]">Active month</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="1120:384" data-name="Business KPIs">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start justify-center relative size-full">
                  <div className="bg-[#f4f6f8] border border-[#dce2f3] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px p-[21px] relative rounded-[16px]" data-node-id="1120:385" data-name="Background+Border">
                    <div className="relative shrink-0 w-full" data-node-id="1120:386" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:387">
                          <p className="leading-[18px]">Revenue</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="1120:388" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[24px] tracking-[-0.4px] w-full" data-node-id="1120:389">
                          <p className="leading-[30px]">₦1,240,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f4f6f8] border border-[#dce2f3] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px p-[21px] relative rounded-[16px]" data-node-id="1120:390" data-name="Background+Border">
                    <div className="relative shrink-0 w-full" data-node-id="1120:391" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:392">
                          <p className="leading-[18px]">Expenses</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="1120:393" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[24px] tracking-[-0.4px] w-full" data-node-id="1120:394">
                          <p className="leading-[30px]">₦610,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#2b3a67] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px pb-[22px] pt-[20px] px-[20px] relative rounded-[16px]" data-node-id="1120:395" data-name="Background">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:396" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#dbe1ff] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:397">
                        <p className="leading-[18px]">Net position</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:398" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] w-full" data-node-id="1120:399">
                        <p className="leading-[30px]">₦630,000</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border border-[#dce2f3] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:400" data-name="Ledger Rows">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-px relative size-full">
                  <div className="relative shrink-0 w-full" data-node-id="1120:401" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[20px] py-[14px] relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:402" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] whitespace-nowrap" data-node-id="1120:403">
                          <p className="leading-[20px]">Client retainer — Victoria Island</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:404" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-[green] whitespace-nowrap" data-node-id="1120:405">
                          <p className="leading-[20px]">+₦450,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#dce2f3] border-solid border-t relative shrink-0 w-full" data-node-id="1120:406" data-name="HorizontalBorder">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[14px] pt-[15px] px-[20px] relative size-full">
                      <div className="relative shrink-0" data-node-id="1120:407" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] whitespace-nowrap" data-node-id="1120:408">
                            <p className="leading-[20px]">Supplier settlement</p>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0" data-node-id="1120:409" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-[red] whitespace-nowrap" data-node-id="1120:410">
                            <p className="leading-[20px]">-₦185,000</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div></Artwork>
          </div>
        </div>
      </section>
    </section>
  );
}

function Onboarding() {
  return (
    <section id="getting-started" className="bg-[#f4f6f8] content-stretch flex flex-col items-start py-[112px] relative shrink-0 w-full" data-node-id="1120:411" data-name="Section - 5. HOW IT WORKS (Cloud — 3 Phone Screens in a Row)">
      <div className="content-stretch flex flex-col gap-[64px] items-start max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:412" data-name="Container">
        <div className="content-stretch flex flex-col gap-[12px] items-start max-w-[680px] relative shrink-0 w-full" data-node-id="1120:413" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:414" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:415">
              <p className="leading-[16px]">GET STARTED</p>
            </div>
          </div>
          <h2 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:416" data-name="Heading 2">
            <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[56px] tracking-[-1.5px] w-full" data-node-id="1120:417">
              <span className="leading-[62px] mb-0">Getting started</span>
              <span className="leading-[62px]">should be simple.</span>
            </span>
          </h2>
        </div>
        <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-node-id="1120:418" data-name="Container">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1120:419" data-name="Step 01">
            <div className="bg-[#0b1220] border-2 border-[#404757] border-solid content-stretch flex flex-col gap-[80px] items-start min-h-[320px] p-[26px] relative rounded-[32px] shrink-0 w-full" data-node-id="1120:420" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="1120:421" data-name="Margin">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] relative size-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:422" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:423" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:424">
                        <p className="leading-[18px]">Step 01</p>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="1120:425" data-name="Container">
                      <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer9} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#151b2a] border border-[#404757] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:427" data-name="Background+Border">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[17px] relative size-full">
                  <div className="relative shrink-0 w-full" data-node-id="1120:428" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:429">
                        <p className="leading-[18px]">Phone number</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0b1220] border border-[#404757] border-solid relative rounded-[6px] shrink-0 w-full" data-node-id="1120:430" data-name="Background+Border">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[13px] py-[9px] relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="1120:431">
                        <p className="leading-[24px]">+234 803 412 8890</p>
                      </div>
                    </div>
                  </div>
                  <PreviewButton topic="Try the KORVA demo" className="site-action bg-[#c8f135] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:432" data-name="Background">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center py-[8px] relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[13px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="1120:433">
                        <p className="leading-[18px]">Continue</p>
                      </div>
                    </div>
                  </PreviewButton>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:434" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:435" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[24px] tracking-[-0.4px] w-full" data-node-id="1120:436">
                  <span className="leading-[30px]">01 Create your account</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:437" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:438">
                  <p className="leading-[24px] mb-0">Open your KORVA account in minutes with your</p>
                  <p className="leading-[24px]">phone number and quick verification.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1120:439" data-name="Step 02">
            <div className="bg-[#0b1220] border-2 border-[#404757] border-solid content-stretch flex flex-col gap-[92px] items-start min-h-[320px] p-[26px] relative rounded-[32px] shrink-0 w-full" data-node-id="1120:440" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="1120:441" data-name="Margin">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] relative size-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:442" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:443" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:444">
                        <p className="leading-[18px]">Step 02</p>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="1120:445" data-name="Container">
                      <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer10} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#151b2a] border border-[#404757] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:447" data-name="Background+Border">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[17px] relative size-full">
                  <div className="relative shrink-0 w-full" data-node-id="1120:448" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] w-full" data-node-id="1120:449">
                        <p className="leading-[18px]">{`Funding & Goals`}</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="1120:450" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] w-full" data-node-id="1120:451">
                        <p className="leading-[30px]">₦235,000.00</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#2b3a67] relative rounded-[6px] shrink-0 w-full" data-node-id="1120:452" data-name="Background">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[12px] py-[8px] relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:453" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:454">
                          <p className="leading-[18px]">Laptop fund</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:455" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:456">
                          <p className="leading-[18px]">60%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:457" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:458" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[24px] tracking-[-0.4px] w-full" data-node-id="1120:459">
                  <span className="leading-[30px]">02 Set up your money</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:460" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:461">
                  <p className="leading-[24px] mb-0">Add funds, create savings goals like Laptop fund,</p>
                  <p className="leading-[24px]">and organise your monthly budget.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1120:462" data-name="Step 03">
            <div className="bg-[#0b1220] border-2 border-[#404757] border-solid content-stretch flex flex-col gap-[150px] items-start min-h-[320px] p-[26px] relative rounded-[32px] shrink-0 w-full" data-node-id="1120:463" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="1120:464" data-name="Margin">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] relative size-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:465" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:466" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:467">
                        <p className="leading-[18px]">Step 03</p>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="1120:468" data-name="Container">
                      <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgContainer11} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#151b2a] border border-[#404757] border-solid relative rounded-[16px] shrink-0 w-full" data-node-id="1120:470" data-name="Background+Border">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[17px] relative size-full">
                  <div className="relative shrink-0 w-full" data-node-id="1120:471" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:472" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:473">
                          <p className="leading-[18px]">Chioma Eze</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:474" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:475">
                          <p className="leading-[18px]">₦45,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="1120:476" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:477" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:478">
                          <p className="leading-[18px]">Transport</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:479" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:480">
                          <p className="leading-[18px]">₦3,500</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1120:481" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:482" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[24px] tracking-[-0.4px] w-full" data-node-id="1120:483">
                  <span className="leading-[30px]">03 Make your next move</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:484" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[16px] w-full" data-node-id="1120:485">
                  <p className="leading-[24px] mb-0">Pay anyone instantly, track every expense, and keep</p>
                  <p className="leading-[24px]">your finances moving forward.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section id="about" className="bg-[#0b1220] content-stretch flex flex-col items-start overflow-clip pl-[80px] pr-[540px] py-[144px] relative shrink-0 w-full" data-node-id="1120:486" data-name="Section - 6. BRAND STORY (Full-width Photo with Dark Overlay)">
      <div className="absolute bg-[rgba(11,18,32,0.8)] inset-0" data-node-id="1120:487" data-name="Overlay" />
      <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[820px] relative shrink-0 w-full" data-node-id="1120:488" data-name="Container">
        <h2 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:489" data-name="Heading 2">
          <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[56px] text-white tracking-[-1.5px] w-full" data-node-id="1120:490">
            <span className="leading-[62px] mb-0">Your money journey is yours.</span>
            <span className="leading-[62px]">{`We're here to make it clearer.`}</span>
          </span>
        </h2>
        <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-node-id="1120:491" data-name="Container">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#dbe1ff] text-[18px] whitespace-nowrap" data-node-id="1120:492">
            <p className="leading-[28px] mb-0">{`Everyone starts somewhere. Whether you're earning your first income,`}</p>
            <p className="leading-[28px] mb-0">managing freelance payments or building a business, your journey</p>
            <p className="leading-[28px]">deserves tools that make sense.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section id="dashboard" className="bg-[#0b1220] border-[#404757] border-b border-solid content-stretch flex flex-col items-start pb-[113px] pt-[112px] relative shrink-0 w-full" data-node-id="1120:493" data-name="Section - 7. DASHBOARD SHOWCASE (Midnight Ink — Strongest Visual Moment)">
      <div className="max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:494" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[56px] items-start max-w-[inherit] px-[80px] relative size-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start max-w-[760px] relative shrink-0 w-full" data-node-id="1120:495" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:496" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:497">
                <p className="leading-[16px]">A CLEARER FINANCIAL PICTURE</p>
              </div>
            </div>
            <h2 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:498" data-name="Heading 2">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[56px] text-white tracking-[-1.5px] w-full" data-node-id="1120:499">
                <span className="leading-[62px]">See your money differently.</span>
              </span>
            </h2>
          </div>
          <Artwork width={1280} className="w-full "><div className="content-stretch flex flex-col items-start pb-[64px] relative shrink-0 w-full" data-node-id="1120:500" data-name="Desktop Dashboard + Overlapping Phone">
            <div className="bg-[#151b2a] border border-[#404757] border-solid content-stretch flex flex-col gap-[32px] items-start p-[41px] relative rounded-[24px] shrink-0 w-[1216px]" data-node-id="1120:501" data-name="Background+Border">
              <div className="border-[#404757] border-b border-solid relative shrink-0 w-full" data-node-id="1120:502" data-name="Dashboard Top Bar">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-center flex flex-wrap gap-y-[16px] items-center justify-between pb-[25px] relative size-full">
                  <div className="relative shrink-0" data-node-id="1120:503" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
                      <div className="relative shrink-0 size-[22px]" data-node-id="1120:504" data-name="SVG">
                        <DesignImage className="absolute block inset-0 max-w-none size-full" src={imgSvg} />
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:506" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:507">
                          <p className="leading-[26px]">KORVA Web</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0" data-node-id="1120:508" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:509" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:510">
                          <p className="leading-[18px]">Overview</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:511" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:512">
                          <p className="leading-[18px]">Payments</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:513" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:514">
                          <p className="leading-[18px]">Savings</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:515" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:516">
                          <p className="leading-[18px]">Insights</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="1120:517" data-name="Main Dashboard Grid">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] relative size-full">
                  <div className="col-[1/span_8] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-node-id="1120:518" data-name="Balance & Monthly Activity (8 cols)">
                    <div className="bg-[#0b1220] border border-[#404757] border-solid content-end flex flex-wrap gap-y-[16px] items-end justify-between p-[25px] relative rounded-[16px] shrink-0 w-full" data-node-id="1120:519" data-name="Background+Border">
                      <div className="relative shrink-0" data-node-id="1120:520" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:521" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:522">
                              <p className="leading-[18px]">Available balance</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:523" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#c8f135] text-[48px] tracking-[-1.2px] whitespace-nowrap" data-node-id="1120:524">
                              <p className="leading-[54px]">₦235,000.00</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0" data-node-id="1120:525" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24.01px] items-center relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:526" data-name="Container">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:527" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:528">
                                <p className="leading-[18px]">Salary in</p>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:529" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:530">
                                <p className="leading-[26px]">₦320,000</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:531" data-name="Container">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:532" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:533">
                                <p className="leading-[18px]">Monthly spend</p>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:534" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:535">
                                <p className="leading-[26px]">₦123,000</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#0b1220] border border-[#404757] border-solid content-stretch flex flex-col gap-[24px] items-start p-[25px] relative rounded-[16px] shrink-0 w-full" data-node-id="1120:536" data-name="Monthly Activity Chart">
                      <div className="relative shrink-0 w-full" data-node-id="1120:537" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:538" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="1120:539">
                              <p className="leading-[26px]">Monthly activity</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:540" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:541">
                              <p className="leading-[18px]">Income vs Spending</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-[176px] relative shrink-0 w-full" data-node-id="1120:542" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-end relative size-full">
                          <div className="content-stretch flex flex-[1_0_0] gap-[6px] h-full items-end min-w-px relative" data-node-id="1120:543" data-name="Container">
                            <div className="bg-[#2b3a67] flex-[1_0_0] h-[112px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:544" data-name="Background" />
                            <div className="bg-[#2a3040] flex-[1_0_0] h-[64px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:545" data-name="Background" />
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[6.01px] h-full items-end min-w-px relative" data-node-id="1120:546" data-name="Container">
                            <div className="bg-[#2b3a67] flex-[1_0_0] h-[128px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:547" data-name="Background" />
                            <div className="bg-[#2a3040] flex-[1_0_0] h-[80px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:548" data-name="Background" />
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[6px] h-full items-end min-w-px relative" data-node-id="1120:549" data-name="Container">
                            <div className="bg-[#2b3a67] flex-[1_0_0] h-[96px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:550" data-name="Background" />
                            <div className="bg-[#2a3040] flex-[1_0_0] h-[56px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:551" data-name="Background" />
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[6px] h-full items-end min-w-px relative" data-node-id="1120:552" data-name="Container">
                            <div className="bg-[#2b3a67] flex-[1_0_0] h-[144px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:553" data-name="Background" />
                            <div className="bg-[#2a3040] flex-[1_0_0] h-[96px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:554" data-name="Background" />
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[5.99px] h-full items-end min-w-px relative" data-node-id="1120:555" data-name="Container">
                            <div className="bg-[#c8f135] flex-[1_0_0] h-[160px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:556" data-name="Background" />
                            <div className="bg-[#ff6b57] flex-[1_0_0] h-[80px] min-w-px relative rounded-tl-[6px] rounded-tr-[6px]" data-node-id="1120:557" data-name="Background" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-[9/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[74px] relative row-1 self-start shrink-0" data-node-id="1120:558" data-name="Right Column: Savings Progress & Spending Breakdown (4 cols)">
                    <div className="bg-[#2b3a67] content-stretch flex flex-col gap-[12px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="1120:559" data-name="Background">
                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:560" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:561" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:562">
                            <p className="leading-[18px]">Laptop fund</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:563" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:564">
                            <p className="leading-[18px]">60%</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#0b1220] h-[10px] relative rounded-[9999px] shrink-0 w-full" data-node-id="1120:565" data-name="Background">
                        <div className="absolute bg-[#c8f135] inset-[0_40%_0_0] rounded-[9999px]" data-node-id="1120:566" data-name="Background" />
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:567" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#dbe1ff] text-[14px] w-full" data-node-id="1120:568">
                          <p className="leading-[20px]">₦180,000 of ₦300,000</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#0b1220] border border-[#404757] border-solid content-stretch flex flex-col gap-[12px] items-start p-[25px] relative rounded-[16px] shrink-0 w-full" data-node-id="1120:569" data-name="Background+Border">
                      <div className="relative shrink-0 w-full" data-node-id="1120:570" data-name="Margin">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[4px] relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:571" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white tracking-[-0.2px] w-full" data-node-id="1120:572">
                              <p className="leading-[26px]">Spending breakdown</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-full" data-node-id="1120:573" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:574" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:575">
                              <p className="leading-[20px]">Food</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:576" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:577">
                              <p className="leading-[18px]">₦48,000</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-full" data-node-id="1120:578" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:579" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:580">
                              <p className="leading-[20px]">Bills</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:581" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:582">
                              <p className="leading-[18px]">₦35,000</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-full" data-node-id="1120:583" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:584" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:585">
                              <p className="leading-[20px]">Transport</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:586" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:587">
                              <p className="leading-[18px]">₦22,000</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-full" data-node-id="1120:588" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:589" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] whitespace-nowrap" data-node-id="1120:590">
                              <p className="leading-[20px]">Shopping</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:591" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:592">
                              <p className="leading-[18px]">₦18,000</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bg-[#0b1220] border-2 border-[#c8f135] border-solid bottom-0 content-stretch flex flex-col gap-[16px] items-start left-[980px] max-w-[300px] p-[22px] right-0 rounded-[32px]" data-node-id="1120:593" data-name="Overlapping Phone Mockup">
              <div className="absolute bg-[rgba(255,255,255,0)] inset-[-2px] rounded-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-node-id="1120:594" data-name="Overlapping Phone Mockup:shadow" />
              <div className="relative shrink-0 w-full" data-node-id="1120:595" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:596" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:597">
                      <p className="leading-[18px]">Recent transactions</p>
                    </div>
                  </div>
                  <div className="bg-[#ff6b57] relative rounded-[9999px] shrink-0 size-[8px]" data-node-id="1120:598" data-name="Background" />
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="1120:599" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:600" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:601" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:602">
                        <p className="leading-[18px]">Salary</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:603" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:604">
                        <p className="leading-[18px]">+₦320,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:605" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:606" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:607">
                        <p className="leading-[18px]">Chioma Eze</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:608" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] whitespace-nowrap" data-node-id="1120:609">
                        <p className="leading-[18px]">+₦45,000</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1120:610" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:611" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:612">
                        <p className="leading-[18px]">Transport</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:613" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[13px] tracking-[0.2px] whitespace-nowrap" data-node-id="1120:614">
                        <p className="leading-[18px]">-₦3,500</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div></Artwork>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section id="personal" className="bg-[#f4f6f8] content-stretch flex flex-col items-start py-[112px] relative shrink-0 w-full" data-node-id="1120:615" data-name="Section - 8. PERSONAL AND BUSINESS (Cloud — Split Layout)">
      <div className="content-stretch flex flex-col gap-[56px] items-start max-w-[1440px] px-[80px] relative shrink-0 w-full" data-node-id="1120:616" data-name="Container">
        <h2 className="content-stretch flex flex-col items-start max-w-[740px] relative shrink-0 w-full" data-node-id="1120:617" data-name="Heading 2">
          <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[56px] tracking-[-1.5px] whitespace-nowrap" data-node-id="1120:618">
            <span className="leading-[62px] mb-0">Built for your life. Ready</span>
            <span className="leading-[62px]">for your next move.</span>
          </span>
        </h2>
        <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-node-id="1120:619" data-name="Container">
          <article className="bg-white border border-[#dce2f3] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip p-px relative rounded-[24px]" data-node-id="1120:620" data-name="Article - Personal Panel">
            <div className="h-[288px] relative shrink-0 w-full" data-node-id="1120:621" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
                <div className="flex-[1_0_0] min-h-px overflow-clip relative w-full" data-node-id="1120:622" data-name="Personal banking with KORVA in Lagos">
                  <div className="absolute h-[302px] left-[-17px] top-[-7px] w-[640px]" data-node-id="1139:750" data-name="Gemini_Generated_Image_yvxc1yyvxc1yyvxc 1">
                    <DesignImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGeminiGeneratedImageYvxc1Yyvxc1Yyvxc1} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="1120:623" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[32px] relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:624" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2b3a67] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:625">
                    <p className="leading-[16px]">PERSONAL</p>
                  </div>
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:626" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[#0b1220] text-[32px] tracking-[-0.6px] w-full" data-node-id="1120:627">
                    <span className="leading-[38px]">Everyday money made clear</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:628" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#404754] text-[18px] w-full" data-node-id="1120:629">
                    <p className="leading-[28px] mb-0">Manage your salary, split bills, and build savings goals like your</p>
                    <p className="leading-[28px]">Laptop fund without friction.</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="bg-[#0b1220] border border-[#404757] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip p-px relative rounded-[24px]" data-node-id="1120:630" data-name="Article - Business Panel">
            <div className="h-[288px] relative shrink-0 w-full" data-node-id="1120:631" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
                <div className="flex-[1_0_0] min-h-px overflow-clip relative w-full" data-node-id="1120:632" data-name="Nigerian small business owner managing finances with KORVA">
                  <div className="absolute h-[302px] left-[-15px] top-[-7px] w-[652px]" data-node-id="1139:752" data-name="image 16">
                    <DesignImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="1120:633" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[32px] relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:634" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:635">
                    <p className="leading-[16px]">{`FREELANCERS & BUSINESS`}</p>
                  </div>
                </div>
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:636" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[32px] text-white tracking-[-0.6px] w-full" data-node-id="1120:637">
                    <span className="leading-[38px]">Built for independent earners</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:638" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] w-full" data-node-id="1120:639">
                    <p className="leading-[28px] mb-0">Track client payments, monitor ₦1,240,000+ monthly revenue,</p>
                    <p className="leading-[28px]">and keep business expenses organised.</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section id="trust" className="bg-[#0b1220] border-[#404757] border-b border-solid content-stretch flex flex-col items-start pb-[113px] pt-[112px] relative shrink-0 w-full" data-node-id="1120:640" data-name="Section - 9. TRUST (Midnight Ink — 3 Editorial Columns)">
      <div className="max-w-[1440px] relative shrink-0 w-full" data-node-id="1120:641" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[64px] items-start max-w-[inherit] px-[80px] relative size-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start max-w-[740px] relative shrink-0 w-full" data-node-id="1120:642" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:643" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c8f135] text-[11px] tracking-[1.2px] uppercase w-full" data-node-id="1120:644">
                <p className="leading-[16px]">YOUR TRUST MATTERS</p>
              </div>
            </div>
            <h2 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:645" data-name="Heading 2">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[56px] text-white tracking-[-1.5px] w-full" data-node-id="1120:646">
                <span className="leading-[62px] mb-0">Your finances deserve</span>
                <span className="leading-[62px]">to be handled with care.</span>
              </span>
            </h2>
          </div>
          <div className="border-[#404757] border-solid border-t content-stretch flex gap-[48px] items-start justify-center pt-[41px] relative shrink-0 w-full" data-node-id="1120:647" data-name="HorizontalBorder">
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:648" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:649" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] w-full" data-node-id="1120:650">
                    <span className="leading-[30px]">Privacy</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:651" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] w-full" data-node-id="1120:652">
                    <p className="leading-[28px] mb-0">Your financial activity stays yours. Clear</p>
                    <p className="leading-[28px] mb-0">permissions and zero surprises on how your</p>
                    <p className="leading-[28px]">information is handled.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:653" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:654" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] w-full" data-node-id="1120:655">
                    <span className="leading-[30px]">Account protection</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:656" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] w-full" data-node-id="1120:657">
                    <p className="leading-[28px] mb-0">Multi-step sign-in, instant card controls, and</p>
                    <p className="leading-[28px] mb-0">real-time transaction alerts keep your account</p>
                    <p className="leading-[28px]">under your command.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-w-px relative" data-node-id="1120:658" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
                <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:659" data-name="Heading 3">
                  <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] w-full" data-node-id="1120:660">
                    <span className="leading-[30px]">Human support</span>
                  </span>
                </h3>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:661" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] w-full" data-node-id="1120:662">
                    <p className="leading-[28px] mb-0">When you need help, you speak with real</p>
                    <p className="leading-[28px] mb-0">people in Lagos who understand your context</p>
                    <p className="leading-[28px]">and respond quickly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="items-center! bg-[#0b1220] content-stretch flex flex-col items-start px-[80px] py-[112px] relative shrink-0 w-full" data-node-id="1120:663" data-name="Section - 10. FINAL CTA (Midnight Ink with Large Volt Accent)">
      <div className="bg-[#151b2a] border border-[#404757] border-solid gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] p-[65px] relative rounded-[32px] shrink-0 w-full" data-node-id="1120:664" data-name="Background+Border">
        <div className="col-[1/span_8] justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:665" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start relative size-full">
            <div className="bg-[#c8f135] h-[8px] relative rounded-[9999px] shrink-0 w-[64px]" data-node-id="1120:666" data-name="Background" />
            <h2 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:667" data-name="Heading 2">
              <span className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:ExtraBold'] font-extrabold justify-center leading-[0] relative shrink-0 text-[56px] text-white tracking-[-1.5px] w-full" data-node-id="1120:668">
                <span className="leading-[62px]">Your next move starts here.</span>
              </span>
            </h2>
            <div className="content-stretch flex flex-col items-start max-w-[560px] relative shrink-0 w-full" data-node-id="1120:669" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[18px] whitespace-nowrap" data-node-id="1120:670">
                <p className="leading-[28px] mb-0">Make money management simpler. Start your KORVA</p>
                <p className="leading-[28px]">journey today.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-[9/span_4] h-[54px] justify-self-stretch relative row-1 self-center shrink-0" data-node-id="1120:671" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-center flex flex-wrap gap-[16px] items-center justify-end relative size-full">
            <a href="#getting-started" className="site-action bg-[#c8f135] content-stretch flex items-center justify-center px-[32px] py-[16px] relative rounded-[9999px] shrink-0" data-node-id="1120:672" data-name="Button - COMPONENT: button-primary">
              <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="1120:673" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0b1220] text-[15px] text-center whitespace-nowrap" data-node-id="1120:674">
                  <p className="leading-[20px]">Get started</p>
                </div>
              </div>
            </a>
            <a href="#features" className="site-action border border-[#404757] border-solid content-stretch flex items-center justify-center px-[33px] py-[17px] relative rounded-[9999px] shrink-0" data-node-id="1120:675" data-name="Button - COMPONENT: button-secondary">
              <div className="relative shrink-0" data-node-id="1120:676" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="1120:677">
                    <p className="leading-[20px]">Explore KORVA</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="items-center! bg-[#0b1220] border-[#404757] border-solid border-t content-stretch flex flex-col items-start pb-[64px] pt-[65px] px-[80px] relative shrink-0 w-full" data-node-id="1120:678" data-name="Footer - 11. FOOTER">
      <div className="relative shrink-0 w-full" data-node-id="1120:679" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(12,minmax(0,1fr))] relative size-full">
          <div className="col-[1/span_3] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch pb-[86px] relative row-1 self-start shrink-0" data-node-id="1120:680" data-name="Brand Column">
            <a href="#home" className="site-action content-stretch flex items-center relative shrink-0 w-full" data-node-id="1120:681" data-name="Link - KORVA Home">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1120:684" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.4px] whitespace-nowrap" data-node-id="1120:685">
                  <p className="leading-[30px]">KORVA</p>
                </div>
              </div>
            </a>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:686" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[16px] w-full" data-node-id="1120:687">
                <p className="leading-[24px]">Finance, moving forward.</p>
              </div>
            </div>
          </div>
          <div className="col-[4/span_9] content-stretch flex gap-[32px] h-[156px] items-start justify-center justify-self-stretch relative row-1 shrink-0" data-node-id="1120:688" data-name="Link Columns">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="1120:689" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:690" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] w-full" data-node-id="1120:691">
                  <span className="leading-[18px]">Products</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="1120:692" data-name="List">
                <a href="#payments" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:693" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:694">
                    <p className="leading-[20px]">Digital Payments</p>
                  </div>
                </a>
                <a href="#savings" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:695" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:696">
                    <p className="leading-[20px]">Smart Savings</p>
                  </div>
                </a>
                <a href="#insights" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:697" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:698">
                    <p className="leading-[20px]">Spending Insights</p>
                  </div>
                </a>
                <a href="#business" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:699" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:700">
                    <p className="leading-[20px]">KORVA Business</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px pb-[34px] relative" data-node-id="1120:701" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:702" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] w-full" data-node-id="1120:703">
                  <span className="leading-[18px]">Company</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="1120:704" data-name="List">
                <a href="#about" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:705" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:706">
                    <p className="leading-[20px]">About KORVA</p>
                  </div>
                </a>
                <a href="#about" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:707" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:708">
                    <p className="leading-[20px]">Our Mission</p>
                  </div>
                </a>
                <PreviewButton topic="Careers" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:709" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:710">
                    <p className="leading-[20px]">Careers</p>
                  </div>
                </PreviewButton>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px pb-[34px] relative" data-node-id="1120:711" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:712" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] w-full" data-node-id="1120:713">
                  <span className="leading-[18px]">Resources</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="1120:714" data-name="List">
                <PreviewButton topic="Blog" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:715" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:716">
                    <p className="leading-[20px]">Blog</p>
                  </div>
                </PreviewButton>
                <a href="#features" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:717" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:718">
                    <p className="leading-[20px]">Financial Guides</p>
                  </div>
                </a>
                <PreviewButton topic="Help Centre" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:719" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:720">
                    <p className="leading-[20px]">Help Centre</p>
                  </div>
                </PreviewButton>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px pb-[68px] relative" data-node-id="1120:721" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:722" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] w-full" data-node-id="1120:723">
                  <span className="leading-[18px]">Legal</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="1120:724" data-name="List">
                <PreviewButton topic="Privacy Policy" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:725" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:726">
                    <p className="leading-[20px]">Privacy Policy</p>
                  </div>
                </PreviewButton>
                <PreviewButton topic="Terms of Use" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:727" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:728">
                    <p className="leading-[20px]">Terms of Use</p>
                  </div>
                </PreviewButton>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px pb-[34px] relative" data-node-id="1120:729" data-name="Container">
              <h3 className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1120:730" data-name="Heading 3">
                <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.2px] w-full" data-node-id="1120:731">
                  <span className="leading-[18px]">Connect</span>
                </span>
              </h3>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="1120:732" data-name="List">
                <PreviewButton topic="Instagram" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:733" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:734">
                    <p className="leading-[20px]">Instagram</p>
                  </div>
                </PreviewButton>
                <PreviewButton topic="LinkedIn" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:735" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:736">
                    <p className="leading-[20px]">LinkedIn</p>
                  </div>
                </PreviewButton>
                <PreviewButton topic="X" className="site-action content-stretch flex flex-col items-start pb-[1.5px] pt-[2.5px] relative shrink-0 w-full" data-node-id="1120:737" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#a4abbe] text-[14px] w-full" data-node-id="1120:738">
                    <p className="leading-[20px]">X</p>
                  </div>
                </PreviewButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileMenu() {
  return <details className="mobile-menu">
    <summary className="flex min-h-11 cursor-pointer items-center px-4 text-white">Menu</summary>
    <nav aria-label="Mobile" className="absolute right-0 top-full z-20 grid min-w-48 rounded-xl border border-[#404757] bg-[#151b2a] p-2 shadow-lg">
      {['Personal', 'Business', 'Features', 'About'].map(label => <a key={label} className="site-action flex items-center px-4" href={`#${label.toLowerCase()}`} onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>{label}</a>)}
      <PreviewButton topic="Log in" className="site-action text-left px-4">Log in</PreviewButton>
    </nav>
  </details>;
}

export default function App() {
  return <div className="korva min-h-screen bg-[#0b1220] text-[#0b1220]">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-[#c8f135] focus:p-3">Skip to content</a>
    <Header />
    <main id="main">
      <Hero /><ValueStrip /><ProductShowcase /><Onboarding /><BrandStory />
      <Dashboard /><Audience /><Trust /><FinalCTA />
    </main>
    <Footer />
    <dialog id="preview-dialog" aria-labelledby="preview-title" className="m-auto w-[min(90vw,460px)] rounded-3xl border border-[#404757] bg-[#151b2a] p-8 text-white backdrop:bg-black/70">
      <h2 id="preview-title" className="mb-4 text-2xl font-bold">KORVA preview</h2>
      <p className="mb-6 text-[#dbe1ff]">This site is a KORVA preview. Live accounts, transactions, and external services aren’t connected.</p>
      <form method="dialog" className="flex flex-wrap gap-3">
        <a href="#dashboard" className="site-action flex items-center rounded-full bg-[#c8f135] px-5 text-[#0b1220]" onClick={event => event.currentTarget.closest('dialog')?.close()}>Explore sample dashboard</a>
        <button autoFocus className="site-action rounded-full border border-[#a4abbe] px-5">Close</button>
      </form>
    </dialog>
  </div>;
}
