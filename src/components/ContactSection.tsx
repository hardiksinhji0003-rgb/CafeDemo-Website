import { memo } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  UtensilsCrossed,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';

export const ContactSection = memo(function ContactSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative bg-[#0A0A0C] text-[#F6F2EA] py-20 sm:py-28 lg:py-32 border-t border-[#C9A45C]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Reveal3D>
                <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-3">
                  {t.contact.eyebrow}
                </p>
                <h2
                  className="font-display font-medium text-[#F6F2EA] leading-[1.1] tracking-tight text-balance mb-6"
                  style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
                >
                  {t.contact.headline}
                </h2>
              </Reveal3D>

              <Reveal3D delay={0.08}>
                <div className="space-y-5 pt-5 border-t border-[#C9A45C]/20">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#EA7D3A] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-sans text-xs uppercase tracking-widest text-[#C9A45C] mb-1">
                        {t.contact.addressLabel}
                      </h3>
                      <p className="text-sm sm:text-base text-[#F6F2EA]/90 leading-relaxed">
                        {t.contact.addressValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#EA7D3A] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-sans text-xs uppercase tracking-widest text-[#C9A45C] mb-1">
                        {t.contact.phoneLabel}
                      </h3>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="text-base sm:text-lg font-medium text-[#F6F2EA] hover:text-[#EA7D3A] tabular-nums transition-colors"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#EA7D3A] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-sans text-xs uppercase tracking-widest text-[#C9A45C] mb-1">
                        {t.contact.hoursLabel}
                      </h3>
                      <p className="text-sm sm:text-base text-[#F6F2EA]/90 tabular-nums">
                        {t.contact.hoursValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <UtensilsCrossed className="w-5 h-5 text-[#EA7D3A] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-sans text-xs uppercase tracking-widest text-[#C9A45C] mb-1">
                        {t.contact.servicesLabel}
                      </h3>
                      <p className="text-sm sm:text-base text-[#F6F2EA]/90">
                        {t.contact.servicesValue}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal3D>
            </div>

            {/* Direct Action Buttons */}
            <Reveal3D delay={0.15}>
              <div className="mt-10 pt-8 border-t border-[#C9A45C]/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors text-center whitespace-normal xl:whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>
                      {t.contact.callBtnPrefix} {RESTAURANT_INFO.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 border border-[#C9A45C]/45 bg-[#121216] text-[#F6F2EA] font-medium text-xs tracking-wider uppercase rounded-sm hover:border-[#D96827] hover:bg-[#18171C] transition-colors text-center whitespace-normal xl:whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 text-[#EA7D3A] shrink-0" />
                    <span>{t.contact.directionsBtn}</span>
                  </a>
                </div>

                <a
                  href={RESTAURANT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#C9A45C]/25 bg-[#121216] text-[#DDD5C7] font-medium text-xs tracking-wider uppercase rounded-sm hover:border-[#D96827] hover:text-[#F6F2EA] transition-colors text-center whitespace-normal sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#EA7D3A] shrink-0" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </Reveal3D>
          </div>

          {/* Interactive Google Maps Column */}
          <div className="lg:col-span-7 flex">
            <Reveal3D delay={0.1} className="w-full flex">
              <TiltCard3D className="w-full" maxTilt={2.5}>
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] bg-[#121216] border border-[#C9A45C]/30 rounded-sm p-3 flex flex-col">
                  <div className="relative flex-1 overflow-hidden rounded-sm bg-[#18171C]">
                    <iframe
                      title="Black Bird's Cafe Location Map — Naroda, Ahmedabad"
                      src={RESTAURANT_INFO.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0 grayscale-[15%] contrast-[1.04]"
                    />
                  </div>

                  <div className="pt-3.5 pb-1 px-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#DDD5C7]/80">
                      {t.contact.mapAmenities}
                    </span>
                    <a
                      href={RESTAURANT_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#EA7D3A] hover:text-[#F6F2EA] font-medium transition-colors whitespace-normal sm:whitespace-nowrap"
                    >
                      <span>{t.contact.openMapsBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
});
