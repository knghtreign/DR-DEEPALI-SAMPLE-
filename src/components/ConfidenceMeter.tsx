import { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, ChevronUp, ChevronDown, Compass } from 'lucide-react';

interface ConfidenceMeterProps {
  onOpenBooking: () => void;
}

export default function ConfidenceMeter({ onOpenBooking }: ConfidenceMeterProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100));
        setScrollProgress(Math.round(currentProgress));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine knowledge stage
  const getStage = (pct: number) => {
    if (pct < 20) return { label: '0% · Starting your discovery', title: 'Just getting curious' };
    if (pct < 45) return { label: '25% · Anatomy & Sensations', title: 'Understanding what teeth feel' };
    if (pct < 70) return { label: '50% · Progression & Options', title: 'Seeing how prevention works' };
    if (pct < 90) return { label: '75% · The Clinic & Visit', title: 'Clear on what a visit feels like' };
    return { label: '100% · “I get it.”', title: 'You’re ready whenever you want' };
  };

  const currentStage = getStage(scrollProgress);

  return (
    <div className="fixed bottom-5 left-5 z-40 hidden sm:block">
      <div
        className={`bg-[#0E1015] text-white rounded-2xl border border-white/15 shadow-2xl transition-all duration-300 overflow-hidden ${
          isExpanded ? 'w-80 p-4' : 'w-auto px-4 py-2.5'
        }`}
      >
        {/* Collapsed Top Bar */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          {/* Circular Progress Ring */}
          <div className="relative w-7 h-7 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="3.5"
              />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="#E8F75B"
                strokeWidth="3.5"
                strokeDasharray="94.2"
                strokeDashoffset={94.2 - (94.2 * scrollProgress) / 100}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <span className="absolute text-[9px] font-black text-[#E8F75B]">
              {scrollProgress}%
            </span>
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B]">
              CONFIDENCE METER
            </span>
            <span className="text-xs font-bold text-gray-200 truncate max-w-[170px]">
              {currentStage.title}
            </span>
          </div>

          <button
            aria-label="Toggle confidence meter"
            className="text-gray-400 group-hover:text-white transition-colors ml-auto pl-1"
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Expanded Panel */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-white/10 space-y-3 animate-fadeIn text-left">
            <p className="text-xs text-gray-300 leading-relaxed font-medium">
              As you explore this guide, your understanding grows naturally. No medical degree required.
            </p>

            <div className="space-y-1.5">
              {[
                { label: '01. Sensation Intent', anchor: '#intent-selector', done: scrollProgress >= 15 },
                { label: '02. Mouth Anatomy', anchor: '#mouth-explorer', done: scrollProgress >= 35 },
                { label: '03. Decay Timeline', anchor: '#decay-progression', done: scrollProgress >= 55 },
                { label: '04. Solutions Guide', anchor: '#outcomes-guide', done: scrollProgress >= 70 },
                { label: '05. Visit Steps', anchor: '#visit-timeline', done: scrollProgress >= 85 },
              ].map((step, i) => (
                <a
                  key={i}
                  href={step.anchor}
                  onClick={() => setIsExpanded(false)}
                  className="flex items-center justify-between px-2 py-1 rounded-lg hover:bg-white/10 transition-colors text-[11px] font-bold text-gray-300 hover:text-white"
                >
                  <span>{step.label}</span>
                  {step.done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E8F75B]" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  )}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setIsExpanded(false);
                onOpenBooking();
              }}
              className="w-full py-2 bg-[#E8F75B] text-[#0E1015] hover:bg-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md mt-1 cursor-pointer"
            >
              Ask Dr. Deepal a Question →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
