import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Star } from 'lucide-react';
import {
  RESTAURANT_INFO,
  VERIFIED_PROFILE_HIGHLIGHTS,
} from '../data/restaurantData';
import { Reveal3D, TiltCard3D } from './Motion3D';

export function ReviewsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 360;
    const nextIndex =
      direction === 'next'
        ? Math.min(activeSlide + 1, VERIFIED_PROFILE_HIGHLIGHTS.length - 1)
        : Math.max(activeSlide - 1, 0);

    setActiveSlide(nextIndex);
    container.scrollTo({
      left: nextIndex * cardWidth,
      behavior: 'smooth',
    });
  };

  const handleScrollSync = () => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 360;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveSlide(
      Math.max(0, Math.min(index, VERIFIED_PROFILE_HIGHLIGHTS.length - 1))
    );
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
                Verified Guest Standing
              </p>
              <h2
                className="font-display font-medium text-[#F5F1E8] leading-[1.08] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
              >
                Recognized Across Sargasan &amp; Gandhinagar
              </h2>
              <p className="text-sm sm:text-base text-[#EAE3D5]/80 mt-4 max-w-xl leading-relaxed">
                Every highlight below reflects Cafe Pride&apos;s verified Google
                Business Profile standing and guest-loved dining features—never
                fabricated quotes. Read authentic guest feedback directly on
                Google Maps.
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
                  / 5 Google Rating
                </span>
              </div>
              <div
                className="flex items-center gap-1 mt-2"
                aria-label="Rated 4.7 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]"
                  />
                ))}
                <span className="ml-2 text-xs text-[#DFC592] font-medium tabular-nums">
                  {RESTAURANT_INFO.reviewCount} Google Reviews
                </span>
              </div>
            </div>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C9A96E] text-[#0B0E0D] font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-[#DFC592] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
            >
              <span>View Google Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Smooth Horizontal Slider Controls */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
            Verified Profile Highlights · {activeSlide + 1} /{' '}
            {VERIFIED_PROFILE_HIGHLIGHTS.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={activeSlide === 0}
              aria-label="Previous highlight"
              className="w-10 h-10 rounded-sm border border-[#C9A96E]/35 flex items-center justify-center text-[#F5F1E8] hover:border-[#C9A96E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={activeSlide === VERIFIED_PROFILE_HIGHLIGHTS.length - 1}
              aria-label="Next highlight"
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
          {VERIFIED_PROFILE_HIGHLIGHTS.map((card) => (
            <div
              key={card.id}
              className="snap-start shrink-0 w-[86%] sm:w-[62%] md:w-[46%] lg:w-[38%]"
            >
              <TiltCard3D maxTilt={4}>
                <article className="h-full bg-[#0B0E0D]/75 border border-[#C9A96E]/25 hover:border-[#C9A96E]/55 rounded-sm p-7 flex flex-col justify-between transition-colors">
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
}
