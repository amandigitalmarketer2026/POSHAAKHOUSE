import { MessageCircle } from 'lucide-react';
import { buildWhatsAppGeneralUrl } from '../utils/storeLogic';

export function FloatingWhatsApp() {
  const url = buildWhatsAppGeneralUrl();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title="Order or enquire with POSHAAKHOUSE on WhatsApp"
      aria-label="Order or enquire with POSHAAKHOUSE on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#121210] text-[#F6F3EC] border border-[#F6F3EC]/25 shadow-[0_10px_28px_rgba(18,18,16,0.24)] hover:bg-[#262522] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#121210]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
