import { useState, useEffect } from 'react';
import { Calendar, ArrowUpRight, Sparkles } from 'lucide-react';

interface FloatingAppointmentWidgetProps {
  onOpenBooking: () => void;
}

export default function FloatingAppointmentWidget({ onOpenBooking }: FloatingAppointmentWidgetProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal after user scrolls past 300px from top
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        onClick={onOpenBooking}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group bg-[#0E1015] hover:bg-[#E8F75B] text-white hover:text-[#0E1015] rounded-full p-2.5 sm:p-3 shadow-2xl border-2 border-white/20 hover:border-[#0E1015] transition-all duration-300 flex items-center gap-2.5 hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Book your appointment"
      >
        {/* Animated Icon Ring */}
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 group-hover:bg-[#0E1015] text-[#E8F75B] flex items-center justify-center transition-colors">
          <Calendar className="w-4 h-4" />
        </div>

        {/* Text Label on hover / expansion */}
        <div className="flex items-center gap-1.5 pr-2 sm:pr-3 text-xs sm:text-sm font-black uppercase tracking-wider">
          <span>Book Appointment</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        {/* Subtle Lime Pulse Pill indicator */}
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#E8F75B] rounded-full ring-2 ring-[#0E1015] animate-ping pointer-events-none" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#E8F75B] rounded-full ring-2 ring-[#0E1015] pointer-events-none" />
      </button>
    </div>
  );
}
