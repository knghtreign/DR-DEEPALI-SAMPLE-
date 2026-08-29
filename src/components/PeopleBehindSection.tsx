import { useFadeIn } from '../hooks/useFadeIn';
import { ASSETS } from '../data/assets';
import { Heart, MessageSquare, Shield, Sparkles, MapPin, Plus } from 'lucide-react';

export default function PeopleBehindSection() {
  const { ref, isVisible } = useFadeIn(0.15);

  const corePillars = [
    {
      quote: '“We explain before we treat.”',
      detail: 'No surprises or mysterious procedures. You will always see the high-resolution photo on screen first, understand why we recommend something, and approve each step.',
      icon: MessageSquare,
    },
    {
      quote: '“We don’t expect you to understand dental language.”',
      detail: 'We describe everything in everyday English, not confusing Latin medical jargon. If anything is unclear, ask five times—we are glad to explain.',
      icon: Heart,
    },
    {
      quote: '“You should always know what we’re doing and why.”',
      detail: 'During care, we communicate continuously. If you ever need a break, just raise your hand and we pause instantly. You are in control.',
      icon: Shield,
    },
  ];

  return (
    <section
      id="people-section"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#F4F5F8] text-[#0E1015] select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [07_PEOPLE]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#27649C]" />
            <span>07 · HUMAN CARE & COMMUNICATION</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0E1015] leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            The people behind the treatment.
          </h2>

          <p
            className={`text-base sm:text-lg text-[#0E1015]/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Dentistry is fundamentally about human comfort. We take the time to understand your perspective, your past experiences, and your questions.
          </p>
        </div>

        {/* Editorial Layout: Large Portrait + Humanity Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Large Editorial Photography */}
          <div className="lg:col-span-5 relative" data-cursor="view">
            <div className="relative rounded-[36px] overflow-hidden shadow-2xl border border-black/10 aspect-[4/5] bg-slate-200 group">
              <img
                src={ASSETS.drDeepalPortrait}
                alt="Dr. Deepal at the Malabar Hill practice"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0E1015]/85 backdrop-blur-md rounded-2xl p-4 text-white border border-white/15">
                <div className="text-xs font-black uppercase tracking-widest text-[#E8F75B]">
                  CLINIC LEAD & CONSULTANT
                </div>
                <div className="text-lg font-black tracking-tight mt-0.5">
                  Dr. Deepal Shah
                </div>
                <div className="text-xs text-gray-300 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[#38C29E]" />
                  <span>Practice at Malabar Hill, Mumbai</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Core Human Promises */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            {corePillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  data-cursor="explore"
                  className="bg-white rounded-[28px] p-6 sm:p-7 border border-black/8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAEFF5] text-[#27649C] flex items-center justify-center flex-shrink-0 mt-1">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-black text-[#0E1015] tracking-tight leading-snug">
                        {pillar.quote}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
