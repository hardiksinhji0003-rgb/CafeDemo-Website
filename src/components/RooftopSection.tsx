import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Clock, Sparkles, Users } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

export function RooftopSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const cardLift = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -24]);

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby="rooftop-heading"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#081510] text-[#F5F1E8] overflow-hidden"
    >
      {/* Parallax Rooftop Night Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute -inset-y-16 inset-x-0 z-0 will-change-transform"
      >
        <ResilientImage
          src={RESTAURANT_IMAGES.rooftopNightBackdrop}
          alt="Atmospheric open-air night rooftop dining terrace"
          fallbackTitle="Rooftop Seating"
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081510]/92 via-[#081510]/74 to-[#081510]/58"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D] via-transparent to-[#0B0E0D]/75"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-medium mb-4">
                {t.rooftop.eyebrow}
              </p>
              <h2
                id="rooftop-heading"
                className="font-display font-medium text-[#F5F1E8] leading-[1.08] tracking-tight text-balance mb-6"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.85rem)' }}
              >
                {t.rooftop.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#F5F1E8]/82 max-w-xl leading-relaxed mb-8">
                {t.rooftop.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToReserve}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                >
                  <span>{t.rooftop.requestBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#C9A96E]/45 text-[#F5F1E8] font-medium text-sm tracking-wider uppercase rounded-sm hover:border-[#DFC592] hover:bg-[#0D241C]/60 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.rooftop.viewLocationBtn}</span>
                </a>
              </div>
            </Reveal3D>
          </div>

          {/* 3D Depth Floating Architectural Feature Card */}
          <motion.div
            style={prefersReduced ? undefined : { y: cardLift }}
            className="lg:col-span-5 will-change-transform"
          >
            <TiltCard3D maxTilt={5}>
              <div className="bg-[#0B0E0D]/85 backdrop-blur-xl border border-[#C9A96E]/30 rounded-sm p-7 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#C9A96E]/20 pb-4">
                  <span className="font-display text-2xl text-[#F5F1E8]">
                    {t.rooftop.cardTitle}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                </div>

                {/* Real Cafe Pride Evening Terrace Frame */}
                <div className="flex items-center gap-4 bg-[#0D241C]/65 border border-[#C9A96E]/25 rounded-sm p-3">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm overflow-hidden border border-[#C9A96E]/30 shrink-0 animate-float-rooftop">
                    <ResilientImage
                      src={RESTAURANT_IMAGES.rooftopTerraceReal}
                      alt="Cafe Pride outdoor evening rooftop terrace with floral table decor"
                      fallbackTitle="Cafe Pride Terrace"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="text-[11px] uppercase tracking-widest text-[#C9A96E] block">
                      {t.rooftop.terraceTag}
                    </span>
                    <h3 className="font-display text-xl text-[#F5F1E8] leading-snug">
                      {t.rooftop.terraceTitle}
                    </h3>
                    <p className="text-xs text-[#EAE3D5]/75 leading-relaxed">
                      {t.rooftop.terraceDesc}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-sm border border-[#C9A96E]/30 bg-[#0D241C]/70 flex items-center justify-center shrink-0 mt-0.5">
                      <Users className="w-4 h-4 text-[#C9A96E]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F1E8]">
                        {t.rooftop.groupTitle}
                      </h3>
                      <p className="text-sm text-[#F5F1E8]/70 mt-1 leading-relaxed">
                        {t.rooftop.groupDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-sm border border-[#C9A96E]/30 bg-[#0D241C]/70 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-[#C9A96E]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F1E8]">
                        {t.rooftop.hoursTitle}
                      </h3>
                      <p className="text-sm text-[#F5F1E8]/70 mt-1 leading-relaxed">
                        {t.rooftop.hoursDesc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C9A96E]/20 flex items-center justify-between text-xs text-[#DFC592]">
                  <span>{t.rooftop.cardFooterLeft}</span>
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
}
