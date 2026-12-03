"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book or inquire via WhatsApp with Breath Nepal Trekking"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-forest px-4 py-3 text-white shadow-editorial border border-gold/50 transition-all duration-300 hover:bg-forest-dark hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gold text-charcoal">
        <span
          className="absolute inset-0 rounded-full bg-gold/60 animate-ping opacity-40"
          aria-hidden="true"
        />
        <MessageCircle className="relative h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline-block pr-1 text-xs font-semibold tracking-wider uppercase">
        Book via WhatsApp
      </span>
    </a>
  );
}
