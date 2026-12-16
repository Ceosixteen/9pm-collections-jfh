import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import { GUIDES } from '../../content/guides.mjs';
import { usePageMeta } from '../../lib/usePageMeta';

const TITLE = 'Guides to authentic perfume in Juba and East Africa | Juba Fashion Hub';
const DESCRIPTION =
  'Practical guides from a Juba perfume shop: how to buy a real bottle in South Sudan, what original means across East Africa, and which scents hold up in the heat.';

export default function BlogIndex() {
  usePageMeta(TITLE, DESCRIPTION, '/blog');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8FC] font-sans text-slate-800">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#B24BF3]">
          Juba · South Sudan · East Africa
        </p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.05]">
          Guides to buying real perfume
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
          Written from the Juba Fashion Hub warehouse. Delivery is free inside Juba and you pay when the rider arrives. These pages do not claim we ship to the rest of East Africa.
        </p>

        <div className="mt-8 space-y-4">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/blog/${guide.slug}`}
              className="block rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-colors hover:border-[#B24BF3]"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {guide.place} · {guide.date}
              </p>
              <h2 className="mt-1 text-lg font-black text-slate-900">{guide.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
