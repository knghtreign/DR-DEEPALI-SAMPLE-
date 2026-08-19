import React, { useState } from 'react';
import { ASSETS } from '../data/assets';
import { useFadeIn } from '../hooks/useFadeIn';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function ClinicGallerySection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const photos = [
    {
      src: ASSETS.clinicReception,
      title: 'Reception & Scheduling Desk',
      category: 'Welcome Area',
      size: 'large', // 1 HUGE
    },
    {
      src: ASSETS.clinicChair,
      title: 'Ergonomic Dental Chair Suite',
      category: 'Treatment Room',
      size: 'tall', // 2 TALL
    },
    {
      src: ASSETS.clinicWaiting,
      title: 'Quiet Patient Waiting Lounge',
      category: 'Patient Lounge',
      size: 'tall', // 2 TALL
    },
    {
      src: ASSETS.clinicExterior,
      title: 'Malabar Hill Gate No. 2 Entrance',
      category: 'Exterior',
      size: 'wide', // 1 WIDE
    },
    {
      src: ASSETS.clinicOperatory,
      title: 'Sterile Consultation & Operatory',
      category: 'Operatory',
      size: 'small', // 2 SMALL
    },
    {
      src: ASSETS.clinicDetail,
      title: 'Precision Dental Instruments',
      category: 'Sterile Details',
      size: 'small', // 2 SMALL
    },
  ];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex + 1) % photos.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex - 1 + photos.length) % photos.length);
  };

  return (
    <section
      id="clinic-gallery"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1380px] mx-auto bg-white rounded-[36px] p-6 sm:p-10 md:p-14 shadow-xl border border-slate-200/80">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-100">
          <div>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#6EA8DA] block mb-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              REAL CLINIC PHOTOGRAPHY
            </span>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111318] tracking-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              See where you're going.
            </h2>
          </div>

          <div
            className={`text-xs font-bold text-gray-500 uppercase tracking-widest mt-2 sm:mt-0 flex items-center gap-1.5 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Camera className="w-4 h-4 text-[#6EA8DA]" />
            <span>AUTHENTIC MALABAR HILL PRACTICE</span>
          </div>
        </div>

        {/* Asymmetrical Editorial Collage (1 HUGE, 2 TALL, 1 WIDE, 2 SMALL) with Staggered Clip Reveals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Item 1: HUGE (Col Span 7, Row Span 2) */}
          <div
            onClick={() => setSelectedImageIndex(0)}
            className={`lg:col-span-7 lg:row-span-2 h-[340px] sm:h-[420px] lg:h-[500px] rounded-[28px] overflow-hidden shadow-lg border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0ms' }}
          >
            <img
              src={photos[0].src}
              alt={photos[0].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-[#111318] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4" />
            </div>
            <div className="absolute bottom-5 left-5 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block mb-1">
                {photos[0].category}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">{photos[0].title}</h3>
            </div>
          </div>

          {/* Item 2: TALL (Col Span 5) */}
          <div
            onClick={() => setSelectedImageIndex(1)}
            className={`lg:col-span-5 h-[240px] sm:h-[280px] lg:h-[238px] rounded-[24px] overflow-hidden shadow-md border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <img
              src={photos[1].src}
              alt={photos[1].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block">
                {photos[1].category}
              </span>
              <h4 className="text-base font-extrabold">{photos[1].title}</h4>
            </div>
          </div>

          {/* Item 3: TALL (Col Span 5) */}
          <div
            onClick={() => setSelectedImageIndex(2)}
            className={`lg:col-span-5 h-[240px] sm:h-[280px] lg:h-[238px] rounded-[24px] overflow-hidden shadow-md border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <img
              src={photos[2].src}
              alt={photos[2].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block">
                {photos[2].category}
              </span>
              <h4 className="text-base font-extrabold">{photos[2].title}</h4>
            </div>
          </div>

          {/* Item 4: WIDE (Col Span 6) */}
          <div
            onClick={() => setSelectedImageIndex(3)}
            className={`lg:col-span-6 h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden shadow-md border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <img
              src={photos[3].src}
              alt={photos[3].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block">
                {photos[3].category}
              </span>
              <h4 className="text-base font-extrabold">{photos[3].title}</h4>
            </div>
          </div>

          {/* Item 5: SMALL (Col Span 3) */}
          <div
            onClick={() => setSelectedImageIndex(4)}
            className={`sm:col-span-1 lg:col-span-3 h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden shadow-md border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <img
              src={photos[4].src}
              alt={photos[4].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block">
                {photos[4].category}
              </span>
              <h4 className="text-sm font-extrabold">{photos[4].title}</h4>
            </div>
          </div>

          {/* Item 6: SMALL (Col Span 3) */}
          <div
            onClick={() => setSelectedImageIndex(5)}
            className={`sm:col-span-1 lg:col-span-3 h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden shadow-md border-2 border-slate-100 relative group cursor-pointer transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <img
              src={photos[5].src}
              alt={photos[5].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E8F75B] block">
                {photos[5].category}
              </span>
              <h4 className="text-sm font-extrabold">{photos[5].title}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL (Scale 0.94 -> 1, Smooth 450ms) */}
      {selectedImageIndex !== null && (
        <div
          onClick={() => setSelectedImageIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center transform transition-transform duration-400 scale-100"
          >
            <img
              key={photos[selectedImageIndex].src}
              src={photos[selectedImageIndex].src}
              alt={photos[selectedImageIndex].title}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl border-2 border-white/20 animate-fadeIn"
            />
            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#E8F75B]">
                {photos[selectedImageIndex].category} · Image {selectedImageIndex + 1} of {photos.length}
              </span>
              <h3 className="text-xl font-bold mt-1">
                {photos[selectedImageIndex].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
