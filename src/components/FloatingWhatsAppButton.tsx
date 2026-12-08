import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

export function FloatingWhatsAppButton() {
  const url = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.shortName}, I would like to enquire about planning a celebration.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ASR Events on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center gap-2.5 h-12 px-4 sm:px-5 bg-[#1F5E3B] hover:bg-[#16472C] text-[#FAF7F2] border border-[#FAF7F2]/25 rounded-sm shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E3B]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
