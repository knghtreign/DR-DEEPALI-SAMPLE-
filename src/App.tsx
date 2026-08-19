import { useState, useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CursorFollower from './components/CursorFollower';
import HeroSection from './components/HeroSection';
import TrustRibbon from './components/TrustRibbon';
import MeetClinicSection from './components/MeetClinicSection';
import ScrollingMarqueeStrip from './components/ScrollingMarqueeStrip';
import WhatToExpectSection from './components/WhatToExpectSection';
import ToothTipCard from './components/ToothTipCard';
import ServicesSection from './components/ServicesSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import PatientDecisionSection from './components/PatientDecisionSection';
import ClinicGallerySection from './components/ClinicGallerySection';
import GoogleTrustSection from './components/GoogleTrustSection';
import ClinicExplorerSection from './components/ClinicExplorerSection';
import FaqSection from './components/FaqSection';
import LocationSection from './components/LocationSection';
import AppointmentSection from './components/AppointmentSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';
import { CLINIC_DATA } from './data/clinicData';
import { Phone, Calendar } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);
  const [isAppointmentInView, setIsAppointmentInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowFloatingBar(true);
      } else {
        setShowFloatingBar(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer to hide floating bar when appointment section is in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsAppointmentInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const aptEl = document.getElementById('appointment-section');
    if (aptEl) {
      observer.observe(aptEl);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#C9D7A6] font-['Manrope',sans-serif] text-[#111318] selection:bg-[#E8F75B] selection:text-[#111318] flex flex-col overflow-x-hidden">
      {/* 00. Top Lime Scroll Progress Line & Subtle Desktop Cursor Follower */}
      <ScrollProgress />
      <CursorFollower />

      {/* 01 — HERO (Signature Tooth + 4 Miniature Specialists + Patient Cutout + Circular CTA ONLY HERE) */}
      <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 02 — TRUST RIBBON (Continuous 30s Marquee with Verified Google Proof) */}
      <TrustRibbon />

      {/* 03 — MEET THE CLINIC (“A clinic designed around your comfort” + 3 Glass Stats) */}
      <MeetClinicSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 04 — SUBTLE SCROLLING MARQUEE STRIP */}
      <ScrollingMarqueeStrip theme="mint" />

      {/* 05 — WHAT TO EXPECT (4 Steps: 01 BOOK, 02 ARRIVE, 03 DISCUSS, 04 PLAN with real clinic photos) */}
      <WhatToExpectSection />

      {/* 06 — PLAYFUL “TOOTH TIP” 3D FLIPPING CARD */}
      <ToothTipCard />

      {/* 07 — INTERACTIVE SERVICES (6 Cards with hover lift, image zoom, and smooth inline detail expansion) */}
      <ServicesSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 08 — BEFORE & AFTER INTERACTION (Tasteful draggable comparison slider) */}
      <BeforeAfterSection />

      {/* 09 — PATIENT DECISION GUIDE (“Before you book, here’s what you probably want to know”) */}
      <PatientDecisionSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 10 — REAL CLINIC GALLERY (“See where you're going.” Editorial Collage & Lightbox) */}
      <ClinicGallerySection />

      {/* 11 — GOOGLE PROOF (Large 5.0 & 83 Reviews with Real Clinic Backdrop & Animated Counters) */}
      <GoogleTrustSection />

      {/* 12 — CLINIC EXPLORER (Interactive Space Selectors) */}
      <ClinicExplorerSection />

      {/* 13 — FAQ ACCORDION (“How do I book?”, “Where is the clinic?”, etc.) */}
      <FaqSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 14 — LOCATION (Interactive Map & Malabar Hill Verified Address) */}
      <LocationSection />

      {/* 15 — APPOINTMENT (Dark Ink Stage & Direct Booking Form) */}
      <AppointmentSection />

      {/* 16 — FINAL CTA (“Make the next step simple.” Patient Photography & CTA) */}
      <FinalCtaSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 17 — FOOTER (Verified Clinic Info, Hours, Address & Quick Links) */}
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Interactive Global Appointment Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      {/* Floating Booking Control */}
      {showFloatingBar && !isAppointmentInView && (
        <div
          id="floating-booking-control"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-[#111318]/95 backdrop-blur-md text-white px-4 py-3 rounded-full shadow-2xl border border-white/20 animate-fadeIn"
        >
          <a
            href={`tel:${CLINIC_DATA.phoneRaw}`}
            className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white hover:text-[#E8F75B] transition-colors pr-2 border-r border-white/20"
          >
            <Phone className="w-3.5 h-3.5 text-[#E8F75B]" />
            <span className="hidden sm:inline">{CLINIC_DATA.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            onClick={() => setIsBookingOpen(true)}
            className="flex items-center gap-1.5 bg-[#E8F75B] text-[#111318] px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider hover:bg-white transition-all shadow cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Visit</span>
          </button>
        </div>
      )}
    </div>
  );
}
