import { CLINIC_DATA } from '../data/clinicData';
import { useFadeIn } from '../hooks/useFadeIn';
import { Star, MapPin, Clock, Phone, ArrowUpRight } from 'lucide-react';

interface ClinicAtAGlanceSectionProps {
  onOpenBooking: () => void;
}

export default function ClinicAtAGlanceSection({ onOpenBooking }: ClinicAtAGlanceSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);

  return (
    <section
      id="clinic-at-a-glance"
      ref={ref}
      className="relative w-full py-6 md:py-10 px-3 sm:px-6 md:px-10"
    >
      {/* Clean Editorial Information Ribbon Stage */}
      <div
        className={`w-full max-w-[1380px] mx-auto bg-[#111318] text-white rounded-[36px] p-6 sm:p-10 md:p-12 shadow-2xl border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Brand & Location Column */}
        <div className="md:col-span-4 flex flex-col justify-center space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E8F75B]">
            CLINIC AT A GLANCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {CLINIC_DATA.name}
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MapPin className="w-4 h-4 text-[#6EA8DA]" />
            <span>Malabar Hill, Mumbai · Near Priyadarshini Park</span>
          </div>
        </div>

        {/* Verified Stats & Hours Column */}
        <div className="md:col-span-5 grid grid-cols-2 gap-4 border-t md:border-t-0 md:border-l md:border-r border-white/15 pt-4 md:pt-0 md:px-6">
          {/* Rating */}
          <div className="space-y-1">
            <div className="flex text-[#E8F75B]">
              <Star className="w-4 h-4 fill-[#E8F75B]" />
              <Star className="w-4 h-4 fill-[#E8F75B]" />
              <Star className="w-4 h-4 fill-[#E8F75B]" />
              <Star className="w-4 h-4 fill-[#E8F75B]" />
              <Star className="w-4 h-4 fill-[#E8F75B]" />
            </div>
            <div className="text-2xl font-extrabold text-white">5.0 Rating</div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">
              83 Google Reviews
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-[#6EA8DA]" />
              <span>Hours</span>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-white">
              {CLINIC_DATA.hours.weekdays}
            </div>
            <div className="text-xs text-gray-300 font-bold">
              {CLINIC_DATA.hours.saturday}
            </div>
          </div>
        </div>

        {/* Direct Action Column */}
        <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
          <a
            href={`tel:${CLINIC_DATA.phoneRaw}`}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-widest transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#E8F75B]" />
            <span>{CLINIC_DATA.phone}</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#E8F75B] hover:bg-[#d5e443] text-[#111318] font-extrabold text-xs uppercase tracking-widest transition-all shadow-lg cursor-pointer"
          >
            <span>BOOK APPOINTMENT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
