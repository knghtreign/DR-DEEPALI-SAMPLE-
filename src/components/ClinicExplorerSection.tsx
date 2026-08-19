import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { Camera, MapPin } from 'lucide-react';

export default function ClinicExplorerSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeTab, setActiveTab] = useState(0);

  const explorerTabs = [
    {
      id: 0,
      label: 'THE SPACE',
      title: 'Serene Patient Lounge & Quiet Atmosphere',
      desc: 'Thoughtfully designed interior in Malabar Hill with gentle lighting and spacious seating to keep visits relaxing.',
      image: ASSETS.clinicWaiting,
      tag: 'QUIET LOUNGE',
    },
    {
      id: 1,
      label: 'THE CHAIR',
      title: 'Precision Dental Operatory Suite',
      desc: 'Ergonomic treatment chair with precision LED lighting, digital displays, and hospital-grade autoclaved equipment.',
      image: ASSETS.clinicChair,
      tag: 'TREATMENT SUITE',
    },
    {
      id: 2,
      label: 'THE RECEPTION',
      title: 'Warm Welcome & Punctual Check-In',
      desc: 'Friendly staff coordination, zero long waiting delays, and clear schedule management.',
      image: ASSETS.clinicReception,
      tag: 'WELCOME DESK',
    },
    {
      id: 3,
      label: 'THE LOCATION',
      title: 'Malabar Hill Practice Near Priyadarshini Park',
      desc: 'Convenient ground floor access at Gate No. 2, L.D. Ruparel Marg, with straightforward parking and neighborhood access.',
      image: ASSETS.clinicExterior,
      tag: 'GROUND FLOOR ACCESS',
    },
  ];

  return (
    <section
      id="clinic-explorer"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="explorer-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[640px] md:h-[700px] bg-[#111318] text-white rounded-[36px] p-6 sm:p-10 md:p-12 shadow-2xl border border-white/10 flex flex-col justify-between relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Header & 4 Interactive Selectors */}
        <div className="z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4">
          <div>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E8F75B] block mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              SPACE EXPLORER
            </span>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Explore the practice.
            </h2>
          </div>

          {/* 4 Interactive Pill Labels */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {explorerTabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-3 rounded-full text-xs font-extrabold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#E8F75B] text-[#111318] scale-105 shadow-lg'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ONE Giant Real Clinic Photograph with Crossfade */}
        <div className="relative w-full h-[360px] sm:h-[420px] md:h-[480px] rounded-[28px] overflow-hidden shadow-2xl border-2 border-white/20 my-2 group bg-slate-950">
          <img
            key={explorerTabs[activeTab].image}
            src={explorerTabs[activeTab].image}
            alt={explorerTabs[activeTab].title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-700 animate-fadeIn"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Floating Tag and Info on Image */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#111318] text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full flex items-center gap-2">
            <Camera className="w-3.5 h-3.5 text-[#6EA8DA]" />
            <span>{explorerTabs[activeTab].tag}</span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="text-[10px] font-extrabold text-[#E8F75B] uppercase tracking-wider block mb-1">
                {explorerTabs[activeTab].label}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
                {explorerTabs[activeTab].title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                {explorerTabs[activeTab].desc}
              </p>
            </div>

            <div className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E8F75B]" />
              <span>Malabar Hill Practice</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
