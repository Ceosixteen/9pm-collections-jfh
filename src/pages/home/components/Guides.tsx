import React from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../../../content/guides.mjs';

export const Guides: React.FC = () => {
  return (
    <section className="bg-white border-y border-purple-100 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#B24BF3]">
              Before you buy
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-slate-900">
              Guides for Juba and East Africa
            </h2>
          </div>
          <Link to="/blog" className="shrink-0 text-sm font-bold text-[#B24BF3] hover:text-[#9f35e3]">
            All guides
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/blog/${guide.slug}`}
              className="rounded-2xl border border-purple-100 bg-[#FAF8FC] p-5 transition-colors hover:border-[#B24BF3]"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{guide.place}</p>
              <h3 className="mt-2 text-base font-black text-slate-900 leading-snug">{guide.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">{guide.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
