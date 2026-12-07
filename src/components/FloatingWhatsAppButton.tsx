import { memo } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';

export const FloatingWhatsAppButton = memo(function FloatingWhatsAppButton() {
  const { t } = useLanguage();

  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    t.whatsapp.greeting
  )}`;

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp.ariaLabel}
        title={t.whatsapp.hoverLabel}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#121216] border border-[#C9A45C]/65 text-[#F6F2EA] shadow-md hover:bg-[#18171C] hover:border-[#EA7D3A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96827] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
      >
        {/* Subtle outer pulse ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/65 animate-whatsapp-pulse"
        />

        {/* Recognizable WhatsApp mark */}
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="relative z-10 w-6 h-6 fill-[#25D366] transition-transform duration-200 group-hover:scale-105"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.353.615 4.65 1.784 6.675L2.667 29.333l6.82-1.789A13.27 13.27 0 0 0 16.004 29.333C23.368 29.333 29.338 23.363 29.338 16S23.368 2.667 16.004 2.667zm0 24.422a11.04 11.04 0 0 1-5.635-1.541l-.404-.24-4.047 1.062 1.08-3.946-.263-.419a11.033 11.033 0 0 1-1.691-5.887c0-6.112 4.972-11.084 11.084-11.084 6.111 0 11.084 4.972 11.084 11.084 0 6.112-4.973 11.071-11.208 11.071zm6.082-8.299c-.334-.167-1.974-.974-2.28-1.085-.306-.112-.528-.167-.751.167-.223.334-.862 1.085-1.057 1.307-.195.223-.39.251-.723.084-.334-.167-1.409-.519-2.683-1.655-.991-.884-1.66-1.976-1.855-2.31-.195-.334-.021-.514.146-.68.15-.15.334-.39.501-.584.167-.195.223-.334.334-.557.112-.223.056-.418-.028-.584-.084-.167-.751-1.809-1.029-2.477-.27-.65-.546-.562-.751-.573-.195-.01-.418-.012-.64-.012s-.584.084-.89.418c-.306.334-1.168 1.141-1.168 2.783s1.196 3.229 1.363 3.452c.167.223 2.353 3.593 5.701 5.039.796.344 1.418.549 1.902.703.8.254 1.528.218 2.104.132.642-.096 1.974-.807 2.252-1.586.278-.779.278-1.447.195-1.586-.084-.139-.306-.223-.64-.39z" />
        </svg>

        {/* Subtle desktop hover label */}
        <span className="pointer-events-none hidden md:block absolute left-full ml-3 px-3 py-1.5 rounded-sm bg-[#121216] border border-[#C9A45C]/35 text-xs font-medium text-[#F6F2EA] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md">
          {t.whatsapp.hoverLabel}
        </span>
      </a>
    </div>
  );
});
