import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero-stage', num: '00', label: 'OPENING' },
  { id: 'intent-selector', num: '01', label: 'INTENT' },
  { id: 'mouth-explorer', num: '02', label: 'ANATOMY' },
  { id: 'decay-progression', num: '03', label: 'PROGRESSION' },
  { id: 'outcomes-guide', num: '04', label: 'OUTCOMES' },
  { id: 'before-after-results', num: '05', label: 'RESULTS' },
  { id: 'people-section', num: '06', label: 'THE TEAM' },
  { id: 'visit-timeline', num: '07', label: 'THE VISIT' },
  { id: 'editorial-proof', num: '08', label: 'PROOF' },
  { id: 'i-dont-know', num: '09', label: 'GUIDE' },
  { id: 'faq-section', num: '10', label: 'FAQ' },
];

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState({ num: '00', label: 'OPENING' });

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }

      // Detect current section index
      const scrollPos = window.scrollY + 250;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection({ num: SECTIONS[i].num, label: SECTIONS[i].label });
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Progress Bar */}
      <div
        id="scroll-progress-bar"
        className="fixed top-0 left-0 h-[3px] bg-[#E8F75B] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Minimal Right Edge Section Indicator (Desktop Only) */}
      <div className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2 pointer-events-none select-none">
        <div className="bg-[#0E1015]/80 backdrop-blur-md text-white border border-white/10 px-2 py-1.5 rounded-full flex flex-col items-center gap-1 shadow-lg">
          <span className="text-[10px] font-black text-[#E8F75B]">
            {activeSection.num}
          </span>
          <div className="w-1 h-8 bg-white/20 rounded-full overflow-hidden relative">
            <div
              className="w-full bg-[#E8F75B] rounded-full transition-all duration-150 absolute top-0 left-0"
              style={{ height: `${scrollProgress}%` }}
            />
          </div>
          <span className="text-[8px] font-extrabold uppercase tracking-widest text-gray-400 [writing-mode:vertical-lr] rotate-180 py-1">
            {activeSection.label}
          </span>
        </div>
      </div>
    </>
  );
}
