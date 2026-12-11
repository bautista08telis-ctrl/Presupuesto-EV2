import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMMERCIAL_CONFIG } from '../config/ev2Specs';

interface FloatingWhatsAppProps {
  href: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ href }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp a ${COMMERCIAL_CONFIG.advisorName} al ${COMMERCIAL_CONFIG.whatsappDisplay}`}
      className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-full bg-[#15803d] px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-xl ring-2 ring-white/80 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#166534]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>
        WhatsApp · {COMMERCIAL_CONFIG.advisorName} ({COMMERCIAL_CONFIG.whatsappDisplay})
      </span>
    </a>
  );
};
