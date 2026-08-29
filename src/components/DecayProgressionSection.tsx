import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { 
  TrendingUp, 
  CheckCircle2,
  Plus
} from 'lucide-react';

export default function DecayProgressionSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [stageIndex, setStageIndex] = useState<number>(0);

  const stages = [
    {
      step: '01',
      title: 'Healthy Tooth',
      status: 'Pristine Enamel Shield',
      tagline: 'Small changes are easy to ignore.',
      description: 'The outer enamel is mineral-dense and intact. Chewing is comfortable, and temperatures cause zero negative sensation.',
      crossSectionColor: '#FFFFFF',
      decaySize: 0,
      nerveState: 'Calm & Rested',
      nerveColor: '#10B981',
      actionNeeded: 'Routine 6-month checkup & gentle polish.',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    },
    {
      step: '02',
      title: 'Early Surface Demineralization',
      status: 'Microscopic Acid Etching',
      tagline: 'Completely painless, but actively starting.',
      description: 'Acids from food and sugars create chalky white micro-spots on enamel. Zero pain is felt because nerves are still insulated.',
      crossSectionColor: '#F3F4F6',
      decaySize: 15,
      nerveState: 'Normal / Protected',
      nerveColor: '#10B981',
      actionNeeded: 'Re-mineralizing fluoride or mineral wash. Zero drilling needed!',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    },
    {
      step: '03',
      title: 'Enamel Breach & Dentin Cavity',
      status: 'Entry Into Softer Dentin',
      tagline: 'Left untreated, damage moves deeper.',
      description: 'Bacteria breach through enamel into softer dentin. Sweet liquids or cold drinks begin sending brief twinges to the nerve.',
      crossSectionColor: '#FDE68A',
      decaySize: 45,
      nerveState: 'Mildly Stimulated',
      nerveColor: '#F59E0B',
      actionNeeded: 'Small, tooth-colored composite restoration in 20 minutes.',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-300',
    },
    {
      step: '04',
      title: 'Deeper Decay Near Pulp',
      status: 'Approaching Nerve Chamber',
      tagline: 'Discomfort becomes persistent and spontaneous.',
      description: 'Decay expands rapidly through soft dentin. Lingering throbbing occurs when chewing, lying down, or drinking hot tea.',
      crossSectionColor: '#FCA5A5',
      decaySize: 75,
      nerveState: 'Inflamed & Tender',
      nerveColor: '#EF4444',
      actionNeeded: 'Protective pulp cap or conservative sedative restoration.',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    },
    {
      step: '05',
      title: 'Advanced Nerve Infection',
      status: 'Pulp Compromise & Pressure',
      tagline: 'The earlier you act, the simpler treatment usually is.',
      description: 'Bacteria reach internal pulp tissue. Pain can become severe as internal pressure builds inside the enclosed root channels.',
      crossSectionColor: '#7F1D1D',
      decaySize: 100,
      nerveState: 'Infected / Requires Relief',
      nerveColor: '#991B1B',
      actionNeeded: 'Painless root canal therapy to clear infection and save the tooth.',
      badgeColor: 'bg-red-100 text-red-900 border-red-400',
    },
  ];

  const current = stages[stageIndex];

  return (
    <section
      id="decay-progression"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#F4F5F8] text-[#0E1015] select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [03_TIMELINE]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-[#38C29E]" />
            <span>03 · SEE WHAT HAPPENS OVER TIME</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0E1015] leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            How a tiny issue evolves.
          </h2>

          <p
            className={`text-base sm:text-lg text-[#0E1015]/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Slide across the timeline to see what happens beneath the surface. Knowing this takes the fear out of prevention.
          </p>
        </div>

        {/* Interactive Scrubber Stage */}
        <div className="bg-white rounded-[36px] p-6 sm:p-10 md:p-12 border border-black/8 shadow-xl">
          
          {/* Top Interactive Slider Bar */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#0E1015] uppercase tracking-wider">
              <span>Stage {current.step} of 05</span>
              <span className={`px-3 py-1 rounded-full border text-[11px] ${current.badgeColor}`}>
                {current.status}
              </span>
            </div>

            {/* Custom Interactive Range Input */}
            <div className="relative py-2" data-cursor="drag">
              <input
                type="range"
                min="0"
                max="4"
                step="1"
                value={stageIndex}
                onChange={(e) => setStageIndex(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0E1015]"
              />

              {/* Stage Milestone Markers */}
              <div className="flex justify-between mt-3 px-1">
                {stages.map((st, i) => (
                  <button
                    key={st.step}
                    data-cursor="view"
                    onClick={() => setStageIndex(i)}
                    className={`text-left transition-all cursor-pointer ${
                      stageIndex === i
                        ? 'text-[#0E1015] font-black scale-105'
                        : 'text-gray-400 font-bold hover:text-gray-700'
                    }`}
                  >
                    <span className="block text-xs sm:text-sm">{st.step}</span>
                    <span className="hidden md:block text-[11px] max-w-[120px] truncate">
                      {st.title.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Dual View: Dynamic Cross Section + Explanations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4 border-t border-black/5">
            
            {/* Dynamic Visual Cross-Section of Tooth with Evolving Decay */}
            <div className="lg:col-span-6 bg-[#EAEFF5] rounded-[28px] p-6 sm:p-8 flex flex-col items-center justify-center relative min-h-[360px] overflow-hidden">
              
              {/* Dynamic SVG Tooth Cross Section */}
              <div className="relative w-full max-w-[260px] aspect-[3/4] flex items-center justify-center select-none">
                <svg viewBox="0 0 240 320" className="w-full h-full filter drop-shadow-md">
                  
                  {/* Outer Enamel Silhouette */}
                  <path
                    d="M 40 100 C 40 40, 80 30, 120 50 C 160 30, 200 40, 200 100 C 205 150, 190 180, 180 200 C 150 280, 160 300, 150 300 C 140 300, 130 240, 120 200 C 110 240, 100 300, 90 300 C 80 300, 90 280, 60 200 C 50 180, 35 150, 40 100 Z"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />

                  {/* Inner Dentin Core */}
                  <path
                    d="M 60 110 C 60 70, 90 60, 120 75 C 150 60, 180 70, 180 110 C 180 150, 170 180, 160 200 C 145 250, 140 270, 135 270 C 130 270, 125 220, 120 180 C 115 220, 110 270, 105 270 C 100 270, 95 250, 80 200 C 70 180, 60 150, 60 110 Z"
                    fill="#FEF3C7"
                  />

                  {/* Internal Living Pulp / Nerve Chamber */}
                  <path
                    d="M 105 130 C 105 105, 120 95, 120 95 C 120 95, 135 105, 135 130 C 135 160, 130 190, 135 250 L 125 250 C 122 200, 120 170, 115 250 L 105 250 C 110 190, 105 160, 105 130 Z"
                    fill={current.nerveColor}
                    className="transition-colors duration-500"
                  />

                  {/* Dynamic Decay Lesion (Morphs based on stage) */}
                  {current.decaySize > 0 && (
                    <ellipse
                      cx="145"
                      cy="60"
                      rx={current.decaySize * 0.25}
                      ry={current.decaySize * 0.2}
                      fill={stageIndex >= 3 ? '#450A0A' : '#78350F'}
                      opacity="0.88"
                      className="transition-all duration-500 animate-pulse"
                    />
                  )}

                  {/* Nerve Reaction Shock Waves for Stages 3, 4, 5 */}
                  {stageIndex >= 2 && (
                    <g className="animate-ping opacity-60 pointer-events-none">
                      <circle cx="120" cy="130" r="14" stroke={current.nerveColor} strokeWidth="1.5" fill="none" />
                    </g>
                  )}
                </svg>
              </div>

              {/* Status Caption */}
              <div className="mt-3 glass-badge px-4 py-1.5 rounded-full text-xs font-black text-[#0E1015] flex items-center gap-2 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: current.nerveColor }} />
                <span>Nerve Status: {current.nerveState}</span>
              </div>
            </div>

            {/* Right Column: Progressive Wisdom & Actionable Advice */}
            <div className="lg:col-span-6 space-y-6">
              
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#27649C]">
                  {current.tagline}
                </span>

                <h3 className="text-2xl sm:text-3xl font-black text-[#0E1015] tracking-tight mt-1">
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed mt-2">
                  {current.description}
                </p>
              </div>

              {/* The Reassuring Solution */}
              <div className="bg-[#0E1015] text-white rounded-2xl p-5 shadow-lg space-y-2">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E8F75B]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>How It Is Resolved Calmly</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-medium">
                  {current.actionNeeded}
                </p>
              </div>

              {/* Quick Summary Tip */}
              <div className="flex items-center justify-between pt-2 text-xs font-extrabold text-gray-500 uppercase tracking-wider">
                <span>Key Takeaway:</span>
                <span className="text-[#0E1015] font-black">Earlier = Faster & Gentler</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
