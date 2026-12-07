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
      className="relative bg-gradient-to-b from-[#161312] via-[#100E0F] to-[#0A0A0C] text-[#F6F2EA] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Verified Google Reputation Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 pb-10 border-b border-[#C9A45C]/20">
          <div className="lg:col-span-7">
            <Reveal3D>
              <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-3">
                {t.reviews.eyebrow}
              </p>
              <h2
                className="font-display font-medium text-[#F6F2EA] leading-[1.1] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
              >
                {t.reviews.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#DDD5C7]/85 mt-4 max-w-xl leading-relaxed">
                {t.reviews.description}
              </p>
            </Reveal3D>
          </div>

          {/* Verified 4.4 / 5 Metric Block */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-6 bg-[#121216]/90 border border-[#C9A45C]/30 rounded-sm p-6">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold text-[#F6F2EA] tabular-nums">
                  {RESTAURANT_INFO.rating}
                </span>
                <span className="text-sm text-[#DDD5C7]/70 tabular-nums">
                  {t.reviews.ratingOutOf}
                </span>
              </div>
              <div
                className="flex items-center gap-1 mt-2"
                aria-label={`${RESTAURANT_INFO.rating} / 5`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < 4
                        ? 'fill-[#D96827] text-[#D96827]'
                        : 'fill-[#D96827]/45 text-[#D96827]'
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs text-[#DFC07D] font-medium tabular-nums">
                  {t.reviews.reviewsCountLabel}
                </span>
              </div>
            </div>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
            >
              <span>{t.reviews.viewProfileBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Smooth Horizontal Slider Controls */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-[#C9A45C]">
            {t.reviews.sliderLabel} · {activeSlide + 1} / {highlights.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={activeSlide === 0}
              aria-label={t.reviews.prevAria}
              className="w-10 h-10 rounded-sm border border-[#C9A45C]/35 flex items-center justify-center text-[#F6F2EA] hover:border-[#D96827] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={activeSlide === highlights.length - 1}
              aria-label={t.reviews.nextAria}
              className="w-10 h-10 rounded-sm border border-[#C9A45C]/35 flex items-center justify-center text-[#F6F2EA] hover:border-[#D96827] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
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
                <article className="h-full bg-[#121216] border border-[#C9A45C]/25 hover:border-[#D96827]/60 rounded-sm p-5 sm:p-7 flex flex-col justify-between transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="text-xs uppercase tracking-widest text-[#EA7D3A]">
                        {card.category}
                      </span>
                      <span className="text-xs text-[#DDD5C7]/50 tabular-nums">
                        {card.index}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[26px] text-[#F6F2EA] font-medium mb-3">
                      {card.title}
                    </h3>

                    <p className="text-sm text-[#DDD5C7]/85 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[#C9A45C]/15 flex items-center justify-between gap-3 text-xs text-[#DFC07D]">
                    <span>{card.verifiedDetail}</span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < 4
                              ? 'fill-[#D96827] text-[#D96827]'
                              : 'fill-[#D96827]/45 text-[#D96827]'
                          }`}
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
