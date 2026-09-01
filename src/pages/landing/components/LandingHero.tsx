import React from 'react';
import { ArrowDown, Clock, Star } from 'lucide-react';
import { useSameDayCountdown } from '../lib/useSameDayCountdown';

interface LandingHeroProps {
  onFindProduct: () => void;
}

const TimeBlock: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="tabular-nums text-lg sm:text-2xl font-black text-white bg-[#18181B] rounded-lg px-2.5 py-1.5 min-w-[2.5rem] sm:min-w-[3rem] text-center">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
      {label}
    </span>
  </div>
);

export const LandingHero: React.FC<LandingHeroProps> = ({ onFindProduct }) => {
  const { hours, minutes, seconds, isBeforeCutoff } = useSameDayCountdown();

  return (
    <section className="relative bg-gradient-to-b from-[#FAF8FC] via-[#F4E6FD] to-[#FAF8FC] pt-8 pb-10 sm:pt-14 sm:pb-14 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#B24BF3]/25 text-[#B24BF3] text-[10px] sm:text-xs font-bold mb-4 shadow-xs">
          <Star className="w-3 h-3 fill-[#B24BF3]" />
          <span>Trusted by 2,000+ customers across Juba</span>
        </div>

        <h1 className="text-[26px] leading-[1.15] sm:text-5xl sm:leading-tight font-black text-slate-900 mb-3">
          Original Perfumes &amp; Skincare,{' '}
          <span className="text-[#B24BF3]">delivered free in Juba today.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
          Imported directly from official suppliers into our own Juba warehouse.
          You pay cash when the rider hands it to you — never before.
        </p>

        {/* Honest same-day dispatch countdown, not a fake scarcity timer. */}
        <div className="inline-flex flex-col items-center gap-2.5 px-4 sm:px-6 py-3.5 rounded-2xl bg-white border border-purple-100 shadow-sm mb-6">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-slate-700">
            <Clock className="w-3.5 h-3.5 text-[#B24BF3]" />
            {isBeforeCutoff
              ? 'Order within this window for delivery TODAY'
              : "Today's riders have finished — next dispatch opens in"}
          </p>
          <div className="flex items-start gap-2 sm:gap-3">
            <TimeBlock value={hours} label="Hours" />
            <span className="text-lg sm:text-2xl font-black text-slate-300 pt-1.5">:</span>
            <TimeBlock value={minutes} label="Mins" />
            <span className="text-lg sm:text-2xl font-black text-slate-300 pt-1.5">:</span>
            <TimeBlock value={seconds} label="Secs" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onFindProduct}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-sm shadow-lg shadow-purple-200 transition-all cursor-pointer"
          >
            Find What I&apos;m Looking For
            <ArrowDown className="w-4 h-4" />
          </button>
          <a
            href="https://wa.me/211911267703?text=Hi%20Juba%20Fashion%20Hub%2C%20I%20saw%20your%20ad%20and%20I%27d%20like%20help%20choosing%20a%20product."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-sm transition-all"
          >
            Ask Us on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
