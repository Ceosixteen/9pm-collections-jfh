import React from 'react';
import { Warehouse, PackageCheck, HandCoins, Headset } from 'lucide-react';

// Answers the single biggest objection in this market: "is this real, or am I
// about to be scammed?" Each point is a concrete, checkable fact rather than a
// slogan — a claim a customer can verify on delivery is worth more than any
// number of trust badges.
const REASONS = [
  {
    icon: Warehouse,
    title: 'We own our Juba warehouse',
    body: 'We are not a dropshipper. Stock sits in our own warehouse here in Juba, which is how we can dispatch the same day.',
  },
  {
    icon: PackageCheck,
    title: 'Imported direct from suppliers',
    body: 'Every bottle and tube comes from the official supplier — sealed, batch-coded and exactly what the label says.',
  },
  {
    icon: HandCoins,
    title: 'You pay only when it arrives',
    body: 'Cash on delivery in USD or SSP. Inspect the item in your hands first. No deposit, no risk, no upfront transfer.',
  },
  {
    icon: Headset,
    title: 'A real person on WhatsApp',
    body: 'Message us before or after you order. Our team answers from 9:00 AM to 4:30 PM, Monday through Sunday.',
  },
];

export const WhyTrustUs: React.FC = () => (
  <section className="py-12 sm:py-16 bg-[#18181B] text-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">

      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex px-3 py-1 rounded-full bg-white/10 text-purple-200 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
          Why people order twice
        </span>
        <h2 className="text-2xl sm:text-4xl font-black mb-2">
          Ordering online in Juba should feel safe
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          So we built the whole thing around you never having to trust us first.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {REASONS.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/[0.07] transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B24BF3]/20 border border-[#B24BF3]/30 flex items-center justify-center mb-3">
              <Icon className="w-5 h-5 text-[#B24BF3]" />
            </div>
            <h3 className="text-sm font-black mb-1.5">{title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

    </div>
  </section>
);
