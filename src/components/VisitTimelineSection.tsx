import { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import { ASSETS } from '../data/assets';
import { 
  MapPin, 
  MessageSquare, 
  Eye, 
  Monitor, 
  FileText, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  Plus
} from 'lucide-react';

export default function VisitTimelineSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      step: '01',
      title: 'You arrive',
      subtitle: 'Peaceful ground-floor entry with zero chaos',
      desc: 'Ground-floor access at Gate No. 2, L.D. Ruparel Marg near Priyadarshini Park. Punctual seating in our quiet lounge with no long delays or chaotic waiting rooms.',
      image: ASSETS.clinicReception,
      icon: MapPin,
    },
    {
      step: '02',
      title: 'We listen',
      subtitle: 'Tell us what you feel in your own words',
      desc: 'We sit down for a real conversation. Tell us your concerns, your past dental anxieties, or what feels unusual. Zero judgment or lecturing.',
      image: ASSETS.clinicConsult,
      icon: MessageSquare,
    },
    {
      step: '03',
      title: 'We take a look',
      subtitle: 'Gentle, high-resolution visual examination',
      desc: 'Using low-radiation digital imaging and micro-cameras, we inspect teeth and gums gently. If you need a pause at any second, just say the word.',
      image: ASSETS.cleanOperatoryProc,
      icon: Eye,
    },
    {
      step: '04',
      title: 'We explain what we see',
      subtitle: 'We look at photos together on a large monitor',
      desc: 'No vague statements. You see the exact photos of your teeth on our screen. We point out what is healthy, what might need attention, and what can wait.',
      image: ASSETS.clinicDetail,
      icon: Monitor,
    },
    {
      step: '05',
      title: 'We discuss your options',
      subtitle: 'Transparent choices, pros/cons, and costs',
      desc: 'We outline conservative choices clearly. We discuss estimated timeframes, costs, and what each pathway involves before any decision is made.',
      image: ASSETS.clinicWaiting,
      icon: FileText,
    },
    {
      step: '06',
      title: 'You decide what happens next',
      subtitle: 'Zero pressure. You remain in complete control',
      desc: 'You choose how you’d like to proceed. You can start treatment right away, schedule for another day, or take your notes home to think it over.',
      image: ASSETS.clinicChair,
      icon: CheckCircle2,
    },
  ];

  const current = steps[activeStep];

  return (
    <section
      id="visit-timeline"
      ref={ref}
      className="relative w-full py-16 sm:py-24 px-3 sm:px-6 md:px-10 bg-[#0E1015] text-white select-none"
    >
      {/* Background Editorial Markers */}
      <div className="absolute top-12 right-12 text-white/15 text-xs font-mono hidden md:block select-none pointer-events-none">
        <Plus className="w-3 h-3 inline-block" /> [08_JOURNEY]
      </div>

      <div className="w-full max-w-[1340px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8F75B] mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>08 · ANXIETY-FREE CARE JOURNEY</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.05] transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            What a visit actually feels like.
          </h2>

          <p
            className={`text-base sm:text-lg text-white/70 font-medium mt-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            You don’t need to know what’s wrong before you come in. Here is the exact step-by-step experience from arrival to departure.
          </p>
        </div>

        {/* Interactive Steps Grid & Live Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 6 Interactive Timeline Steps */}
          <div className="lg:col-span-6 space-y-2.5">
            {steps.map((st, idx) => {
              const isActive = activeStep === idx;
              const IconComp = st.icon;

              return (
                <div
                  key={st.step}
                  data-cursor="view"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`p-4 sm:p-5 rounded-2xl cursor-pointer border transition-all duration-300 flex items-center justify-between ${
                    isActive
                      ? 'bg-[#181B22] border-[#E8F75B] shadow-xl translate-x-2'
                      : 'bg-white/5 hover:bg-white/10 border-white/5 text-white/75'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`text-sm sm:text-base font-black tracking-tight transition-colors ${
                        isActive ? 'text-[#E8F75B]' : 'text-gray-500'
                      }`}
                    >
                      {st.step}
                    </span>

                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isActive ? 'bg-[#E8F75B] text-[#0E1015]' : 'bg-white/10 text-white'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                        {st.title}
                      </h3>
                      <p className="text-xs text-white/60 font-medium hidden sm:block">
                        {st.subtitle}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-[#E8F75B] translate-x-1' : 'text-white/20'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Right Column: Step Detail Canvas & Clinic Photography */}
          <div className="lg:col-span-6" data-cursor="explore">
            <div className="bg-[#181B22] rounded-[36px] p-6 sm:p-8 border border-white/10 shadow-2xl space-y-5 relative overflow-hidden">
              
              {/* Step Tag */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-widest text-[#E8F75B]">
                  STEP {current.step} OF 06
                </span>
                <span className="text-xs font-bold text-white/50">
                  {current.subtitle}
                </span>
              </div>

              {/* Photo Showcase */}
              <div className="w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/15 relative group">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1015]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 text-xs font-black uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full">
                  Real Clinic Atmosphere · Malabar Hill
                </div>
              </div>

              {/* Deep Step Explanation */}
              <div>
                <h3 className="text-2xl font-black text-white tracking-tight">
                  {current.step} — {current.title}
                </h3>
                <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed mt-2">
                  {current.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#E8F75B]">
                <span>No judgment · Complete clarity</span>
                <span>You are always in control</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
