import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fetchCatalogue } from '../../../lib/productsCache';

// The deep-browse fallback for visitors who scroll past the routing cards
// without picking one. Cover images come from the live catalogue where
// available so a collection's card always shows a product that is actually
// in stock, falling back to a committed image otherwise.
interface CollectionCard {
  slug: string;
  to: string;
  name: string;
  category: string;
  image: string;
}

const COLLECTIONS: CollectionCard[] = [
  { slug: 'nine-collection', to: '/collections/9pm', name: 'The 9 Collection', category: 'Fragrances', image: '/images/9pm_rebel.jpg' },
  { slug: 'hawas', to: '/collections/hawas', name: 'Rasasi Hawas', category: 'Fragrances', image: '/images/hawas_for_him.jpg' },
  { slug: 'badee-al-oud', to: '/collections/badee-al-oud', name: "Bade'e Al Oud", category: 'Fragrances', image: '/images/oud_black.png' },
  { slug: 'khamrah', to: '/collections/khamrah', name: 'Lattafa Khamrah', category: 'Fragrances', image: '/images/khamrah_placeholder.svg' },
  { slug: 'signature-women', to: '/collections/signature-women', name: 'Signatures for Women', category: 'Fragrances', image: '/images/signature_women_placeholder.svg' },
  { slug: 'signature-men', to: '/collections/signature-men', name: 'Signatures for Men', category: 'Fragrances', image: '/images/signature_men_placeholder.svg' },
  { slug: 'calvin-klein', to: '/collections/calvin-klein', name: 'Calvin Klein', category: 'Fragrances', image: '/images/ck_one.jpg' },
  { slug: 'designer', to: '/collections/designer', name: 'Designer Fragrances', category: 'Fragrances', image: '/images/dior_sauvage_edp.jpg' },
  { slug: 'cerave', to: '/collections/cerave', name: 'CeraVe Skincare', category: 'Skincare', image: '/images/cerave_foaming_cleanser.jpg' },
  { slug: 'medix', to: '/collections/medix', name: 'Medix 5.5 Body Care', category: 'Body Care', image: '/images/medix_placeholder.svg' },
  { slug: 'nivea-lotion', to: '/collections/nivea-lotion', name: 'Nivea Body Lotion', category: 'Body Care', image: '/images/nivea_lotion_aloe_hydration.png' },
  { slug: 'dove-soap', to: '/collections/dove-beauty-bars', name: 'Dove Beauty Bars', category: 'Bath & Body', image: '/images/dove_soap_placeholder.svg' },
  { slug: 'head-shoulders', to: '/collections/head-shoulders', name: 'Head & Shoulders', category: 'Hair Care', image: '/images/head_shoulders_placeholder.svg' },
  { slug: 'pantene', to: '/collections/pantene', name: 'Pantene Pro-V', category: 'Hair Care', image: '/images/pantene_anti_dandruff.jpg' },
  { slug: 'nivea-face-wash', to: '/collections/nivea-face-wash', name: 'Nivea Men Face Wash', category: 'Face Care', image: '/images/nivea_face_wash_placeholder.svg' },
  { slug: 'nivea-shower-gel', to: '/collections/nivea-shower-gel', name: 'Nivea Men Shower Gels', category: "Men's Grooming", image: '/images/nivea_shower_gel_placeholder.svg' },
  { slug: 'nivea-spray', to: '/collections/nivea-spray', name: 'Nivea Deodorant Spray', category: 'Deodorant', image: '/images/nivea_spray_dry_comfort.png' },
];

export const AllCollections: React.FC = () => {
  const [liveImages, setLiveImages] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchCatalogue()
      .then((products) => {
        const images: Record<string, string> = {};
        const ranked = [...products].sort((a, b) => {
          if (Boolean(a.isBestSeller) !== Boolean(b.isBestSeller)) return a.isBestSeller ? -1 : 1;
          return Number(a.sortOrder || 0) - Number(b.sortOrder || 0);
        });
        for (const p of ranked) {
          if (p.collectionSlug && p.image && !p.image.includes('placeholder') && !images[p.collectionSlug]) {
            images[p.collectionSlug] = p.image;
          }
        }
        setLiveImages(images);
      })
      .catch(() => {});
  }, []);

  const collections = useMemo(
    () => COLLECTIONS.map((c) => ({ ...c, image: liveImages[c.slug] || c.image })),
    [liveImages],
  );

  return (
    <section id="all-collections" className="py-12 sm:py-16 bg-[#FAF8FC] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
            Everything we stock
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
            All 16 collections
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {collections.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group rounded-2xl overflow-hidden bg-white border border-purple-100 shadow-sm hover:shadow-lg hover:border-[#B24BF3]/30 transition-all flex flex-col"
            >
              <div className="aspect-square w-full bg-gradient-to-b from-white to-purple-50 flex items-center justify-center p-3">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3 border-t border-slate-50 flex-1 flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-wider text-[#B24BF3] mb-0.5">
                  {c.category}
                </span>
                <h3 className="text-[11px] sm:text-xs font-black text-slate-900 leading-tight line-clamp-2 mb-2">
                  {c.name}
                </h3>
                <span className="mt-auto inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 group-hover:text-[#B24BF3] group-hover:gap-1.5 transition-all">
                  Shop
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
