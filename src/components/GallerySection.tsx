import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  ALL_GALLERY_ITEMS,
  GALLERY_SQUARE_ITEMS,
  GALLERY_WIDE_ITEMS,
  GalleryItem,
} from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

type FilterKey = 'All' | GalleryItem['category'];

export const GallerySection = memo(function GallerySection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filterButtons = useMemo<Array<{ key: FilterKey; label: string }>>(
    () => [
      { key: 'All', label: t.gallery.filters.all },
      { key: 'Spaces & Ambience', label: t.gallery.filters.spaces },
      { key: 'Culinary Plates', label: t.gallery.filters.culinary },
      { key: 'Beverages & Sweets', label: t.gallery.filters.beverages },
    ],
    [t.gallery.filters]
  );

  const getCategoryLabel = useCallback(
    (cat: GalleryItem['category']) => {
      if (cat === 'Spaces & Ambience') return t.gallery.filters.spaces;
      if (cat === 'Culinary Plates') return t.gallery.filters.culinary;
      return t.gallery.filters.beverages;
    },
    [t.gallery.filters]
  );

  const visibleWide = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_WIDE_ITEMS
        : GALLERY_WIDE_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const visibleSquare = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_SQUARE_ITEMS
        : GALLERY_SQUARE_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const visibleCombined = useMemo(
    () => [...visibleWide, ...visibleSquare],
    [visibleWide, visibleSquare]
  );

  const selectedIndex =
    selectedId !== null
      ? visibleCombined.findIndex((item) => item.id === selectedId)
      : -1;
  const activeItem =
    selectedIndex >= 0 ? visibleCombined[selectedIndex] : null;
  const activeLocalized = activeItem
    ? t.gallery.items[activeItem.id] || activeItem
    : null;

  useEffect(() => {
    if (selectedIndex < 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
      } else if (e.key === 'ArrowRight') {
        const next = (selectedIndex + 1) % visibleCombined.length;
        setSelectedId(visibleCombined[next].id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          (selectedIndex - 1 + visibleCombined.length) % visibleCombined.length;
        setSelectedId(visibleCombined[prev].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleCombined]);

  return (
    <section
      id="gallery"
      className="relative bg-[#F5F1E8] text-[#131816] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal3D>
            <p className="text-xs tracking-[0.22em] uppercase text-[#9A7B4F] font-semibold mb-3">
              {t.gallery.eyebrow} · {ALL_GALLERY_ITEMS.length}{' '}
              {t.gallery.photographsSuffix}
            </p>
            <h2
              className="font-display font-medium text-[#0D241C] leading-[1.1] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
            >
              {t.gallery.headline}
            </h2>
            <p className="text-sm text-[#131816]/75 mt-3 max-w-xl leading-relaxed">
              {t.gallery.subhead}
            </p>
          </Reveal3D>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE3D5] border border-[#9A7B4F]/25 rounded-sm w-full lg:w-fit">
            {filterButtons.map((cat) => {
              const isSelected = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setFilter(cat.key);
                    setSelectedId(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D241C] ${
                    isSelected
                      ? 'bg-[#0D241C] text-[#F5F1E8]'
                      : 'text-[#131816]/75 hover:text-[#0D241C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: High-Res Widescreen Venue & Signature Food Bento Grid */}
        {visibleWide.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between border-b border-[#131816]/12 pb-3 mb-5">
              <span className="text-xs uppercase tracking-widest text-[#9A7B4F] font-semibold">
                {t.gallery.wideHeading}
              </span>
              <span className="text-xs text-[#131816]/60 tabular-nums">
                {visibleWide.length} {t.gallery.wideCountSuffix}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {visibleWide.map((item, idx) => {
                const loc = t.gallery.items[item.id] || item;
                let spanClass = 'md:col-span-4 aspect-[16/10]';
                if (visibleWide.length === 1) {
                  spanClass = 'md:col-span-12 aspect-[16/9]';
                } else if (visibleWide.length === 4) {
                  spanClass =
                    idx === 0
                      ? 'md:col-span-8 md:aspect-[16/9]'
                      : idx === 1
                      ? 'md:col-span-4 md:aspect-auto'
                      : 'md:col-span-6 aspect-[16/10]';
                } else if (visibleWide.length >= 3) {
                  spanClass =
                    idx === 0
                      ? 'md:col-span-8 md:aspect-[16/9]'
                      : idx === 1
                      ? 'md:col-span-4 md:aspect-auto'
                      : 'md:col-span-4 aspect-[16/10]';
                }

                return (
                  <Reveal3D key={item.id} delay={idx * 0.05} className={spanClass}>
                    <TiltCard3D maxTilt={3}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        aria-label={loc.title}
                        className="group relative w-full h-full min-h-[220px] overflow-hidden rounded-sm border border-[#9A7B4F]/25 bg-[#0D241C] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D241C]"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={loc.caption}
                          width={1672}
                          height={941}
                          fallbackTitle={loc.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/85 via-[#0B0E0D]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                        />

                        <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0B0E0D]/80 border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Expand className="w-4 h-4" />
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="text-[11px] uppercase tracking-widest text-[#DFC592] mb-1">
                            {getCategoryLabel(item.category)}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl text-[#F5F1E8] font-medium">
                            {loc.title}
                          </h3>
                        </div>
                      </button>
                    </TiltCard3D>
                  </Reveal3D>
                );
              })}
            </div>
          </div>
        )}

        {/* Tier 2: Crisp Compact 1:1 Culinary & Ambience Grid */}
        {visibleSquare.length > 0 && (
          <div>
            <div className="flex items-center justify-between border-b border-[#131816]/12 pb-3 mb-5">
              <span className="text-xs uppercase tracking-widest text-[#9A7B4F] font-semibold">
                {t.gallery.squareHeading}
              </span>
              <span className="text-xs text-[#131816]/60 tabular-nums">
                {visibleSquare.length} {t.gallery.squareCountSuffix}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
              {visibleSquare.map((item, idx) => {
                const loc = t.gallery.items[item.id] || item;
                return (
                  <Reveal3D key={item.id} delay={(idx % 5) * 0.04}>
                    <TiltCard3D maxTilt={4}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        aria-label={loc.title}
                        className="group relative w-full aspect-square overflow-hidden rounded-sm border border-[#9A7B4F]/25 bg-[#0D241C] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D241C]"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={loc.caption}
                          width={200}
                          height={200}
                          fallbackTitle={loc.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/88 via-[#0B0E0D]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                        />

                        <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0B0E0D]/70 border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-3.5 h-3.5" />
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-[#DFC592] truncate">
                            {getCategoryLabel(item.category)}
                          </p>
                          <h3 className="font-display text-sm sm:text-base md:text-lg text-[#F5F1E8] leading-tight mt-0.5 line-clamp-2">
                            {loc.title}
                          </h3>
                        </div>
                      </button>
                    </TiltCard3D>
                  </Reveal3D>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeLocalized && selectedIndex >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLocalized.title}
            className="fixed inset-0 z-50 bg-[#0B0E0D]/96 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedId(null)}
          >
            <div
              className={`relative w-full flex flex-col gap-4 ${
                activeItem.resolutionType === 'wide'
                  ? 'max-w-5xl'
                  : 'max-w-lg'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 text-[#F5F1E8]">
                <div className="min-w-0">
                  <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
                    {getCategoryLabel(activeItem.category)} · {selectedIndex + 1}{' '}
                    / {visibleCombined.length}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl mt-0.5 truncate">
                    {activeLocalized.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label={t.gallery.closeLightboxAria}
                  className="w-11 h-11 rounded-sm border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] hover:border-[#C9A96E] hover:text-[#DFC592] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className={`relative w-full overflow-hidden rounded-sm border border-[#C9A96E]/25 bg-[#131816] flex items-center justify-center ${
                  activeItem.resolutionType === 'wide'
                    ? 'aspect-[16/9]'
                    : 'py-6 sm:py-8 px-4 sm:px-6'
                }`}
              >
                <ResilientImage
                  src={activeItem.image}
                  alt={activeLocalized.caption}
                  width={activeItem.resolutionType === 'wide' ? 1672 : 200}
                  height={activeItem.resolutionType === 'wide' ? 941 : 200}
                  loading="eager"
                  fallbackTitle={activeLocalized.title}
                  className={
                    activeItem.resolutionType === 'wide'
                      ? 'w-full h-full object-cover'
                      : 'w-56 h-56 sm:w-72 sm:h-72 object-cover rounded-sm border border-[#C9A96E]/30 shadow-lg'
                  }
                />

                {visibleCombined.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prev =
                          (selectedIndex - 1 + visibleCombined.length) %
                          visibleCombined.length;
                        setSelectedId(visibleCombined[prev].id);
                      }}
                      aria-label={t.gallery.prevImageAria}
                      className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0E0D]/80 border border-[#C9A96E]/40 items-center justify-center text-[#F5F1E8] hover:bg-[#0D241C] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next =
                          (selectedIndex + 1) % visibleCombined.length;
                        setSelectedId(visibleCombined[next].id);
                      }}
                      aria-label={t.gallery.nextImageAria}
                      className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0E0D]/80 border border-[#C9A96E]/40 items-center justify-center text-[#F5F1E8] hover:bg-[#0D241C] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#EAE3D5]/80">
                  {activeLocalized.caption}
                </p>

                {visibleCombined.length > 1 && (
                  <div className="flex sm:hidden items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const prev =
                          (selectedIndex - 1 + visibleCombined.length) %
                          visibleCombined.length;
                        setSelectedId(visibleCombined[prev].id);
                      }}
                      aria-label={t.gallery.prevImageAria}
                      className="w-10 h-10 rounded-sm bg-[#131816] border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next =
                          (selectedIndex + 1) % visibleCombined.length;
                        setSelectedId(visibleCombined[next].id);
                      }}
                      aria-label={t.gallery.nextImageAria}
                      className="w-10 h-10 rounded-sm bg-[#131816] border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
