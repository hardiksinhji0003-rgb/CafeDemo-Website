import { memo } from 'react';
import { ArrowUpRight, Cake, Heart, PartyPopper } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

const CARD_MEDIA = [
  {
    src: RESTAURANT_IMAGES.celebrationsBirthday,
    Icon: Cake,
    alt: "Black Bird's Cafe Birthday Parties showcase in Naroda",
  },
  {
    src: RESTAURANT_IMAGES.celebrationsAnniversary,
    Icon: Heart,
    alt: "Black Bird's Cafe Anniversary Celebrations showcase in Naroda",
  },
  {
    src: RESTAURANT_IMAGES.celebrationsGathering,
    Icon: PartyPopper,
    alt: "Black Bird's Cafe All Types of Celebrations showcase in Naroda",
  },
];

export const CelebrationsSection = memo(function CelebrationsSection() {
  const { t } = useLanguage();

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="celebrations"
      className="relative bg-[#121114] text-[#F6F2EA] py-20 sm:py-28 lg:py-32 border-t border-[#C9A45C]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <Reveal3D>
            <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-3">
              {t.celebrations.eyebrow}
            </p>
            <h2
              className="font-display font-medium text-[#F6F2EA] leading-[1.1] tracking-tight text-balance max-w-2xl"
              style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.35rem)' }}
            >
              {t.celebrations.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#DDD5C7]/80 mt-4 max-w-2xl leading-relaxed">
              {t.celebrations.description}
            </p>
          </Reveal3D>

          <Reveal3D delay={0.1}>
            <button
              type="button"
              onClick={scrollToReserve}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D96827] text-[#0A0A0C] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-sm hover:bg-[#EA7D3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F2EA]"
            >
              <span>{t.celebrations.planBtn}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </Reveal3D>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.celebrations.cards.map((card, idx) => {
            const media = CARD_MEDIA[idx] || CARD_MEDIA[0];
            const Icon = media.Icon;
            return (
              <Reveal3D key={card.id} delay={idx * 0.08} className="h-full">
                <TiltCard3D maxTilt={4}>
                  <article className="h-full bg-[#18171C] border border-[#C9A45C]/25 hover:border-[#D96827]/65 rounded-sm p-4 sm:p-5 flex flex-col justify-between transition-colors">
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#C9A45C]/20 mb-5">
                        <ResilientImage
                          src={media.src}
                          alt={media.alt}
                          width={800}
                          height={600}
                          fallbackTitle={card.title}
                          fallbackSubtitle="Black Bird's Cafe"
                          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                        />
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0A0A0C]/85 border border-[#C9A45C]/35 rounded-sm text-[11px] uppercase tracking-wider text-[#EA7D3A]">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{card.tag}</span>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h3 className="font-display text-2xl font-medium text-[#F6F2EA]">
                          {card.title}
                        </h3>
                        <span className="text-xs text-[#C9A45C]/75 tabular-nums shrink-0">
                          {card.index}
                        </span>
                      </div>

                      <p className="text-sm text-[#DDD5C7]/80 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#C9A45C]/15 text-[11px] uppercase tracking-wider text-[#DFC07D]">
                      {card.detail}
                    </div>
                  </article>
                </TiltCard3D>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
});
