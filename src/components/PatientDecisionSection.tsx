import { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Plus, Star, MapPin, Clock, Phone, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

interface PatientDecisionSectionProps {
  onOpenBooking: () => void;
}

export default function PatientDecisionSection({ onOpenBooking }: PatientDecisionSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = [
    {
      num: '01',
      question: 'IS THE CLINIC TRUSTED?',
      summary: 'Verified 5.0 rating on Google across 83 patients.',
      content: (
        <div className="space-y-3 pt-2">
          <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium">
            Yes. Dr. Deepal's Dental Clinic maintains a verified 5.0 rating on Google across 83 real patient reviews in Malabar Hill, Mumbai.
          </p>
          <div className="flex items-center gap-3">
            <div className="flex text-[#111318] group-hover:scale-105 transition-transform">
              <Star className="w-4 h-4 fill-[#E8F75B] text-[#111318]" />
              <Star className="w-4 h-4 fill-[#E8F75B] text-[#111318]" />
              <Star className="w-4 h-4 fill-[#E8F75B] text-[#111318]" />
              <Star className="w-4 h-4 fill-[#E8F75B] text-[#111318]" />
              <Star className="w-4 h-4 fill-[#E8F75B] text-[#111318]" />
            </div>
            <span className="text-xs font-extrabold text-[#111318] bg-white/90 px-3 py-1 rounded-full border border-black/10 shadow-sm">
              5.0 · 83 GOOGLE REVIEWS
            </span>
          </div>
        </div>
      ),
    },
    {
      num: '02',
      question: 'WHERE IS IT LOCATED?',
      summary: 'Ground floor, Gate No. 2, Malabar Hill near Priyadarshini Park.',
      content: (
        <div className="space-y-2 pt-2 text-sm md:text-base text-gray-800">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#111318] flex-shrink-0 mt-1" />
            <div>
              <div className="font-extrabold text-[#111318]">Malabar Hill, Mumbai</div>
              <div>{CLINIC_DATA.address}</div>
              <div className="text-xs text-gray-600 mt-1">Ground floor, Gate No. 2, Near Priyadarshini Park with easy step-free access.</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: '03',
      question: 'WHAT ARE CLINIC TIMINGS?',
      summary: 'Mon–Fri 11 AM–7 PM, Sat 11 AM–4 PM.',
      content: (
        <div className="space-y-2 pt-2 text-sm md:text-base text-gray-800">
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#111318] flex-shrink-0 mt-1" />
            <div className="space-y-1">
              <div><strong className="text-[#111318]">Monday–Friday:</strong> 11:00 AM – 7:00 PM</div>
              <div><strong className="text-[#111318]">Saturday:</strong> 11:00 AM – 4:00 PM</div>
              <div className="text-gray-600 text-xs">Sunday: Closed for deep sanitization</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: '04',
      question: 'HOW CAN I DIRECTLY CONTACT?',
      summary: 'Call directly during clinic hours without call centers.',
      content: (
        <div className="space-y-3 pt-2">
          <p className="text-sm md:text-base text-gray-800">
            You can reach the clinic desk directly during open hours without automated switchboards.
          </p>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#111318]" />
            <a
              href={`tel:${CLINIC_DATA.phoneRaw}`}
              className="text-lg md:text-xl font-extrabold text-[#111318] hover:text-[#6EA8DA] transition-colors"
            >
              {CLINIC_DATA.phone}
            </a>
          </div>
        </div>
      ),
    },
    {
      num: '05',
      question: 'HOW DO I BOOK AN APPOINTMENT?',
      summary: 'Pick a preferred slot online or confirm via phone.',
      content: (
        <div className="space-y-3 pt-2">
          <p className="text-sm md:text-base text-gray-800">
            Book an appointment online in seconds or call directly to pick your preferred slot with instant confirmation.
          </p>
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#111318] text-[#E8F75B] rounded-full text-xs font-extrabold uppercase tracking-widest hover:bg-[#E8F75B] hover:text-[#111318] transition-all shadow-md hover:scale-105 cursor-pointer group"
          >
            <span>BOOK AN APPOINTMENT</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <section
      id="patient-decisions"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="decision-guide-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[580px] md:h-[640px] bg-[#BCE4BF] rounded-[36px] p-6 sm:p-10 md:p-14 shadow-xl border border-white/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Subtle Background Elements */}
        <div className="absolute top-8 right-12 text-[#111318]/20 pointer-events-none">
          <Sparkles className="w-8 h-8" />
        </div>

        {/* LEFT COLUMN: Editorial Question & Rationale */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#111318] w-max mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PATIENT DECISION GUIDE</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.04] mb-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Before you book,
            <br />
            here’s what you
            <br />
            probably want
            <br />
            to know.
          </h2>

          <p
            className={`text-sm sm:text-base text-gray-800 leading-relaxed max-w-sm mb-6 font-medium transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Clear, transparent answers to make your dental visit straightforward and comfortable.
          </p>

          <div
            className={`text-xs font-extrabold text-[#111318]/70 uppercase tracking-widest transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Select any item below for verified facts
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Decision Cards Accordion */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
          {questions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.num}
                className={`rounded-[24px] overflow-hidden transition-all duration-300 border-2 ${
                  isOpen
                    ? 'bg-white/95 backdrop-blur-md border-[#111318] shadow-lg scale-[1.01]'
                    : 'bg-white/70 hover:bg-white/90 backdrop-blur-sm border-white/60 hover:border-white shadow-sm hover:translate-y-[-2px]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full transition-colors ${
                        isOpen ? 'bg-[#E8F75B] text-[#111318]' : 'bg-slate-200/80 text-gray-700 group-hover:bg-[#E8F75B]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span className="text-sm sm:text-base font-extrabold text-[#111318] tracking-tight block">
                        {item.question}
                      </span>
                      {!isOpen && (
                        <span className="text-xs text-gray-600 hidden sm:block mt-0.5">
                          {item.summary}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#111318] text-[#E8F75B] rotate-45'
                        : 'bg-slate-200/60 text-[#111318] group-hover:bg-[#E8F75B] group-hover:scale-105'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-100/80 animate-fadeIn">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
