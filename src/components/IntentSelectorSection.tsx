import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { 
  Flame, 
  Droplets, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight,
  ShieldAlert,
  Clock,
  Search,
  Plus,
  Zap
} from 'lucide-react';

interface IntentSelectorSectionProps {
  onOpenBooking: () => void;
}

export default function IntentSelectorSection({ onOpenBooking }: IntentSelectorSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [selectedId, setSelectedId] = useState<string>('hurts');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const concerns = [
    {
      id: 'hurts',
      title: 'Something hurts',
      subtitle: 'Sharp pain, throbbing ache, or chewing pressure',
      icon: Flame,
      tag: 'Urgent Comfort',
      accentColor: '#EF4444',
      bgGlow: 'from-rose-500/10 to-orange-500/5',
      insight: 'Pain is your tooth’s acoustic alarm. Nerve endings deep inside the pulp react when the outer protective enamel is compromised or irritated.',
      whatYouCanDo: 'Avoid extreme cold, heat, or heavy bite pressure. Rinse with lukewarm saltwater.',
      howDeepPlasHelps: 'We conduct zero-pressure pinpoint imaging to locate the exact nerve trigger before numbing and gently relieving the discomfort.',
      didYouKnow: 'Tooth enamel has no living cells, so it can’t heal on its own—but modern biomimetic resins bond directly to natural tooth structure.',
      suggestedAction: 'Care & Nerve Relief',
      targetAnchor: '#outcomes-guide',
    },
    {
      id: 'gums',
      title: 'My gums are bothering me',
      subtitle: 'Bleeding while brushing, tenderness, or swelling',
      icon: Droplets,
      tag: 'Soft Tissue',
      accentColor: '#F97316',
      bgGlow: 'from-orange-500/10 to-amber-500/5',
      insight: 'Gums are the waterproof gasket around your teeth. Inflammation happens when microscopic biofilm sits beneath the gum line.',
      whatYouCanDo: 'Switch to a soft bristle brush, avoid vigorous sawing motions, and continue gentle flossing.',
      howDeepPlasHelps: 'We use ultra-fine ultrasonic air-scaling to remove hardened plaque without scratching enamel or tearing delicate gums.',
      didYouKnow: 'Bleeding gums are not normal wear and tear; they are simply an immune response that cleans up quickly with gentle deplaquing.',
      suggestedAction: 'Gentle Gum Care',
      targetAnchor: '#outcomes-guide',
    },
    {
      id: 'smile',
      title: 'I don’t like my smile',
      subtitle: 'Staining, uneven edges, gaps, or overlapping teeth',
      icon: Sparkles,
      tag: 'Aesthetics & Confidence',
      accentColor: '#8B5CF6',
      bgGlow: 'from-purple-500/10 to-pink-500/5',
      insight: 'Enamel shade naturally changes over time, while tooth position is governed by bone genetics and bite mechanics.',
      whatYouCanDo: 'Avoid abrasive whitening charcoal pastes which wear away translucent natural enamel.',
      howDeepPlasHelps: 'We preview minimal-prep cosmetic options, conservative alignment trays, and enamel-safe shade lightening tailored to your facial symmetry.',
      didYouKnow: 'Micro-contouring can often smooth a chipped tooth edge in 10 minutes without any injections.',
      suggestedAction: 'Smile Design Preview',
      targetAnchor: '#outcomes-guide',
    },
    {
      id: 'worried',
      title: 'I’m worried about a tooth',
      subtitle: 'An old filling feels loose, a dark spot, or a tiny chip',
      icon: AlertCircle,
      tag: 'Structural Care',
      accentColor: '#3B82F6',
      bgGlow: 'from-blue-500/10 to-cyan-500/5',
      insight: 'Small micro-cracks or loose edges can trap food particles where bristles cannot reach, slowly weakening inner dentin.',
      whatYouCanDo: 'Avoid chewing ice, hard candies, or crunchy snacks on that side until checked.',
      howDeepPlasHelps: 'We take high-definition intraoral photos so you can see the exact fissure together on our large screen before doing anything.',
      didYouKnow: 'Catching a loose filling early preserves 95% more of your natural tooth structure than waiting until it breaks.',
      suggestedAction: 'Restoration & Bonding',
      targetAnchor: '#outcomes-guide',
    },
    {
      id: 'checking',
      title: 'I’m just checking',
      subtitle: 'Routine maintenance, clean feel, and peace of mind',
      icon: CheckCircle2,
      tag: 'Preventive Care',
      accentColor: '#10B981',
      bgGlow: 'from-emerald-500/10 to-teal-500/5',
      insight: 'Most dental conditions are completely painless in their early stages. A proactive checkup keeps simple things simple.',
      whatYouCanDo: 'Maintain twice-daily brushing and note if any spot catches dental floss.',
      howDeepPlasHelps: 'A relaxed, thorough examination, painless stain removal, and personalized guidance for easy home care.',
      didYouKnow: 'A professional polish removes microscopic biofilm pellicles that regular toothbrushes physically cannot dislodge.',
      suggestedAction: 'Routine Hygiene & Polish',
      targetAnchor: '#outcomes-guide',
    },
    {
      id: 'unknown',
      title: 'I honestly don’t know',
      subtitle: 'It’s been a while, or something just feels off',
      icon: HelpCircle,
      tag: 'Zero Judgment',
      accentColor: '#6366F1',
      bgGlow: 'from-indigo-500/10 to-violet-500/5',
      insight: 'You do not need to know medical words before visiting. Many people come in simply feeling something is slightly different.',
      whatYouCanDo: 'Take a breath. There are no lectures or scolding here.',
      howDeepPlasHelps: 'We sit down, listen to your story, take a gentle look, and explain every finding in plain conversational English.',
      didYouKnow: 'Over 60% of our patients hadn’t visited a dentist in over 3 years before finding our friendly Malabar Hill clinic.',
      suggestedAction: 'Interactive Guided Triage',
      targetAnchor: '#i-dont-know',
    },
  ];

  const activeConcern = concerns.find((c) => c.id === (hoveredId || selectedId)) || concerns[0];

  return (
    <section
      id="intent-selector"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#F4F5F8] text-[#0E1015]"
    >
      {/* Background Editorial Accents */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [01_INTENT]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#27649C]" />
            <span>01 · START WITH YOUR INTENT</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0E1015] leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            What brings you here today?
          </h2>

          <p
            className={`text-base sm:text-lg text-[#0E1015]/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Select what you are experiencing. We’ll show you what might be going on, what to do at home, and how we look at it.
          </p>
        </div>

        {/* Dynamic Dual Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Interactive Navigation Objects (6 choices) */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-3">
            {concerns.map((item, idx) => {
              const isSelected = selectedId === item.id;
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  data-cursor="explore"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative p-4 sm:p-5 rounded-2xl cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#0E1015] text-white border-[#0E1015] shadow-xl scale-[1.01]'
                      : 'bg-white hover:bg-slate-50 text-[#0E1015] border-black/5 hover:border-black/15 shadow-sm'
                  }`}
                  style={{
                    transitionDelay: `${idx * 40}ms`,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    
                    {/* Left Icon & Text */}
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                          isSelected
                            ? 'bg-[#E8F75B] text-[#0E1015]'
                            : 'bg-slate-100 text-[#0E1015] group-hover:bg-[#E8F75B]'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
                            {item.title}
                          </h3>
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              isSelected
                                ? 'bg-white/20 text-white/90'
                                : 'bg-slate-100 text-gray-600'
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <p
                          className={`text-xs sm:text-sm mt-0.5 ${
                            isSelected ? 'text-white/70' : 'text-gray-500'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Arrow Indicator */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-white/20 text-white translate-x-1'
                          : 'bg-slate-100 text-gray-400 group-hover:bg-slate-200 group-hover:text-black group-hover:translate-x-1'
                      }`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Interactive Insight Canvas */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-[32px] p-6 sm:p-8 md:p-10 border border-black/8 shadow-xl relative overflow-hidden">
              
              {/* Subtle background glow based on active concern */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${activeConcern.bgGlow} opacity-60 pointer-events-none transition-all duration-500`}
              />

              <div className="relative z-10 space-y-6">
                
                {/* Active Header & Tag */}
                <div className="flex items-center justify-between border-b border-black/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8F75B]" />
                    <span className="text-xs font-black uppercase tracking-widest text-[#0E1015]">
                      CLINICAL PERSPECTIVE
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gray-500">
                    {activeConcern.tag}
                  </span>
                </div>

                {/* Main Headline */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0E1015]">
                    {activeConcern.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 font-medium mt-2 leading-relaxed">
                    {activeConcern.insight}
                  </p>
                </div>

                {/* Practical At-Home Note */}
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-black/5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#38C29E]" />
                    <span>What you can do right now</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {activeConcern.whatYouCanDo}
                  </p>
                </div>

                {/* How DeepPlas Examines This */}
                <div className="bg-[#EAEFF5] rounded-2xl p-4 sm:p-5 border border-[#6EA8DA]/30">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#27649C] mb-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>How Dr. Deepal examines this</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0E1015]/85 leading-relaxed font-medium">
                    {activeConcern.howDeepPlasHelps}
                  </p>
                </div>

                {/* Did You Know Micro-Detail */}
                <div className="p-3.5 bg-[#E8F75B]/20 rounded-2xl border border-[#E8F75B]/60 flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-[#0E1015] flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-[#0E1015] font-medium leading-relaxed">
                    <span className="font-black uppercase tracking-wider block">DID YOU KNOW?</span>
                    {activeConcern.didYouKnow}
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={activeConcern.targetAnchor}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0E1015] hover:text-[#27649C] transition-colors"
                  >
                    <span>Explore treatment for {activeConcern.title.toLowerCase()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={onOpenBooking}
                    className="px-5 py-2.5 rounded-full bg-[#0E1015] text-white hover:bg-[#E8F75B] hover:text-[#0E1015] text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-md cursor-pointer hover:-translate-y-0.5"
                  >
                    Discuss in person
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
