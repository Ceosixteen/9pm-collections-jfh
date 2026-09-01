import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// These are the questions our team answers on WhatsApp before most first
// orders. Answering them on the page shortens the path from ad click to
// order, and a visitor who finds their own objection already addressed
// trusts the rest of the page more.
const FAQS = [
  {
    q: 'Are these products original?',
    a: 'Yes. We import directly from official suppliers into our own warehouse in Juba — no middlemen. Every item arrives sealed with its batch code intact, and you can inspect it in your hands before paying a single pound.',
  },
  {
    q: 'Do I have to pay before delivery?',
    a: 'No. Cash on delivery is our default across Juba. You pay the rider in USD or SSP once the item is in your hands. Bank transfer and m-GURUSH are available if you prefer, but nothing is ever required upfront.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Most orders placed before 4:30 PM reach you the same day, usually within 120 minutes. Orders placed after that go out with the next morning\'s riders.',
  },
  {
    q: 'How much is delivery?',
    a: 'Free, anywhere within Juba town — on every collection, with no minimum order.',
  },
  {
    q: 'What if the product is wrong or damaged?',
    a: 'Check it while the rider is still with you. If anything is wrong, hand it straight back and you pay nothing. If you spot a problem later, message us on WhatsApp and we will make it right.',
  },
  {
    q: 'Can I order more than one item?',
    a: 'Yes, and you should — most collections have bundle pricing that takes around $5 off each item when you buy two or more. The discount applies automatically in the cart.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-8">
          <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
            Before you order
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
            Questions we get asked
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'bg-[#FAF8FC] border-[#B24BF3]/30' : 'bg-white border-slate-200'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 text-left px-4 sm:px-5 py-4 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-black text-slate-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#B24BF3] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 sm:px-5 pb-4 -mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
