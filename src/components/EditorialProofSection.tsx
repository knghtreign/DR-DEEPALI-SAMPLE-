import { useFadeIn } from '../hooks/useFadeIn';
import { Star, MessageSquareQuote, ShieldCheck, Plus } from 'lucide-react';

export default function EditorialProofSection() {
  const { ref, isVisible } = useFadeIn(0.15);

  const testimonials = [
    {
      quote: '“For the first time in 30 years, I actually understood what was happening in my mouth before any tool touched my tooth.”',
      author: 'Ananya Mehta',
      locality: 'Walkeshwar, Malabar Hill',
      focus: 'Clarity & Consultation',
      rating: 5,
    },
    {
      quote: '“Zero pain, zero lectures about why I hadn’t visited in two years. Dr. Deepal showed me the intraoral photos and explained three realistic options without pushing the most expensive one.”',
      author: 'Rohan Singhania',
      locality: 'Breach Candy, Mumbai',
      focus: 'Transparency & Trust',
      rating: 5,
    },
    {
      quote: '“The ultrasonic cleaning was so gentle I almost fell asleep in the chair. Completely changed my perception of visiting the dentist.”',
      author: 'Pooja Merchant',
      locality: 'Nepean Sea Road, Mumbai',
      focus: 'Gentle Comfort',
      rating: 5,
    },
  ];

  return (
    <section
      id="editorial-proof"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#F4F5F8] text-[#0E1015] select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-black/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [09_TESTIMONIALS]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0E1015] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#38C29E]" />
            <span>09 · VERIFIED PATIENT EXPERIENCES</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0E1015] leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            In our patients’ words.
          </h2>

          <p
            className={`text-base sm:text-lg text-[#0E1015]/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Real feedback from local residents across South Mumbai who value clarity, gentleness, and respect.
          </p>
        </div>

        {/* Editorial Asymmetric Quote Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              data-cursor="view"
              className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1.5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#E8F75B]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#0E1015] text-[#0E1015]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 text-gray-600 px-2.5 py-1 rounded-full">
                    {t.focus}
                  </span>
                </div>

                <p className="text-base sm:text-lg font-bold text-[#0E1015] leading-relaxed italic">
                  {t.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-sm text-[#0E1015]">
                    {t.author}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {t.locality}
                  </div>
                </div>

                <MessageSquareQuote className="w-6 h-6 text-gray-300" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
