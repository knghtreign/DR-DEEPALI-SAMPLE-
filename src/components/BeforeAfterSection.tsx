import React, { useState, useRef, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { Sparkles, ShieldCheck, ArrowLeftRight, CheckCircle2 } from 'lucide-react';

export default function BeforeAfterSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percent);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section
      id="before-after-results"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10 select-none"
    >
      <div
        id="before-after-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[580px] md:h-[640px] bg-white rounded-[36px] p-6 sm:p-10 md:p-12 shadow-xl border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* LEFT COLUMN: Editorial Context & Treatment Facts */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#6EA8DA] mb-3 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>CLINICAL RESULTS</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.04] mb-4 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Gentle precision,
              <br />
              visible clarity.
            </h2>

            <p
              className={`text-sm sm:text-base text-gray-700 leading-relaxed font-medium transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Interactive before & after comparison showcasing non-invasive stain removal, gentle ultrasonic scaling, and precision polish.
            </p>
          </div>

          {/* Key Clinical Features */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3 text-sm text-gray-800 font-semibold">
              <div className="w-6 h-6 rounded-full bg-[#BCE4BF] flex items-center justify-center text-[#111318] flex-shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#111318]" />
              </div>
              <span>Ultrasonic plaque and stain elimination</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-800 font-semibold">
              <div className="w-6 h-6 rounded-full bg-[#BCE4BF] flex items-center justify-center text-[#111318] flex-shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#111318]" />
              </div>
              <span>Enamel-safe micro-abrasion polishing</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-800 font-semibold">
              <div className="w-6 h-6 rounded-full bg-[#BCE4BF] flex items-center justify-center text-[#111318] flex-shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#111318]" />
              </div>
              <span>Zero tooth sensitivity aftercare protocol</span>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <ArrowLeftRight className="w-4 h-4 text-[#6EA8DA]" />
            <span>DRAG SLIDER ON RIGHT TO COMPARE</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Draggable Slider Container */}
        <div className="lg:col-span-7 h-[340px] sm:h-[420px] md:h-[480px] w-full relative">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="w-full h-full rounded-[28px] overflow-hidden shadow-2xl border-4 border-slate-100 relative cursor-ew-resize group bg-slate-900"
          >
            {/* AFTER Image (Full background layer) */}
            <img
              src={ASSETS.smileAfter}
              alt="Teeth after gentle polish"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* BEFORE Image (Clipped overlay layer) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={ASSETS.smileBefore}
                alt="Teeth before treatment"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  height: '100%',
                }}
              />
            </div>

            {/* Draggable Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl pointer-events-none group-hover:bg-[#E8F75B] transition-colors"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Central Draggable Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#111318] text-[#E8F75B] border-2 border-white shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowLeftRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            {/* Floating Top Labels */}
            <div className="absolute top-4 left-4 bg-[#111318]/80 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest pointer-events-none border border-white/20">
              BEFORE CARE
            </div>

            <div className="absolute top-4 right-4 bg-[#E8F75B] text-[#111318] px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest pointer-events-none shadow-md">
              AFTER POLISH
            </div>

            {/* Bottom Instruction Tag */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md text-[#111318] px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] pointer-events-none shadow-lg border border-white flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#6EA8DA]" />
              <span>DRAG TO EXPLORE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
