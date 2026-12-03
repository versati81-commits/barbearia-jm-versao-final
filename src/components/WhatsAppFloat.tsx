import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_BOOKING_URL } from '@/lib/contact';

export default function WhatsAppFloat() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-8">
      <span
        className={`hidden rounded-full border border-gold-700/50 bg-ink-800/95 px-4 py-2 text-sm text-ink-100 shadow-lg backdrop-blur transition-all duration-500 md:block ${
          isHovered ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-3 opacity-0'
        }`}
        aria-hidden="true"
      >
        Fale connosco
      </span>

      <a
        href={WHATSAPP_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-110 sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden="true" />
        <MessageCircle className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
