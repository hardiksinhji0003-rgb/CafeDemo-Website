import React, { memo, useState } from 'react';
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
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D } from './Motion3D';

interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guestIndex: number;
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

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ReservationSection = memo(function ReservationSection() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    date: getTodayISO(),
    time: '08:00 PM',
    guestIndex: 2,
    specialRequest: '',
  });
  const [errorKey, setErrorKey] = useState<
    'invalidName' | 'invalidPhone' | 'invalidDate' | null
  >(null);
  const [submittedPreview, setSubmittedPreview] =
    useState<ReservationFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorKey(null);

    const trimmedName = form.name.trim();
    const cleanedPhone = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorKey('invalidName');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorKey('invalidPhone');
      return;
    }
    if (!form.date) {
      setErrorKey('invalidDate');
      return;
    }

    setSubmittedPreview({ ...form, name: trimmedName });
  };

  const selectedGuestLabel =
    t.reservation.guestOptions[
      submittedPreview ? submittedPreview.guestIndex : form.guestIndex
    ] || t.reservation.guestOptions[2];

  const whatsappSummaryHref = submittedPreview
    ? `https://wa.me/919033246071?text=${encodeURIComponent(
        `Hello Cafe Pride, I would like to request a table:\nName: ${submittedPreview.name}\nPhone: ${submittedPreview.phone}\nDate: ${submittedPreview.date}\nTime: ${submittedPreview.time}\nParty Size: ${selectedGuestLabel}${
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
                {t.reservation.eyebrow}
              </p>
              <h2
                className="font-display font-medium text-[#0D241C] leading-[1.1] tracking-tight text-balance mb-5"
                style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
              >
                {t.reservation.headline}
              </h2>
              <p className="text-base text-[#131816]/80 leading-relaxed mb-8">
                {t.reservation.description}
              </p>

              <div className="space-y-4 pt-6 border-t border-[#131816]/12 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0D241C] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0D241C]">
                      {t.reservation.eveningTitle}
                    </p>
                    <p className="text-[#131816]/70 mt-0.5">
                      {t.reservation.eveningSub}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0D241C] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0D241C]">
                      {t.reservation.deskTitle}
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
                    {t.reservation.demoLabel}
                  </span>{' '}
                  {t.reservation.demoNote}
                </p>
              </div>
            </Reveal3D>
          </div>

          {/* Right Interactive Reservation Card */}
          <div className="lg:col-span-7">
            <Reveal3D delay={0.1}>
              <div className="bg-[#0D241C] text-[#F5F1E8] border border-[#C9A96E]/35 rounded-sm p-5 sm:p-8 lg:p-10 shadow-md">
                {submittedPreview ? (
                  <div className="space-y-6">
                    <div className="border-b border-[#C9A96E]/25 pb-5">
                      <span className="text-xs uppercase tracking-widest text-[#DFC592] font-semibold">
                        {t.reservation.previewTag}
                      </span>
                      <h3 className="font-display text-3xl text-[#F5F1E8] mt-2">
                        {t.reservation.previewHeading}
                      </h3>
                      <p className="text-sm text-[#EAE3D5]/80 mt-2 leading-relaxed">
                        {t.reservation.previewBody}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0B0E0D]/55 border border-[#C9A96E]/20 rounded-sm p-5 text-sm">
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          {t.reservation.guestNameLabel}
                        </span>
                        <span className="font-medium text-[#F5F1E8]">
                          {submittedPreview.name}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          {t.reservation.phoneLabel}
                        </span>
                        <span className="font-medium text-[#F5F1E8] tabular-nums">
                          {submittedPreview.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          {t.reservation.dateTimeLabel}
                        </span>
                        <span className="font-medium text-[#F5F1E8] tabular-nums">
                          {submittedPreview.date} · {submittedPreview.time}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#C9A96E] block">
                          {t.reservation.partySizeLabel}
                        </span>
                        <span className="font-medium text-[#F5F1E8]">
                          {selectedGuestLabel}
                        </span>
                      </div>
                      {submittedPreview.specialRequest && (
                        <div className="sm:col-span-2 pt-2 border-t border-[#C9A96E]/15">
                          <span className="text-xs text-[#C9A96E] block">
                            {t.reservation.specialRequestLabel}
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
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>
                          {t.reservation.callBtnPrefix}{' '}
                          {RESTAURANT_INFO.phoneDisplay}
                        </span>
                      </a>
                      <a
                        href={whatsappSummaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 border border-[#C9A96E]/45 text-[#F5F1E8] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#DFC592] hover:bg-[#0B0E0D]/40 transition-colors text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
                        <span>{t.reservation.whatsappBtn}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedPreview(null)}
                      className="text-xs uppercase tracking-widest text-[#DFC592] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors"
                    >
                      {t.reservation.modifyBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A96E]/20 pb-4 mb-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F5F1E8]">
                        {t.reservation.formTitle}
                      </h3>
                      <span className="text-xs text-[#DFC592]">
                        {t.reservation.formTag}
                      </span>
                    </div>

                    {errorKey && (
                      <div
                        role="alert"
                        className="flex items-center gap-2.5 px-4 py-3 bg-[#3A1616] border border-[#E58A8A]/40 rounded-sm text-xs sm:text-sm text-[#FAD2D2]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{t.reservation.errors[errorKey]}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          {t.reservation.nameInputLabel}
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          required
                          placeholder={t.reservation.namePlaceholder}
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
                          {t.reservation.phoneInputLabel}
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          required
                          placeholder={t.reservation.phonePlaceholder}
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] placeholder:text-[#EAE3D5]/40 tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                      <div className="min-w-0">
                        <label
                          htmlFor="res-date"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.reservation.dateInputLabel}</span>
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
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        />
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="res-time"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.reservation.timeInputLabel}</span>
                        </label>
                        <select
                          id="res-time"
                          value={form.time}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, time: e.target.value }))
                          }
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] tabular-nums focus:outline-none focus:border-[#C9A96E]"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option
                              key={slot}
                              value={slot}
                              className="bg-[#0B0E0D]"
                            >
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="res-guests"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC592] mb-2"
                        >
                          <Users className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.reservation.guestsInputLabel}</span>
                        </label>
                        <select
                          id="res-guests"
                          value={form.guestIndex}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              guestIndex: Number(e.target.value),
                            }))
                          }
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0B0E0D]/65 border border-[#C9A96E]/30 rounded-sm text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A96E]"
                        >
                          {t.reservation.guestOptions.map((opt, idx) => (
                            <option
                              key={opt}
                              value={idx}
                              className="bg-[#0B0E0D]"
                            >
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
                        {t.reservation.requestInputLabel}
                      </label>
                      <textarea
                        id="res-request"
                        rows={3}
                        placeholder={t.reservation.requestPlaceholder}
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
                        className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                      >
                        {t.reservation.submitBtn}
                      </button>

                      <span className="text-xs text-[#EAE3D5]/70">
                        {t.reservation.footerHint}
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
});
