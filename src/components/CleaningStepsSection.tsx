import { useState } from 'react';
import { ASSETS } from '../data/assets';

export default function CleaningStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      num: '01',
      title: 'HEAR & EXAMINE',
      desc: 'A thorough, attentive discussion of your dental questions and a visual assessment of your teeth and gums.',
      tag: 'Step 1 · Initial Consultation',
      image: ASSETS.clinicChair,
      imageAlt: 'Modern dental examination chair at Dr Deepal clinic',
    },
    {
      id: 1,
      num: '02',
      title: 'GENTLE CLEAN & POLISH',
      desc: 'Precision scaling of plaque and tartar deposits followed by fine prophylaxis polishing for a smooth surface.',
      tag: 'Step 2 · Hygienic Care',
      image: ASSETS.clinicDetail,
      imageAlt: 'Precision sterile instruments for tooth hygiene',
    },
    {
      id: 2,
      num: '03',
      title: 'REVIEW & NEXT STEP',
      desc: 'Clear, transparent explanation of findings with straightforward home-care suggestions and next steps.',
      tag: 'Step 3 · Preventive Routine',
      image: ASSETS.clinicOperatory,
      imageAlt: 'Operatory consultation screen for patient review',
    },
  ];

  return (
    <section
      id="cleaning-steps"
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1380px] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-12 px-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#111318]/70 block mb-2">
              STEP-BY-STEP WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight">
              A clear, predictable visit.
            </h2>
          </div>
          <p className="text-sm font-medium text-gray-700 max-w-sm mt-3 sm:mt-0">
            No rush, no surprise procedures. Every step is explained clearly beforehand.
          </p>
        </div>

        {/* Diagonal Editorial Layout (Not standard cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#AECBE0]/25 rounded-[36px] p-6 sm:p-10 md:p-14 border border-white/40 shadow-sm">
          {/* Left Column: Numbered Step Selectors */}
          <div className="lg:col-span-6 flex flex-col space-y-6 sm:space-y-8">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative pl-6 sm:pl-8 py-4 sm:py-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-white shadow-xl -translate-y-1'
                      : 'hover:bg-white/40'
                  }`}
                >
                  {/* Vertical active accent line */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-2 rounded-l-2xl transition-colors ${
                      isSelected ? 'bg-[#E8F75B]' : 'bg-transparent group-hover:bg-slate-300'
                    }`}
                  />

                  <div className="flex items-baseline gap-4 mb-2">
                    <span
                      className={`text-3xl sm:text-4xl md:text-5xl font-extrabold transition-colors ${
                        isSelected ? 'text-[#111318]' : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    >
                      {step.num}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#111318]">
                      {step.title}
                    </h3>
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-md transition-opacity ${
                      isSelected ? 'text-gray-800 font-medium' : 'text-gray-500'
                    }`}
                  >
                    {step.desc}
                  </p>

                  {isSelected && (
                    <div className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-widest bg-[#E8F75B] text-[#111318] px-3 py-1 rounded-full">
                      {step.tag}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Large Dynamic Photograph */}
          <div className="lg:col-span-6 relative h-[360px] sm:h-[440px] md:h-[500px] w-full rounded-[28px] overflow-hidden shadow-2xl border-4 border-white">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                  activeStep === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {/* Editorial corner stamp */}
                <div className="absolute top-6 left-6 bg-[#111318]/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                  {step.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
