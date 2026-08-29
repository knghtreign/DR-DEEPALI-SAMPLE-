import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { Plus, HelpCircle, Phone, ChevronDown, ChevronUp } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface FaqSectionProps {
  onOpenBooking: () => void;
}

export default function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const allFaqs = [
    {
      q: 'Do you accept walk-in appointments?',
      a: 'Appointments are recommended, but you can contact the clinic to check whether a same-day visit is possible.',
    },
    {
      q: 'What happens during my first visit?',
      a: 'Your first visit starts with a conversation about your concerns, followed by an examination and a discussion of the next steps.',
    },
    {
      q: 'Can I ask about treatment options before deciding?',
      a: 'Of course. You can discuss the available options, what they involve, and any questions you have before deciding how you want to proceed.',
    },
    {
      q: 'What if I need to reschedule my appointment?',
      a: 'Contact the clinic as early as possible and the team can help you find another suitable time.',
    },
    {
      q: 'Can I get an estimate before starting treatment?',
      a: 'Treatment costs can vary depending on what is needed. Ask the clinic about the expected cost before proceeding.',
    },
    {
      q: 'How should I prepare for my first visit?',
      a: 'Bring any relevant dental records or previous reports you have, and make a note of any concerns or questions you want to discuss.',
    },
  ];

  const displayedFaqs = showAll ? allFaqs : allFaqs.slice(0, 4);

  return (
    <section
      id="faq-section"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#F4F5F8] text-[#0E1015] select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [10_FAQ]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        <div
          id="faq-stage"
          className={`w-full bg-white rounded-[36px] p-6 sm:p-10 md:p-14 shadow-xl border border-black/8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-center relative overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#0E1015] w-max mb-1 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#27649C]" />
              <span>10 · PATIENT QUESTIONS</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-black text-[#0E1015] tracking-tight leading-[1.04] transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Frequently
              <br />
              asked questions.
            </h2>

            <p
              className={`text-sm sm:text-base text-gray-600 leading-relaxed font-medium max-w-sm transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Have a question before scheduling? Find clear, helpful answers to the most common patient inquiries below.
            </p>

            <div
              className={`pt-2 flex items-center gap-3 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <a
                href={`tel:${CLINIC_DATA.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0E1015] text-white hover:bg-[#E8F75B] hover:text-[#0E1015] rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 shadow-md hover:-translate-y-0.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Reception</span>
              </a>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3.5">
            {displayedFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  data-cursor="explore"
                  className={`rounded-[20px] overflow-hidden transition-all duration-300 border ${
                    isOpen
                      ? 'bg-slate-50 border-[#0E1015] shadow-md'
                      : 'bg-white hover:bg-slate-50 border-black/5 hover:border-black/15 shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-[#0E1015] tracking-tight pr-4">
                      {faq.q}
                    </span>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                        isOpen
                          ? 'bg-[#0E1015] text-[#E8F75B] rotate-45'
                          : 'bg-slate-100 text-[#0E1015] group-hover:bg-[#E8F75B] group-hover:scale-105'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-200 animate-fadeIn">
                      <p className="text-sm text-gray-700 leading-relaxed font-medium">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Expand / Collapse More Questions Toggle */}
            <div className="pt-2 flex justify-center lg:justify-start">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-xs font-extrabold uppercase tracking-wider text-[#0E1015] hover:bg-slate-200 transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer"
              >
                <span>{showAll ? 'Show Fewer Questions' : 'Show All Questions (6)'}</span>
                {showAll ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
