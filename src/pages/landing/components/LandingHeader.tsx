import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

// Deliberately minimal for ad traffic: no nav links, no search, no cart.
// Every element that isn't the logo or a way to reach us is a chance for a
// cold visitor to leave before they've been routed to what they came for.
export const LandingHeader: React.FC = () => (
  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-purple-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <img
          src="/images/juba_fashion_hub_logo.jpg"
          alt="Juba Fashion Hub"
          className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-cover shrink-0"
          referrerPolicy="no-referrer"
        />
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-black text-slate-900 leading-tight truncate">
            Juba Fashion Hub
          </p>
          <p className="hidden sm:block text-[10px] text-slate-500 leading-tight">
            Authentic imports · Delivered in Juba
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href="https://wa.me/211911267703"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] sm:text-xs font-bold transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">WhatsApp</span>
        </a>
        <a
          href="tel:+211911267703"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#18181B] hover:bg-slate-800 text-white text-[11px] sm:text-xs font-bold transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Call</span>
        </a>
      </div>
    </div>
  </header>
);
