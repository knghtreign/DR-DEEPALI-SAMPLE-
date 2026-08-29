import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { 
  Sparkles, 
  ShieldCheck, 
  Smile, 
  Zap, 
  HeartHandshake, 
  ThumbsUp, 
  CheckCircle2, 
  ChevronRight,
  Plus
} from 'lucide-react';

interface ProblemOutcomesSectionProps {
  onOpenBooking: () => void;
}

export default function ProblemOutcomesSection({ onOpenBooking }: ProblemOutcomesSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeOutcomeId, setActiveOutcomeId] = useState<string>('protect');

  const outcomes = [
    {
      id: 'protect',
      question: 'Want to protect a damaged tooth?',
      category: 'Restoration & Inlays',
      tag: 'Strength & Chewing',
      icon: ShieldCheck,
      color: '#3B82F6',
      whatItIs: 'A custom, tooth-colored ceramic or composite layer crafted to rebuild lost enamel, seal off micro-cracks, and restore full chewing strength.',
      whyNeeded: 'When a tooth has an old failing filling, a broken corner, or a deep cavity, leaving it unprotected risks fracture down into the root.',
      whatExperienceIsLike: 'Completely comfortable. Modern local numbing means you feel only gentle water spray and light pressure. Most restorations take a single 35-minute visit.',
      whatHappensNext: 'You can chew normally right away. The color matches your surrounding enamel so seamlessly that friends won’t know it’s there.',
    },
    {
      id: 'straighten',
      question: 'Want to straighten your smile?',
      category: 'Clear Aligners & Orthodontics',
      tag: 'Bite & Alignment',
      icon: Smile,
      color: '#8B5CF6',
      whatItIs: 'A series of smooth, crystal-clear plastic aligner trays that gently guide teeth into balanced positions without metal wires or brackets.',
      whyNeeded: 'Crowded or rotated teeth make flossing difficult and cause uneven bite wear. Straightening improves both aesthetics and long-term gum health.',
      whatExperienceIsLike: 'Trays are removable for eating and brushing. You wear each tray set for 1–2 weeks with zero dietary restrictions and minimal clinic visits.',
      whatHappensNext: 'Gradual, weekly transformation you can see in the mirror. Once aligned, a simple nightly retainer locks your ideal smile in place forever.',
    },
    {
      id: 'nerve',
      question: 'Something deeper is causing pain?',
      category: 'Gentle Root Therapy',
      tag: 'Pain Relief & Preservation',
      icon: Zap,
      color: '#EF4444',
      whatItIs: 'A gentle procedure where the inflamed internal nerve is cleared from the root canal, sanitized with therapeutic rinses, and securely sealed.',
      whyNeeded: 'When decay reaches the internal pulp chamber, bacteria create internal throbbing. Root therapy removes the cause of pain while preserving your natural tooth root in the jaw.',
      whatExperienceIsLike: 'The myth of painful root canals is ancient history. With high-precision rotary instruments and digital anesthesia, it feels no different than getting a routine filling.',
      whatHappensNext: 'Immediate relief from aching and throbbing. Once healed, a protective ceramic crown shields the tooth for decades of reliable use.',
    },
    {
      id: 'cosmetics',
      question: 'Want to improve how your teeth look?',
      category: 'Minimal-Prep Veneers & Whitening',
      tag: 'Aesthetic Confidence',
      icon: Sparkles,
      color: '#EC4899',
      whatItIs: 'Custom ultra-thin porcelain shells or gentle in-office oxygen whitening designed to enhance color, symmetry, and proportions harmoniously.',
      whyNeeded: 'Deep intrinsic stains, stubborn gaps, chipped edges, or naturally uneven tooth shapes that resist routine brushing.',
      whatExperienceIsLike: 'Collaborative and creative. We create digital preview mockups on screen so you approve the shape, length, and shade before any treatment begins.',
      whatHappensNext: 'A natural, radiant smile that complements your unique facial features rather than looking like artificial Chiclets.',
    },
    {
      id: 'prevent',
      question: 'Preventing issues before they start?',
      category: 'Preventative Hygiene & Air-Polishing',
      tag: 'Long-Term Health',
      icon: HeartHandshake,
      color: '#10B981',
      whatItIs: 'Thorough ultrasonic removal of hardened mineral deposits (tartar) followed by gentle fine-powder air polishing to banish coffee and tea stains.',
      whyNeeded: 'Plaque that sits untouched for 48 hours calcifies into stone-like tartar that normal toothbrushes cannot budge, irritating gums quietly.',
      whatExperienceIsLike: 'Refreshing and painless. Warm water ultrasonic tips gently vibrate tartar away with zero scraping or enamel damage.',
      whatHappensNext: 'Your teeth feel glass-smooth to the tongue, breath is exceptionally fresh, and gums remain tight and pink.',
    },
  ];

  const currentOutcome = outcomes.find((o) => o.id === activeOutcomeId) || outcomes[0];

  return (
    <section
      id="outcomes-guide"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#0E1015] text-white select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-white/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [04_OUTCOMES]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8F75B] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>04 · OUTCOME-FOCUSED CARE</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            What can we do for you?
          </h2>

          <p
            className={`text-base sm:text-lg text-white/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            We don’t think in medical catalog codes. We organize care around what you want to fix, improve, or protect.
          </p>
        </div>

        {/* Dynamic Interactive Stage: Problems List vs Deep Outcome Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Problem Prompts */}
          <div className="lg:col-span-5 space-y-3">
            {outcomes.map((item) => {
              const isActive = activeOutcomeId === item.id;
              const IconComp = item.icon;

              return (
                <button
                  key={item.id}
                  data-cursor="explore"
                  onClick={() => setActiveOutcomeId(item.id)}
                  className={`w-full text-left p-5 rounded-2xl cursor-pointer border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-[#181B22] border-[#E8F75B] shadow-xl translate-x-2'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80'
                  }`}
                >
                  <div className="flex items-center gap-3.5 pr-2">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        isActive
                          ? 'bg-[#E8F75B] text-[#0E1015]'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block mb-0.5">
                        {item.tag}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-white leading-tight block">
                        {item.question}
                      </span>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-[#E8F75B] translate-x-1' : 'text-white/30 group-hover:text-white'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Explanation Stage */}
          <div className="lg:col-span-7">
            <div className="bg-[#181B22] rounded-[36px] p-6 sm:p-10 border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
              
              {/* Top Category Badge */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#E8F75B] block">
                    HOW WE SOLVE THIS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                    {currentOutcome.category}
                  </h3>
                </div>
                <span className="text-xs font-bold text-white/50 bg-white/5 px-3 py-1.5 rounded-full">
                  {currentOutcome.tag}
                </span>
              </div>

              {/* 1. What it actually is */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">
                  01 · What it actually is
                </h4>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium">
                  {currentOutcome.whatItIs}
                </p>
              </div>

              {/* 2. Why it might be needed */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">
                  02 · Why it might be needed
                </h4>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed font-medium">
                  {currentOutcome.whyNeeded}
                </p>
              </div>

              {/* 3. What the experience is like */}
              <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#38C29E] mb-1.5">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>03 · What the experience is like</span>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {currentOutcome.whatExperienceIsLike}
                </p>
              </div>

              {/* 4. What happens next */}
              <div className="bg-[#E8F75B]/10 rounded-2xl p-4 sm:p-5 border border-[#E8F75B]/30">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E8F75B] mb-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>04 · What happens next</span>
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
                  {currentOutcome.whatHappensNext}
                </p>
              </div>

              {/* Booking Trigger */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3 bg-[#E8F75B] text-[#0E1015] hover:bg-white rounded-full font-black text-xs uppercase tracking-widest transition-all duration-200 shadow-md cursor-pointer hover:-translate-y-0.5"
                >
                  Consult on this treatment
                </button>
                <span className="text-xs font-bold text-white/50">
                  Zero pressure consultation
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
