import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CleaningVisualSectionProps {
  onOpenBooking: () => void;
}

export default function CleaningVisualSection({ onOpenBooking }: CleaningVisualSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeStep, setActiveStep] = useState(0);

  const cleaningSteps = [
    {
      num: '01',
      title: 'DISCUSS',
      subtitle: 'Attentive Evaluation',
      desc: 'Dr. Deepal begins with a thorough check of your teeth and gums, listening to your concerns in a calm consultation setting.',
    },
    {
      num: '02',
      title: 'CLEAN',
      subtitle: 'Gentle Ultrasonic Scaling & Polish',
      desc: 'Precision removal of plaque, tartar, and surface stains using sterile ultrasonic instruments with continuous water cooling.',
    },
    {
      num: '03',
      title: 'NEXT STEP',
      subtitle: 'Clear Home Care & Routine Check',
      desc: 'Practical, personalized preventive advice with transparent scheduling for regular follow-up appointments.',
    },
  ];

  return (
    <section
      id="cleaning-experience"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        className={`w-full max-w-[1380px] mx-auto min-h-[620px] bg-[#6EA8DA] rounded-[36px] p-6 sm:p-10 md:p-12 shadow-xl border border-white/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* LEFT 35%: Editorial Typography & 3 Steps */}
        <div className="lg:col-span-5 flex flex-col justify-center text-white z-10 space-y-6">
          <div>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E8F75B] block mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              PREVENTIVE CARE & HYGIENE
            </span>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.04] text-white transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              A closer look at the visit.
            </h2>
          </div>

          <p
            className={`text-sm sm:text-base text-white/95 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Experience routine dental cleaning and comprehensive checkups with gentle handpiece precision in our serene Malabar Hill suite.
          </p>

          {/* Three Horizontal Steps (01 DISCUSS, 02 CLEAN, 03 NEXT STEP) */}
          <div
            className={`space-y-3 pt-2 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {cleaningSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#111318] text-white border-[#111318] shadow-lg -translate-x-1'
                      : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-base font-extrabold transition-colors ${
                          isActive ? 'text-[#E8F75B]' : 'text-white/80'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold tracking-wider">
                        {step.title}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded ${
                        isActive ? 'bg-[#E8F75B] text-[#111318]' : 'bg-white/20 text-white'
                      }`}
                    >
                      {step.subtitle}
                    </span>
                  </div>
                  {isActive && (
                    <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed animate-fadeIn">
                      {step.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#111318] rounded-full font-extrabold text-xs uppercase tracking-widest hover:bg-[#E8F75B] transition-all transform hover:scale-[1.02] shadow-lg cursor-pointer"
            >
              <span>BOOK A CLEANING VISIT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RIGHT 65%: Large REAL Clinical Photograph (NO Tooth Cutout, NO Miniature Workers) */}
        <div className="lg:col-span-7 h-[360px] sm:h-[440px] lg:h-[540px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white relative group bg-slate-900">
          <img
            src={ASSETS.cleanOperatoryProc}
            alt="Dental hygiene operatory suite in Malabar Hill"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

          {/* Floating Clinical Detail Badges */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-extrabold text-[#111318] pointer-events-none">
            <ShieldCheck className="w-4 h-4 text-[#6EA8DA]" />
            <span>Autoclaved & Sterile Operatory Suite</span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between">
            <div>
              <span className="bg-[#E8F75B] text-[#111318] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-2">
                MALABAR HILL CLINIC SUITE
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Gentle Precision & Hygiene Focus
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">
                Ultrasonic scaling, comfortable ergonomics, and punctual appointment times.
              </p>
            </div>
            <div className="hidden sm:flex w-10 h-10 rounded-full bg-white/20 backdrop-blur-md items-center justify-center text-[#E8F75B]">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
