import { useEffect, useState } from 'react';

export default function FloatingBloops() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) {
      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        setOffset({ x, y });
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Bloop 1: Soft Sky-Blue morphing orb floating in mid-left */}
      <div
        className="absolute top-[28%] -left-12 w-48 h-48 sm:w-64 sm:h-64 opacity-35 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${offset.x * 0.6}px, ${offset.y * 0.6}px, 0)`,
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full animate-bloop-morph-1">
          <path
            fill="#6EA8DA"
            d="M44.5,-63.2C56.6,-53.4,64.7,-39.8,70.5,-25.1C76.2,-10.4,79.6,5.3,75.4,19.8C71.2,34.2,59.3,47.4,45.4,56.6C31.5,65.8,15.7,70.9,-0.3,71.3C-16.3,71.7,-32.6,67.3,-46.3,58C-60,48.6,-71.1,34.2,-75.4,18.1C-79.6,2,-77.1,-15.8,-69.1,-30.1C-61.1,-44.4,-47.6,-55.1,-33.6,-64.1C-19.6,-73,-5,-80.1,7.9,-77.7C20.8,-75.3,32.4,-73,44.5,-63.2Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>

      {/* Bloop 2: Acid-Lime subtle accent droplet in lower right */}
      <div
        className="absolute top-[68%] -right-10 w-40 h-40 sm:w-56 sm:h-56 opacity-25 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${offset.x * -0.5}px, ${offset.y * -0.5}px, 0)`,
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full animate-bloop-morph-2">
          <path
            fill="#E8F75B"
            d="M38.8,-53.4C50.2,-46.2,59.5,-35.1,64.2,-22.1C68.9,-9.1,68.9,5.7,64.5,19.3C60.1,32.9,51.3,45.2,39.6,53.8C27.9,62.4,14,67.3,-0.7,68.2C-15.3,69.2,-30.7,66.1,-43.3,57.7C-55.9,49.3,-65.8,35.6,-70.2,20.2C-74.6,4.8,-73.6,-12.3,-66.3,-26.2C-59,-40.1,-45.5,-50.8,-31.6,-56.9C-17.7,-63,-3.4,-64.6,9.2,-61.8C21.7,-59,33.5,-51.7,38.8,-53.4Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>

      {/* Bloop 3: Soft Mint micro-droplet at center right boundary */}
      <div
        className="absolute top-[44%] right-[3%] w-28 h-28 sm:w-36 sm:h-36 opacity-20 transition-transform duration-700 ease-out hidden lg:block"
        style={{
          transform: `translate3d(${offset.x * 0.4}px, ${offset.y * -0.4}px, 0)`,
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full animate-bloop-morph-1">
          <path
            fill="#38C29E"
            d="M48.2,-63.9C61.3,-56.5,70.1,-41.8,74.5,-25.9C78.9,-10,79,7.1,73.4,22.2C67.8,37.3,56.5,50.4,42.8,59.4C29.1,68.4,14.6,73.3,-0.9,74.5C-16.3,75.7,-32.7,73.2,-46.5,64.4C-60.3,55.6,-71.5,40.5,-75.7,24C-79.9,7.5,-77.1,-10.4,-69.5,-25.3C-61.9,-40.2,-49.5,-52.1,-35.5,-59.1C-21.5,-66.1,-5.9,-68.2,9.2,-67.2C24.3,-66.2,35.1,-71.3,48.2,-63.9Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>
    </div>
  );
}
