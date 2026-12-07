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
      className={`relative bg-[#F4EFE6] text-[#141110] py-20 sm:py-28 lg:py-32 overflow-hidden ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Reveal3D>
                <p className="text-xs tracking-[0.2em] uppercase text-[#B54E14] font-semibold mb-4">
                  {t.about.eyebrow}
                </p>
                <h2
                  className="font-display font-medium text-[#0A0A0C] leading-[1.1] tracking-tight text-balance mb-6"
                  style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
                >
                  {t.about.headline}
                </h2>
              </Reveal3D>

              <Reveal3D delay={0.08}>
                <p className="text-base sm:text-lg text-[#141110]/80 leading-relaxed mb-5">
                  {t.about.description}
                </p>
              </Reveal3D>
            </div>

            {/* Numbered Experience Pillars */}
            <Reveal3D delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 mt-4 border-t border-[#141110]/12">
                {t.about.pillars.map((pillar) => (
                  <div key={pillar.index} className="space-y-1.5 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#B54E14] tabular-nums shrink-0">
                        {pillar.index}.
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#0A0A0C]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#141110]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal3D>

            {/* Verified Services & Celebrations Highlights */}
            <Reveal3D delay={0.2}>
              <div className="mt-10 pt-8 border-t border-[#141110]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="min-w-0">
                  <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#0A0A0C] mb-3">
                    {t.about.servicesHeading}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#141110]/80">
                    {t.about.services.map((service) => (
                      <li key={service} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#B54E14] shrink-0 mt-1" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0">
                  <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#0A0A0C] mb-3">
                    {t.about.highlightsHeading}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#141110]/80">
                    {t.about.highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9B7732] shrink-0 mt-1" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal3D>
          </div>

          {/* Right Column: Framed 3D Floating Brand Visual */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <Reveal3D delay={0.12} className="w-full max-w-[460px] flex">
              <div className="w-full flex animate-float-about">
                <TiltCard3D className="w-full" maxTilt={4}>
                  <div className="relative w-full bg-[#121216] p-3 sm:p-4 rounded-sm border border-[#C9A45C]/35 flex flex-col shadow-xl">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                      <ResilientImage
                        src={RESTAURANT_IMAGES.aboutShowcase}
                        alt="Black Bird's Cafe entrance doors showing winged bird emblem and celebration details in Naroda, Ahmedabad"
                        width={1086}
                        height={1448}
                        fallbackTitle="Black Bird's Cafe"
                        fallbackSubtitle="325, Pearl Villa & Plaza · Naroda"
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/45 via-transparent to-transparent"
                      />
                    </div>
                    <div className="pt-4 pb-1 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#DDD5C7]/90">
                      <span>{t.about.imageCaption}</span>
                      <span className="text-[#EA7D3A] font-medium tabular-nums">
                        {t.about.hoursShort}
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
