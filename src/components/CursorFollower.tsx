import { useEffect, useState } from 'react';
import { Sparkles, ArrowUpRight, ArrowLeftRight, Compass, HelpCircle, Eye } from 'lucide-react';

export default function CursorFollower() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [targetPos, setTargetPos] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only activate on devices with fine pointer (mouse/trackpad)
    if (window.matchMedia('(pointer: fine)').matches) {
      const handleMouseMove = (e: MouseEvent) => {
        setTargetPos({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);

        // Check if hovering an element with a data-cursor attribute or interactive element
        const target = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null;
        if (target) {
          const type = target.getAttribute('data-cursor');
          setCursorState(type);
        } else {
          setCursorState(null);
        }
      };

      const handleMouseLeave = () => {
        setIsVisible(false);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);

      // Smooth trailing loop (LERP)
      let animationFrameId: number;
      const followLoop = () => {
        setPosition((prev) => ({
          x: prev.x + (targetPos.x - prev.x) * 0.2,
          y: prev.y + (targetPos.y - prev.y) * 0.2,
        }));
        animationFrameId = requestAnimationFrame(followLoop);
      };

      animationFrameId = requestAnimationFrame(followLoop);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, [targetPos, isVisible]);

  if (!isVisible) return null;

  const renderBadge = () => {
    switch (cursorState) {
      case 'explore':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1015] text-[#E8F75B] shadow-xl border border-white/20 text-[10px] font-black uppercase tracking-wider scale-100 transition-all duration-200">
            <Compass className="w-3 h-3" />
            <span>EXPLORE</span>
          </div>
        );
      case 'drag':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1015] text-[#E8F75B] shadow-xl border border-white/20 text-[10px] font-black uppercase tracking-wider scale-100 transition-all duration-200">
            <ArrowLeftRight className="w-3 h-3" />
            <span>DRAG</span>
          </div>
        );
      case 'discover':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1015] text-white shadow-xl border border-white/20 text-[10px] font-black uppercase tracking-wider scale-100 transition-all duration-200">
            <Sparkles className="w-3 h-3 text-[#E8F75B]" />
            <span>DISCOVER</span>
          </div>
        );
      case 'view':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1015] text-white shadow-xl border border-white/20 text-[10px] font-black uppercase tracking-wider scale-100 transition-all duration-200">
            <Eye className="w-3 h-3 text-[#6EA8DA]" />
            <span>VIEW</span>
          </div>
        );
      case 'guide':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F75B] text-[#0E1015] shadow-xl border border-[#0E1015]/20 text-[10px] font-black uppercase tracking-wider scale-100 transition-all duration-200">
            <HelpCircle className="w-3 h-3" />
            <span>GUIDE ME</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-sm text-[#0E1015]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#27649C]" />
          </div>
        );
    }
  };

  return (
    <div
      className="fixed pointer-events-none z-50 transition-opacity duration-300 hidden md:block"
      style={{
        left: `${position.x + 10}px`,
        top: `${position.y + 10}px`,
        opacity: isVisible ? 1 : 0,
      }}
    >
      {renderBadge()}
    </div>
  );
}
