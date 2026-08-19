import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { Star, ShieldCheck, ArrowUpRight, Sparkles, Building2, Clock, CheckCircle } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface MeetClinicSectionProps {
  onOpenBooking: () => void;
}

export default function MeetClinicSection({ onOpenBooking }: MeetClinicSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);

  const stats = [
    {
      value: '19+',
      label: 'YEARS OF PRACTICE',
      desc: 'Proven gentle dental care in Mumbai',
      icon: Clock,
      delay: 'delay-100',
    },
    {
      value: '5.0',
      label: 'PATIENT RATING',
      desc: 'Verified on Google across 83 reviews',
      icon: Star,
      delay: 'delay-200',
    },
    {
      value: 'GROUND FLOOR',
      label: 'EASY ACCESS',
      desc: 'Gate No. 2, step-free access',
      icon: Building2,
      delay: 'delay-300',
    },
  ];

  return (
    <section
      id="meet-the-clinic"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="meet-clinic-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[580px] md:h-[640px] bg-[#6EA8DA] rounded-[36px] p-6 sm:p-10 md:p-14 shadow-2xl border border-white/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Subtle Decorative Background Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none">
            <path d="M 50 300 Q 500 50 950 450 T 1300 200" stroke="white" strokeWidth="2" strokeDasharray="8 8" />
          </svg>
        </div>

        {/* LEFT COLUMN: Large Real Dentist & Clinic Image with Interactive Hover */}
        <div className="lg:col-span-6 h-[320px] sm:h-[400px] md:h-[480px] w-full rounded-[28px] overflow-hidden shadow-2xl border-4 border-white relative group bg-slate-900">
          <img
            src={ASSETS.drDeepalPortrait}
            alt="Dr. Deepal and dental team at Malabar Hill practice"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 filter contrast-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

          {/* Floating Glass Label */}
          <div className="absolute top-4 left-4 glass-badge text-[#111318] px-4 py-2 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-extrabold border border-white">
            <Sparkles className="w-3.5 h-3.5 text-[#111318]" />
            <span>DR. DEEPAL · FOUNDER & DENTIST</span>
          </div>

          {/* Bottom Overlay Info with Arrow */}
          <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between">
            <div>
              <span className="bg-[#E8F75B] text-[#111318] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-1.5 shadow-sm">
                MALABAR HILL CLINIC
              </span>
              <h4 className="text-lg sm:text-xl font-extrabold tracking-tight">
                Personalized, Unhurried Attention
              </h4>
              <p className="text-xs text-white/80 font-medium mt-0.5">
                Every consultation is conducted directly with Dr. Deepal
              </p>
            </div>

            <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Editorial Story & 3 Glass Stats */}
        <div className="lg:col-span-6 flex flex-col justify-center text-white z-10 space-y-6">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#111318] mb-3 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>MEET THE CLINIC</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.04] mb-4 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              A clinic designed
              <br />
              around your comfort.
            </h2>

            <p
              className={`text-sm sm:text-base text-white/90 leading-relaxed font-medium max-w-lg transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Founded on the belief that dental care should be gentle, transparent, and respectful of your time. From routine hygiene to restorative dentistry, we combine modern technology with calm, empathetic care.
            </p>
          </div>

          {/* 3 Small Glass Stats with Staggered Upward Motion */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`bg-white/90 backdrop-blur-md text-[#111318] rounded-[22px] p-3.5 sm:p-5 shadow-lg border border-white/80 flex flex-col justify-between hover:bg-white hover:-translate-y-1.5 transition-all duration-300 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: `${(idx + 3) * 100}ms`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-[#111318]">
                      {stat.value}
                    </span>
                    <StatIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6EA8DA]" />
                  </div>
                  <div>
                    <div className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#111318]">
                      {stat.label}
                    </div>
                    <div className="text-[10px] text-gray-500 hidden sm:block mt-0.5 leading-tight">
                      {stat.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`pt-1 flex items-center gap-4 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <button
              onClick={onOpenBooking}
              className="px-7 py-3.5 bg-[#E8F75B] text-[#111318] rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-widest hover:bg-white transition-all shadow-xl hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <span>SCHEDULE A VISIT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${CLINIC_DATA.phoneRaw}`}
              className="text-white text-xs font-extrabold uppercase tracking-wider hover:text-[#E8F75B] transition-colors flex items-center gap-1.5"
            >
              <CheckCircle className="w-3.5 h-3.5 text-[#E8F75B]" />
              <span>{CLINIC_DATA.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
