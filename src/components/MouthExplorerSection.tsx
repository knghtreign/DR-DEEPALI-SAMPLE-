import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  Plus
} from 'lucide-react';

export default function MouthExplorerSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeZone, setActiveZone] = useState<string>('enamel');

  const anatomyZones = [
    {
      id: 'enamel',
      name: 'Enamel',
      tagline: 'The diamond shield',
      plainEnglish: 'The hard, mineralized outer shell protecting your tooth from acids, chewing friction, and temperature extremes.',
      didYouKnow: 'Enamel is the hardest biological substance in the human body—even harder than bone! Once worn away, your body cannot regrow it, which is why preserving it with non-abrasive care is essential.',
      careRule: 'Use soft bristles and wait 30 minutes after acidic foods before brushing so soft enamel isn’t worn away.',
      color: '#38C29E',
      position: 'Top 25% of Crown',
    },
    {
      id: 'dentin',
      name: 'Dentin & Inner Pulp',
      tagline: 'The living sensory core',
      plainEnglish: 'The softer microscopic honeycomb underneath enamel that houses tiny fluid tubes connected straight to the tooth’s nerve and blood vessels.',
      didYouKnow: 'When enamel thins or gums recede, hot and cold fluids trigger rapid movement in these microscopic dentin tubes, causing that familiar zinging sensitivity.',
      careRule: 'Desensitizing mineral pastes help plug these microscopic channels to block nerve signals.',
      color: '#F59E0B',
      position: 'Mid-body & Internal Chamber',
    },
    {
      id: 'gums',
      name: 'Gums (Gingiva)',
      tagline: 'The protective waterproof seal',
      plainEnglish: 'The coral-pink soft tissue collar that wraps tightly around each tooth neck, sealing off the deeper jawbone from bacteria.',
      didYouKnow: 'Healthy gums do not bleed when brushed or flossed. Bleeding is simply a gentle alert from your immune system asking for cleaner margins.',
      careRule: 'Angle brush bristles at 45 degrees toward the gum line in small circular vibrations.',
      color: '#EC4899',
      position: 'Collar around Tooth Neck',
    },
    {
      id: 'roots',
      name: 'Roots & Nerves',
      tagline: 'The sensory foundation',
      plainEnglish: 'The two to three root pillars anchored deep inside the jaw, holding the tooth firmly in place during heavy chewing.',
      didYouKnow: 'Microscopic ligaments act like tiny biological shock absorbers between your tooth roots and the bone, cushioning every bite.',
      careRule: 'Regular routine imaging verifies root tips remain calm and free of hidden apical pressure.',
      color: '#8B5CF6',
      position: 'Lower 60% beneath gum line',
    },
    {
      id: 'jaw',
      name: 'Jawbone (Alveolar)',
      tagline: 'The structural bedrock',
      plainEnglish: 'The dense bone architecture that supports your tooth sockets and gives your lower face its youthful profile and contour.',
      didYouKnow: 'Chewing stimulation sends positive mechanical signals through teeth into the jaw, naturally signaling the body to maintain bone density.',
      careRule: 'Replacing lost teeth promptly prevents surrounding bone from quietly thinning over time.',
      color: '#3B82F6',
      position: 'Base supporting structure',
    },
    {
      id: 'alignment',
      name: 'Alignment & Bite',
      tagline: 'Harmonious force balance',
      plainEnglish: 'The way your upper and lower arches fit together when chewing, swallowing, and speaking.',
      didYouKnow: 'An uneven bite concentrates excessive pounding pressure on individual teeth, causing premature edge chipping and morning jaw tension.',
      careRule: 'Clear aligners or night guards distribute chewing forces evenly across your entire arch.',
      color: '#10B981',
      position: 'Arc of contact & occlusion',
    },
  ];

  const currentZone = anatomyZones.find((z) => z.id === activeZone) || anatomyZones[0];

  return (
    <section
      id="mouth-explorer"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#0E1015] text-white overflow-hidden select-none"
    >
      {/* Editorial Decorative Grid Marks */}
      <div className="absolute top-12 right-12 text-white/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [02_ANATOMY]
      </div>
      <div className="absolute bottom-8 left-8 text-white/10 text-xs font-mono hidden md:block select-none pointer-events-none">
        + CROSS_SECTION_VIEW · BIOLOGICAL_SHIELD
      </div>

      <div className="w-full max-w-[1340px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8F75B] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>02 · INTERACTIVE DENTAL ANATOMY</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Explore how your mouth works.
          </h2>

          <p
            className={`text-base sm:text-lg text-white/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Click any zone to reveal everyday explanations. No textbook jargon—just clear, practical biology that helps you understand what you feel.
          </p>
        </div>

        {/* Interactive Anatomy Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Stylized Cross-Sectional Tooth & Layer Interface */}
          <div
            data-cursor="explore"
            className="lg:col-span-6 relative bg-gradient-to-b from-[#181B22] to-[#12141A] rounded-[36px] p-6 sm:p-10 border border-white/10 shadow-2xl flex flex-col items-center justify-center overflow-hidden min-h-[460px]"
          >
            
            {/* Ambient Lighting */}
            <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-[#38C29E]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#E8F75B]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Stylized Anatomy SVG Illustration with Interactive Hover / Click Zones */}
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5] flex items-center justify-center">
              
              <svg
                viewBox="0 0 360 440"
                className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] select-none"
              >
                <defs>
                  <linearGradient id="enamelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#D4E4F7" />
                  </linearGradient>

                  <linearGradient id="dentinGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>

                  <linearGradient id="pulpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#991B1B" />
                  </linearGradient>

                  <linearGradient id="gumGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#DB2777" />
                  </linearGradient>

                  <linearGradient id="boneGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#374151" />
                    <stop offset="100%" stopColor="#1F2937" />
                  </linearGradient>
                </defs>

                {/* 1. Jawbone Background */}
                <path
                  d="M 40 250 Q 180 230 320 250 L 330 420 Q 180 440 30 420 Z"
                  fill="url(#boneGrad)"
                  opacity={activeZone === 'jaw' ? 0.9 : 0.4}
                  className="transition-all duration-300 cursor-pointer hover:opacity-80"
                  onClick={() => setActiveZone('jaw')}
                />

                {/* 2. Gums (Soft Tissue) */}
                <path
                  d="M 30 220 Q 110 240 180 215 Q 250 240 330 220 L 330 270 Q 180 285 30 270 Z"
                  fill="url(#gumGrad)"
                  opacity={activeZone === 'gums' ? 1 : 0.65}
                  className="transition-all duration-300 cursor-pointer hover:opacity-90"
                  onClick={() => setActiveZone('gums')}
                />

                {/* 3. Roots (Left & Right) */}
                <g 
                  onClick={() => setActiveZone('roots')}
                  className="cursor-pointer transition-all hover:opacity-100"
                  opacity={activeZone === 'roots' ? 1 : 0.8}
                >
                  <path
                    d="M 110 220 Q 100 340 130 390 Q 150 370 160 260 Z"
                    fill="url(#dentinGrad)"
                  />
                  <path
                    d="M 250 220 Q 260 340 230 390 Q 210 370 200 260 Z"
                    fill="url(#dentinGrad)"
                  />
                </g>

                {/* 4. Pulp Chamber & Nerves */}
                <path
                  d="M 160 140 Q 180 120 200 140 L 195 240 Q 220 340 225 380 L 220 380 Q 185 260 175 260 Q 165 260 135 380 L 130 380 Q 140 340 165 240 Z"
                  fill="url(#pulpGrad)"
                  opacity={activeZone === 'dentin' || activeZone === 'roots' ? 1 : 0.7}
                  onClick={() => setActiveZone('dentin')}
                  className="cursor-pointer transition-all duration-300 animate-pulse"
                />

                {/* 5. Dentin Body */}
                <path
                  d="M 90 120 Q 180 85 270 120 Q 285 180 265 220 Q 180 235 95 220 Q 75 180 90 120 Z"
                  fill="url(#dentinGrad)"
                  opacity={activeZone === 'dentin' ? 1 : 0.75}
                  onClick={() => setActiveZone('dentin')}
                  className="cursor-pointer transition-all duration-300 hover:opacity-90"
                />

                {/* 6. Enamel Outer Crown Layer */}
                <path
                  d="M 70 110 C 65 60, 110 40, 145 65 C 160 75, 200 75, 215 65 C 250 40, 295 60, 290 110 C 295 160, 280 210, 270 220 C 180 240, 180 240, 90 220 C 80 210, 65 160, 70 110 Z"
                  fill="url(#enamelGrad)"
                  opacity={activeZone === 'enamel' ? 1 : 0.85}
                  stroke={activeZone === 'enamel' ? '#38C29E' : 'rgba(255,255,255,0.4)'}
                  strokeWidth={activeZone === 'enamel' ? '3' : '1.5'}
                  onClick={() => setActiveZone('enamel')}
                  className="cursor-pointer transition-all duration-300 filter drop-shadow-[0_10px_20px_rgba(255,255,255,0.15)]"
                />

                {/* Interactive Hotspot Pins */}
                <circle cx="180" cy="95" r="7" fill="#38C29E" className="animate-ping opacity-75 pointer-events-none" />
                <circle cx="180" cy="95" r="5" fill="#38C29E" className="pointer-events-none" />
                <circle cx="180" cy="180" r="5" fill="#F59E0B" className="pointer-events-none" />
                <circle cx="60" cy="245" r="5" fill="#EC4899" className="pointer-events-none" />
                <circle cx="140" cy="350" r="5" fill="#8B5CF6" className="pointer-events-none" />
              </svg>

              {/* Live Active Zone Marker Tag */}
              <div className="absolute bottom-3 left-4 glass-dark-badge px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-black">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentZone.color }} />
                <span>Viewing: {currentZone.name}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Layer Selector Tabs & Deep Plain-English Explanations */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Quick Anatomy Pills */}
            <div className="flex flex-wrap gap-2">
              {anatomyZones.map((zone) => {
                const isActive = activeZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    data-cursor="view"
                    onClick={() => setActiveZone(zone.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#E8F75B] text-[#0E1015] shadow-lg scale-105'
                        : 'bg-white/10 hover:bg-white/20 text-white/80'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: zone.color }}
                    />
                    <span>{zone.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Deep Explanation Card */}
            <div className="bg-[#181B22] rounded-[32px] p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              
              <div>
                <span
                  className="text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-full inline-block mb-2"
                  style={{ backgroundColor: `${currentZone.color}25`, color: currentZone.color }}
                >
                  {currentZone.tagline}
                </span>

                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {currentZone.name}
                </h3>

                <p className="text-base text-white/85 leading-relaxed font-medium mt-2">
                  {currentZone.plainEnglish}
                </p>
              </div>

              {/* "Did you know?" Educational Callout */}
              <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E8F75B] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Did you know?</span>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {currentZone.didYouKnow}
                </p>
              </div>

              {/* Doctor's Daily Care Rule */}
              <div className="bg-[#38C29E]/10 rounded-2xl p-4 sm:p-5 border border-[#38C29E]/30">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#38C29E] mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>The Simple Home Rule</span>
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
                  {currentZone.careRule}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
