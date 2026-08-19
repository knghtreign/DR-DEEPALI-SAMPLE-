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

  const handleCtaClick = () => {
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
    onOpenBooking();
  };

  return (
    <header className="relative w-full pt-3 pb-6 px-3 sm:px-6 md:px-10 flex flex-col items-center select-none overflow-x-hidden">
      {/* 
        05. NAVBAR WITH SCROLL & HOVER INTERACTIONS 
        - Initial load: slight fade + slide down
        - On scroll: compact, more opaque, backdrop blur increases, shadow
        - Navigation hover: text state change + expanding underline 0 -> 100%
        - BOOK VISIT button: slight lift, arrow movement, shadow increase
      */}
      <nav
        className={`w-full max-w-[1380px] mx-auto z-40 transition-all duration-400 flex items-center justify-between px-5 sm:px-8 rounded-full mb-3 ${
          isScrolled
            ? 'fixed top-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl shadow-xl border border-white/60 py-2.5 max-w-[1320px]'
            : 'bg-white/30 backdrop-blur-md border border-white/40 py-3.5 shadow-sm'
        } ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
        style={{ transitionDuration: '500ms' }}
      >
        {/* Brand Name & Location */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#111318] text-[#E8F75B] flex items-center justify-center font-black text-sm shadow-md">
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

        {/* Navigation Links with Expanding Underline */}
        <div className="hidden md:flex items-center gap-7 text-xs font-extrabold tracking-wider text-[#111318]/85 uppercase">
          <a href="#what-to-expect" className="nav-link-hover hover:text-black transition-colors py-1">
            What to Expect
          </a>
          <a href="#patient-decisions" className="nav-link-hover hover:text-black transition-colors py-1">
            Services
          </a>
          <a href="#clinic-gallery" className="nav-link-hover hover:text-black transition-colors py-1">
            The Clinic
          </a>
          <a href="#services-section" className="nav-link-hover hover:text-black transition-colors py-1">
            Care
          </a>
          <a href="#clinic-location" className="nav-link-hover hover:text-black transition-colors py-1">
            Location
          </a>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${CLINIC_DATA.phoneRaw}`}
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/60 hover:bg-white text-xs font-bold tracking-wide text-[#111318] border border-white/60 transition-all shadow-sm hover:shadow"
          >
            <Phone className="w-3.5 h-3.5 text-[#6EA8DA]" />
            <span className="hidden sm:inline">{CLINIC_DATA.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="group flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#111318] hover:bg-[#E8F75B] text-white hover:text-[#111318] text-xs font-extrabold uppercase tracking-wider transition-all transform hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 shadow-md cursor-pointer"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </nav>

      {/* 
        ========================================================
        BLUE HERO STAGE CONTAINER 
        - position: relative
        - overflow: hidden
        - glassmorphic touches
        - no horizontal scroll or viewport overflow
        ========================================================
      */}
      <div
        id="hero-stage"
        ref={heroContainerRef}
        className="relative w-full max-w-[1380px] bg-[#6EA8DA] rounded-[32px] sm:rounded-[40px] md:rounded-[44px] overflow-hidden shadow-2xl border border-white/30 p-6 sm:p-9 md:p-12 lg:p-14 transition-all"
      >
        {/* Decorative Floating Background Elements (Low Opacity, Subtle Ambient Motion) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Subtle horizontal drifting dashed lines */}
          <svg
            className="w-[140%] h-full opacity-20 animate-drift-lines"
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
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[580px] sm:min-h-[640px] lg:min-h-[660px]">
          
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

            {/* Main Headline (Full visibility, clamp scaling, no cutoff) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[70px] font-black tracking-tight leading-[0.93] text-white">
              <span
                className={`block transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                Feel
              </span>
              <span
                className={`block transition-all duration-700 delay-75 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                confident
              </span>
              <span
                className={`block text-[#111318] transition-all duration-700 delay-150 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                before you book.
              </span>
            </h1>

            {/* Supporting Description with Patient Avatars Cluster */}
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-4 transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <p className="text-sm sm:text-base md:text-lg text-white/95 leading-relaxed max-w-md font-medium">
                Attentive consultations, modern dental hygiene, and gentle precision on the ground floor near Priyadarshini Park.
              </p>

              {/* Patient Proof Pill */}
              <div className="flex items-center gap-2 glass-badge px-3 py-1.5 rounded-full shadow-sm w-max">
                <div className="flex -space-x-1.5 overflow-hidden">
                  <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-[#E8F75B] text-[10px] font-black text-[#111318] flex items-center justify-center">
                    ★
                  </div>
                  <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-slate-900 text-[10px] font-bold text-white flex items-center justify-center">
                    98%
                  </div>
                </div>
                <span className="text-[11px] font-extrabold text-[#111318]">
                  +2k Happy Smiles
                </span>
              </div>
            </div>

            {/* Primary Action Button & Schedule Badges */}
            <div
              className={`flex flex-wrap items-center gap-3 sm:gap-4 pt-2 transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-xl cursor-pointer group"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                <span className="glass-badge px-3 py-2 rounded-full shadow-sm">
                  MON–FRI 11 AM–7 PM
                </span>
                <span className="glass-badge px-3 py-2 rounded-full shadow-sm hidden sm:inline">
                  SAT 11 AM–4 PM
                </span>
              </div>
            </div>
          </div>

          {/* ====================================================
              RIGHT COLUMN: Studio Hero Visual Stage (Matching Reference)
              - Ultra-Glossy Bright-White Molar Tooth on Metallic Implant Base
              - 4 Miniature Workers actively operating with precision handpieces
              - Celebrating Patient in Blue Sweater at lower-left
              - Frosted Glass "98% Loyal Patients" Badge
              - Interactive Rotating Lime Circular CTA with Ripple
              ==================================================== */}
          <div className="lg:col-span-6 relative w-full h-[400px] sm:h-[480px] md:h-[530px] lg:h-[570px] flex items-center justify-center">
            
            {/* Top-Right Frosted Glass Proof Badge */}
            <div
              className={`absolute top-0 right-0 sm:right-2 glass-badge rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2.5 z-30 transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 -translate-y-4'
              }`}
            >
              <div className="flex text-[#111318]">
                <Star className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318]" />
                <Star className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318]" />
                <Star className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318]" />
                <Star className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318]" />
                <Star className="w-3.5 h-3.5 fill-[#E8F75B] text-[#111318]" />
              </div>
              <div className="text-[11px] font-extrabold text-[#111318]">
                5.0 <span className="text-[#111318]/70 font-semibold">(83 Reviews)</span>
              </div>
            </div>

            {/* 
              01. GLOSSY HERO TOOTH COMPOSITION (Matching Reference)
              - Glossy, bright-white rounded molar with natural grooves & anatomy
              - Metallic chrome implant base
              - Miniature dental technicians in cobalt blue actively working on scaffolding & cusps
              - Ambient 2D Float Animation (8–10px vertical, 5.2s loop, ease-in-out)
            */}
            <div
              className={`relative w-[280px] sm:w-[360px] md:w-[420px] lg:w-[460px] h-[340px] sm:h-[420px] md:h-[480px] lg:h-[510px] flex items-center justify-center transition-all duration-900 delay-300 ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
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
              </div>
            </div>

            {/* 
              06. PATIENT CUTOUT (Lower Left of visual stage)
              - Celebrating smiling woman in royal blue sweater matching reference
              - Ambient 5px float
              - Hover scale 1.02
              - Glassmorphic "98% Loyal Patients" floating card
            */}
            <div
              className={`absolute bottom-0 left-0 sm:left-2 w-28 sm:w-36 md:w-44 lg:w-48 z-30 animate-float-patient transition-all duration-800 delay-800 hover:scale-[1.03] cursor-pointer group ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              {/* Glassmorphic 98% Loyal Dental Patients Floating Badge */}
              <div className="absolute -top-10 -left-2 glass-badge rounded-2xl px-3 py-2 shadow-lg border border-white/50 text-[#111318] pointer-events-none transform group-hover:-translate-y-1 transition-transform">
                <div className="text-sm font-black leading-none text-[#111318] flex items-center gap-1">
                  <span>98%</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-[#111318]/80 mt-0.5">
                  Loyal Patients
                </div>
              </div>

              {/* Radiant Celebrating Patient Image */}
              <img
                src={ASSETS.heroPatient}
                alt="Smiling patient celebrating radiant healthy teeth"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-2xl filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.32)] pointer-events-none"
              />
            </div>

            {/* 
              03. REFINED CIRCULAR LIME BOOKING CTA (Matching Reference)
              - Outer circle: Lime background (#E8F75B), rotating circular typography
              - Center: Dark circular button with arrow pointing upper-right
              - Motion: 22s slow continuous spin, float animation
              - Hover: Scale 1.06, rotates faster (9s), center gets soft glow
              - Click: small ripple animation
            */}
            <div
              onClick={handleCtaClick}
              className={`absolute bottom-2 right-2 sm:bottom-4 sm:right-6 w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 bg-[#E8F75B] rounded-full flex items-center justify-center cursor-pointer shadow-2xl hover:scale-[1.06] active:scale-95 transition-all z-30 border-4 border-[#6EA8DA] animate-float-cta group ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
              style={{ transitionDuration: '400ms', transitionDelay: '300ms' }}
            >
              {/* Click Ripple Effect */}
              {ripple && (
                <div className="absolute inset-0 rounded-full border-4 border-white animate-ripple pointer-events-none" />
              )}

              {/* Rotating SVG Circular Badge Text */}
              <svg
                className="w-full h-full absolute inset-0 animate-spin-slow pointer-events-none"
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

              {/* Center Dark Circle with Arrow (Moves 3-5px towards upper-right on hover) */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#111318] text-[#E8F75B] flex items-center justify-center group-hover:ring-4 group-hover:ring-[#E8F75B]/60 transition-all shadow-md">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
