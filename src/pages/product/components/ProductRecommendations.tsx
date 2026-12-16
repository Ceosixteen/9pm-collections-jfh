import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CatalogueProduct } from '../../../lib/productsCache';
import { COLLECTION_LABELS, collectionRoute } from '../../../lib/collectionRoutes';
import { sspPriceOf, formatSspCompact } from '../../../lib/prices';

interface ProductRecommendationsProps {
  catalogue: CatalogueProduct[];
  current: CatalogueProduct;
}

const Row: React.FC<{
  title: string;
  subtitle: string;
  products: CatalogueProduct[];
  viewAllHref?: string;
}> = ({ title, subtitle, products, viewAllHref }) => {
  if (products.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#B24BF3] hover:underline"
          >
            View all
            <ArrowRight className="w-3 h-3" />
          </Link>
        )}
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-4 sm:px-6 pb-2">
          {products.map((p) => {
            const hasDiscount = Boolean(p.originalPriceUSD && p.originalPriceUSD > p.priceUSD);
            return (
              <Link
                key={p.id}
                to={`/product/${encodeURIComponent(p.id)}`}
                className="shrink-0 w-36 sm:w-48 group"
              >
                <div className="h-full rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-[#B24BF3]/30 active:scale-[0.98] transition-all overflow-hidden flex flex-col">
                  <div className="bg-slate-50 h-32 sm:h-40 flex items-center justify-center p-3">
                    <img
                      src={p.image || '/images/juba_fashion_hub_logo.jpg'}
                      alt={p.name}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <h3 className="text-[11px] font-black text-slate-900 leading-tight line-clamp-2 mb-1.5">
                      {p.name}
                    </h3>
                    <div className="mt-auto flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-sm font-black text-[#B24BF3]">${p.priceUSD}</span>
                      <span className="text-[11px] font-bold text-slate-700">
                        SSP {formatSspCompact(sspPriceOf(p))}
                      </span>
                      {hasDiscount && (
                        <span className="text-[10px] text-slate-400 line-through">${p.originalPriceUSD}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({ catalogue, current }) => {
  // Two distinct intents get two distinct rows. Someone on a product page is
  // usually either comparing it against its siblings, or has already decided
  // and is worth showing what else we carry — so we offer the rest of this
  // collection first, then a spread of best sellers from elsewhere.
  const { sameCollection, elsewhere } = useMemo(() => {
    const others = catalogue.filter((p) => p.id !== current.id);

    const siblings = others
      .filter((p) => p.collectionSlug === current.collectionSlug)
      .sort((a, b) => Number(a.sortOrder ?? 999) - Number(b.sortOrder ?? 999))
      .slice(0, 10);

    // One item per collection so the row spans the catalogue rather than
    // showing ten variants of the same shampoo.
    const seen = new Set<string>([current.collectionSlug]);
    const spread: CatalogueProduct[] = [];
    for (const p of others.sort((a, b) => {
      if (Boolean(a.isBestSeller) !== Boolean(b.isBestSeller)) return a.isBestSeller ? -1 : 1;
      return (b.rating ?? 0) - (a.rating ?? 0);
    })) {
      if (seen.has(p.collectionSlug)) continue;
      seen.add(p.collectionSlug);
      spread.push(p);
      if (spread.length >= 10) break;
    }

    return { sameCollection: siblings, elsewhere: spread };
  }, [catalogue, current]);

  if (sameCollection.length === 0 && elsewhere.length === 0) return null;

  const label = COLLECTION_LABELS[current.collectionSlug] || current.collectionSlug;

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-purple-100 space-y-10 sm:space-y-12">
      <div className="max-w-5xl mx-auto">
        <Row
          title={`More from ${label}`}
          subtitle="Same collection — bundle 2 or more for automatic savings"
          products={sameCollection}
          viewAllHref={collectionRoute(current.collectionSlug)}
        />
      </div>
      <div className="max-w-5xl mx-auto">
        <Row
          title="You might also like"
          subtitle="Popular picks from our other collections"
          products={elsewhere}
        />
      </div>
    </section>
  );
};
