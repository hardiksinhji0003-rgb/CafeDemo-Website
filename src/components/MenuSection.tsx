import { memo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, Utensils } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';
import { useInViewport } from './useInViewport';

export const MenuSection = memo(function MenuSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInViewport(sectionRef);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    MENU_CATEGORIES[0].id
  );

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    MENU_CATEGORIES[0];

  const localizedCat =
    t.menu.categories[activeCategory.id] || t.menu.categories.pizza;

  return (
    <section
      id="menu"
      ref={sectionRef}
      className={`relative bg-[#0A0A0C] text-[#F6F2EA] py-20 sm:py-28 lg:py-32 border-t border-[#C9A45C]/15 ${
        isInView ? '' : 'perf-offscreen'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
          <Reveal3D>
            <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-3">
              {t.menu.eyebrow}
            </p>
            <h2
              className="font-display font-medium text-[#F6F2EA] leading-[1.1] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
            >
              {t.menu.headline}
            </h2>
          </Reveal3D>

          <Reveal3D delay={0.1}>
            <div className="flex items-start gap-3 max-w-md bg-[#121216] border border-[#D96827]/30 rounded-sm px-4 py-3.5 text-xs sm:text-sm text-[#DDD5C7]/85 leading-relaxed">
              <Info className="w-4 h-4 text-[#EA7D3A] shrink-0 mt-0.5" />
              <p>
                <span className="font-semibold text-[#F6F2EA]">
                  {t.menu.noticeStrong}
                </span>{' '}
                {t.menu.noticeBody}
              </p>
            </div>
          </Reveal3D>
        </div>

        {/* 9 Food Categories Navigation Bar */}
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-[#C9A45C]">
          <span>{t.menu.categoriesOverviewLabel}</span>
          <span className="tabular-nums">01 – 09</span>
        </div>

        <div
          role="tablist"
          aria-label="Black Bird's Cafe menu categories"
          className="grid grid-cols-2 min-[480px]:grid-cols-3 md:grid-cols-5 lg:flex lg:flex-wrap items-stretch gap-2 p-2 bg-[#121216] border border-[#C9A45C]/25 rounded-sm mb-12 w-full"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            const catLabel =
              t.menu.categories[category.id]?.name || category.name;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={`px-3.5 sm:px-4 py-2.5 text-xs sm:text-[13px] font-medium rounded-sm transition-all duration-200 flex items-center justify-center gap-2 text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] ${
                  isActive
                    ? 'bg-[#D96827] text-[#0A0A0C] font-semibold shadow-sm'
                    : 'text-[#F6F2EA]/80 hover:text-[#F6F2EA] hover:bg-[#18171C]'
                }`}
              >
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? 'text-[#0A0A0C]/80 font-bold' : 'text-[#C9A45C]'
                  }`}
                >
                  {category.code}
                </span>
                <span>{catLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Left Floating Showcase Visual Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full flex animate-float-menu">
                <TiltCard3D className="w-full" maxTilt={4}>
                  <div className="h-full bg-[#121216] border border-[#C9A45C]/25 rounded-sm p-3.5 flex flex-col justify-between">
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[220px] overflow-hidden rounded-sm">
                      <ResilientImage
                        src={activeCategory.featuredImage}
                        alt={activeCategory.imageAlt}
                        width={1200}
                        height={800}
                        fallbackTitle={localizedCat.name}
                        fallbackSubtitle="Black Bird's Cafe"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/80 via-transparent to-transparent"
                      />
                    </div>
                    <div className="pt-4 pb-1 px-1.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-display text-2xl text-[#F6F2EA]">
                          {localizedCat.name}
                        </p>
                        <p className="text-xs text-[#EA7D3A] mt-0.5">
                          {localizedCat.imageCaption}
                        </p>
                      </div>
                      <Utensils
                        className="w-4 h-4 text-[#C9A45C] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </div>

            {/* Right Menu Slots Grid */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="pb-4 mb-6 border-b border-[#C9A45C]/20 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest text-[#EA7D3A]">
                  {localizedCat.subtitle}
                </span>
                <span className="text-xs text-[#DDD5C7]/65 tabular-nums">
                  {t.menu.slotsStatusNote}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                {activeCategory.slots.map((slot) => {
                  const localizedItem = localizedCat.items[slot.id] || slot;
                  return (
                    <TiltCard3D key={slot.id} maxTilt={3.5}>
                      <article className="h-full bg-[#121216] hover:bg-[#18171C] border border-[#C9A45C]/20 hover:border-[#D96827]/60 rounded-sm p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-20 h-20 rounded-sm overflow-hidden border border-[#C9A45C]/30 bg-[#0A0A0C] shrink-0">
                              <ResilientImage
                                src={slot.thumbnail}
                                alt={slot.thumbnailAlt}
                                width={200}
                                height={200}
                                compact
                                fallbackTitle={slot.slotCode}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 mb-1">
                                <span className="text-xs font-semibold text-[#EA7D3A] tabular-nums">
                                  {slot.slotCode}
                                </span>
                                <span className="text-xs text-[#DFC07D] tabular-nums">
                                  {localizedItem.priceLabel}
                                </span>
                              </div>
                              <h3 className="font-display text-xl sm:text-[22px] font-medium text-[#F6F2EA] leading-snug">
                                {localizedItem.title}
                              </h3>
                            </div>
                          </div>

                          <p className="text-sm text-[#DDD5C7]/80 leading-relaxed">
                            {localizedItem.description}
                          </p>
                        </div>

                        <div className="pt-4 mt-5 border-t border-[#C9A45C]/15 text-[11px] uppercase tracking-wider text-[#C9A45C]">
                          {localizedItem.note}
                        </div>
                      </article>
                    </TiltCard3D>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
});
