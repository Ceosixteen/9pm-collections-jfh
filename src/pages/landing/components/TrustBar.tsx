import React from 'react';
import { Truck, BadgeDollarSign, ShieldCheck, Timer } from 'lucide-react';

// Placed directly under the hero because the four objections it answers —
// "will it cost me extra?", "do I have to pay a stranger upfront?", "is it
// fake?", "how long will I wait?" — are exactly what a cold visitor from an
// ad is weighing in their first few seconds.
const SIGNALS = [
  { icon: Truck, title: 'Free Delivery', detail: 'Anywhere in Juba town' },
  { icon: BadgeDollarSign, title: 'Pay on Delivery', detail: 'Cash when it arrives' },
  { icon: ShieldCheck, title: '100% Authentic', detail: 'Direct from suppliers' },
  { icon: Timer, title: 'Under 120 Minutes', detail: 'Same-day dispatch' },
];

export const TrustBar: React.FC = () => (
  <section className="bg-white border-y border-purple-100 py-5 sm:py-6">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {SIGNALS.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-center gap-2.5">
            <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center">
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#B24BF3]" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-black text-slate-900 leading-tight">{title}</p>
              <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
