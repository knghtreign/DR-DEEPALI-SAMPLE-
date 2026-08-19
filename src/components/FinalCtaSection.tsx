import { ASSETS } from '../data/assets';
import { CLINIC_DATA } from '../data/clinicData';
import { ArrowUpRight, Phone, Calendar } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export default function FinalCtaSection({ onOpenBooking }: FinalCtaSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);

  return (
    <section
      id="final-cta"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="final-cta-blue-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[440px] md:h-[480px] bg-[#6EA8DA] rounded-[36px] p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-xl border border-white/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Subtle decorative curves */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 500" fill="none">
            <path d="M 100 400 Q 600 100 1100 350" stroke="white" strokeWidth="2" strokeDasharray="10 10" />
          </svg>
        </div>

        {/* Left Column: Headline & Action */}
        <div className="lg:col-span-6 flex flex-col justify-center text-white z-10 space-y-4">
          <span
            className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E8F75B] block transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            DR. DEEPAL'S DENTAL CLINIC · MALABAR HILL
          </span>

          <h2
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[0.95] tracking-tight text-white transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Make the next
            <br />
            step simple.
          </h2>

          <p
            className={`text-base sm:text-lg text-white/95 leading-relaxed max-w-md transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Thoughtful, punctual dental care in Malabar Hill, Mumbai. Call <span className="font-bold text-white">{CLINIC_DATA.phone}</span> or reserve your appointment directly.
          </p>

          <div
            className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-widest hover:bg-white transition-all transform hover:scale-[1.02] shadow-xl cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK APPOINTMENT</span>
            </button>

            <a
              href={`tel:${CLINIC_DATA.phoneRaw}`}
              className="inline-flex items-center gap-2 text-white text-xs sm:text-sm font-bold uppercase tracking-widest border-b border-white/80 pb-1 hover:text-[#E8F75B] hover:border-[#E8F75B] transition-colors"
            >
              <Phone className="w-4 h-4" />
              CALL CLINIC
            </a>
          </div>
        </div>

        {/* Right Column: LARGE REAL PATIENT PHOTOGRAPH (NO tooth, NO workers) */}
        <div className="lg:col-span-6 relative h-[280px] sm:h-[340px] md:h-[400px] flex items-center justify-center">
          <div className="relative w-[280px] sm:w-[360px] md:w-[420px] h-[260px] sm:h-[320px] md:h-[360px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
            <img
              src={ASSETS.finalSmile}
              alt="Confident patient smile after gentle dental care"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Small Floating Lime Badge */}
          <div
            onClick={onOpenBooking}
            className="absolute -bottom-3 right-4 sm:right-10 px-5 py-3 bg-[#E8F75B] text-[#111318] rounded-full flex items-center gap-2 shadow-2xl cursor-pointer hover:scale-105 transition-transform border-2 border-white text-xs font-extrabold uppercase tracking-wider"
          >
            <span>MALABAR HILL</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </section>
  );
}
