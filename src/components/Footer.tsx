import { CLINIC_DATA } from '../data/clinicData';
import { ArrowUp, MapPin, Phone, Clock } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="relative w-full pt-8 pb-12 px-3 sm:px-6 md:px-10 bg-transparent text-white"
    >
      <div className="w-full max-w-[1380px] mx-auto bg-[#111318] rounded-[36px] p-8 sm:p-12 md:p-14 shadow-2xl border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8F75B] block">
              MALABAR HILL · MUMBAI
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {CLINIC_DATA.name}
            </h3>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              {CLINIC_DATA.tagline} Verified 5.0 Google rating across 83 patient reviews.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-xs uppercase tracking-widest hover:bg-white transition-all shadow"
              >
                BOOK APPOINTMENT
              </button>
            </div>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm text-gray-300">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-white mb-2">
              CLINIC LOCATION & CONTACT
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#6EA8DA] flex-shrink-0 mt-0.5" />
              <div className="leading-snug">
                {CLINIC_DATA.addressLines.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <Phone className="w-4 h-4 text-[#6EA8DA] flex-shrink-0" />
              <a
                href={`tel:${CLINIC_DATA.phoneRaw}`}
                className="text-white font-bold hover:text-[#E8F75B] transition-colors"
              >
                {CLINIC_DATA.phone}
              </a>
            </div>
          </div>

          {/* Hours & Navigation */}
          <div className="md:col-span-3 space-y-3 text-xs sm:text-sm text-gray-300">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-white mb-2">
              HOURS OF OPERATION
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#6EA8DA] flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div>{CLINIC_DATA.hours.weekdays}</div>
                <div>{CLINIC_DATA.hours.saturday}</div>
                <div className="text-gray-500">{CLINIC_DATA.hours.sunday}</div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider text-gray-400">
              <a href="#hero-section" className="hover:text-white transition-colors">
                Top
              </a>
              <a href="#about-clinic" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#cleaning-experience" className="hover:text-white transition-colors">
                Care
              </a>
              <a href="#clinic-explorer" className="hover:text-white transition-colors">
                Explorer
              </a>
              <a href="#clinic-location" className="hover:text-white transition-colors">
                Location
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <div>
            © {new Date().getFullYear()} {CLINIC_DATA.name}. All verified clinic information.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#E8F75B] transition-colors font-bold uppercase tracking-widest text-[11px]"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
