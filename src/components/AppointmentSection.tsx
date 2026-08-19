import React, { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Phone, Calendar, User, CheckCircle2, ArrowRight } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

export default function AppointmentSection() {
  const { ref, isVisible } = useFadeIn(0.15);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="appointment-section"
      ref={ref}
      className="relative w-full py-8 md:py-14 px-3 sm:px-6 md:px-10"
    >
      <div
        id="appointment-dark-stage"
        className={`w-full max-w-[1380px] mx-auto min-h-[520px] md:h-[580px] bg-[#111318] text-white rounded-[36px] p-6 sm:p-10 md:p-14 shadow-2xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6EA8DA]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Left Column Text */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span
            className={`text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E8F75B] block mb-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            DIRECT APPOINTMENT
          </span>

          <h2
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[0.96] mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Ready
            <br />
            when you
            <br />
            are.
          </h2>

          <p
            className={`text-base text-gray-300 leading-relaxed max-w-md mb-8 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Book a visit or call the clinic directly. We value your schedule and prioritize prompt consultations.
          </p>

          <div
            className={`space-y-2 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="text-xs uppercase tracking-widest text-gray-400 font-bold">
              Direct Telephone Inquiries
            </div>
            <a
              href={`tel:${CLINIC_DATA.phoneRaw}`}
              className="inline-flex items-center gap-3 text-2xl sm:text-3xl font-extrabold text-white hover:text-[#E8F75B] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#E8F75B]">
                <Phone className="w-5 h-5" />
              </div>
              <span>{CLINIC_DATA.phone}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Large White Form */}
        <div className="lg:col-span-7">
          <div className="bg-white text-[#111318] rounded-[32px] p-6 sm:p-8 md:p-10 shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:border-[#6EA8DA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="079777 76136"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:border-[#6EA8DA]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#6EA8DA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Reason for Visit
                    </label>
                    <input
                      type="text"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="e.g. Routine cleaning / checkup"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:border-[#6EA8DA]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-sm uppercase tracking-widest hover:bg-[#d4e444] transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>BOOK AN APPOINTMENT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-center text-[11px] text-gray-500 pt-1 font-medium">
                  Dr. Deepal's Dental Clinic · Malabar Hill · Fast Confirmation
                </div>
              </form>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 bg-[#BCE4BF] rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8 text-[#111318]" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#111318] mb-2">
                  Appointment Request Sent!
                </h3>
                <p className="text-sm text-gray-600 max-w-sm mx-auto mb-4">
                  Thank you, <span className="font-bold text-[#111318]">{name}</span>. We will call you at <span className="font-bold text-[#111318]">{phone}</span> to confirm your slot.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#111318] text-white rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Book Another Visit
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
