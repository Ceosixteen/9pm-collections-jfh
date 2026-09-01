import React from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { useSameDayCountdown } from '../lib/useSameDayCountdown';

interface FinalCTAProps {
  onBackToCategories: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onBackToCategories }) => {
  const { hours, minutes, isBeforeCutoff } = useSameDayCountdown();

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-[#B24BF3] to-[#7A15C4] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">

        <h2 className="text-2xl sm:text-4xl font-black mb-3 leading-tight">
          Still deciding? Just ask us.
        </h2>
        <p className="text-xs sm:text-sm text-purple-100 max-w-lg mx-auto mb-2 leading-relaxed">
          Tell us what you need — a scent for the office, something for dry skin, a shampoo
          that stops flaking — and we&apos;ll recommend the right one. No pressure to buy.
        </p>

        <p className="text-[11px] sm:text-xs font-bold text-white/90 mb-7">
          {isBeforeCutoff
            ? `${hours}h ${minutes}m left to get it delivered today`
            : `Next dispatch window opens in ${hours}h ${minutes}m`}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a
            href="https://wa.me/211911267703?text=Hi%20Juba%20Fashion%20Hub%2C%20I%20need%20help%20choosing%20a%20product."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
          <a
            href="tel:+211911267703"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#7A15C4] font-bold text-sm shadow-lg transition-colors"
          >
            <Phone className="w-4 h-4" />
            +211 911 267 703
          </a>
        </div>

        <button
          onClick={onBackToCategories}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-100 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Back to categories
        </button>

      </div>
    </section>
  );
};
