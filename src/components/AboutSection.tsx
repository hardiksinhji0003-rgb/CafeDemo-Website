import { Check } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { Reveal3D, TiltCard3D } from './Motion3D';
import { ResilientImage } from './ResilientImage';

const EXPERIENCE_PILLARS = [
  {
    index: '01',
    title: 'Fusion Restaurant',
    detail:
      'A contemporary culinary approach blending regional warmth with modern global dining sensibility.',
  },
  {
    index: '02',
    title: 'Rooftop Seating',
    detail:
      'Elevated open-air dining at The Plutus, designed for unhurried evenings under the Gandhinagar sky.',
  },
  {
    index: '03',
    title: 'Group Dining & Family-Friendly',
    detail:
      'Spacious table arrangements tailored equally for lively group celebrations and comfortable family meals good for kids.',
  },
  {
    index: '04',
    title: 'Comfortable Atmosphere',
    detail:
      'Thoughtful hospitality supported by free parking, free street parking, and seamless NFC mobile payments.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F5F1E8] text-[#131816] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle hairline top separator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Reveal3D>
                <p className="text-xs tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold mb-4">
                  About Cafe Pride · Sargasan
                </p>
                <h2
                  className="font-display font-medium text-[#0D241C] leading-[1.08] tracking-tight text-balance mb-6"
                  style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
                >
                  More Than Dining. It&apos;s an Experience.
                </h2>
              </Reveal3D>

              <Reveal3D delay={0.08}>
                <p className="text-base sm:text-lg text-[#131816]/80 leading-relaxed mb-5">
                  Positioned at {RESTAURANT_INFO.shortLocation} above Pantaloons
                  and Croma, Cafe Pride brings a refined modern fusion dining
                  experience to Gandhinagar. Every visit balances relaxed rooftop
                  comfort with attentive service, welcoming both intimate evenings
                  and lively group gatherings until {RESTAURANT_INFO.closingTime}.
                </p>
              </Reveal3D>
            </div>

            {/* Numbered Experience Pillars */}
            <Reveal3D delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 mt-4 border-t border-[#131816]/12">
                {EXPERIENCE_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="space-y-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#9A7B4F] tabular-nums">
                        {pillar.index}.
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#0D241C]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#131816]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal3D>

            {/* Verified Services & Amenities List */}
            <Reveal3D delay={0.2}>
              <div className="mt-10 pt-8 border-t border-[#131816]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-[#0D241C] mb-3">
                    Dining &amp; Order Services
                  </h4>
                  <ul className="space-y-2 text-sm text-[#131816]/80">
                    {RESTAURANT_INFO.services.map((service) => (
                      <li key={service} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0D241C] shrink-0" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-[#0D241C] mb-3">
                    Guest Conveniences
                  </h4>
                  <ul className="space-y-2 text-sm text-[#131816]/80">
                    {RESTAURANT_INFO.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9A7B4F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal3D>
          </div>

          {/* Right Column: Framed 3D Photography */}
          <div className="lg:col-span-6 flex">
            <Reveal3D delay={0.12} className="w-full flex">
              <TiltCard3D className="w-full" maxTilt={4}>
                <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-full bg-[#0D241C] p-3 sm:p-4 rounded-sm border border-[#9A7B4F]/30 flex flex-col">
                  <div className="relative flex-1 overflow-hidden rounded-sm">
                    <ResilientImage
                      src={RESTAURANT_IMAGES.aboutTable}
                      alt="Illustrative fusion dining table setting with warm evening lighting"
                      fallbackTitle="Cafe Pride Dining"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0E0D]/70 via-transparent to-transparent"
                    />
                  </div>
                  <div className="pt-4 pb-1 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#EAE3D5]/80">
                    <span>Illustrative dining room &amp; table ambiance</span>
                    <span className="text-[#DFC592] tabular-nums">
                      {RESTAURANT_INFO.priceRange}
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
