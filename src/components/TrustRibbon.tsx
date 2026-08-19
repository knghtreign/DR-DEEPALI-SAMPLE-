export default function TrustRibbon() {
  const marqueeItems = [
    '5.0 GOOGLE RATING',
    '83 GOOGLE REVIEWS',
    'MALABAR HILL · MUMBAI',
    '079777 76136',
    'MON–FRI · 11 AM–7 PM',
    'SAT · 11 AM–4 PM',
  ];

  return (
    <div
      id="trust-ribbon"
      className="relative w-full my-6 sm:my-10 px-3 sm:px-6 md:px-10 z-20"
    >
      <div className="w-full max-w-[1380px] mx-auto h-[90px] md:h-[105px] bg-[#111318] text-white rounded-[28px] md:rounded-[36px] overflow-hidden flex items-center shadow-xl border border-white/10">
        <div className="animate-marquee items-center text-xs md:text-sm font-extrabold uppercase tracking-[0.25em] text-white select-none">
          {/* Loop twice for seamless infinite scrolling */}
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (item, index) => (
              <div key={index} className="flex items-center gap-6 sm:gap-10 mr-6 sm:mr-10 whitespace-nowrap">
                <span className="text-[#E8F75B] text-lg font-bold">✦</span>
                <span className="hover:text-[#E8F75B] transition-colors">{item}</span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
