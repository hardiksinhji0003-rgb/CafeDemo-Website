import { memo, useRef } from 'react';
import { Check } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';
import { useInViewport } from './useInViewport';

export const AboutSection = memo(function AboutSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInViewport(sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative bg-[#F5F1E8] text-[#131816] py-20 sm:py-28 lg:py-32 overflow-hidden ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Reveal3D>
                <p className="text-xs tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold mb-4">
                  {t.about.eyebrow}
                </p>
                <h2
                  className="font-display font-medium text-[#0D241C] leading-[1.1] tracking-tight text-balance mb-6"
                  style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
                >
                  {t.about.headline}
                </h2>
              </Reveal3D>

              <Reveal3D delay={0.08}>
                <p className="text-base sm:text-lg text-[#131816]/80 leading-relaxed mb-5">
                  {t.about.description}
                </p>
              </Reveal3D>
            </div>

            {/* Numbered Experience Pillars */}
            <Reveal3D delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 mt-4 border-t border-[#131816]/12">
                {t.about.pillars.map((pillar) => (
                  <div key={pillar.index} className="space-y-1.5 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#9A7B4F] tabular-nums shrink-0">
                        {pillar.index}.
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#0D241C]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#131816]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal3D>

            {/* Verified Services & Amenities List */}
            <Reveal3D delay={0.2}>
              <div className="mt-10 pt-8 border-t border-[#131816]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="min-w-0">
                  <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#0D241C] mb-3">
                    {t.about.servicesHeading}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#131816]/80">
                    {t.about.services.map((service) => (
                      <li key={service} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0D241C] shrink-0 mt-1" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0">
                  <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#0D241C] mb-3">
                    {t.about.conveniencesHeading}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#131816]/80">
                    {t.about.conveniences.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9A7B4F] shrink-0 mt-1" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal3D>
          </div>

          {/* Right Column: Framed 3D Photography */}
          <div className="lg:col-span-6 flex mt-4 lg:mt-0">
            <Reveal3D delay={0.12} className="w-full flex">
              <div className="w-full flex animate-float-about">
                <TiltCard3D className="w-full" maxTilt={4}>
                  <div className="relative h-full min-h-[300px] sm:min-h-[420px] lg:min-h-full bg-[#0D241C] p-3 sm:p-4 rounded-sm border border-[#9A7B4F]/30 flex flex-col">
                    <div className="relative flex-1 overflow-hidden rounded-sm">
                      <ResilientImage
                        src={RESTAURANT_IMAGES.interiorTables}
                        alt="Cafe Pride dining tables with burgundy linens, glassware, and warm lighting"
                        width={1672}
                        height={941}
                        fallbackTitle="Cafe Pride Dining"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/65 via-transparent to-transparent"
                      />
                    </div>
                    <div className="pt-4 pb-1 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#EAE3D5]/85">
                      <span>{t.about.imageCaption}</span>
                      <span className="text-[#DFC592] tabular-nums">
                        {t.about.priceValue}
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
});
