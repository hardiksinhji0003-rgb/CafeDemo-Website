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
  occasionIndex: number;
  specialRequest: string;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
  '08:30 PM',
  '09:30 PM',
  '10:30 PM',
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
    time: '07:30 PM',
    occasionIndex: 2,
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

  const selectedOccasionLabel =
    t.reservation.occasionOptions[
      submittedPreview ? submittedPreview.occasionIndex : form.occasionIndex
    ] || t.reservation.occasionOptions[0];

  const whatsappSummaryHref = submittedPreview
    ? `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hello Black Bird's Cafe, I would like to inquire:\nName: ${submittedPreview.name}\nPhone: ${submittedPreview.phone}\nDate: ${submittedPreview.date}\nTime: ${submittedPreview.time}\nOccasion / Guests: ${selectedOccasionLabel}${
          submittedPreview.specialRequest
            ? `\nSpecial Request: ${submittedPreview.specialRequest}`
            : ''
        }`
      )}`
    : RESTAURANT_INFO.whatsappHref;

  return (
    <section
      id="reserve"
      className="relative bg-[#F4EFE6] text-[#141110] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Info */}
          <div className="lg:col-span-5">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B54E14] font-semibold mb-3">
                {t.reservation.eyebrow}
              </p>
              <h2
                className="font-display font-medium text-[#0A0A0C] leading-[1.1] tracking-tight text-balance mb-5"
                style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
              >
                {t.reservation.headline}
              </h2>
              <p className="text-base text-[#141110]/80 leading-relaxed mb-8">
                {t.reservation.description}
              </p>

              <div className="space-y-4 pt-6 border-t border-[#141110]/12 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B54E14] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0A0A0C]">
                      {t.reservation.hoursTitle}
                    </p>
                    <p className="text-[#141110]/75 mt-0.5">
                      {t.reservation.hoursSub}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B54E14] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0A0A0C]">
                      {t.reservation.deskTitle}
                    </p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="text-[#B54E14] hover:text-[#0A0A0C] font-medium tabular-nums transition-colors"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-[#E7DFD1] border border-[#C9A45C]/35 rounded-sm p-4 flex items-start gap-3 text-xs text-[#141110]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#B54E14] shrink-0 mt-0.5" />
                <p>
                  <span className="font-semibold text-[#0A0A0C]">
                    {t.reservation.demoLabel}
                  </span>{' '}
                  {t.reservation.demoNote}
                </p>
              </div>
            </Reveal3D>
          </div>

          {/* Right Interactive Inquiry Card */}
          <div className="lg:col-span-7">
            <Reveal3D delay={0.1}>
              <div className="bg-[#121216] text-[#F6F2EA] border border-[#C9A45C]/30 rounded-sm p-5 sm:p-8 lg:p-10 shadow-lg">
                {submittedPreview ? (
                  <div className="space-y-6">
                    <div className="border-b border-[#C9A45C]/25 pb-5">
                      <span className="text-xs uppercase tracking-widest text-[#EA7D3A] font-semibold">
                        {t.reservation.previewTag}
                      </span>
                      <h3 className="font-display text-3xl text-[#F6F2EA] mt-2">
                        {t.reservation.previewHeading}
                      </h3>
                      <p className="text-sm text-[#DDD5C7]/85 mt-2 leading-relaxed">
                        {t.reservation.previewBody}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0A0A0C]/70 border border-[#C9A45C]/20 rounded-sm p-5 text-sm">
                      <div>
                        <span className="text-xs text-[#EA7D3A] block">
                          {t.reservation.guestNameLabel}
                        </span>
                        <span className="font-medium text-[#F6F2EA]">
                          {submittedPreview.name}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#EA7D3A] block">
                          {t.reservation.phoneLabel}
                        </span>
                        <span className="font-medium text-[#F6F2EA] tabular-nums">
                          {submittedPreview.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#EA7D3A] block">
                          {t.reservation.dateTimeLabel}
                        </span>
                        <span className="font-medium text-[#F6F2EA] tabular-nums">
                          {submittedPreview.date} · {submittedPreview.time}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#EA7D3A] block">
                          {t.reservation.occasionLabel}
                        </span>
                        <span className="font-medium text-[#F6F2EA]">
                          {selectedOccasionLabel}
                        </span>
                      </div>
                      {submittedPreview.specialRequest && (
                        <div className="sm:col-span-2 pt-2 border-t border-[#C9A45C]/15">
                          <span className="text-xs text-[#EA7D3A] block">
                            {t.reservation.specialRequestLabel}
                          </span>
                          <span className="text-[#DDD5C7]/90">
                            {submittedPreview.specialRequest}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors text-center whitespace-normal sm:whitespace-nowrap"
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
                        className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 border border-[#C9A45C]/45 text-[#F6F2EA] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#D96827] hover:bg-[#18171C] transition-colors text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#EA7D3A] shrink-0" />
                        <span>{t.reservation.whatsappBtn}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedPreview(null)}
                      className="text-xs uppercase tracking-widest text-[#DFC07D] hover:text-[#F6F2EA] underline underline-offset-4 transition-colors"
                    >
                      {t.reservation.modifyBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A45C]/20 pb-4 mb-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F6F2EA]">
                        {t.reservation.formTitle}
                      </h3>
                      <span className="text-xs text-[#EA7D3A]">
                        {t.reservation.formTag}
                      </span>
                    </div>

                    {errorKey && (
                      <div
                        role="alert"
                        className="flex items-center gap-2.5 px-4 py-3 bg-[#3B1813] border border-[#EA7D3A]/45 rounded-sm text-xs sm:text-sm text-[#FADAD4]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{t.reservation.errors[errorKey]}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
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
                          className="w-full px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] placeholder:text-[#DDD5C7]/40 focus:outline-none focus:border-[#D96827]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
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
                          className="w-full px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] placeholder:text-[#DDD5C7]/40 tabular-nums focus:outline-none focus:border-[#D96827]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                      <div className="min-w-0">
                        <label
                          htmlFor="res-date"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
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
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] tabular-nums focus:outline-none focus:border-[#D96827]"
                        />
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="res-time"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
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
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] tabular-nums focus:outline-none focus:border-[#D96827]"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option
                              key={slot}
                              value={slot}
                              className="bg-[#0A0A0C]"
                            >
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="res-occasion"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
                        >
                          <Users className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.reservation.occasionInputLabel}</span>
                        </label>
                        <select
                          id="res-occasion"
                          value={form.occasionIndex}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              occasionIndex: Number(e.target.value),
                            }))
                          }
                          className="w-full min-w-0 px-3.5 sm:px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] focus:outline-none focus:border-[#D96827]"
                        >
                          {t.reservation.occasionOptions.map((opt, idx) => (
                            <option
                              key={opt}
                              value={idx}
                              className="bg-[#0A0A0C]"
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
                        className="block text-xs uppercase tracking-wider text-[#DFC07D] mb-2"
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
                        className="w-full px-4 py-3 bg-[#0A0A0C]/80 border border-[#C9A45C]/30 rounded-sm text-sm text-[#F6F2EA] placeholder:text-[#DDD5C7]/40 focus:outline-none focus:border-[#D96827] resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
                      >
                        {t.reservation.submitBtn}
                      </button>

                      <span className="text-xs text-[#DDD5C7]/75">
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
