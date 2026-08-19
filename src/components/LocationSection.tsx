import { CLINIC_DATA } from '../data/clinicData';
import { MapPin, Phone, Clock, ArrowUpRight, Navigation, ShieldCheck } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

export default function LocationSection() {
  const { ref, isVisible } = useFadeIn(0.15);

  return (
    <section
      id="clinic-location"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="location-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[580px] md:h-[640px] bg-[#AECBE0] rounded-[36px] p-6 sm:p-10 md:p-12 shadow-xl border border-white/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Left Column: Interactive Map Frame */}
        <div className="lg:col-span-6 h-[320px] sm:h-[400px] md:h-[480px] w-full rounded-[28px] overflow-hidden shadow-2xl border-4 border-white relative group bg-slate-900">
          <iframe
            title="Dr Deepal Dental Clinic Map Location"
            src="https://maps.google.com/maps?q=Dr.+Deepal's+Dental+Clinic+Shop+No+9+Gate+No+2+LD+Ruparel+Marg+Malabar+Hill+Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 filter saturate-[1.15] contrast-[1.05] transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Floating Map Pin Badge with Pulse Animation */}
          <div className="absolute top-4 left-4 glass-badge px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-extrabold text-[#111318] pointer-events-none border border-white">
            <div className="relative flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping absolute" />
              <div className="w-2.5 h-2.5 rounded-full bg-rose-600 relative" />
            </div>
            <MapPin className="w-4 h-4 text-rose-600" />
            <span>Malabar Hill · Gate No. 2</span>
          </div>

          <a
            href={CLINIC_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-[#111318] text-[#E8F75B] px-4 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#E8F75B] hover:text-[#111318] transition-all shadow-xl hover:scale-105 group"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open in Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Right Column: Location Card with Hover Lift */}
        <div className="lg:col-span-6 relative flex flex-col justify-center">
          <div className="bg-white/95 backdrop-blur-md rounded-[32px] p-6 sm:p-8 md:p-10 shadow-xl border border-white/80 space-y-6 hover:shadow-2xl hover:translate-y-[-4px] transition-all duration-300">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#6EA8DA] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>MALABAR HILL, MUMBAI</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
                {CLINIC_DATA.name}
              </h2>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <div className="p-2 rounded-xl bg-slate-100 text-[#6EA8DA]">
                <MapPin className="w-4 h-4 flex-shrink-0" />
              </div>
              <div className="leading-relaxed">
                {CLINIC_DATA.addressLines.map((line, idx) => (
                  <div key={idx} className={idx === 0 ? 'font-bold text-[#111318]' : ''}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 text-sm text-gray-700">
              <div className="p-2 rounded-xl bg-slate-100 text-[#6EA8DA]">
                <Phone className="w-4 h-4 flex-shrink-0" />
              </div>
              <a
                href={`tel:${CLINIC_DATA.phoneRaw}`}
                className="font-extrabold text-base text-[#111318] hover:text-[#6EA8DA] transition-colors"
              >
                {CLINIC_DATA.phone}
              </a>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
              <div className="p-2 rounded-xl bg-slate-100 text-[#6EA8DA]">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
              </div>
              <div className="space-y-1">
                <div className="font-bold text-[#111318]">{CLINIC_DATA.hours.weekdays}</div>
                <div className="font-bold text-[#111318]">{CLINIC_DATA.hours.saturday}</div>
                <div className="text-gray-500">{CLINIC_DATA.hours.sunday}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={CLINIC_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111318] text-[#E8F75B] rounded-full text-xs font-extrabold uppercase tracking-widest hover:bg-[#E8F75B] hover:text-[#111318] transition-all shadow-md hover:scale-105 group"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`tel:${CLINIC_DATA.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-[#111318] rounded-full text-xs font-extrabold uppercase tracking-widest transition-all hover:scale-105"
              >
                <Phone className="w-4 h-4 text-[#6EA8DA]" />
                <span>CALL CLINIC</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
