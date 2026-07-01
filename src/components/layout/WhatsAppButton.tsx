'use client';

import { MessageCircle } from 'lucide-react';
import { whatsappLink, openWhatsApp } from '@/lib/utils';

const MESSAGE = "Hi Crown Crumb! I'm interested in your products.";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(MESSAGE)}
      onClick={openWhatsApp(MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-cc-wa text-white pl-3 pr-4 py-3 rounded-full border-[3px] border-cc-ink shadow-[5px_5px_0_var(--cc-ink)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0_var(--cc-ink)] transition-all animate-float"
      aria-label="Chat on WhatsApp"
    >
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white text-cc-wa">
        <MessageCircle size={20} fill="currentColor" />
      </span>
      <span className="hidden sm:block font-heading text-sm uppercase">Chat with DeeDee</span>
    </a>
  );
}
