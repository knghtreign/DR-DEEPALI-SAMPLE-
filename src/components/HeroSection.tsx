import React, { useState, useEffect, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { CLINIC_DATA } from '../data/clinicData';
import { ArrowUpRight, Sparkles, Compass, HelpCircle, Star, ShieldCheck, Activity, Plus } from 'lucide-react';
import CountUp from './CountUp';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [toothOffset, setToothOffset] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [ripple, setRipple] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 60);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Subtle Mouse Parallax on Tooth (Smooth Spring max ±6px)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    setToothOffset({
      x: Math.max(-6, Math.min(6, deltaX * 6)),
      y: Math.max(-6, Math.min(6, deltaY * 6)),
    });
  };

  const handleMouseLeave = () => {
    setToothOffset({ x: 0, y: 0 });
  };

  const handleCircularCtaClick = () => {
    setRipple(true);
    setTimeout(() => {
      setRipple(false);
      onOpenBooking();
    }, 350);
  };

  const scrollFactor = Math.min(scrollY / 600, 1);

  return (
    <section
      id="hero-stage"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[92vh] sm:min-h-[94vh] pt-24 sm:pt-28 pb-14 px-3 sm:px-6 md:px-10 flex flex-col justify-center items-center overflow-hidden bg-[#EAEFF5]"
    >
      {/* Editorial Grid & Subtle Crosshairs in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Subtle Ambient Gradients */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#6EA8DA]/25 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-[450px] h-[450px] bg-[#E8F75B]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-white/60 rounded-full blur-2xl" />

        {/* Ambient Drifting Dashed Wave Lines */}
        <svg
          className="w-[140%] h-full opacity-20 animate-drift-lines"
          viewBox="0 0 1400 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M -100 360 Q 380 180 780 480 T 1450 300"
            stroke="#0E1015"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <path
            d="M -50 620 Q 520 460 920 680 T 1500 520"
            stroke="#6EA8DA"
            strokeWidth="1.5"
            strokeDasharray="10 10"
          />
        </svg>

        {/* Editorial Crosshairs & Dots */}
        <div className="absolute top-28 left-8 text-black/20 text-xs font-mono hidden md:block">
          <Plus className="w-3.5 h-3.5 inline-block" /> [00]
        </div>
        <div className="absolute top-28 right-12 text-black/20 text-xs font-mono hidden md:block">
          [MALABAR_HILL] <Plus className="w-3.5 h-3.5 inline-block" />
        </div>
        <div className="absolute bottom-16 left-12 text-black/20 text-xs font-mono hidden lg:block">
          + 18.9567° N, 72.8005° E
        </div>

        {/* Floating Ambient Sparkles */}
        <div className="absolute top-[22%] left-[48%] w-2 h-2 rounded-full bg-white animate-sparkle-1" />
        <div className="absolute top-[65%] left-[28%] w-2 h-2 rounded-full bg-[#E8F75B] animate-sparkle-2" />
        <div className="absolute top-[38%] right-[18%] w-1.5 h-1.5 rounded-full bg-[#0E1015] animate-sparkle-3" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 w-full max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Conceptual Human Typography & Guided Entry Points */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 sm:space-y-7">
          
          {/* Subtle Philosophy Pill */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] w-max shadow-sm transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-[#38C29E]" />
            <span>UNDERSTAND YOUR MOUTH · DEEPPLAS DENTAL</span>
          </div>

          {/* Main Statement */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[68px] font-black tracking-tight leading-[0.96] text-[#0E1015]">
            <span
              className={`block transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Your mouth is
            </span>
            <span
              className={`block text-[#27649C] transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              trying to tell you
            </span>
            <span
              className={`block transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              something.
            </span>
          </h1>

          {/* Supporting Text */}
          <p
            className={`text-base sm:text-lg md:text-xl text-[#0E1015]/80 font-medium leading-relaxed max-w-xl transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Understand what’s happening, what it means, and what you can do next. An interactive guide to oral health by Dr. Deepal at Malabar Hill.
          </p>

          {/* Dual Conceptual Action Triggers */}
          <div
            className={`flex flex-wrap items-center gap-3 sm:gap-4 pt-2 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Primary CTA: "Explore your mouth" */}
            <a
              href="#mouth-explorer"
              data-cursor="explore"
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-4 bg-[#0E1015] text-white hover:bg-[#E8F75B] hover:text-[#0E1015] rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-98 shadow-md cursor-pointer group"
            >
              <Compass className="w-4 h-4 text-[#E8F75B] group-hover:text-[#0E1015] transition-colors" />
              <span>Explore your mouth</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            {/* Secondary CTA: "I don't know what I need" */}
            <a
              href="#i-dont-know"
              data-cursor="guide"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-4 bg-white/80 hover:bg-white text-[#0E1015] border border-white/80 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-md active:scale-98 cursor-pointer group"
            >
              <HelpCircle className="w-4 h-4 text-[#6EA8DA]" />
              <span>I don’t know what I need</span>
            </a>
          </div>

          {/* Verified Clinic Credibility Micro-Bar */}
          <div
            className={`flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-[#0E1015]/75 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1.5 rounded-full border border-white/60 shadow-sm">
              <div className="flex items-center text-[#0E1015]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#0E1015] text-[#0E1015]" />
                ))}
              </div>
              <span className="font-extrabold text-[#0E1015] pl-1">
                <CountUp end={5.0} decimals={1} duration={1200} />
              </span>
              <span className="text-gray-500">
                · <CountUp end={83} duration={1400} /> verified reviews
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-gray-600 bg-white/40 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38C29E]" />
              <span>Ground Floor · Malabar Hill</span>
            </div>
          </div>
        </div>

        {/* Right Column: PRESERVED 3D HERO TOOTH CENTERPIECE with Cursor & Scroll Reactivity */}
        <div
          data-cursor="explore"
          className="lg:col-span-6 relative w-full h-[420px] sm:h-[500px] md:h-[560px] lg:h-[600px] flex items-center justify-center"
        >
          
          {/* Main Visual Stage Card with Studio Light Backdrop */}
          <div className="relative w-full h-full rounded-[40px] bg-[#6EA8DA] p-6 sm:p-10 shadow-2xl border border-white/50 overflow-hidden flex items-center justify-center">
            
            {/* Ambient Interior Lights & Contours */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-[#E8F75B]/20 rounded-full blur-3xl" />
            </div>

            {/* Verified Rating Badge floating in top right */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
              <div className="glass-badge rounded-full px-3.5 py-1.5 flex items-center gap-2 shadow-sm text-xs font-black text-[#0E1015]">
                <span className="w-2 h-2 rounded-full bg-[#38C29E] animate-pulse" />
                <span>Dr. Deepal's Practice</span>
              </div>
            </div>

            {/* THE EXACT SIGNATURE 3D HERO TOOTH OBJECT (Preserved visually & enhanced with parallax) */}
            <div
              className="relative w-[280px] sm:w-[350px] md:w-[410px] lg:w-[450px] h-[340px] sm:h-[410px] md:h-[470px] lg:h-[510px] flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `translate3d(${toothOffset.x}px, ${toothOffset.y - scrollFactor * 30}px, 0) scale(${
                  1 - scrollFactor * 0.05
                })`,
              }}
            >
              <div className="relative w-full h-full animate-float-tooth flex items-center justify-center">
                <img
                  src={ASSETS.heroTooth}
                  alt="Dr. Deepal signature glossy anatomical tooth with miniature dental specialists"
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

            {/* Subtle Smiling Patient Cutout in bottom left */}
            <div
              className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-24 sm:w-32 md:w-36 z-20 animate-float-patient pointer-events-none"
              style={{
                transform: `translateY(${-scrollFactor * 15}px)`,
              }}
            >
              <img
                src={ASSETS.heroPatient}
                alt="Radiant patient smile"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-2xl filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.20)]"
              />
            </div>

            {/* Circular Rotating Consultation CTA */}
            <div
              onClick={handleCircularCtaClick}
              className={`absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-[#E8F75B] rounded-full flex items-center justify-center cursor-pointer shadow-2xl hover:scale-[1.08] active:scale-95 transition-all duration-300 z-30 border-4 border-[#6EA8DA] animate-float-cta group ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            >
              {ripple && (
                <div className="absolute inset-0 rounded-full border-4 border-white animate-ripple pointer-events-none" />
              )}

              {/* Rotating Circular Typography */}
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
                <text fontSize="7.2" fontWeight="900" letterSpacing="2.2" fill="#0E1015">
                  <textPath xlinkHref="#heroCircleTextPath">
                    UNDERSTAND YOUR MOUTH • MALABAR HILL • 
                  </textPath>
                </text>
              </svg>

              {/* Center Dark Dot with Diagonal Arrow */}
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#0E1015] text-[#E8F75B] flex items-center justify-center group-hover:ring-4 group-hover:ring-[#E8F75B]/60 transition-all duration-200 shadow-md">
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Downward Scroll Indicator to Section 1 */}
      <a
        href="#intent-selector"
        className="relative z-10 mt-8 sm:mt-10 flex flex-col items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0E1015]/60 hover:text-[#0E1015] transition-colors"
      >
        <span>Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border-2 border-[#0E1015]/40 flex items-start justify-center p-1">
          <div className="w-1.5 h-2 bg-[#0E1015] rounded-full animate-bounce" />
        </div>
      </a>

      {/* Section Transition Wave Curve */}
      <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-8 text-[#F4F5F8] fill-current"
        >
          <path d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
