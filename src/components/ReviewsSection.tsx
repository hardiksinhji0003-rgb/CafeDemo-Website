import { memo, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';

export const ReviewsSection = memo(function ReviewsSection() {
  const { t } = useLanguage();
  const sliderRef = useRef<HTMLDivElement>(null);
  const syncRafRef = useRef<number>(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const highlights = t.reviews.highlights;

  useEffect(() => {
    return () => {
      if (syncRafRef.current !== 0) {
        window.cancelAnimationFrame(syncRafRef.current);
      }
    };
  }, []);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 360;
    const nextIndex =
      direction === 'next'
        ? Math.min(activeSlide + 1, highlights.length - 1)
        : Math.max(activeSlide - 1, 0);

    setActiveSlide(nextIndex);
    container.scrollTo({
      left: nextIndex * cardWidth,
      behavior: 'smooth',
    });
  };

  const handleScrollSync = () => {
    if (syncRafRef.current !== 0) return;
    syncRafRef.current = window.requestAnimationFrame(() => {
      syncRafRef.current = 0;
      const container = sliderRef.current;
      if (!container) return;
      const cardWidth = container.firstElementChild
        ? (container.firstElementChild as HTMLElement).offsetWidth + 20
        : 360;
      const index = Math.round(container.scrollLeft / cardWidth);
      const clamped = Math.max(0, Math.min(index, highlights.length - 1));
      setActiveSlide((prev) => (prev === clamped ? prev : clamped));
    });
  };

  return (
    <section
      id="reviews"
      className="relative bg-gradient-to-b from-[#0D241C] via-[#0B1B15] to-[#0B0E0D] text-[#F5F1E8] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Verified Google Reputation Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 pb-10 border-b border-[#C9A96E]/20">
          <div className="lg:col-span-7">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-medium mb-3">
                {t.reviews.eyebrow}
              </p>
              <h2
                className="font-display font-medium text-[#F5F1E8] leading-[1.1] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
              >
                {t.reviews.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#EAE3D5]/80 mt-4 max-w-xl leading-relaxed">
                {t.reviews.description}
              </p>
            </Reveal3D>
          </div>

          {/* Verified Rating Metric Block */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-6 bg-[#0B0E0D]/60 border border-[#C9A96E]/30 rounded-sm p-6">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold text-[#F5F1E8] tabular-nums">
                  {RESTAURANT_INFO.rating}
                </span>
                <span className="text-sm text-[#EAE3D5]/65 tabular-nums">
                  {t.reviews.ratingOutOf}
                </span>
              </div>
              <div
                className="flex items-center gap-1 mt-2"
                aria-label="4.7 / 5"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]"
                  />
                ))}
                <span className="ml-2 text-xs text-[#DFC592] font-medium tabular-nums">
                  {t.reviews.reviewsCountLabel}
                </span>
              </div>
            </div>

            <a
              href={RESTAURANT_INFO.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
            >
              <span>{t.reviews.viewProfileBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Smooth Horizontal Slider Controls */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
            {t.reviews.sliderLabel} · {activeSlide + 1} / {highlights.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={activeSlide === 0}
              aria-label={t.reviews.prevAria}
              className="w-10 h-10 rounded-sm border border-[#C9A96E]/35 flex items-center justify-center text-[#F5F1E8] hover:border-[#C9A96E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={activeSlide === highlights.length - 1}
              aria-label={t.reviews.nextAria}
              className="w-10 h-10 rounded-sm border border-[#C9A96E]/35 flex items-center justify-center text-[#F5F1E8] hover:border-[#C9A96E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Slider */}
        <div
          ref={sliderRef}
          onScroll={handleScrollSync}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
        >
          {highlights.map((card) => (
            <div
              key={card.id}
              className="snap-start shrink-0 w-[86%] sm:w-[62%] md:w-[46%] lg:w-[38%]"
            >
              <TiltCard3D maxTilt={4}>
                <article className="h-full bg-[#0B0E0D]/75 border border-[#C9A96E]/25 hover:border-[#C9A96E]/55 rounded-sm p-5 sm:p-7 flex flex-col justify-between transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
                        {card.category}
                      </span>
                      <span className="text-xs text-[#EAE3D5]/50 tabular-nums">
                        {card.index}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[26px] text-[#F5F1E8] font-medium mb-3">
                      {card.title}
                    </h3>

                    <p className="text-sm text-[#EAE3D5]/80 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[#C9A96E]/15 flex items-center justify-between gap-3 text-xs text-[#DFC592]">
                    <span>{card.verifiedDetail}</span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 fill-[#C9A96E] text-[#C9A96E]"
                        />
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
