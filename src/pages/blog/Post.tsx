import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import { guideBySlug } from '../../content/guides.mjs';
import { usePageMeta } from '../../lib/usePageMeta';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const guide = guideBySlug(slug);

  usePageMeta(
    guide ? `${guide.title} | Juba Fashion Hub` : 'Guide not found | Juba Fashion Hub',
    guide?.description || 'This guide is not on Juba Fashion Hub.',
    guide ? `/blog/${guide.slug}` : '/blog',
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!guide) {
    return (
      <div className="store journal-post min-h-screen font-sans text-slate-800">
        <Header />
        <main className="max-w-xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-black text-slate-900">Guide not found</h1>
          <Link to="/blog" className="mt-4 inline-block text-sm font-bold text-[#B24BF3]">
            All guides
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="store journal-post min-h-screen font-sans text-slate-800">
      <Header />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <nav className="text-[11px] text-slate-500">
          <Link to="/" className="hover:text-[#B24BF3]">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link to="/blog" className="hover:text-[#B24BF3]">
            Guides
          </Link>
        </nav>
        <p className="mt-4 text-[11px] font-black uppercase tracking-[0.22em] text-[#B24BF3]">
          {guide.place}
        </p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.05]">
          {guide.title}
        </h1>
        <p className="mt-3 text-xs font-semibold text-slate-400">Juba Fashion Hub · {guide.date}</p>
        <p className="mt-5 text-base leading-relaxed text-slate-700">{guide.description}</p>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-xl font-black text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10 rounded-2xl border border-purple-100 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-black text-slate-900">Questions shoppers ask</h2>
          <dl className="mt-4 space-y-4">
            {guide.faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="text-sm font-black text-slate-900">{faq.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">Shop from this guide</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {guide.related.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full border border-purple-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#B24BF3] hover:text-[#B24BF3]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      </article>
      <Footer />
    </div>
  );
}
