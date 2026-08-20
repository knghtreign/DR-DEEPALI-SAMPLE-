import React, { useState, useEffect, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { ArrowRight, Sparkles, MapPin, Calendar, Clock, MessageSquare, Compass, ShieldCheck } from 'lucide-react';

export default function WhatToExpectSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeStep, setActiveStep] = useState(0);
  const [currentImage, setCurrentImage] = useState(ASSETS.clinicReception);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      id: 0,
      number: '01',
      title: 'BOOK',
      subtitle: 'Choose a convenient appointment time.',
      desc: 'Pick your preferred date and time online or call directly. We promptly confirm your time slot without any frustrating automated queues.',
      image: ASSETS.clinicReception,
      icon: Calendar,
      caption: 'Reception & Scheduling Desk',
    },
    {
      id: 1,
      number: '02',
      title: 'VISIT',
      subtitle: 'Come in and get settled.',
      desc: 'Ground-floor access at Gate No. 2, Malabar Hill. Relax in our quiet, serene waiting lounge before being seated punctually at your appointment time.',
      image: ASSETS.clinicWaiting,
      icon: Clock,
      caption: 'Quiet Patient Waiting Lounge',
    },
    {
      id: 2,
      number: '03',
      title: 'DISCUSS',
      subtitle: 'Talk through what you need with the dentist.',
      desc: 'An attentive, unhurried conversation with Dr. Deepal about your dental health. We clearly explain observations and present options before starting.',
      image: ASSETS.clinicConsult,
      icon: MessageSquare,
      caption: 'Private Consultation Suite',
    },
    {
      id: 3,
      number: '04',
      title: 'NEXT STEP',
      subtitle: 'Understand your care plan clearly.',
      desc: 'Receive transparent preventive advice, a clear breakdown of any recommended care, and straightforward scheduling for your regular checkup.',
      image: ASSETS.clinicChair,
      icon: Compass,
      caption: 'Ergonomic Treatment Operatory',
    },
  ];

  const handleStepSelect = (idx: number) => {
    if (idx === activeStep || isTransitioning) return;
    setCurrentImage(steps[idx].image);
    setIsTransitioning(true);
    setActiveStep(idx);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 450);
  };

  return (
    <section
      id="what-to-expect"
      ref={(el) => {
        if (el) {
          (ref as React.MutableRefObject<HTMLElement | null>).current = el;
          (sectionRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
        }
      }}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10 select-none"
    >
      {/* Pale Green Stage (#BCE4BF) */}
      <div
        className={`w-full max-w-[1380px] mx-auto min-h-[640px] md:h-[700px] bg-[#BCE4BF] rounded-[36px] p-6 sm:p-10 md:p-14 shadow-xl border border-white/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Decorative Contour Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 700" fill="none">
            <path d="M 50 200 Q 400 450 850 150 T 1250 350" stroke="#111318" strokeWidth="1.5" strokeDasharray="6 6" />
          </svg>
        </div>

        {/* LEFT COLUMN: Heading & 4 Steps with Connecting Animated Guide */}
        <div className="lg:col-span-5 flex flex-col justify-between z-10 space-y-6">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#111318] mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>THE PATIENT EXPERIENCE</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.04] transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              What to expect
            </h2>

            <p
              className={`mt-2 text-sm sm:text-base text-gray-800 leading-relaxed font-semibold transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              A simple visit, without the guesswork.
            </p>
          </div>

          {/* 4 Interactive Vertical Steps with Animated Connecting Guide */}
          <div className="relative space-y-3 pt-2">
            {/* Connecting Vertical Track */}
            <div className="absolute left-6 top-6 bottom-6 w-[2px] bg-[#111318]/15 pointer-events-none hidden sm:block">
              {/* Traveling Animated Dot */}
              <div
                className="w-3 h-3 -left-[5px] rounded-full bg-[#111318] border-2 border-[#E8F75B] absolute transition-all duration-500 shadow-md"
                style={{ top: `${activeStep * 26 + 6}%` }}
              />
            </div>

            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const StepIcon = step.icon;
              return (
                <div
                  key={step.number}
                  onClick={() => handleStepSelect(idx)}
                  className={`group relative p-4 sm:p-5 rounded-[22px] cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? 'bg-white text-[#111318] border-[#111318] shadow-lg scale-[1.02] sm:translate-x-2'
                      : 'bg-white/50 hover:bg-white/80 text-[#111318] border-white/60 hover:border-white shadow-sm opacity-75 hover:opacity-100'
                  }`}
                  style={{
                    transitionDelay: `${idx * 70}ms`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`text-xl sm:text-2xl font-black tracking-tight px-2.5 py-0.5 rounded-xl transition-colors duration-300 ${
                          isActive ? 'bg-[#E8F75B] text-[#111318]' : 'bg-slate-200/80 text-gray-700 group-hover:bg-[#E8F75B]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <div className="text-base sm:text-lg font-extrabold tracking-tight text-[#111318] flex items-center gap-2">
                          <span>{step.title}</span>
                          <span className="text-xs text-gray-500 font-semibold hidden sm:inline">
                            — {step.subtitle}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isActive ? 'bg-[#111318] text-[#E8F75B]' : 'bg-slate-200/60 text-gray-600'
                      }`}
                    >
                      <StepIcon className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {isActive && (
                    <p className="text-xs sm:text-sm text-gray-700 mt-2.5 leading-relaxed font-medium animate-fadeIn">
                      {step.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Real Clinic Photograph with Dynamic Transitions */}
        <div className="lg:col-span-7 h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white relative group bg-slate-950">
          <img
            key={currentImage}
            src={currentImage}
            alt={steps[activeStep].caption}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 animate-fadeIn"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

          {/* Floating White Glass Label */}
          <div className="absolute top-4 left-4 glass-badge px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-extrabold text-[#111318] pointer-events-none border border-white">
            <MapPin className="w-3.5 h-3.5 text-[#6EA8DA]" />
            <span>MALABAR HILL PRACTICE</span>
          </div>

          {/* Bottom Caption & Step Info */}
          <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between">
            <div>
              <span className="bg-[#E8F75B] text-[#111318] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-2 shadow-sm">
                STEP {steps[activeStep].number} · {steps[activeStep].title}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {steps[activeStep].caption}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-0.5 font-medium">
                {steps[activeStep].subtitle}
              </p>
            </div>

            <div className="text-[11px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
              REAL CLINIC VIEW
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
