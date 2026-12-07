import { memo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Clock, Sparkles, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D, useIsDesktop } from './Motion3D';
import { ResilientImage } from './ResilientImage';
import { useInViewport } from './useInViewport';

export const CafeExperienceSection = memo(function CafeExperienceSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const isInView = useInViewport(containerRef);

  const enableParallax = isDesktop && !prefersReduced && isInView;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const cardLift = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -18]);

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="experience"
      ref={containerRef}
      aria-labelledby="experience-heading"
      className={`relative py-24 sm:py-32 lg:py-36 bg-[#0E0D10] text-[#F6F2EA] overflow-hidden ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      {/* Parallax Deep Matte & Burnt Orange Backdrop */}
      <motion.div
        style={enableParallax ? { y: bgY } : undefined}
        className="absolute -inset-y-12 inset-x-0 z-0"
      >
        <ResilientImage
          src={RESTAURANT_IMAGES.experienceBackdrop}
          alt="Black Bird's Cafe interior dining experience in Naroda, Ahmedabad"
          width={1376}
          height={768}
          fallbackTitle="Cafe & Restaurant Experience"
          fallbackSubtitle="Pearl Villa & Plaza · Naroda"
          className="w-full h-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/95 via-[#0E0D10]/82 to-[#0E0D10]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/80"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-4">
                {t.experience.eyebrow}
              </p>
              <h2
                id="experience-heading"
                className="font-display font-medium text-[#F6F2EA] leading-[1.08] tracking-tight text-balance mb-6"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.85rem)' }}
              >
                {t.experience.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#DDD5C7]/85 max-w-xl leading-relaxed mb-8">
                {t.experience.description}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={scrollToReserve}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
                >
                  <span>{t.experience.bookBtn}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#C9A45C]/45 bg-[#121216]/75 text-[#F6F2EA] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#D96827] hover:bg-[#18171C] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0"
                >
                  <span>{t.experience.viewLocationBtn}</span>
                </a>
              </div>
            </Reveal3D>
          </div>

          {/* Architectural Depth Feature Card */}
          <motion.div
            style={enableParallax ? { y: cardLift } : undefined}
            className="lg:col-span-5"
          >
            <TiltCard3D maxTilt={5}>
              <div className="bg-[#121216]/95 border border-[#C9A45C]/30 rounded-sm p-7 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#C9A45C]/20 pb-4">
                  <span className="font-display text-2xl text-[#F6F2EA]">
                    {t.experience.cardTitle}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#EA7D3A]" aria-hidden="true" />
                </div>

                {/* Inset Brand Visual Frame */}
                <div className="flex items-center gap-4 bg-[#18171C] border border-[#D96827]/25 rounded-sm p-3">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm overflow-hidden border border-[#C9A45C]/30 shrink-0 animate-float-rooftop">
                    <ResilientImage
                      src={RESTAURANT_IMAGES.experienceHighlight}
                      alt="Black Bird's Cafe Pearl Villa and Plaza atmosphere"
                      width={200}
                      height={200}
                      compact
                      fallbackTitle="Black Bird's"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="text-[11px] uppercase tracking-widest text-[#EA7D3A] block">
                      {t.experience.insetTag}
                    </span>
                    <h3 className="font-display text-xl text-[#F6F2EA] leading-snug">
                      {t.experience.insetTitle}
                    </h3>
                    <p className="text-xs text-[#DDD5C7]/80 leading-relaxed">
                      {t.experience.insetDesc}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-sm border border-[#C9A45C]/30 bg-[#18171C] flex items-center justify-center shrink-0 mt-0.5">
                      <UtensilsCrossed className="w-4 h-4 text-[#EA7D3A]" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#F6F2EA]">
                        {t.experience.diningTitle}
                      </h3>
                      <p className="text-sm text-[#DDD5C7]/75 mt-1 leading-relaxed">
                        {t.experience.diningDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-sm border border-[#C9A45C]/30 bg-[#18171C] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-[#C9A45C]" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#F6F2EA]">
                        {t.experience.hoursTitle}
                      </h3>
                      <p className="text-sm text-[#DDD5C7]/75 mt-1 leading-relaxed">
                        {t.experience.hoursDesc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C9A45C]/20 flex items-center justify-between text-xs text-[#DFC07D]">
                  <span>{t.experience.cardFooterLeft}</span>
                  <span className="tabular-nums">
                    {RESTAURANT_INFO.rating} ★ ({RESTAURANT_INFO.reviewCount})
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
