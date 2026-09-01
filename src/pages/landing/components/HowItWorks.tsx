import React from 'react';
import { MousePointerClick, MapPin, Bike } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: MousePointerClick,
    title: 'Pick your product',
    body: 'Choose a collection above, add what you want to the cart, and bundle 2+ items for automatic savings.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Send your address',
    body: 'Give us your phone number and where you are in Juba. Only order if you can receive it today.',
  },
  {
    num: '03',
    icon: Bike,
    title: 'Pay the rider',
    body: 'Our rider reaches you free, usually within 120 minutes. Check the item, then pay cash in USD or SSP.',
  },
];

export const HowItWorks: React.FC = () => (
  <section className="py-12 sm:py-16 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">

      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
          Three steps
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
          How delivery works
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {STEPS.map(({ num, icon: Icon, title, body }) => (
          <div key={num} className="relative rounded-2xl bg-[#FAF8FC] border border-purple-100 p-5">
            <span className="absolute top-4 right-5 text-3xl font-black text-purple-100 select-none">
              {num}
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#B24BF3] flex items-center justify-center mb-3">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-black text-slate-900 mb-1.5">{title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

    </div>
  </section>
);
