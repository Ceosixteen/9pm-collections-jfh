import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Banknote, ShieldCheck, Truck } from 'lucide-react';

const SHORTCUTS = [
  { to: '/collections/signature-men', label: "Men's perfume" },
  { to: '/collections/signature-women', label: "Women's perfume" },
  { to: '/collections/9pm', label: 'The 9 Collection' },
  { to: '/collections/hawas', label: 'Rasasi Hawas' },
  { to: '/collections/khamrah', label: 'Khamrah' },
  { to: '/collections/designer', label: 'Designer' },
  { to: '/collections/cerave', label: 'CeraVe' },
];

const PROMISES = [
  {
    icon: Truck,
    title: 'Free, under 2 hours',
    detail: 'Same-day across Munuki, Tongping, Gudele, Hai Cinema and the rest of Juba.',
  },
  {
    icon: Banknote,
    title: 'Pay when it arrives',
    detail: 'Cash in USD or SSP at the door. No advance payment for a Juba address.',
  },
  {
    icon: ShieldCheck,
    title: 'Sealed originals',
    detail: 'Lattafa, Rasasi, Afnan, CeraVe and Nivea, imported into our own warehouse.',
  },
];

export const Hero: React.FC = () => {
  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden border-b border-purple-100 bg-[#FAF8FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-3">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#B24BF3] sm:text-xs">
              Same-day in Juba
            </p>
            <h1 className="mt-3 text-[2rem] font-black leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              Original perfume and skincare, delivered in under 2 hours.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Shop the collections, or send the bottle you want on WhatsApp. The rider brings it free, and you pay when it arrives.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={scrollToCollections}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B24BF3] px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#9f35e3]"
              >
                Browse collections
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/211911267703?text=Hi%20Juba%20Fashion%20Hub%2C%20I%27d%20like%20to%20order."
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-[#B24BF3] hover:text-[#B24BF3]"
              >
                WhatsApp an order
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {SHORTCUTS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-full border border-purple-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#B24BF3] hover:text-[#B24BF3]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid content-center gap-3 lg:col-span-2">
            {PROMISES.map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6E9FC] text-[#B24BF3]">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-black text-slate-900">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
