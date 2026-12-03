import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, Utensils } from 'lucide-react';
import {
  EDITABLE_MENU_CATEGORIES,
  RESTAURANT_INFO,
} from '../data/restaurantData';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

export function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    EDITABLE_MENU_CATEGORIES[0].id
  );

  const activeCategory =
    EDITABLE_MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    EDITABLE_MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="relative bg-[#0B0E0D] text-[#F5F1E8] py-20 sm:py-28 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal3D>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-medium mb-3">
              Culinary Showcase · Editable Structure
            </p>
            <h2
              className="font-display font-medium text-[#F5F1E8] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
            >
              Curated Fusion Menu Architecture
            </h2>
          </Reveal3D>

          <Reveal3D delay={0.1}>
            <div className="flex items-start gap-3 max-w-md bg-[#131816] border border-[#C9A96E]/25 rounded-sm px-4 py-3.5 text-xs sm:text-sm text-[#EAE3D5]/85 leading-relaxed">
              <Info className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5" />
              <p>
                <span className="font-semibold text-[#F5F1E8]">
                  Menu Preview Template:
                </span>{' '}
                Entries below are clearly marked editable placeholders ready for
                Cafe Pride&apos;s confirmed dishes and pricing. Verified average
                spend: <span className="text-[#DFC592] tabular-nums">{RESTAURANT_INFO.priceRange}</span>.
              </p>
            </div>
          </Reveal3D>
        </div>

        {/* Category Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#131816] border border-[#C9A96E]/20 rounded-sm mb-12 w-full sm:w-fit"
        >
          {EDITABLE_MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={`px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                  isActive
                    ? 'bg-[#C9A96E] text-[#0B0E0D] font-semibold'
                    : 'text-[#F5F1E8]/75 hover:text-[#F5F1E8] hover:bg-[#0D241C]/60'
                }`}
              >
                {category.name}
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
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Left Showcase Image Card */}
            <div className="lg:col-span-5 flex">
              <TiltCard3D className="w-full" maxTilt={4}>
                <div className="h-full bg-[#131816] border border-[#C9A96E]/25 rounded-sm p-3.5 flex flex-col justify-between">
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden rounded-sm">
                    <ResilientImage
                      src={activeCategory.featuredImage}
                      alt={activeCategory.imageAlt}
                      fallbackTitle={activeCategory.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/80 via-transparent to-transparent"
                    />
                  </div>
                  <div className="pt-4 pb-1 px-1.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl text-[#F5F1E8]">
                        {activeCategory.name}
                      </p>
                      <p className="text-xs text-[#C9A96E]/80 mt-0.5">
                        {activeCategory.imageCaption}
                      </p>
                    </div>
                    <Utensils className="w-4 h-4 text-[#C9A96E] shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </TiltCard3D>
            </div>

            {/* Right Editable Dish Slots Grid */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="pb-4 mb-6 border-b border-[#C9A96E]/20 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
                  {activeCategory.subtitle}
                </span>
                <span className="text-xs text-[#EAE3D5]/65 tabular-nums">
                  {activeCategory.items.length} Editable Slots · Available for Dine-in &amp; Takeaway
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                {activeCategory.items.map((item) => (
                  <TiltCard3D key={item.id} maxTilt={3.5}>
                    <article className="h-full bg-[#111614] hover:bg-[#0D241C]/55 border border-[#C9A96E]/20 hover:border-[#C9A96E]/55 rounded-sm p-6 transition-colors duration-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <span className="text-xs font-semibold text-[#C9A96E] tabular-nums">
                            {item.slotCode}
                          </span>
                          <span className="text-xs text-[#EAE3D5]/65 tabular-nums">
                            {item.priceLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-medium text-[#F5F1E8] leading-snug mb-2.5">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#EAE3D5]/75 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 mt-5 border-t border-[#C9A96E]/15 text-[11px] uppercase tracking-wider text-[#C9A96E]/85">
                        {item.note}
                      </div>
                    </article>
                  </TiltCard3D>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
