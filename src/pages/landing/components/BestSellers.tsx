import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { fetchCatalogue } from '../../../lib/productsCache';
import { sspPriceOf, formatSspCompact } from '../../../lib/prices';

// Maps a product's collection back to the storefront route it lives on, so a
// card on this page can deep-link straight into the page that can actually
// sell it. Slugs and routes differ for a few collections, hence the explicit
// table rather than a string template.
const COLLECTION_ROUTES: Record<string, string> = {
  'nine-collection': '/collections/9pm',
  hawas: '/collections/hawas',
  cerave: '/collections/cerave',
  'badee-al-oud': '/collections/badee-al-oud',
  medix: '/collections/medix',
  'head-shoulders': '/collections/head-shoulders',
  'nivea-shower-gel': '/collections/nivea-shower-gel',
  khamrah: '/collections/khamrah',
  'signature-men': '/collections/signature-men',
  'signature-women': '/collections/signature-women',
  'nivea-face-wash': '/collections/nivea-face-wash',
  'dove-soap': '/collections/dove-beauty-bars',
  'nivea-spray': '/collections/nivea-spray',
  'nivea-lotion': '/collections/nivea-lotion',
  pantene: '/collections/pantene',
  'calvin-klein': '/collections/calvin-klein',
  designer: '/collections/designer',
};

interface ApiProduct {
  id: string;
  name: string;
  tagline?: string;
  priceUSD: number;
  originalPriceUSD?: number;
  priceSSP?: number;
  image?: string;
  badge?: string;
  collectionSlug: string;
  isBestSeller?: boolean;
  rating?: number;
}

export const BestSellers: React.FC = () => {
  const [products, setProducts] = useState<ApiProduct[]>([]);

  useEffect(() => {
    fetchCatalogue()
      .then((data) => {
        // Only show items we can actually route to, best sellers first.
        const routable = (data as ApiProduct[]).filter((p) => COLLECTION_ROUTES[p.collectionSlug]);
        const ranked = routable.sort((a, b) => {
          if (Boolean(a.isBestSeller) !== Boolean(b.isBestSeller)) return a.isBestSeller ? -1 : 1;
          return (b.rating || 0) - (a.rating || 0);
        });
        setProducts(ranked.slice(0, 10));
      })
      .catch(() => {});
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-end justify-between gap-4 px-4 sm:px-6 mb-6">
          <div>
            <span className="inline-flex px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-2">
              Moving fast this week
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              What Juba is buying
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 sm:gap-4 px-4 sm:px-6 pb-2">
            {products.map((p) => {
              const hasDiscount = Boolean(p.originalPriceUSD && p.originalPriceUSD > p.priceUSD);

              return (
                <Link
                  key={`${p.collectionSlug}-${p.id}`}
                  to={`/product/${encodeURIComponent(p.id)}`}
                  className="shrink-0 w-40 sm:w-52 group"
                >
                  <div className="h-full rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-[#B24BF3]/30 active:scale-[0.98] transition-all overflow-hidden flex flex-col">
                    <div className="relative bg-slate-50 h-36 sm:h-44 flex items-center justify-center p-3">
                      <img
                        src={p.image || '/images/juba_fashion_hub_logo.jpg'}
                        alt={p.name}
                        className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      {p.badge && (
                        <span className="absolute top-2 left-2 max-w-[85%] text-[8px] sm:text-[9px] font-black px-2 py-0.5 rounded-full bg-[#B24BF3] text-white leading-tight truncate">
                          {p.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-3 flex flex-col flex-1">
                      <h3 className="text-xs font-black text-slate-900 leading-tight line-clamp-2 mb-1">
                        {p.name}
                      </h3>
                      {p.tagline && (
                        <p className="text-[10px] text-slate-500 leading-snug line-clamp-2 mb-2">
                          {p.tagline}
                        </p>
                      )}

                      <div className="mt-auto">
                        {typeof p.rating === 'number' && p.rating > 0 && (
                          <div className="flex items-center gap-1 mb-1.5">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span className="text-[10px] font-bold text-slate-600">{p.rating.toFixed(1)}</span>
                          </div>
                        )}
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="text-sm font-black text-[#B24BF3]">${p.priceUSD}</span>
                          <span className="text-[11px] font-bold text-slate-700">
                            SSP {formatSspCompact(sspPriceOf(p))}
                          </span>
                          {hasDiscount && (
                            <span className="text-[10px] text-slate-400 line-through">
                              ${p.originalPriceUSD}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="px-4 sm:px-6 mt-6">
          <a
            href="#all-collections"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B24BF3] hover:underline"
          >
            See all 16 collections
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
