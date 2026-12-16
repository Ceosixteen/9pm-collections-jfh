import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Droplets, Wind, User } from 'lucide-react';

// The page's core job. Ad traffic arrives with one of a few very different
// intents, and a perfume buyer and a skincare buyer need completely different
// pages. Rather than making everyone scroll one long catalogue, this segment
// lets visitors self-select and jumps them straight into the right collection.
//
// Each card names the specific collections underneath it, so someone who
// already knows the brand they want can skip a step instead of browsing.
interface NeedCard {
  icon: React.ElementType;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
  iconBg: string;
  primaryTo: string;
  primaryLabel: string;
  shortcuts: Array<{ label: string; to: string }>;
}

const NEEDS: NeedCard[] = [
  {
    icon: Sparkles,
    eyebrow: 'Most popular',
    title: 'Perfumes & Fragrances',
    description:
      'Long-lasting designer scents built for Juba heat — Afnan, Rasasi, Lattafa and more, for both women and men.',
    accent: 'from-[#B24BF3] to-[#8B1BD3]',
    iconBg: 'bg-purple-100 text-[#B24BF3]',
    primaryTo: '/collections/9pm',
    primaryLabel: 'Shop Perfumes',
    shortcuts: [
      { label: 'The 9 Collection', to: '/collections/9pm' },
      { label: 'Rasasi Hawas', to: '/collections/hawas' },
      { label: "Bade'e Al Oud", to: '/collections/badee-al-oud' },
      { label: 'Calvin Klein', to: '/collections/calvin-klein' },
      { label: 'Designer', to: '/collections/designer' },
      { label: 'For Women', to: '/collections/signature-women' },
      { label: 'For Men', to: '/collections/signature-men' },
    ],
  },
  {
    icon: Droplets,
    eyebrow: 'Dermatologist trusted',
    title: 'Skincare & Body Care',
    description:
      'Cleansers, serums, moisturisers and treatment lotions for daily care — CeraVe, Medix, Nivea and Dove.',
    accent: 'from-teal-500 to-teal-700',
    iconBg: 'bg-teal-100 text-teal-700',
    primaryTo: '/collections/cerave',
    primaryLabel: 'Shop Skincare',
    shortcuts: [
      { label: 'CeraVe', to: '/collections/cerave' },
      { label: 'Medix 5.5', to: '/collections/medix' },
      { label: 'Nivea Body Lotion', to: '/collections/nivea-lotion' },
      { label: 'Dove Beauty Bars', to: '/collections/dove-beauty-bars' },
    ],
  },
  {
    icon: Wind,
    eyebrow: 'Anti-dandruff',
    title: 'Hair & Scalp Care',
    description:
      'Shampoos that actually clear flakes and leave hair softer — Head & Shoulders and Pantene Pro-V.',
    accent: 'from-blue-500 to-blue-700',
    iconBg: 'bg-blue-100 text-blue-700',
    primaryTo: '/collections/head-shoulders',
    primaryLabel: 'Shop Hair Care',
    shortcuts: [
      { label: 'Head & Shoulders', to: '/collections/head-shoulders' },
      { label: 'Pantene Pro-V', to: '/collections/pantene' },
    ],
  },
  {
    icon: User,
    eyebrow: 'Built for men',
    title: "Men's Grooming",
    description:
      'Face washes, shower gels and deodorant sprays for oil control, freshness and all-day confidence.',
    accent: 'from-slate-700 to-slate-900',
    iconBg: 'bg-slate-100 text-slate-800',
    primaryTo: '/collections/nivea-face-wash',
    primaryLabel: 'Shop Grooming',
    shortcuts: [
      { label: 'Nivea Face Wash', to: '/collections/nivea-face-wash' },
      { label: 'Shower Gels', to: '/collections/nivea-shower-gel' },
      { label: 'Deodorant Sprays', to: '/collections/nivea-spray' },
    ],
  },
];

export const ShopByNeed: React.FC = () => (
  <section id="shop-by-need" className="py-12 sm:py-16 bg-[#FAF8FC] scroll-mt-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
          Start Here
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-2">
          What are you looking for?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Pick a category and we&apos;ll take you straight to it — no endless scrolling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {NEEDS.map(({ icon: Icon, eyebrow, title, description, accent, iconBg, primaryTo, primaryLabel, shortcuts }) => (
          <div
            key={title}
            className="group relative rounded-2xl sm:rounded-3xl bg-white border border-purple-100 shadow-sm hover:shadow-lg hover:border-[#B24BF3]/30 transition-all overflow-hidden flex flex-col"
          >
            <div className={`h-1 w-full bg-gradient-to-r ${accent}`} />

            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex items-start gap-3 mb-3">
                <div className={`shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center ${iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 pt-0.5">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                    {eyebrow}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                    {title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                {description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {shortcuts.map((s) => (
                  <Link
                    key={s.to}
                    to={s.to}
                    className="px-2.5 py-1 rounded-full bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-[#B24BF3]/40 text-[10px] sm:text-[11px] font-bold text-slate-600 hover:text-[#B24BF3] transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>

              <Link
                to={primaryTo}
                className="mt-auto inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#18181B] hover:bg-[#B24BF3] text-white font-bold text-xs sm:text-sm transition-colors"
              >
                {primaryLabel}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>
);
