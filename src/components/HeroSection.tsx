import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ChevronDown, Star } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between bg-[#0B0E0D] overflow-hidden pt-24"
    >
      {/* Background image with scroll parallax + continuous float */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div className="w-full h-full scale-[1.03] animate-float-hero">
          <ResilientImage
            src={RESTAURANT_IMAGES.interiorAngle}
            alt="Cafe Pride dining room interior in Sargasan, Gandhinagar"
            loading="eager"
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
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-20 flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="max-w-3xl perspective-stage">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-widest uppercase text-[#DFC592] mb-6"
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
            initial={
              prefersReduced
                ? undefined
                : { opacity: 0, y: 28, rotateX: 8 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-[#F5F1E8] leading-[1.06] tracking-tight text-balance mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5.4vw, 5rem)' }}
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg lg:text-xl text-[#F5F1E8]/85 max-w-xl leading-relaxed mb-10"
          >
            {t.hero.subhead}
          </motion.p>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
            >
              <span>{t.hero.exploreMenu}</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('reserve')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#C9A96E]/55 bg-[#0D241C]/55 backdrop-blur-sm text-[#F5F1E8] font-medium text-sm tracking-wider uppercase rounded-sm hover:border-[#DFC592] hover:bg-[#0D241C]/85 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <span>{t.hero.reserveTable}</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Verified Highlights Architectural Strip + Scroll Indicator */}
      <div className="relative z-20 border-t border-[#C9A96E]/20 bg-[#0B0E0D]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 items-center">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
              {t.hero.ratingLabel}
            </span>
            <span className="text-sm sm:text-base font-medium text-[#F5F1E8] flex items-center gap-1.5 mt-0.5 tabular-nums">
              <Star className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
              <span>
                {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.reviewCount}{' '}
                {t.hero.reviewsSuffix}
              </span>
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
              {t.hero.signatureSpaceLabel}
            </span>
            <span className="text-sm sm:text-base font-medium text-[#F5F1E8] mt-0.5">
              {t.hero.signatureSpaceValue}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
              {t.hero.avgSpendLabel}
            </span>
            <span className="text-sm sm:text-base font-medium text-[#F5F1E8] mt-0.5 tabular-nums">
              {t.hero.avgSpendValue}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-widest text-[#C9A96E]/80">
                {t.hero.eveningServiceLabel}
              </span>
              <span className="text-sm sm:text-base font-medium text-[#F5F1E8] mt-0.5 tabular-nums">
                {t.hero.eveningServiceValue}
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              aria-label={t.hero.scrollAria}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A96E]/35 text-[#C9A96E] hover:border-[#DFC592] hover:text-[#DFC592] transition-colors shrink-0"
            >
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
