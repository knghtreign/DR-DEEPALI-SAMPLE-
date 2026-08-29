import { useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CursorFollower from './components/CursorFollower';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import IntentSelectorSection from './components/IntentSelectorSection';
import MouthExplorerSection from './components/MouthExplorerSection';
import DecayProgressionSection from './components/DecayProgressionSection';
import ProblemOutcomesSection from './components/ProblemOutcomesSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import PeopleBehindSection from './components/PeopleBehindSection';
import VisitTimelineSection from './components/VisitTimelineSection';
import EditorialProofSection from './components/EditorialProofSection';
import IDontKnowSection from './components/IDontKnowSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';
import ConfidenceMeter from './components/ConfidenceMeter';
import FloatingAppointmentWidget from './components/FloatingAppointmentWidget';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F4F5F8] font-['Manrope',sans-serif] text-[#0E1015] selection:bg-[#E8F75B] selection:text-[#0E1015] flex flex-col overflow-x-hidden">
      
      {/* 00. Top Scroll Progress Indicator & Gentle Cursor Follower */}
      <ScrollProgress />
      <CursorFollower />

      {/* 01. Integrated Dynamic Navigation Pill */}
      <Navigation onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 02. HERO SECTION — EXACT 3D TOOTH PRESERVED + "Understand your mouth" Concept */}
      <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 03. SECTION 1 — “WHAT BRINGS YOU HERE?” (Interactive Intent Navigation) */}
      <IntentSelectorSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 04. SECTION 2 — INTERACTIVE MOUTH EXPLORER (Plain-English Dental Anatomy) */}
      <MouthExplorerSection />

      {/* 05. SECTION 3 — “SEE WHAT HAPPENS” (Interactive Decay Progression Scrubber) */}
      <DecayProgressionSection />

      {/* 06. SECTION 4 — “WHAT CAN WE DO?” (Outcome-First Treatment Guide) */}
      <ProblemOutcomesSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 07. INTERACTIVE SCANNER — BEFORE & AFTER RESULTS COMPARISON */}
      <BeforeAfterSection />

      {/* 08. SECTION 5 — “MEET THE PEOPLE” (The People Behind The Treatment) */}
      <PeopleBehindSection />

      {/* 09. SECTION 6 — “WHAT A VISIT ACTUALLY FEELS LIKE” (Interactive Journey Timeline) */}
      <VisitTimelineSection />

      {/* 10. SECTION 7 — REAL PEOPLE / PROOF (Editorial Testimonials) */}
      <EditorialProofSection />

      {/* 11. SECTION 8 — THE “I DON'T KNOW” EXPERIENCE (Guided 3-Question Diagnostic Starting Point) */}
      <IDontKnowSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 12. FAQ ACCORDION (Clear, Patient-Centric Answers) */}
      <FaqSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 13. FINAL CTA (“You don’t need to know what’s wrong. You just need to take the first step.”) */}
      <FinalCtaSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 14. FOOTER (Ground Floor Malabar Hill Info, Hours, Navigation) */}
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Floating Confidence Meter (How much do you know about your visit?) */}
      <ConfidenceMeter onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Persistent Floating Appointment Action Button */}
      <FloatingAppointmentWidget onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Interactive Global Appointment Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

    </div>
  );
}
