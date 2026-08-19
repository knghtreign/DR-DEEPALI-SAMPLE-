import { Sparkles } from 'lucide-react';

interface ScrollingMarqueeStripProps {
  text?: string;
  theme?: 'mint' | 'dark' | 'light';
}

export default function ScrollingMarqueeStrip({
  text = 'CALM CARE · MODERN DENTISTRY · PERSONAL ATTENTION · MALABAR HILL · CALM CARE · MODERN DENTISTRY · GENTLE HYGIENE · RESPECTFUL SCHEDULING',
  theme = 'mint',
}: ScrollingMarqueeStripProps) {
  const bgClass =
    theme === 'dark'
      ? 'bg-[#111318] text-white/80 border-y border-white/10'
      : theme === 'light'
      ? 'bg-white/80 text-[#111318]/80 border-y border-black/5'
      : 'bg-[#BCE4BF]/50 text-[#111318]/75 border-y border-white/40';

  return (
    <div className={`w-full py-2.5 overflow-hidden select-none ${bgClass} backdrop-blur-sm`}>
      <div className="animate-marquee-slow flex items-center whitespace-nowrap">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-6 px-4">
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.28em]">
              {text}
            </span>
            <Sparkles className="w-3 h-3 text-[#111318]/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
