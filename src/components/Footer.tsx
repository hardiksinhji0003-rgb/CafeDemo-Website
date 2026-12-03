import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070908] text-[#EAE3D5] border-t border-[#C9A96E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C9A96E]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="font-display text-3xl font-semibold text-[#F5F1E8] tracking-wide inline-block"
            >
              Cafe Pride
            </a>
            <p className="text-sm text-[#EAE3D5]/75 max-w-sm leading-relaxed">
              {RESTAURANT_INFO.category} featuring{' '}
              {RESTAURANT_INFO.highlight.toLowerCase()} in Sargasan,
              Gandhinagar. Open until {RESTAURANT_INFO.closingTime}.
            </p>
            <p className="text-xs text-[#C9A96E] tabular-nums">
              {RESTAURANT_INFO.rating} ★ ({RESTAURANT_INFO.reviewCount} Google
              Reviews) · {RESTAURANT_INFO.priceRange}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#EAE3D5]/80 hover:text-[#DFC592] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Phone */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
              Location &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#EAE3D5]/80 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-1" />
              <span>{RESTAURANT_INFO.address}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D241C] border border-[#C9A96E]/35 text-xs font-medium text-[#F5F1E8] hover:border-[#C9A96E] rounded-sm transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#C9A96E]/25 text-xs font-medium text-[#DFC592] hover:border-[#C9A96E] hover:text-[#F5F1E8] rounded-sm transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAE3D5]/55">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights
            reserved.
          </p>
          <p>Sargasan, Gandhinagar · Gujarat 382419</p>
        </div>
      </div>
    </footer>
  );
}
