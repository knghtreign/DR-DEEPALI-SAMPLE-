import { useFadeIn } from '../hooks/useFadeIn';
import { CLINIC_DATA } from '../data/clinicData';
import { ASSETS } from '../data/assets';
import { ArrowUpRight, Phone, Calendar, Sparkles, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export default function FinalCtaSection({ onOpenBooking }: FinalCtaSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);

  return (
    <section
      ref={ref}
      className="relative w-full py-20 sm:py-28 px-3 sm:px-6 md:px-10 bg-[#0E1015] text-white overflow-hidden"
    >
      {/* Ambient background studio glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#27649C]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E8F75B]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto bg-gradient-to-br from-[#181B22] to-[#111318] rounded-[44px] p-8 sm:p-14 md:p-16 border border-white/10 shadow-2xl overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Reassuring Core Message */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-7">
            
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8F75B] border border-white/15 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-[#38C29E]" />
              <span>THE FIRST STEP IS SIMPLE</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.02] text-white transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              You don’t need to know what’s wrong.
              <span className="block text-[#E8F75B] mt-2">
                You just need to take the first step.
              </span>
            </h2>

            <p
              className={`text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-xl transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Visit our Malabar Hill clinic for a calm, pressure-free consultation. We’ll look together, explain everything clearly, and let you decide what feels right.
            </p>

            {/* Action Buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-[#E8F75B] text-[#0E1015] hover:bg-white rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-all duration-200 flex items-center gap-2 shadow-xl hover:-translate-y-1 active:scale-98 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a visit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${CLINIC_DATA.phoneRaw}`}
                className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 flex items-center gap-2 border border-white/15 hover:-translate-y-1"
              >
                <Phone className="w-4 h-4 text-[#38C29E]" />
                <span>Talk to us ({CLINIC_DATA.phone})</span>
              </a>
            </div>

            {/* Address Micro-Bar */}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 pt-2">
              <MapPin className="w-3.5 h-3.5 text-[#38C29E]" />
              <span>{CLINIC_DATA.address}</span>
            </div>

          </div>

          {/* Right Column: Studio Mini Visual Emblem */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="w-48 sm:w-60 h-48 sm:h-60 rounded-full bg-[#6EA8DA] p-4 flex items-center justify-center shadow-2xl border-4 border-white/20 animate-float-tooth">
              <img
                src={ASSETS.heroTooth}
                alt="Signature glossy tooth"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain filter drop-shadow-xl"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
