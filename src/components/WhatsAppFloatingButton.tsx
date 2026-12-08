import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={SITE_CONFIG.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message The Reform Alliance on WhatsApp"
      title="Chat with The Reform Alliance on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 bg-[#1E6B38] text-white px-4 py-3 rounded-full shadow-lg border border-[#B58E31]/70 hover:bg-[#16522B] transition-transform duration-150 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 text-[#CAA446] shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Secretariat
      </span>
    </a>
  );
};
