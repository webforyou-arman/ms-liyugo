import { ChevronRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/liyugoData';

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(
    'Halo Ms.LiyuGo! Saya tertarik titip belanja produk dari Indonesia.'
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ms.LiyuGo on WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full border-2 border-amber-300 bg-yellow px-4 py-2.5 text-cocoa shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-200 hover:shadow-xl sm:right-6 sm:bottom-6"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600 shadow-xs">
        <MessageCircle className="h-5 w-5" />
      </span>
      <div className="text-left leading-tight">
        <p className="text-xs font-bold text-cocoa">Chat with Us</p>
        <p className="text-[11px] font-semibold text-cocoa-muted">{BRAND.whatsappDisplay}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-cocoa-muted" />
    </a>
  );
}
