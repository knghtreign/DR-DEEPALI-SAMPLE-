import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function CursorFollower() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [targetPos, setTargetPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only activate on desktop devices with pointer
    if (window.matchMedia('(pointer: fine)').matches) {
      const handleMouseMove = (e: MouseEvent) => {
        setTargetPos({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);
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
          x: prev.x + (targetPos.x - prev.x) * 0.15,
          y: prev.y + (targetPos.y - prev.y) * 0.15,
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

  return (
    <div
      className="fixed pointer-events-none z-50 transition-opacity duration-300 hidden md:block"
      style={{
        left: `${position.x + 12}px`,
        top: `${position.y + 12}px`,
        opacity: isVisible ? 0.45 : 0,
      }}
    >
      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/70 backdrop-blur-sm border border-white shadow-sm text-[#111318]">
        <Sparkles className="w-3.5 h-3.5 text-[#6EA8DA] animate-pulse" />
      </div>
    </div>
  );
}
