import { memo } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { BlackBirdLogo } from './BlackBirdLogo';

export const Footer = memo(function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.celebrations, href: '#celebrations' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060607] text-[#DDD5C7] border-t border-[#C9A45C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C9A45C]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-flex items-center gap-3 text-[#F6F2EA] hover:text-[#EA7D3A] transition-colors"
            >
              <BlackBirdLogo size={36} className="shrink-0" />
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-wide">
                Black Bird&apos;s Cafe
              </span>
            </a>
            <p className="text-sm text-[#DDD5C7]/75 max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#C9A45C] tabular-nums">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EA7D3A] underline decoration-[#C9A45C]/40 underline-offset-4 transition-colors"
              >
                {RESTAURANT_INFO.rating} ★ ({t.reviews.reviewsCountLabel})
              </a>{' '}
              · {t.about.hoursShort}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-widest text-[#EA7D3A] font-semibold mb-4">
              {t.footer.exploreHeading}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#DDD5C7]/80 hover:text-[#EA7D3A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Phone */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-xs uppercase tracking-widest text-[#EA7D3A] font-semibold">
              {t.footer.locationHeading}
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#DDD5C7]/80 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#EA7D3A] shrink-0 mt-1" />
              <span>{t.contact.addressValue}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#121216] border border-[#C9A45C]/35 text-xs font-medium text-[#F6F2EA] hover:border-[#D96827] rounded-sm transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#EA7D3A]" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#C9A45C]/35 text-xs font-medium text-[#DFC07D] hover:border-[#D96827] hover:text-[#F6F2EA] rounded-sm transition-colors"
              >
                <span>{t.footer.mapsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 pb-20 sm:pb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DDD5C7]/55">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}.{' '}
            {t.footer.rightsReserved}
          </p>
          <p>{t.footer.cityLine}</p>
        </div>
      </div>
    </footer>
  );
});
