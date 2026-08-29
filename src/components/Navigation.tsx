import { useState, useEffect } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Phone, ArrowUpRight, Sparkles, Compass } from 'lucide-react';

interface NavigationProps {
  onOpenBooking: () => void;
}

export default function Navigation({ onOpenBooking }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = [
        'intent-selector',
        'mouth-explorer',
        'decay-progression',
        'outcomes-guide',
        'people-section',
        'visit-timeline',
        'i-dont-know',
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 400) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#intent-selector', id: 'intent-selector', label: 'Concerns' },
    { href: '#mouth-explorer', id: 'mouth-explorer', label: 'Anatomy' },
    { href: '#decay-progression', id: 'decay-progression', label: 'Progression' },
    { href: '#outcomes-guide', id: 'outcomes-guide', label: 'Care' },
    { href: '#people-section', id: 'people-section', label: 'The People' },
    { href: '#visit-timeline', id: 'visit-timeline', label: 'The Visit' },
    { href: '#i-dont-know', id: 'i-dont-know', label: 'Guide Me' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-3 transition-all duration-300 pointer-events-none">
      <nav
        className={`w-full max-w-[1340px] mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 pointer-events-auto ${
          isScrolled
            ? 'bg-[#0E1015]/90 backdrop-blur-2xl text-white shadow-2xl border border-white/15'
            : 'bg-white/70 backdrop-blur-xl text-[#0E1015] shadow-sm border border-white/80'
        }`}
      >
        {/* Brand & Concept Identity */}
        <a
          href="#"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-black text-xs sm:text-sm transition-transform group-hover:scale-105 ${
              isScrolled
                ? 'bg-[#E8F75B] text-[#0E1015]'
                : 'bg-[#0E1015] text-[#E8F75B]'
            }`}
          >
            D
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xs sm:text-sm tracking-tight leading-none">
                DeepPlas
              </span>
              <span
                className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-widest ${
                  isScrolled
                    ? 'bg-white/10 text-white/80'
                    : 'bg-[#0E1015]/5 text-[#0E1015]/70'
                }`}
              >
                Malabar Hill
              </span>
            </div>
            <span
              className={`text-[10px] hidden sm:block font-medium tracking-wide mt-0.5 ${
                isScrolled ? 'text-white/60' : 'text-[#0E1015]/60'
              }`}
            >
              Understand your mouth
            </span>
          </div>
        </a>

        {/* Section Navigation Items */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 ${
                  isActive
                    ? isScrolled
                      ? 'bg-[#E8F75B] text-[#0E1015] font-extrabold shadow-sm'
                      : 'bg-[#0E1015] text-white font-extrabold shadow-sm'
                    : isScrolled
                    ? 'text-white/70 hover:text-white hover:bg-white/10'
                    : 'text-[#0E1015]/70 hover:text-[#0E1015] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Phone Link */}
          <a
            href={`tel:${CLINIC_DATA.phoneRaw}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 ${
              isScrolled
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-black/5 text-[#0E1015] hover:bg-black/10'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-[#38C29E]" />
            <span className="hidden sm:inline">{CLINIC_DATA.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>

          {/* Primary Action Button */}
          <button
            onClick={onOpenBooking}
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-md ${
              isScrolled
                ? 'bg-[#E8F75B] text-[#0E1015] hover:bg-white'
                : 'bg-[#0E1015] text-white hover:bg-[#E8F75B] hover:text-[#0E1015]'
            }`}
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
