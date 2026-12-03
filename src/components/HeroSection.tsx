import { memo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ChevronDown, Star } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { useIsDesktop } from './Motion3D';
import { ResilientImage } from './ResilientImage';
import { useInViewport } from './useInViewport';

export const HeroSection = memo(function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const isInView = useInViewport(sectionRef, '100px 0px');

  const enableParallax = isDesktop && !prefersReduced && isInView;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative min-h-[100svh] flex flex-col justify-between bg-[#0B0E0D] overflow-hidden pt-20 sm:pt-24 ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      {/* Background image with desktop-only parallax + viewport-aware float */}
      <motion.div
        style={enableParallax ? { y: bgY } : undefined}
        className="absolute inset-0 z-0"
      >
        <div className="w-full h-full scale-[1.03] animate-float-hero">
          <ResilientImage
            src={RESTAURANT_IMAGES.interiorAngle}
            alt="Cafe Pride dining room interior in Sargasan, Gandhinagar"
            width={1672}
            height={941}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            fallbackTitle="Cafe Pride"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Measured scrim for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0E0D]/85 via-[#0B0E0D]/62 to-[#0B0E0D]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0E0D]/90 via-[#0B0E0D]/50 to-[#0B0E0D]/25"
        />
      </motion.div>

      {/* Subtle architectural corner framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-24 border border-[#C9A96E]/10 hidden lg:block z-10"
      />

      {/* Main Hero Content */}
      <motion.div
        style={enableParallax ? { opacity: contentOpacity } : undefined}
        className="relative z-20 flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
      >
        <div className="max-w-3xl w-full">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-widest uppercase text-[#DFC592] mb-5 sm:mb-6"
          >
            <span>{t.hero.kickerCategory}</span>
            <span aria-hidden="true" className="text-[#C9A96E]/50">
              ·
            </span>
            <span>{t.hero.kickerLocation}</span>
            <span aria-hidden="true" className="text-[#C9A96E]/50">
              ·
            </span>
            <span>{t.hero.kickerHighlight}</span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-[#F5F1E8] leading-[1.06] tracking-tight text-balance mb-5 sm:mb-6"
            style={{ fontSize: 'clamp(2.25rem, 5.4vw, 5rem)' }}
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-lg lg:text-xl text-[#F5F1E8]/85 max-w-xl leading-relaxed mb-8 sm:mb-10"
          >
            {t.hero.subhead}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors duration-200 text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
            >
              <span>{t.hero.exploreMenu}</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('reserve')}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 border border-[#C9A96E]/55 bg-[#0D241C]/80 text-[#F5F1E8] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#DFC592] hover:bg-[#0D241C] transition-colors duration-200 text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <span>{t.hero.reserveTable}</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Verified Highlights Architectural Strip + Scroll Indicator */}
      <div className="relative z-20 border-t border-[#C9A96E]/20 bg-[#0B0E0D]/88">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 sm:gap-x-6 items-center">
          <a
            href={RESTAURANT_INFO.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.reviews.viewProfileBtn} — ${RESTAURANT_INFO.rating} · ${RESTAURANT_INFO.reviewCount} ${t.hero.reviewsSuffix}`}
            className="group flex flex-col min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded-sm"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A96E]/80 group-hover:text-[#DFC592] transition-colors">
              {t.hero.ratingLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F5F1E8] group-hover:text-[#DFC592] flex items-center gap-1.5 mt-0.5 tabular-nums transition-colors">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#C9A96E] text-[#C9A96E] shrink-0" />
              <span>
                {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.reviewCount}{' '}
                {t.hero.reviewsSuffix}
              </span>
            </span>
          </a>

          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
              {t.hero.signatureSpaceLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F5F1E8] mt-0.5">
              {t.hero.signatureSpaceValue}
            </span>
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
              {t.hero.avgSpendLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F5F1E8] mt-0.5 tabular-nums">
              {t.hero.avgSpendValue}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 min-w-0">
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
                {t.hero.eveningServiceLabel}
              </span>
              <span className="text-xs sm:text-base font-medium text-[#F5F1E8] mt-0.5 tabular-nums">
                {t.hero.eveningServiceValue}
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              aria-label={t.hero.scrollAria}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C9A96E]/35 text-[#C9A96E] hover:border-[#DFC592] hover:text-[#DFC592] hover:translate-y-0.5 transition-all shrink-0"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
