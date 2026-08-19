import React, { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MapPin } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultReason?: string;
}

export default function AppointmentModal({ isOpen, onClose, defaultReason = '' }: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:30 AM');
  const [reason, setReason] = useState(defaultReason || 'Consultation');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setPhone('');
    setDate('');
    onClose();
  };

  return (
    <div
      id="appointment-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="appointment-modal-container"
        className="relative w-full max-w-lg bg-white rounded-[32px] p-6 md:p-8 shadow-2xl text-[#111318] border-4 border-[#6EA8DA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#111318] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6EA8DA] block mb-1">
                DR. DEEPAL'S DENTAL CLINIC · MALABAR HILL
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#111318]">
                Request an Appointment
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Direct booking · Monday–Saturday · Prompt confirmation
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#6EA8DA] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 098200 12345"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#6EA8DA] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:outline-none focus:border-[#6EA8DA]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:outline-none focus:border-[#6EA8DA]"
                    >
                      <option value="11:30 AM">11:30 AM (Morning)</option>
                      <option value="1:00 PM">1:00 PM (Afternoon)</option>
                      <option value="3:30 PM">3:30 PM (Afternoon)</option>
                      <option value="5:00 PM">5:00 PM (Evening)</option>
                      <option value="6:15 PM">6:15 PM (Evening)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Reason for Visit
                </label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Routine checkup, cleaning, consultation..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#6EA8DA]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#E8F75B] text-[#111318] rounded-full font-extrabold text-sm uppercase tracking-widest hover:bg-[#d8e84a] transition-all transform active:scale-[0.98] shadow-md flex items-center justify-center gap-2"
                >
                  Confirm Appointment Request
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                <span>Direct Call: {CLINIC_DATA.phone}</span>
                <span>Mon–Fri 11AM–7PM · Sat 11AM–4PM</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-[#BCE4BF] text-[#111318] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9 text-[#111318]" />
            </div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6EA8DA] block mb-1">
              REQUEST RECEIVED
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#111318] mb-3">
              Thank You, {name}!
            </h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto mb-6 leading-relaxed">
              Dr. Deepal's Dental Clinic team will contact you shortly at <span className="font-bold text-[#111318]">{phone}</span> to confirm your slot for <span className="font-bold text-[#111318]">{date || 'your chosen date'}</span> ({time}).
            </p>

            <div className="bg-[#AECBE0]/30 rounded-2xl p-4 text-left text-xs mb-6 space-y-1.5 border border-[#AECBE0]">
              <div className="font-bold flex items-center gap-1.5 text-[#111318]">
                <MapPin className="w-3.5 h-3.5 text-[#111318]" />
                Location
              </div>
              <p className="text-gray-700 leading-snug">
                {CLINIC_DATA.fullAddress}
              </p>
              <div className="text-[11px] text-gray-600 font-semibold pt-1">
                Phone: {CLINIC_DATA.phone}
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3.5 bg-[#111318] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
