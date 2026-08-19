import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { Check, ArrowRight } from 'lucide-react';

export default function ChecklistSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const checklistRows = [
    {
      num: '01',
      title: 'REAL CLINIC',
      desc: 'See the clinic environment with high-standard autoclaved tools and comfortable operatory space.',
      detail: 'Malabar Hill practice photos verified',
      image: ASSETS.clinicChair,
    },
    {
      num: '02',
      title: 'PATIENT PROOF',
      desc: '5.0 Google rating · 83 reviews from real patients who visited and evaluated the practice.',
      detail: '100% genuine patient feedback',
      image: ASSETS.clinicWaiting,
    },
    {
      num: '03',
      title: 'LOCATION',
      desc: 'Convenient ground-floor location at Gate No. 2, L.D. Ruparel Marg, Near Priyadarshini Park.',
      detail: 'Easy parking & landmark access',
      image: ASSETS.clinicExterior,
    },
    {
      num: '04',
      title: 'CONTACT',
      desc: 'Direct phone number with immediate human response during opening hours without long holds.',
      detail: 'Call 079777 76136 directly',
      image: ASSETS.clinicReception,
    },
    {
      num: '05',
      title: 'HOURS',
      desc: 'Clear, structured opening hours: Mon–Fri 11 AM–7 PM and Saturday 11 AM–4 PM for punctual care.',
      detail: 'Convenient weekday & weekend slots',
      image: ASSETS.clinicConsult,
    },
    {
      num: '06',
      title: 'BOOKING',
      desc: 'Simple next step with quick confirmation so you have zero uncertainty when planning your schedule.',
      detail: 'Fast online request & phone support',
      image: ASSETS.clinicDetail,
    },
  ];

  return (
    <section
      id="checklist-section"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1380px] mx-auto min-h-[600px] bg-white rounded-[36px] p-6 sm:p-10 md:p-14 shadow-lg border border-slate-200/80">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-slate-100">
          <div>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#6EA8DA] block mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              PRE-BOOKING EVALUATION
            </span>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              What should you check before choosing a dentist?
            </h2>
          </div>
          <div
            className={`text-xs font-bold text-gray-500 uppercase tracking-widest mt-2 md:mt-0 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            6 ESSENTIAL CRITERIA
          </div>
        </div>

        {/* Editorial Checklist Rows (NO Standard Card Grid) */}
        <div className="space-y-3">
          {checklistRows.map((row, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={row.num}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative p-5 sm:p-6 rounded-2xl transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer border ${
                  isHovered
                    ? 'bg-[#111318] text-white shadow-xl -translate-y-1 border-[#111318]'
                    : 'bg-slate-50 hover:bg-slate-100 text-[#111318] border-slate-200/70'
                }`}
                style={{
                  transitionDelay: `${idx * 50}ms`,
                }}
              >
                {/* Left Number & Label */}
                <div className="flex items-center gap-4 sm:gap-6 min-w-[240px]">
                  <span
                    className={`text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors ${
                      isHovered ? 'text-[#E8F75B]' : 'text-[#6EA8DA]'
                    }`}
                  >
                    {row.num}
                  </span>
                  <div>
                    <span
                      className={`text-xs font-extrabold uppercase tracking-widest block transition-colors ${
                        isHovered ? 'text-[#E8F75B]' : 'text-gray-400'
                      }`}
                    >
                      VERIFIED CRITERION
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
                      {row.title}
                    </h3>
                  </div>
                </div>

                {/* Center Description */}
                <div className="flex-grow max-w-xl text-sm sm:text-base leading-relaxed opacity-90">
                  {row.desc}
                </div>

                {/* Right Interactive Detail & Icon */}
                <div className="flex items-center gap-3 self-end md:self-center">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
                      isHovered
                        ? 'bg-[#E8F75B] text-[#111318]'
                        : 'bg-white text-gray-700 border border-slate-200'
                    }`}
                  >
                    {row.detail}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isHovered ? 'bg-[#E8F75B] text-[#111318]' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isHovered ? <ArrowRight className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
