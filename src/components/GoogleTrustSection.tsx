import { useEffect, useState, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { CLINIC_DATA } from '../data/clinicData';
import { Star, ArrowUpRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

export default function GoogleTrustSection() {
  const { ref, isVisible } = useFadeIn(0.2);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [ratingCount, setRatingCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const statsTriggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);

      // Animate Rating from 0 to 5.0 in ~1.6s
      let startRating = 0;
      const targetRating = 5.0;
      const ratingInterval = setInterval(() => {
        startRating += 0.125;
        if (startRating >= targetRating) {
          setRatingCount(5.0);
          clearInterval(ratingInterval);
        } else {
          setRatingCount(parseFloat(startRating.toFixed(1)));
        }
      }, 40);

      // Animate Reviews from 0 to 83 in ~1.6s
      let startReview = 0;
      const targetReview = 83;
      const reviewInterval = setInterval(() => {
        startReview += 2;
        if (startReview >= targetReview) {
          setReviewCount(83);
          clearInterval(reviewInterval);
        } else {
          setReviewCount(startReview);
        }
      }, 38);
    }
  }, [isVisible, hasAnimated]);

  return (
    <section
      id="google-proof"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="google-trust-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[460px] md:h-[520px] bg-[#BCE4BF] rounded-[36px] p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-xl border border-white/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Background real clinic photograph on one side */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 opacity-25 lg:opacity-35 pointer-events-none">
          <img
            src={ASSETS.clinicWaiting}
            alt="Dr Deepal clinic waiting room"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#BCE4BF] via-[#BCE4BF]/70 to-transparent" />
        </div>

        {/* Content Editorial Layout */}
        <div className="lg:col-span-6 relative z-10 flex flex-col justify-center">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-badge text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#111318] w-max mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VERIFIED PATIENT PROOF</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight leading-[1.08] mb-5 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            A reputation built on gentle precision.
          </h2>

          <p
            className={`text-sm md:text-base text-gray-800 leading-relaxed max-w-lg mb-7 font-medium transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Every review reflects an authentic patient experience in Malabar Hill, Mumbai. Rated impeccably for hygiene, clarity, and patient comfort.
          </p>

          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href={CLINIC_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111318] text-[#E8F75B] rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-widest hover:bg-[#E8F75B] hover:text-[#111318] transition-all shadow-md hover:scale-105 group"
            >
              <span>VIEW GOOGLE REVIEWS</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Large Stats Numbers (Left & Right) with Animated Counting & Hover Glassmorphic Glow */}
        <div
          ref={statsTriggerRef}
          className="lg:col-span-6 relative z-10 grid grid-cols-2 gap-4 sm:gap-6"
        >
          {/* Rating Block with Star Micro-animations on hover */}
          <div className="bg-white/90 backdrop-blur-md rounded-[28px] p-6 sm:p-8 shadow-xl border border-white/80 flex flex-col justify-between hover:bg-white hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div className="flex text-[#111318] mb-2 space-x-0.5">
              <Star className="w-5 h-5 fill-[#E8F75B] text-[#111318] transition-transform duration-300 group-hover:scale-110" />
              <Star className="w-5 h-5 fill-[#E8F75B] text-[#111318] transition-transform duration-300 delay-75 group-hover:scale-110" />
              <Star className="w-5 h-5 fill-[#E8F75B] text-[#111318] transition-transform duration-300 delay-150 group-hover:scale-110" />
              <Star className="w-5 h-5 fill-[#E8F75B] text-[#111318] transition-transform duration-300 delay-200 group-hover:scale-110" />
              <Star className="w-5 h-5 fill-[#E8F75B] text-[#111318] transition-transform duration-300 delay-300 group-hover:scale-110" />
            </div>

            <div className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#111318] tracking-tight my-2">
              {ratingCount.toFixed(1)}
            </div>

            <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-gray-700 flex items-center justify-between">
              <span>GOOGLE RATING</span>
              <Sparkles className="w-3.5 h-3.5 text-[#E8F75B] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Reviews Block */}
          <div className="bg-white/90 backdrop-blur-md rounded-[28px] p-6 sm:p-8 shadow-xl border border-white/80 flex flex-col justify-between hover:bg-white hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div className="text-[11px] font-extrabold text-[#111318] uppercase tracking-wider bg-[#E8F75B] px-3 py-1 rounded-full w-max flex items-center gap-1 shadow-sm">
              <span>VERIFIED</span>
              <CheckCircle2 className="w-3 h-3" />
            </div>

            <div className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#111318] tracking-tight my-2">
              {reviewCount}
            </div>

            <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-gray-700">
              PATIENT REVIEWS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
