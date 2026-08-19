import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { Plus, ShieldCheck, HelpCircle, Phone, Calendar, ArrowUpRight } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface FaqSectionProps {
  onOpenBooking: () => void;
}

export default function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do I book an appointment?',
      a: (
        <div className="space-y-3 pt-2 text-sm text-gray-700 leading-relaxed font-medium">
          <p>
            You can book online directly using the "Book Appointment" button on this website or call the clinic at{' '}
            <a href={`tel:${CLINIC_DATA.phoneRaw}`} className="font-extrabold text-[#111318] underline">
              {CLINIC_DATA.phone}
            </a>
            . We offer flexible same-week appointment slots and prompt confirmation.
          </p>
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111318] text-[#E8F75B] hover:bg-[#E8F75B] hover:text-[#111318] rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-sm"
          >
            <span>Book Online Now</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      q: 'Where is the clinic located?',
      a: (
        <div className="space-y-2 pt-2 text-sm text-gray-700 leading-relaxed font-medium">
          <p>
            Dr. Deepal’s Dental Clinic is conveniently situated on the ground floor at Gate No. 2, L.D. Ruparel Marg, Malabar Hill, Mumbai (Near Priyadarshini Park).
          </p>
          <p className="text-xs text-gray-500">
            Ground-floor step-free access makes visits comfortable for all age groups.
          </p>
        </div>
      ),
    },
    {
      q: 'What should I bring to my first visit?',
      a: (
        <div className="space-y-2 pt-2 text-sm text-gray-700 leading-relaxed font-medium">
          <p>
            Please bring any recent dental X-rays or records if you have them, along with a list of any current medications. If it is your first checkup, simply arrive 5 minutes early to get settled.
          </p>
        </div>
      ),
    },
    {
      q: 'How long does a consultation take?',
      a: (
        <div className="space-y-2 pt-2 text-sm text-gray-700 leading-relaxed font-medium">
          <p>
            Standard initial consultations typically take between 30 to 45 minutes. This gives Dr. Deepal ample time to conduct an unhurried visual and digital exam, listen to your goals, and answer all questions clearly.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section
      id="faq-section"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="faq-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[520px] bg-[#BCE4BF] rounded-[36px] p-6 sm:p-10 md:p-14 shadow-xl border border-white/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Left Column: Heading */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#111318] w-max mb-1 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>PATIENT QUESTIONS</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.04] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Frequently
            <br />
            asked questions.
          </h2>

          <p
            className={`text-sm sm:text-base text-gray-800 leading-relaxed font-medium max-w-sm transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Have a question before scheduling? Find answers to the most common patient inquiries below.
          </p>

          <div
            className={`pt-2 flex items-center gap-3 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href={`tel:${CLINIC_DATA.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#111318] text-white hover:bg-[#E8F75B] hover:text-[#111318] rounded-full text-xs font-extrabold uppercase tracking-wider transition-all shadow-md"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Reception</span>
            </a>
          </div>
        </div>

        {/* Right Column: Accordion */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-[24px] overflow-hidden transition-all duration-300 border-2 ${
                  isOpen
                    ? 'bg-white/95 backdrop-blur-md border-[#111318] shadow-lg scale-[1.01]'
                    : 'bg-white/75 hover:bg-white/90 backdrop-blur-sm border-white/60 hover:border-white shadow-sm hover:translate-y-[-2px]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-extrabold text-[#111318] tracking-tight pr-4">
                    {faq.q}
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen
                        ? 'bg-[#111318] text-[#E8F75B] rotate-45'
                        : 'bg-slate-200/80 text-[#111318] group-hover:bg-[#E8F75B] group-hover:scale-105'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-100 animate-fadeIn">
                    {faq.a}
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
