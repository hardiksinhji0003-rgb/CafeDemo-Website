import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Clock,
  Info,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Reveal3D } from './Motion3D';

interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequest: string;
}

const TIME_SLOTS = [
  '12:30 PM',
  '01:30 PM',
  '02:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
  '09:30 PM',
  '10:00 PM',
];

const GUEST_OPTIONS = [
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8+ Guests (Group Dining)',
];

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    date: getTodayISO(),
    time: '08:00 PM',
    guests: '4 Guests',
    specialRequest: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] =
    useState<ReservationFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const cleanedPhone = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.date) {
      setError('Please choose a preferred dining date.');
      return;
    }

    setSubmittedPreview({ ...form, name: trimmedName });
  };

  const whatsappSummaryHref = submittedPreview
    ? `https://wa.me/919033246071?text=${encodeURIComponent(
        `Hello Cafe Pride, I would like to request a table:\nName: ${submittedPreview.name}\nPhone: ${submittedPreview.phone}\nDate: ${submittedPreview.date}\nTime: ${submittedPreview.time}\nParty Size: ${submittedPreview.guests}${
          submittedPreview.specialRequest
            ? `\nSpecial Request: ${submittedPreview.specialRequest}`
            : ''
        }`
      )}`
    : RESTAURANT_INFO.whatsappHref;

  return (
    <section
      id="reserve"
      className="relative bg-[#F5F1E8] text-[#131816] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Info */}
          <div className="lg:col-span-5">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#9A7B4F] font-semibold mb-3">
                Table Inquiry · Demonstration Interface
              </p>
              <h2
                className="font-display font-medium text-[#0D241C] leading-[1.08] tracking-tight text-balance mb-5"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
              >
                Reserve Your Evening at Cafe Pride
              </h2>
              <p className="text-base text-[#131816]/80 leading-relaxed mb-8">
                Planning an intimate rooftop dinner, family outing, or group
                dining gathering in Sargasan? Prepare your table inquiry below
                or speak directly with our team at Cafe Pride.
              </p>

              <div className="space-y-4 pt-6 border-t border-[#131816]/12 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0D241C] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0D241C]">
                      Evening Dining Until {RESTAURANT_INFO.closingTime}
                    </p>
                    <p className="text-[#131816]/70 mt-0.5">
                      Rooftop Seating · Group Dining · Good for Kids
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0D241C] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0D241C]">
                      Direct Reservations Desk
                    </p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="text-[#9A7B4F] hover:text-[#0D241C] font-medium tabular-nums transition-colors"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-[#EAE3D5] border border-[#9A7B4F]/30 rounded-sm p-4 flex items-start gap-3 text-xs text-[#131816]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                <p>
                  <span className="font-semibold text-[#0D241C]">
                    Presentation Demo Notice:
                  </span>{' '}
                  This online form demonstrates the interactive booking
                  experience and is not connected to a live reservation backend.
                  Please call {RESTAURANT_INFO.phoneDisplay} to finalize your
                  booking directly.
                </p>
              </div>
            </Reveal3D>
          </div>

          {/* Right Interactive Reservation Card */}
          <div className="lg:col-span-7">
            <Reveal3D delay={0.1}>
              <div className="bg-[#0D241C] text-[#F5F1E8] border border-[#C9A96E]/35 rounded-sm p-6 sm:p-10 shadow-xl">
                {submittedPreview ? (
                  <div className="space-y-6">
                    <div className="border-b border-[#C9A96E]/25 pb-5">
                      <span className="text-xs uppercase tracking-widest text-[#DFC592] font-semibold">
                        Demo Submission Preview · Not Confirmed Online
                      </span>
                      <h3 className="font-display text-3xl text-[#F5F1E8] mt-2">
                        Please Call to Confirm Your Table
                      </h3>
                      <p className="text-sm text-[#EAE3D5]/80 mt-2 leading-relaxed">
                        This website is a presentation demonstration and is not
                        linked to an automated booking system. No reservation has
                        been confirmed yet—kindly contact Cafe Pride directly
                        using the options below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0B0E0D]/55 border border-[#C9A96E]/20 rounded-sm p-5 text-sm">
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          Guest Name
                        </span>
                        <span className="font-medium text-[#F5F1E8]">
                          {submittedPreview.name}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          Phone Number
                        </span>
                        <span className="font-medium text-[#F5F1E8] tabular-nums">
                          {submittedPreview.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          Date &amp; Preferred Time
                        </span>
                        <span className="font-medium text-[#F5F1E8] tabular-nums">
                          {submittedPreview.date} · {submittedPreview.time}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          Party Size
                        </span>
                        <span className="font-medium text-[#F5F1E8]">
                          {submittedPreview.guests}
                        </span>
                      </div>
                      {submittedPreview.specialRequest && (
                        <div className="sm:col-span-2 pt-2 border-t border-[#C9A96E]/15">
                          <span className="text-xs text-[#C9A96E] block">
                            Special Request
                          </span>
                          <span className="text-[#EAE3D5]/90">
                            {submittedPreview.specialRequest}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                      </a>
                      <a
                        href={whatsappSummaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#C9A96E]/45 text-[#F5F1E8] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#DFC592] hover:bg-[#0B0E0D]/40 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedPreview(null)}
                      className="text-xs uppercase tracking-widest text-[#DFC592] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors"
                    >
                      Modify Reservation Details
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#C9A96E]/20 pb-4 mb-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F5F1E8]">
                        Table Request Details
                      </h3>
                      <span className="text-xs text-[#DFC592]">
                        Rooftop &amp; Indoor
                      </span>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-center gap-2.5 px-4 py-3 bg-[#3A1616] border border-[#E58A8A]/40 rounded-sm text-xs sm:text-sm text-[#FAD2D2]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          Customer Name
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          required
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] placeholder:text-[#EAE3D5]/40 focus:outline-none focus:border-[#C9A96E]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          required
                          placeholder="e.g. 98765 43210"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] placeholder:text-[#EAE3D5]/40 tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Date</span>
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          required
                          min={getTodayISO()}
                          value={form.date}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, date: e.target.value }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-time"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>Preferred Time</span>
                        </label>
                        <select
                          id="res-time"
                          value={form.time}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, time: e.target.value }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot} className="bg-[#0B0E0D]">
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Number of Guests</span>
                        </label>
                        <select
                          id="res-guests"
                          value={form.guests}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              guests: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A96E]"
                        >
                          {GUEST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#0B0E0D]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-request"
                        className="block text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                      >
                        Special Request (Optional)
                      </label>
                      <textarea
                        id="res-request"
                        rows={3}
                        placeholder="Rooftop seating preference, family table, or group dining occasion..."
                        value={form.specialRequest}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            specialRequest: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] placeholder:text-[#EAE3D5]/40 focus:outline-none focus:border-[#C9A96E] resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-8 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                      >
                        Request a Reservation
                      </button>

                      <span className="text-xs text-[#EAE3D5]/70">
                        Open until {RESTAURANT_INFO.closingTime} · Free Parking
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
