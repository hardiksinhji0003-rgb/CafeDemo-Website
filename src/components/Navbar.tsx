import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { BlackBirdLogo } from './BlackBirdLogo';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'celebrations',
  'menu',
  'gallery',
  'reviews',
  'faq',
  'contact',
] as const;

export const Navbar = memo(function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const dropdownRef = useRef<HTMLDivElement>(null);

  const desktopNavLinks = useMemo(
    () => [
      { label: t.nav.home, href: '#home' },
      { label: t.nav.about, href: '#about' },
      { label: t.nav.experience, href: '#experience' },
      { label: t.nav.celebrations, href: '#celebrations' },
      { label: t.nav.menu, href: '#menu' },
      { label: t.nav.gallery, href: '#gallery' },
      { label: t.nav.contact, href: '#contact' },
    ],
    [t.nav]
  );

  const mobileNavLinks = useMemo(
    () => [
      { label: t.nav.home, href: '#home' },
      { label: t.nav.about, href: '#about' },
      { label: t.nav.experience, href: '#experience' },
      { label: t.nav.celebrations, href: '#celebrations' },
      { label: t.nav.menu, href: '#menu' },
      { label: t.nav.gallery, href: '#gallery' },
      { label: t.nav.reviews, href: '#reviews' },
      { label: t.nav.faq, href: '#faq' },
      { label: t.nav.contact, href: '#contact' },
    ],
    [t.nav]
  );

  const currentLangOption =
    SUPPORTED_LANGUAGES.find((item) => item.code === lang) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    let rafId = 0;
    const syncScrolled = () => {
      rafId = 0;
      const isNowScrolled = window.scrollY > 36;
      setScrolled((prev) => (prev === isNowScrolled ? prev : isNowScrolled));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(syncScrolled);
      }
    };

    syncScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
          const id = SECTION_IDS[i];
          if ((visibleMap.get(id) ?? 0) > 0) {
            setActiveId(id);
            break;
          }
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.15] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    setLangMenuOpen(false);
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectLanguage = useCallback(
    (code: LanguageCode) => {
      setLang(code);
      setLangMenuOpen(false);
    },
    [setLang]
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0A0A0C]/95 backdrop-blur-sm border-b border-[#D96827]/25 py-3'
            : 'bg-gradient-to-b from-[#0A0A0C]/90 via-[#0A0A0C]/45 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Black Bird's Cafe Emblem & Wordmark (Untranslated) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="inline-flex items-center gap-2.5 text-[#F6F2EA] hover:text-[#EA7D3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] rounded-sm"
          >
            <BlackBirdLogo size={32} className="shrink-0" />
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide">
              Black Bird&apos;s Cafe
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {desktopNavLinks.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative py-1 text-[13px] xl:text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] rounded-sm ${
                    isActive
                      ? 'text-[#EA7D3A]'
                      : 'text-[#F6F2EA]/85 hover:text-[#F6F2EA]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D96827] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Selector + Reserve CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={`${t.nav.languageLabel}: ${currentLangOption.nativeLabel}`}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#F6F2EA] bg-[#18171C]/90 border border-[#C9A45C]/35 hover:border-[#D96827] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827]"
              >
                <Globe className="w-3.5 h-3.5 text-[#D96827] shrink-0" />
                <span className="hidden sm:inline">
                  {currentLangOption.nativeLabel}
                </span>
                <span className="sm:hidden">{currentLangOption.shortCode}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C9A45C] transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label={t.nav.languageLabel}
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-44 bg-[#121216] border border-[#C9A45C]/40 rounded-sm shadow-2xl py-1.5 z-50"
                  >
                    {SUPPORTED_LANGUAGES.map((option) => {
                      const isSelected = option.code === lang;
                      return (
                        <li
                          key={option.code}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <button
                            type="button"
                            lang={option.code}
                            onClick={() => handleSelectLanguage(option.code)}
                            className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${
                              isSelected
                                ? 'bg-[#D96827]/20 text-[#EA7D3A] font-semibold'
                                : 'text-[#F6F2EA]/90 hover:bg-[#1E1B1A] hover:text-[#F6F2EA]'
                            }`}
                          >
                            <span>{option.nativeLabel}</span>
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5 text-[#EA7D3A] shrink-0" />
                            ) : (
                              <span className="text-[11px] text-[#DDD5C7]/55">
                                {option.shortCode}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#reserve"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#reserve');
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D96827] text-[#0A0A0C] hover:bg-[#EA7D3A] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
            >
              {t.nav.reserveCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-sm border border-[#C9A45C]/35 bg-[#121216]/85 text-[#F6F2EA] hover:border-[#D96827] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0A0A0C]/98 flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
          >
            <div>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {mobileNavLinks.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.22 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="py-2.5 border-b border-[#C9A45C]/15 font-display text-2xl sm:text-3xl text-[#F6F2EA] hover:text-[#EA7D3A] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans text-[#D96827]/80 tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-[#C9A45C]/15">
                <p className="text-xs uppercase tracking-widest text-[#C9A45C] mb-3">
                  {t.nav.languageLabel}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SUPPORTED_LANGUAGES.map((option) => {
                    const isSelected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        lang={option.code}
                        onClick={() => handleSelectLanguage(option.code)}
                        className={`py-2.5 px-3 rounded-sm text-xs font-medium border transition-colors ${
                          isSelected
                            ? 'bg-[#D96827] text-[#0A0A0C] border-[#D96827] font-semibold'
                            : 'bg-[#18171C] text-[#F6F2EA] border-[#C9A45C]/30 hover:border-[#D96827]'
                        }`}
                      >
                        {option.nativeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 mt-6 border-t border-[#C9A45C]/20">
              <a
                href="#reserve"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#reserve');
                }}
                className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-[#D96827] text-[#0A0A0C] font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors"
              >
                {t.nav.reserveCta}
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 border border-[#C9A45C]/35 text-[#F6F2EA] text-sm font-medium rounded-sm hover:border-[#D96827] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D96827]" />
                <span>
                  {t.nav.callLabel} {RESTAURANT_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
