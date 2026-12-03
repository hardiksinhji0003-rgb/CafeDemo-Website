import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/restaurantData';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

type FilterType = 'All' | GalleryItem['category'];

const FILTERS: FilterType[] = [
  'All',
  'Rooftop & Ambience',
  'Culinary Plates',
  'Beverages',
];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const activeItem =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#F5F1E8] text-[#131816] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal3D>
            <p className="text-xs tracking-[0.22em] uppercase text-[#9A7B4F] font-semibold mb-3">
              Atmosphere &amp; Culinary Visuals
            </p>
            <h2
              className="font-display font-medium text-[#0D241C] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
            >
              A Glimpse Into the Evening
            </h2>
            <p className="text-sm text-[#131816]/70 mt-3 max-w-xl">
              Illustrative hospitality and culinary photography demonstrating the
              rooftop dining aesthetic—ready to incorporate Cafe Pride&apos;s official
              venue gallery.
            </p>
          </Reveal3D>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE3D5] border border-[#9A7B4F]/25 rounded-sm w-full lg:w-fit">
            {FILTERS.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D241C] ${
                    isSelected
                      ? 'bg-[#0D241C] text-[#F5F1E8]'
                      : 'text-[#131816]/75 hover:text-[#0D241C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento / Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[240px] sm:auto-rows-[260px] gap-4 sm:gap-5">
          {visibleItems.map((item, idx) => (
            <Reveal3D
              key={item.id}
              delay={idx * 0.05}
              className={`${filter === 'All' ? item.aspectClass : 'md:col-span-2 md:row-span-1'}`}
            >
              <TiltCard3D maxTilt={3.5}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open full preview of ${item.title}`}
                  className="group relative w-full h-full overflow-hidden rounded-sm border border-[#9A7B4F]/25 bg-[#0D241C] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D241C]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.caption}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/85 via-[#0B0E0D]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0B0E0D]/65 backdrop-blur-sm border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] uppercase tracking-widest text-[#DFC592] mb-1">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl text-[#F5F1E8] font-medium">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#F5F1E8]/75 mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </TiltCard3D>
            </Reveal3D>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#0B0E0D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between text-[#F5F1E8]">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C9A96E]">
                    {activeItem.category} · {selectedIndex + 1} /{' '}
                    {visibleItems.length}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl mt-0.5">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="w-11 h-11 rounded-sm border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] hover:border-[#C9A96E] hover:text-[#DFC592] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#C9A96E]/25 bg-[#131816]">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.caption}
                  loading="eager"
                  fallbackTitle={activeItem.title}
                  className="w-full h-full object-cover"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0E0D]/75 border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] hover:bg-[#0D241C] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex + 1) % visibleItems.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0E0D]/75 border border-[#C9A96E]/40 flex items-center justify-center text-[#F5F1E8] hover:bg-[#0D241C] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#EAE3D5]/75">
                {activeItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
