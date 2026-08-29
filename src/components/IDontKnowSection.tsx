import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { CLINIC_DATA } from '../data/clinicData';
import { 
  HelpCircle, 
  Phone, 
  Calendar, 
  ShieldCheck,
  RefreshCw,
  Plus
} from 'lucide-react';

interface IDontKnowSectionProps {
  onOpenBooking: () => void;
}

export default function IDontKnowSection({ onOpenBooking }: IDontKnowSectionProps) {
  const { ref, isVisible } = useFadeIn(0.15);

  const [painAnswer, setPainAnswer] = useState<string | null>(null);
  const [sensitivityAnswer, setSensitivityAnswer] = useState<string | null>(null);
  const [changeAnswer, setChangeAnswer] = useState<string | null>(null);

  const isComplete = painAnswer !== null && sensitivityAnswer !== null && changeAnswer !== null;

  const resetInquiry = () => {
    setPainAnswer(null);
    setSensitivityAnswer(null);
    setChangeAnswer(null);
  };

  return (
    <section
      id="i-dont-know"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#EAEFF5] text-[#0E1015] select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [06_TRIAGE]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#27649C]" />
            <span>06 · THE “I DON’T KNOW” STARTING POINT</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0E1015] leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Not sure what you need?
          </h2>

          <p
            className={`text-base sm:text-lg text-[#0E1015]/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            That’s completely normal. You don’t need to diagnose yourself before reaching out. Answer 3 simple questions to see what makes sense next.
          </p>
        </div>

        {/* 3-Step Interactive Diagnostic Card */}
        <div className="bg-white rounded-[36px] p-6 sm:p-10 md:p-12 border border-black/8 shadow-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: 3 Plain Questions */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Question 1 */}
              <div className="space-y-2.5">
                <span className="text-xs font-black uppercase tracking-widest text-[#27649C]">
                  Question 01
                </span>
                <h3 className="text-base sm:text-lg font-black text-[#0E1015]">
                  Does something currently hurt or feel tender?
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: 'Yes, actively aching', value: 'yes' },
                    { label: 'Only when chewing', value: 'chewing' },
                    { label: 'No pain at all', value: 'no' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      data-cursor="explore"
                      onClick={() => setPainAnswer(opt.value)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        painAnswer === opt.value
                          ? 'bg-[#0E1015] text-white shadow-md scale-105'
                          : 'bg-slate-100 hover:bg-slate-200 text-gray-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div className="space-y-2.5 pt-2 border-t border-black/5">
                <span className="text-xs font-black uppercase tracking-widest text-[#27649C]">
                  Question 02
                </span>
                <h3 className="text-base sm:text-lg font-black text-[#0E1015]">
                  Do hot, cold, or sweet items trigger a sharp zing?
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: 'Yes, cold drinks zing', value: 'cold' },
                    { label: 'Hot tea/coffee lingers', value: 'hot' },
                    { label: 'Not really', value: 'no' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      data-cursor="explore"
                      onClick={() => setSensitivityAnswer(opt.value)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        sensitivityAnswer === opt.value
                          ? 'bg-[#0E1015] text-white shadow-md scale-105'
                          : 'bg-slate-100 hover:bg-slate-200 text-gray-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div className="space-y-2.5 pt-2 border-t border-black/5">
                <span className="text-xs font-black uppercase tracking-widest text-[#27649C]">
                  Question 03
                </span>
                <h3 className="text-base sm:text-lg font-black text-[#0E1015]">
                  Has something physically changed recently (stain, chip, bleed)?
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: 'Gums bleed when brushing', value: 'gums' },
                    { label: 'I noticed a chip or dark spot', value: 'chip' },
                    { label: 'Just overdue for a checkup', value: 'routine' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      data-cursor="explore"
                      onClick={() => setChangeAnswer(opt.value)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        changeAnswer === opt.value
                          ? 'bg-[#0E1015] text-white shadow-md scale-105'
                          : 'bg-slate-100 hover:bg-slate-200 text-gray-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Reassuring Synthesis & Clear Next Action */}
            <div className="lg:col-span-5 bg-[#0E1015] text-white rounded-[32px] p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8F75B] animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-widest text-[#E8F75B]">
                    OUR RECOMMENDATION
                  </span>
                </div>
                {isComplete && (
                  <button
                    onClick={resetInquiry}
                    className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                  {isComplete
                    ? 'A calm, exploratory consultation is the perfect next step.'
                    : 'Select your answers above to see our recommendation.'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 font-medium mt-3 leading-relaxed">
                  {isComplete
                    ? 'Based on what you selected, having Dr. Deepal take high-resolution intraoral photos will give you total clarity without any pressure to commit to treatment.'
                    : 'You never need to have all the answers. Our Malabar Hill practice specializes in pressure-free conversations.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-3.5 rounded-full bg-[#E8F75B] text-[#0E1015] hover:bg-white font-black text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Exploratory Visit</span>
                </button>

                <a
                  href={`tel:${CLINIC_DATA.phoneRaw}`}
                  className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-[#38C29E]" />
                  <span>Or Call Reception ({CLINIC_DATA.phone})</span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38C29E]" />
                <span>Zero judgment · 100% confidential</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
