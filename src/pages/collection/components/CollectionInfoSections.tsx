import React from 'react';
import { Star, BadgeCheck, ShoppingBag, MapPin, Truck } from 'lucide-react';
import { CollectionConfig } from '../lib/useCollectionConfig';

const STEP_ICONS = [ShoppingBag, MapPin, Truck];

// Universal fallbacks for a collection the admin created without filling in
// delivery copy — the flow is identical for every collection we ship, so a
// missing config should still render an accurate section.
const DEFAULT_STEPS = [
  {
    title: '1. Choose your products',
    desc: 'Pick what you want from the catalogue above and add it to your cart. Bundle 2+ items for automatic savings.',
  },
  {
    title: '2. Juba address & readiness',
    desc: 'Give us your phone number and address in Juba. Please only order if you are ready to receive your delivery today.',
  },
  {
    title: '3. Free delivery & pay',
    desc: 'Delivered free across Juba, usually under 120 minutes. Pay cash in USD or SSP when it reaches you.',
  },
];

export const CollectionDeliverySteps: React.FC<{ config: CollectionConfig }> = ({ config }) => {
  const steps =
    config.deliverySteps && config.deliverySteps.length > 0
      ? config.deliverySteps
      : DEFAULT_STEPS;

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8FC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
            Three steps
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900">How delivery works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {steps.slice(0, 3).map((step, i) => {
            const Icon = STEP_ICONS[i] || ShoppingBag;
            return (
              <div
                key={step.title || i}
                className="relative rounded-2xl bg-white border border-purple-100 p-5"
              >
                <span className="absolute top-4 right-5 text-3xl font-black text-purple-100 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#B24BF3] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-black text-slate-900 mb-1.5 pr-8">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const CollectionReviews: React.FC<{ config: CollectionConfig }> = ({ config }) => {
  const reviews = (config.reviews || []).filter((r) => r.quote && r.name);
  if (reviews.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center px-4 sm:px-6 mb-8">
          <span className="inline-flex px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
            Verified customers
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
            What buyers in Juba say
          </h2>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 sm:gap-4 px-4 sm:px-6 pb-2">
            {reviews.map((r, i) => (
              <figure
                key={r.id || i}
                className="shrink-0 w-[17rem] sm:w-80 rounded-2xl bg-[#FAF8FC] border border-purple-100 p-4 sm:p-5 flex flex-col"
              >
                <div className="flex items-center gap-0.5 mb-2.5">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className={
                        starIndex < (r.rating ?? 5)
                          ? 'w-3.5 h-3.5 fill-amber-400 text-amber-400'
                          : 'w-3.5 h-3.5 text-slate-200'
                      }
                    />
                  ))}
                </div>

                <blockquote className="text-xs sm:text-[13px] text-slate-700 leading-relaxed flex-1">
                  {r.quote}
                </blockquote>

                <figcaption className="flex items-center gap-2.5 mt-4 pt-3 border-t border-purple-100">
                  <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[#B24BF3] to-[#8B1BD3] text-white text-[11px] font-black flex items-center justify-center">
                    {initials(r.name as string)}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-[11px] font-black text-slate-900 leading-tight">
                      <span className="truncate">{r.name}</span>
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </p>
                    <p className="text-[10px] text-slate-500 leading-tight truncate">
                      {r.location || 'Juba'}
                      {r.date ? ` · ${r.date}` : ''}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
