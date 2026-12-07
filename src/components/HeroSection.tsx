import { memo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ChevronDown, Clock, MapPin, Phone, Star } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { BlackBirdLogo } from './BlackBirdLogo';
import { TiltCard3D, useIsDesktop } from './Motion3D';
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
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative min-h-[100svh] flex flex-col justify-between bg-[#0A0A0C] overflow-hidden pt-20 sm:pt-24 ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      {/* Atmospheric Matte Black & Burnt Orange Gradient Backdrop with desktop parallax */}
      <motion.div
        style={enableParallax ? { y: bgY } : undefined}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_75%_25%,rgba(217,104,39,0.22),transparent_70%),radial-gradient(ellipse_55%_55%_at_18%_75%,rgba(201,164,92,0.13),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/70 via-transparent to-[#0A0A0C]" />
      </motion.div>

      {/* Architectural Gold & Ember Inner Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-24 border border-[#C9A45C]/12 hidden lg:block z-10"
      />

      {/* Main Hero Content */}
      <motion.div
        style={enableParallax ? { opacity: contentOpacity } : undefined}
        className="relative z-20 flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-widest uppercase text-[#EA7D3A] mb-5 sm:mb-6"
            >
              <span>{t.hero.kickerCategory}</span>
              <span aria-hidden="true" className="text-[#C9A45C]/60">
                ·
              </span>
              <span>{t.hero.kickerLocation}</span>
              <span aria-hidden="true" className="text-[#C9A45C]/60">
                ·
              </span>
              <span className="text-[#DFC07D]">{t.hero.kickerHighlight}</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-medium text-[#F6F2EA] leading-[1.06] tracking-tight text-balance mb-5 sm:mb-6"
              style={{ fontSize: 'clamp(2.25rem, 5.2vw, 4.75rem)' }}
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-lg text-[#DDD5C7]/90 max-w-xl leading-relaxed mb-8 sm:mb-10"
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
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors duration-200 text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
              >
                <span>{t.hero.exploreMenu}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 border border-[#C9A45C]/50 bg-[#18171C]/90 text-[#F6F2EA] font-medium text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:border-[#D96827] hover:bg-[#1E1A18] transition-colors duration-200 text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827]"
              >
                <Phone className="w-4 h-4 text-[#EA7D3A] shrink-0" />
                <span>{t.hero.contactUs}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Branded Hero Visual Card with Continuous Floating Animation */}
          <div className="lg:col-span-5">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="animate-float-hero"
            >
              <TiltCard3D maxTilt={4.5}>
                <div className="bg-[#121216]/95 border border-[#C9A45C]/30 rounded-sm p-3.5 sm:p-4 shadow-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D96827]/25">
                    <ResilientImage
                      src={RESTAURANT_IMAGES.heroShowcase}
                      alt="Black Bird's Cafe brick signage wall and lounge seating at Pearl Villa and Plaza, Naroda, Ahmedabad"
                      width={1448}
                      height={1086}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      fallbackTitle="Black Bird's Cafe"
                      fallbackSubtitle="Naroda · Ahmedabad"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/65 via-transparent to-transparent"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#0A0A0C]/85 border border-[#C9A45C]/35 px-3 py-1.5 rounded-sm">
                      <BlackBirdLogo size={20} />
                      <span className="text-[11px] uppercase tracking-widest text-[#DFC07D] font-medium">
                        {RESTAURANT_INFO.businessType}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 pb-1 px-1.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-[#DDD5C7] min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#EA7D3A] shrink-0" />
                      <span className="truncate">{t.hero.locationValue}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[#DFC07D] font-medium tabular-nums shrink-0">
                      <Clock className="w-3.5 h-3.5 text-[#D96827]" />
                      10 AM – 11 PM
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Verified Highlights Architectural Strip + Scroll Indicator */}
      <div className="relative z-20 border-t border-[#C9A45C]/20 bg-[#0A0A0C]/92">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 sm:gap-x-6 items-center">
          <a
            href={RESTAURANT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.reviews.viewProfileBtn} — ${RESTAURANT_INFO.rating} · ${RESTAURANT_INFO.reviewCount} ${t.hero.reviewsSuffix}`}
            className="group flex flex-col min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] rounded-sm"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A45C]/85 group-hover:text-[#EA7D3A] transition-colors">
              {t.hero.ratingLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F6F2EA] group-hover:text-[#EA7D3A] flex items-center gap-1.5 mt-0.5 tabular-nums transition-colors">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#D96827] text-[#D96827] shrink-0" />
              <span>
                {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.reviewCount}{' '}
                {t.hero.reviewsSuffix}
              </span>
            </span>
          </a>

          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A45C]/85">
              {t.hero.hoursLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F6F2EA] mt-0.5 tabular-nums">
              {t.hero.hoursValue}
            </span>
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A45C]/85">
              {t.hero.servicesLabel}
            </span>
            <span className="text-xs sm:text-base font-medium text-[#F6F2EA] mt-0.5">
              {t.hero.servicesValue}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 min-w-0">
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C9A45C]/85">
                {t.hero.locationLabel}
              </span>
              <span className="text-xs sm:text-base font-medium text-[#F6F2EA] mt-0.5 truncate">
                {t.hero.locationValue}
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              aria-label={t.hero.scrollAria}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C9A45C]/35 text-[#EA7D3A] hover:border-[#EA7D3A] hover:text-[#DFC07D] hover:translate-y-0.5 transition-all shrink-0"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
