import React, { useState, useEffect, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { CLINIC_DATA } from '../data/clinicData';
import { Star, Phone, ArrowUpRight, ShieldCheck, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [ripple, setRipple] = useState(false);
  const [toothOffset, setToothOffset] = useState({ x: 0, y: 0 });
  const [hoveredWorker, setHoveredWorker] = useState<string | null>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 60);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Subtle Mouse Move Parallax for Tooth (Max ±5px)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    setToothOffset({
      x: Math.max(-5, Math.min(5, deltaX * 5)),
      y: Math.max(-5, Math.min(5, deltaY * 5)),
    });
  };

  const handleMouseLeave = () => {
    setToothOffset({ x: 0, y: 0 });
  };

  const handleCtaClick = () => {
    setRipple(true);
    setTimeout(() => {
      setRipple(false);
      onOpenBooking();
    }, 350);
  };

  return (
    <header className="relative w-full pt-3 pb-6 px-3 sm:px-6 md:px-10 flex flex-col items-center select-none overflow-x-hidden">
      {/* 
        04. NAVBAR WITH PRECISE MICRO-INTERACTIONS
        - Initial load: slight fade + slide down
        - On scroll: compact, more opaque, backdrop blur, subtle shadow
        - Navigation item hover: text lifts 1-2px + lime underline expands 0->100% (200ms)
        - BOOK VISIT button: lifts 2px, arrow moves 4px upper-right, shadow increases
        - PHONE: phone icon rotates, number gets brighter
      */}
      <nav
        className={`w-full max-w-[1380px] mx-auto z-40 transition-all duration-300 flex items-center justify-between px-5 sm:px-8 rounded-full mb-3 ${
          isScrolled
            ? 'fixed top-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xl shadow-xl border border-white/70 py-2.5 max-w-[1320px]'
            : 'bg-white/30 backdrop-blur-md border border-white/40 py-3.5 shadow-sm'
        } ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
      >
        {/* Brand Name & Location */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#111318] text-[#E8F75B] flex items-center justify-center font-black text-sm shadow-md transition-transform hover:scale-105">
            D
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#111318] block leading-none">
              {CLINIC_DATA.name}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#111318]/70 block mt-0.5">
              Malabar Hill · Mumbai
            </span>
          </div>
        </div>

        {/* Navigation Links with Upward Shift & Expanding Lime Underline */}
        <div className="hidden md:flex items-center gap-7 text-xs font-extrabold tracking-wider text-[#111318]/85 uppercase">
          {[
            { href: '#what-to-expect', label: 'What to Expect' },
            { href: '#services-section', label: 'Services' },
            { href: '#meet-the-clinic', label: 'The Clinic' },
            { href: '#before-after-results', label: 'Results' },
            { href: '#clinic-location', label: 'Location' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative group py-1 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="group-hover:text-black transition-colors duration-200">
                {item.label}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#111318] rounded-full transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Phone Number with Gentle Icon Rotation */}
          <a
            href={`tel:${CLINIC_DATA.phoneRaw}`}
            className="group flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/60 hover:bg-white text-xs font-bold tracking-wide text-[#111318] border border-white/60 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#6EA8DA] transition-transform duration-300 group-hover:rotate-12" />
            <span className="hidden sm:inline group-hover:text-black font-extrabold transition-colors">
              {CLINIC_DATA.phone}
            </span>
            <span className="sm:hidden">Call</span>
          </a>

          {/* Book Visit Button with 2px Lift & 4px Diagonal Arrow Shift */}
          <button
            onClick={onOpenBooking}
            className="group flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#111318] hover:bg-[#E8F75B] text-white hover:text-[#111318] text-xs font-extrabold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-98 shadow-md cursor-pointer"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </nav>

      {/* 
        ========================================================
        BLUE HERO STAGE CONTAINER 
        - position: relative
        - overflow: hidden
        - no viewport overflow or horizontal scroll
        ========================================================
      */}
      <div
        id="hero-stage"
        ref={heroContainerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-[1380px] bg-[#6EA8DA] rounded-[32px] sm:rounded-[40px] md:rounded-[44px] overflow-hidden shadow-2xl border border-white/30 p-6 sm:p-9 md:p-12 lg:p-14 transition-all"
      >
        {/* Subtle Horizontal Drifting Background Dashed Lines (15-20px slow drift) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="w-[140%] h-full opacity-15 animate-drift-lines"
            viewBox="0 0 1400 800"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M -100 340 Q 350 140 750 460 T 1450 260"
              stroke="white"
              strokeWidth="1.5"
              strokeDasharray="8 8"
            />
            <path
              d="M -50 640 Q 480 440 880 680 T 1500 540"
              stroke="white"
              strokeWidth="1.5"
              strokeDasharray="12 12"
            />
          </svg>

          {/* Micro-sparkles & subtle floating orbs */}
          <div className="absolute top-[20%] left-[45%] w-2 h-2 rounded-full bg-white/70 animate-sparkle-1" />
          <div className="absolute top-[60%] left-[30%] w-1.5 h-1.5 rounded-full bg-[#E8F75B] animate-sparkle-2" />
          <div className="absolute top-[35%] right-[15%] w-2 h-2 rounded-full bg-white/80 animate-sparkle-3" />
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none animate-float-orb" />
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#E8F75B]/10 rounded-full blur-3xl pointer-events-none animate-float-orb" />
        </div>

        {/* HERO GRID LAYOUT */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[560px] sm:min-h-[600px] lg:min-h-[620px]">
          
          {/* ====================================================
              LEFT COLUMN: Confident Editorial Typography & Actions
              ==================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 sm:space-y-6">
            
            {/* Glassmorphic Eyebrow Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-[10px] sm:text-[11px] font-extrabold tracking-[0.22em] text-[#111318] uppercase w-max shadow-sm transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#111318]" />
              <span>MALABAR HILL · ESTABLISHED DENTAL PRACTICE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[70px] font-black tracking-tight leading-[0.93] text-white">
              <span
                className={`block transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
              >
                Feel
              </span>
              <span
                className={`block transition-all duration-700 delay-75 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
              >
                confident
              </span>
              <span
                className={`block text-[#111318] transition-all duration-700 delay-150 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
              >
                before you book.
              </span>
            </h1>

            {/* Supporting Description */}
            <p
              className={`text-sm sm:text-base md:text-lg text-white/95 leading-relaxed max-w-lg font-medium transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
              }`}
            >
              Attentive consultations, modern dental hygiene, and gentle precision on the ground floor near Priyadarshini Park.
            </p>

            {/* Primary Action Button & Opening Hours */}
            <div
              className={`flex flex-wrap items-center gap-3 sm:gap-4 pt-2 transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
              }`}
            >
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:-translate-y-0.5 active:scale-98 transition-all duration-200 shadow-xl cursor-pointer group"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                <span className="glass-badge px-3.5 py-2 rounded-full shadow-sm hover:bg-white/30 transition-colors">
                  MON–FRI 11 AM–7 PM
                </span>
                <span className="glass-badge px-3.5 py-2 rounded-full shadow-sm hidden sm:inline hover:bg-white/30 transition-colors">
                  SAT 11 AM–4 PM
                </span>
              </div>
            </div>
          </div>

          {/* ====================================================
              RIGHT COLUMN: Studio Hero Visual Stage
              - ONE Clean Verified Trust Pill (★★★★★ 5.0 | 83 verified reviews)
              - Ultra-Glossy Bright-White Molar Tooth with Subtle Parallax (±5px)
              - Miniature Workers with Micro-Tooltips on Hover
              - Clean Smiling Patient (No checkerboard!) with "Feel confident." tooltip
              - Circular Booking CTA with Independent Rotation & Ripple Click
              ==================================================== */}
          <div className="lg:col-span-6 relative w-full h-[400px] sm:h-[480px] md:h-[530px] lg:h-[570px] flex items-center justify-center">
            
            {/* 
              03. ONE CLEAN TRUST INDICATOR (Positioned Away from Headline)
              - Horizontal glass pill
              - ★★★★★ 5.0
              - 83 verified reviews
              - On hover: lifts 3px, stars brighten, shadow increases
            */}
            <div
              className={`absolute top-0 right-0 sm:right-2 z-30 transition-all duration-300 ${
                isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 -translate-y-4'
              }`}
            >
              <div className="glass-badge hover:bg-white/35 rounded-full px-4 py-2 shadow-lg border border-white/60 flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default group">
                <div className="flex items-center gap-0.5 text-[#111318]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318] transition-transform duration-200 group-hover:scale-110"
                    />
                  ))}
                </div>
                <div className="text-xs font-extrabold text-[#111318] flex items-center gap-1.5 border-l border-[#111318]/20 pl-2">
                  <span>5.0</span>
                  <span className="text-[11px] font-bold text-[#111318]/75">
                    · 83 verified reviews
                  </span>
                </div>
              </div>
            </div>

            {/* 
              01 & 05. GLOSSY HERO TOOTH WITH CURSOR PARALLAX (Max ±5px)
              - Ambient float (8px vertical, 5.2s loop)
              - Interactive worker hotspots with micro-tooltips
            */}
            <div
              className={`relative w-[280px] sm:w-[360px] md:w-[420px] lg:w-[460px] h-[340px] sm:h-[420px] md:h-[480px] lg:h-[510px] flex items-center justify-center transition-all duration-700 ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{
                transform: `translate3d(${toothOffset.x}px, ${toothOffset.y}px, 0)`,
                transition: 'transform 0.15s ease-out',
              }}
            >
              <div className="relative w-full h-full animate-float-tooth flex items-center justify-center">
                
                {/* Master High-Res Studio Glossy Tooth & Workers Artwork */}
                <img
                  src={ASSETS.heroTooth}
                  alt="Dr. Deepal signature glossy dental tooth with specialists at work"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-3xl filter drop-shadow-[0_24px_45px_rgba(0,0,0,0.30)] select-none pointer-events-none"
                />

                {/* Subtle Interactive Enamel Sparkles */}
                <div className="absolute top-[28%] right-[32%] text-white animate-sparkle-1 pointer-events-none">
                  <Sparkles className="w-5 h-5 text-[#E8F75B]" />
                </div>
                <div className="absolute top-[48%] left-[36%] text-white animate-sparkle-2 pointer-events-none">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>

                {/* Micro-Interactive Worker Hotspot Tooltips */}
                {/* Worker Top (Polish) */}
                <div
                  onMouseEnter={() => setHoveredWorker('Gentle cleaning & polish')}
                  onMouseLeave={() => setHoveredWorker(null)}
                  className="absolute top-[18%] left-[46%] w-10 h-10 rounded-full cursor-pointer z-20 group flex items-center justify-center"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E8F75B] ring-4 ring-[#111318]/30 group-hover:scale-125 transition-transform" />
                  {hoveredWorker === 'Gentle cleaning & polish' && (
                    <div className="absolute -top-7 whitespace-nowrap bg-[#111318] text-[#E8F75B] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg border border-white/20 animate-fadeIn pointer-events-none">
                      Gentle cleaning
                    </div>
                  )}
                </div>

                {/* Worker Left (Scaling) */}
                <div
                  onMouseEnter={() => setHoveredWorker('Precision scaling')}
                  onMouseLeave={() => setHoveredWorker(null)}
                  className="absolute top-[45%] left-[24%] w-10 h-10 rounded-full cursor-pointer z-20 group flex items-center justify-center"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E8F75B] ring-4 ring-[#111318]/30 group-hover:scale-125 transition-transform" />
                  {hoveredWorker === 'Precision scaling' && (
                    <div className="absolute -top-7 whitespace-nowrap bg-[#111318] text-[#E8F75B] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg border border-white/20 animate-fadeIn pointer-events-none">
                      Precision care
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 
              02. CLEAN PATIENT IMAGE (NO CHECKERBOARD!)
              - Flawless clean background matching sky blue
              - Subtle floating animation (translateY: 0 -> -6px -> 0, 5s loop)
              - On hover: scale 1.02, subtle shadow, tiny label: "Feel confident."
            */}
            <div
              className={`absolute bottom-0 left-0 sm:left-2 w-28 sm:w-36 md:w-44 lg:w-48 z-30 animate-float-patient transition-all duration-300 hover:scale-[1.02] cursor-pointer group ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Hover Tooltip: "Feel confident." */}
              <div className="absolute -top-8 left-2 bg-[#111318] text-white text-[11px] font-extrabold tracking-wide px-3 py-1 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-white/20 pointer-events-none flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-3 h-3 text-[#E8F75B]" />
                <span>Feel confident.</span>
              </div>

              {/* Clean Cutout Patient */}
              <img
                src={ASSETS.heroPatient}
                alt="Smiling patient with radiant healthy teeth"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-2xl filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)] pointer-events-none transition-transform duration-300"
              />
            </div>

            {/* 
              06. INTERACTIVE CIRCULAR BOOK APPOINTMENT BUTTON
              - Outer circle: Lime background (#E8F75B), rotating circular text (22s loop)
              - Center: Dark circular button with arrow pointing upper-right
              - Hover: scale 1.06, faster rotation, arrow moves diagonally 3-5px, soft glow
              - Click: ripple effect then booking modal opens
            */}
            <div
              onClick={handleCtaClick}
              className={`absolute bottom-2 right-2 sm:bottom-4 sm:right-6 w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 bg-[#E8F75B] rounded-full flex items-center justify-center cursor-pointer shadow-2xl hover:scale-[1.06] active:scale-95 transition-all duration-300 z-30 border-4 border-[#6EA8DA] animate-float-cta group ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            >
              {/* Click Ripple Effect */}
              {ripple && (
                <div className="absolute inset-0 rounded-full border-4 border-white animate-ripple pointer-events-none" />
              )}

              {/* Independently Rotating SVG Circular Typography */}
              <svg
                className="w-full h-full absolute inset-0 animate-spin-slow pointer-events-none group-hover:[animation-duration:9s]"
                viewBox="0 0 100 100"
              >
                <defs>
                  <path
                    id="heroCircleTextPath"
                    d="M 50, 50 m -37, 0 a 37,37 0 0,1 74,0 a 37,37 0 0,1 -74,0"
                  />
                </defs>
                <text fontSize="7.2" fontWeight="900" letterSpacing="2.2" fill="#111318">
                  <textPath xlinkHref="#heroCircleTextPath">
                    BOOK YOUR CONSULTATION • MALABAR HILL • 
                  </textPath>
                </text>
              </svg>

              {/* Center Dark Circle with Arrow (Moves 4px diagonally on hover) */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#111318] text-[#E8F75B] flex items-center justify-center group-hover:ring-4 group-hover:ring-[#E8F75B]/60 transition-all duration-200 shadow-md">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
