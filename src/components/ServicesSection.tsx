import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import {
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export default function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const services = [
    {
      id: 0,
      title: 'Gentle Cleaning & Polish',
      category: 'PREVENTIVE',
      shortDesc: 'Ultrasonic plaque removal and stain polishing with zero discomfort.',
      fullDesc: 'Comprehensive prophylactic cleaning using micro-vibration scaling and enamel-safe prophy pastes. Removes stubborn tea, coffee, and tobacco stains while safeguarding natural enamel.',
      duration: '45 mins',
      features: ['Ultrasonic scaling', 'Enamel polishing', 'Gum health check', 'Sensitivity-free rinse'],
      image: ASSETS.gentleCleaningMacro,
    },
    {
      id: 1,
      title: 'Routine Checkup & Diagnostics',
      category: 'CONSULTATION',
      shortDesc: 'Complete digital examination, early cavity detection, and transparent advice.',
      fullDesc: 'Thorough, unhurried assessment of your teeth, gums, and bite alignment. We show you exactly what is happening with intra-oral imaging before recommending any treatment.',
      duration: '30 mins',
      features: ['High-res digital exam', 'Oral hygiene evaluation', 'Personalized care plan', 'Zero pressure consultation'],
      image: ASSETS.clinicConsult,
    },
    {
      id: 2,
      title: 'Precision Restorations & Fillings',
      category: 'RESTORATIVE',
      shortDesc: 'Composite tooth-colored restorations that seamlessly match your natural shade.',
      fullDesc: 'Biocompatible, nano-hybrid composite resins shaped with artisan accuracy to restore damaged or decayed teeth, blending imperceptibly with surrounding enamel.',
      duration: '45–60 mins',
      features: ['Color-matched composite', 'Micro-invasive prep', 'Durable bonding', 'Smooth anatomical bite'],
      image: ASSETS.cleanOperatoryProc,
    },
    {
      id: 3,
      title: 'Smile Aesthetics & Whitening',
      category: 'COSMETIC',
      shortDesc: 'Safe, enamel-friendly in-clinic whitening for a brilliant, natural glow.',
      fullDesc: 'Professional light-activated whitening formulas designed to lighten tooth shade by multiple levels safely without triggering long-term gum or tooth sensitivity.',
      duration: '60 mins',
      features: ['In-clinic activation', 'Protective barrier application', 'Custom shade guide', 'Long-lasting glow'],
      image: ASSETS.smileAfter,
    },
    {
      id: 4,
      title: 'Pediatric & Family Dentistry',
      category: 'FAMILY CARE',
      shortDesc: 'Calm, friendly dental visits that make children feel completely at ease.',
      fullDesc: 'Specialized gentle approach for kids and teens focusing on fluoride protection, fissure sealants, and positive cavity-prevention habits in a relaxed setting.',
      duration: '30–45 mins',
      features: ['Gentle touch', 'Preventive sealants', 'Habit counseling', 'Punctual scheduling'],
      image: ASSETS.clinicWaiting,
    },
    {
      id: 5,
      title: 'Emergency Relief & Tooth Pain',
      category: 'PRIORITY CARE',
      shortDesc: 'Prompt evaluation and gentle relief for sudden aches or dental injuries.',
      fullDesc: 'Dedicated emergency priority scheduling to alleviate acute toothaches, chipped crowns, or sudden sensitivity with immediate diagnosis and palliative relief.',
      duration: 'Priority slot',
      features: ['Same-day attention', 'Rapid pain alleviation', 'Diagnostic relief', 'Clear next steps'],
      image: ASSETS.clinicChair,
    },
  ];

  return (
    <section
      id="services-section"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="services-stage"
        className={`w-full max-w-[1380px] mx-auto bg-white rounded-[36px] p-6 sm:p-10 md:p-12 shadow-xl border border-slate-200/80 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-100">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#6EA8DA] mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PRACTICE CAPABILITIES</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.05] transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Comprehensive, gentle care.
            </h2>
          </div>

          <p
            className={`text-sm sm:text-base text-gray-600 max-w-md transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Every treatment is performed with modern hospital-grade sterilization and personalized attention in Malabar Hill.
          </p>
        </div>

        {/* 6 Interactive Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className={`group rounded-[28px] overflow-hidden border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-slate-50 border-[#111318] shadow-xl scale-[1.01]'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200/80 hover:border-slate-400 shadow-sm hover:translate-y-[-6px] hover:shadow-lg'
                }`}
                style={{
                  transitionDelay: `${idx * 60}ms`,
                }}
              >
                {/* Image Showcase */}
                <div className="h-44 sm:h-48 w-full overflow-hidden relative bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 bg-[#111318]/80 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-white/20">
                    {item.category}
                  </div>

                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-[#111318] flex items-center justify-center shadow transition-all group-hover:scale-110 group-hover:bg-[#E8F75B]">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#111318] tracking-tight mb-2 group-hover:text-[#6EA8DA] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {item.shortDesc}
                    </p>
                  </div>

                  {/* Inline Smooth Expansion */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200 animate-fadeIn space-y-3">
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {item.fullDesc}
                      </p>

                      <div className="space-y-1.5 pt-1">
                        {item.features.map((feat) => (
                          <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#6EA8DA] flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                          Est. Time: {item.duration}
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBooking();
                          }}
                          className="px-4 py-2 bg-[#111318] text-[#E8F75B] hover:bg-[#E8F75B] hover:text-[#111318] rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                        >
                          <Calendar className="w-3 h-3" />
                          <span>Reserve Slot</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 pt-3 flex items-center justify-between text-xs font-bold text-gray-500 border-t border-slate-100">
                    <span>{isExpanded ? 'Click to collapse' : 'Click to learn more'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#111318]' : 'text-gray-400 group-hover:text-[#111318]'
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
