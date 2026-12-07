import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal3D } from './Motion3D';

export const FaqSection = memo(function FaqSection() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(
    t.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#100F13] text-[#F6F2EA] py-20 sm:py-28 lg:py-32 border-t border-[#C9A45C]/15"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-xs tracking-[0.22em] uppercase text-[#EA7D3A] font-medium mb-3">
              {t.faq.eyebrow}
            </p>
            <h2
              className="font-display font-medium text-[#F6F2EA] leading-[1.1] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.25rem)' }}
            >
              {t.faq.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#DDD5C7]/80 mt-4 max-w-2xl mx-auto leading-relaxed">
              {t.faq.subhead}
            </p>
          </div>
        </Reveal3D>

        <div className="space-y-3.5">
          {t.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <Reveal3D key={item.id} delay={idx * 0.04}>
                <div
                  className={`rounded-sm border transition-colors ${
                    isOpen
                      ? 'bg-[#18171C] border-[#D96827]/60'
                      : 'bg-[#121216] border-[#C9A45C]/20 hover:border-[#C9A45C]/45'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] rounded-sm"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#F6F2EA] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#EA7D3A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#DDD5C7]/85 leading-relaxed border-t border-[#C9A45C]/15">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
});
