import React from 'react';
import { ArrowRight, Truck, ShieldCheck, BadgeDollarSign } from 'lucide-react';
import { CollectionConfig } from '../lib/useCollectionConfig';

interface CollectionHeroProps {
  config: CollectionConfig;
  productCount: number;
  onShopNow: () => void;
}

export const CollectionHero: React.FC<CollectionHeroProps> = ({
  config,
  productCount,
  onShopNow,
}) => {
  const label = config.label || 'Collection';
  const titleMain = config.heroTitleMain || label;
  const titleAccent = config.heroTitleAccent || 'delivered free in Juba.';

  return (
    <section className="relative bg-gradient-to-b from-[#FAF8FC] via-[#F4E6FD] to-[#FAF8FC] pt-9 pb-11 sm:pt-14 sm:pb-14 border-b border-purple-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">

        <span className="inline-flex px-3 py-1 rounded-full bg-white border border-[#B24BF3]/25 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4 shadow-xs">
          {config.heroCategory || label}
        </span>

        <h1 className="text-[26px] leading-[1.15] sm:text-5xl sm:leading-tight font-black text-slate-900 mb-3">
          {titleMain} <span className="text-[#B24BF3]">{titleAccent}</span>
        </h1>

        {config.heroDescription && (
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
            {config.heroDescription}
          </p>
        )}

        <button
          onClick={onShopNow}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-sm shadow-lg shadow-purple-200 transition-all cursor-pointer"
        >
          {config.heroCtaLabel || `Shop ${label}`}
          {productCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-white/25 text-[11px]">
              {productCount}
            </span>
          )}
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center flex-wrap gap-x-5 gap-y-2 mt-7 text-xs font-semibold text-slate-500">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#B24BF3]" />
            Free Delivery
          </span>
          <span className="text-slate-300 hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <BadgeDollarSign className="w-3.5 h-3.5 text-[#B24BF3]" />
            Pay on Delivery
          </span>
          <span className="text-slate-300 hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B24BF3]" />
            100% Authentic
          </span>
        </div>

      </div>
    </section>
  );
};
