import React from 'react';
import { Star, Plus } from 'lucide-react';
import { PerfumeProduct, Currency } from '../../head-shoulders/types';
import { CollectionConfig } from '../lib/useCollectionConfig';

interface CollectionProductsGridProps {
  products: PerfumeProduct[];
  config: CollectionConfig;
  currency: Currency;
  onAddToCart: (product: PerfumeProduct) => void;
  onSelectProduct: (product: PerfumeProduct) => void;
}

function formatPrice(product: PerfumeProduct, currency: Currency): string {
  if (currency === 'SSP') {
    const ssp = product.priceSSP || product.priceUSD * 8000;
    return `SSP ${ssp.toLocaleString()}`;
  }
  return `$${product.priceUSD}`;
}

export const CollectionProductsGrid: React.FC<CollectionProductsGridProps> = ({
  products,
  config,
  currency,
  onAddToCart,
  onSelectProduct,
}) => (
  <section id="collection" className="py-12 sm:py-16 bg-white scroll-mt-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <div className="text-center mb-8 sm:mb-10">
        <span className="inline-flex px-3 py-1 rounded-full bg-purple-100 text-[#B24BF3] text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
          {config.catalogTag || 'The Catalogue'}
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-2">
          {config.catalogTitle || config.label || 'Shop the collection'}
        </h2>
        {config.catalogDescription && (
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
            {config.catalogDescription}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {products.map((product) => {
          const hasDiscount =
            Boolean(product.originalPriceUSD) && product.originalPriceUSD > product.priceUSD;

          return (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#B24BF3]/30 transition-all overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative bg-slate-50 h-40 sm:h-52 flex items-center justify-center p-3">
                <img
                  src={product.image || '/images/juba_fashion_hub_logo.jpg'}
                  alt={product.name}
                  className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                {product.badge && (
                  <span className="absolute top-2 left-2 max-w-[85%] text-[8px] sm:text-[9px] font-black px-2 py-0.5 rounded-full bg-[#B24BF3] text-white leading-tight truncate">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="p-3 sm:p-4 flex flex-col flex-1">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-tight line-clamp-2 mb-1">
                  {product.name}
                </h3>

                {product.tagline && (
                  <p className="text-[10px] sm:text-xs text-slate-500 leading-snug line-clamp-2 mb-2">
                    {product.tagline}
                  </p>
                )}

                {product.rating > 0 && (
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-bold text-slate-600">
                      {product.rating.toFixed(1)}
                    </span>
                    {product.volume && (
                      <span className="text-[10px] text-slate-400 truncate">· {product.volume}</span>
                    )}
                  </div>
                )}

                <div className="mt-auto">
                  <div className="flex items-baseline gap-1.5 mb-2.5">
                    <span className="text-sm sm:text-base font-black text-[#B24BF3]">
                      {formatPrice(product, currency)}
                    </span>
                    {hasDiscount && currency === 'USD' && (
                      <span className="text-[10px] text-slate-400 line-through">
                        ${product.originalPriceUSD}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#18181B] hover:bg-[#B24BF3] text-white font-bold text-[11px] sm:text-xs transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  </section>
);
