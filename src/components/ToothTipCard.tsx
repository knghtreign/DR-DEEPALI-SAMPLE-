import { useState } from 'react';
import { Sparkles, RotateCw, CheckCircle2, Heart } from 'lucide-react';

const DENTAL_FACTS = [
  {
    title: 'DID YOU KNOW?',
    fact: 'Tooth enamel is the hardest substance in the human body, but once lost, it cannot regenerate. Gentle care preserves it forever.',
    tip: 'Your smile deserves regular check-ins.',
  },
  {
    title: 'SMILE FACT',
    fact: 'Brushing too hard can actually wear away enamel. A soft-bristled brush and gentle circular motions are the gold standard.',
    tip: 'Gentle pressure is the secret to healthy gums.',
  },
  {
    title: 'PREVENTION TIP',
    fact: 'Routine checkups catch 95% of oral health concerns before any discomfort begins, keeping visits quick and painless.',
    tip: 'Cleanings every 6 months keep your natural smile bright.',
  },
];

export default function ToothTipCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [factIndex, setFactIndex] = useState(0);

  const handleFlip = () => {
    if (isFlipped) {
      // Return to front and cycle to next fact
      setIsFlipped(false);
      setTimeout(() => {
        setFactIndex((prev) => (prev + 1) % DENTAL_FACTS.length);
      }, 300);
    } else {
      setIsFlipped(true);
    }
  };

  const currentFact = DENTAL_FACTS[factIndex];

  return (
    <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 md:px-10 my-4 select-none">
      <div className="perspective-1000 w-full max-w-md mx-auto h-[130px] sm:h-[120px] cursor-pointer group" onClick={handleFlip}>
        <div
          className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT: Glass Card Prompt */}
          <div className="absolute inset-0 backface-hidden glass-card rounded-[24px] p-4 sm:p-5 flex items-center justify-between border border-white/60 shadow-lg hover:border-white hover:bg-white/30 transition-all">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E8F75B] text-[#111318] flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5 text-[#111318]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#111318]/70">
                    TOOTH TIP
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8F75B] animate-ping" />
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-[#111318] tracking-tight mt-0.5">
                  {currentFact.title}
                </h4>
                <p className="text-xs text-gray-700 font-medium hidden sm:block">
                  {currentFact.tip}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111318] bg-white/80 px-3 py-1.5 rounded-full border border-black/10 shadow-sm flex-shrink-0 group-hover:bg-[#111318] group-hover:text-white transition-colors">
              <span>FLIP</span>
              <RotateCw className="w-3 h-3" />
            </div>
          </div>

          {/* BACK: Revealed Dental Fact */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#111318] text-white rounded-[24px] p-4 sm:p-5 flex items-center justify-between border border-white/20 shadow-xl">
            <div className="flex items-start gap-3 pr-2">
              <div className="w-8 h-8 rounded-xl bg-white/10 text-[#E8F75B] flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#E8F75B]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-200 leading-snug font-medium">
                  {currentFact.fact}
                </p>
                <span className="text-[10px] text-[#E8F75B] font-extrabold uppercase tracking-wider block mt-1">
                  Click to return & see next tip
                </span>
              </div>
            </div>

            <div className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white px-2.5 py-1 rounded-full flex-shrink-0 flex items-center gap-1">
              <Heart className="w-3 h-3 text-[#E8F75B] fill-[#E8F75B]" />
              <span className="hidden sm:inline">TIP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
