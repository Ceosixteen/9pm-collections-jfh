import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ShoppingBag, MessageCircle, Star, Truck,
  BadgeDollarSign, ShieldCheck, Clock, ChevronRight,
} from 'lucide-react';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import { RecentOrdersToast } from '../home/components/RecentOrdersToast';
import { ProductRecommendations } from './components/ProductRecommendations';
import { FragranceCommunity } from './components/FragranceCommunity';
import { OfferPanel } from './components/OfferPanel';
import { fetchCatalogue, CatalogueProduct } from '../../lib/productsCache';
import { LOCAL_CATALOGUE, localProductById } from '../../lib/localCatalogue';
import { resolveFragranceInfo } from '../../lib/fragranceInfo';
import {
  COLLECTION_LABELS, COLLECTION_BADGE_COLORS, collectionRoute, addToCartRoute,
} from '../../lib/collectionRoutes';
import { trackPageview } from '../../lib/trackPageview';
import { trackViewContent } from '../../lib/metaPixel';

/** One labelled attribute row, rendered only when the product carries it. */
const Spec: React.FC<{ label: string; value?: string }> = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-slate-100 last:border-0">
      <span className="text-xs text-slate-500 shrink-0">{label}</span>
      <span className="text-xs font-bold text-slate-900 text-right">{value}</span>
    </div>
  );
};

const NoteGroup: React.FC<{ label: string; notes?: string[] }> = ({ label, notes }) => {
  if (!notes || notes.length === 0) return null;
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {notes.map((note) => (
          <span
            key={note}
            className="px-2.5 py-1 rounded-full bg-purple-50 border border-purple-100 text-[11px] font-semibold text-[#7A15C4]"
          >
            {note}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  const [catalogue, setCatalogue] = useState<CatalogueProduct[] | null>(null);

  useEffect(() => {
    trackPageview('product');
  }, []);

  useEffect(() => {
    fetchCatalogue().then(setCatalogue);
  }, []);

  const localProduct = useMemo(() => localProductById(productId), [productId]);

  // Live catalogue prices win. The static copy is what we show while that
  // request is in flight, and for any bottle that exists only in the
  // hand-built collection data.
  const product = useMemo(() => {
    const live = catalogue?.find((p) => p.id === productId);
    return live ?? localProduct;
  }, [catalogue, productId, localProduct]);

  const recommendationCatalogue = catalogue && catalogue.length > 0 ? catalogue : LOCAL_CATALOGUE;

  // Report the product view to Meta once it resolves. Keyed on the id rather
  // than the object so moving between products re-reports, but a re-render of
  // the same product does not.
  useEffect(() => {
    if (!product) return;
    trackViewContent({
      productId: product.id,
      productName: product.name,
      priceUSD: product.priceUSD,
      category: COLLECTION_LABELS[product.collectionSlug] || product.collectionSlug,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  // Scroll to the top whenever the visitor moves between products, otherwise
  // clicking a recommendation leaves them halfway down the previous page.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [productId]);

  if (!product && catalogue === null) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] font-sans">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
            <div className="aspect-square rounded-3xl bg-slate-200" />
            <div className="space-y-3 pt-4">
              <div className="h-4 w-24 rounded-full bg-slate-200" />
              <div className="h-8 w-3/4 rounded-lg bg-slate-200" />
              <div className="h-4 w-full rounded bg-slate-200" />
              <div className="h-4 w-5/6 rounded bg-slate-200" />
              <div className="h-12 w-40 rounded-full bg-slate-200 mt-6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] font-sans flex flex-col">
        <Header />
        <div className="flex-1 max-w-md mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-black text-slate-900 mb-2">Product not found</h1>
          <p className="text-sm text-slate-500 mb-6">
            This item may have sold out or been renamed. Browse our collections to find it.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-sm transition-colors"
          >
            Back to shop
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const label = COLLECTION_LABELS[product.collectionSlug] || product.collectionSlug;
  const badgeColor = COLLECTION_BADGE_COLORS[product.collectionSlug] || 'bg-slate-800 text-white';
  const colRoute = collectionRoute(product.collectionSlug);
  const whatsappHref =
    `https://wa.me/211911267703?text=${encodeURIComponent(
      `Hi Juba Fashion Hub, I'd like to order: ${product.name} `
      + `($${product.priceUSD} / SSP ${(product.priceSSP || product.priceUSD * 8000).toLocaleString()}).`,
    )}`;

  return (
    <div className="min-h-screen bg-[#FAF8FC] font-sans text-slate-800 selection:bg-[#B24BF3] selection:text-white">
      <Header />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-4 flex-wrap">
          <Link to="/" className="hover:text-[#B24BF3] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link to={colRoute} className="hover:text-[#B24BF3] transition-colors">{label}</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-slate-900 font-semibold truncate">{product.name}</span>
        </nav>

        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#B24BF3] mb-5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">

          <div className="relative rounded-3xl bg-white border border-purple-100 shadow-sm p-6 sm:p-10 flex items-center justify-center aspect-square">
            <img
              src={product.image || '/images/juba_fashion_hub_logo.jpg'}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
              referrerPolicy="no-referrer"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#B24BF3] text-white text-[10px] font-black shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <Link
              to={colRoute}
              className={`self-start px-2.5 py-1 rounded-full text-[10px] font-black mb-3 ${badgeColor}`}
            >
              {label}
            </Link>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-2">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="text-sm text-slate-600 mb-3">{product.tagline}</p>
            )}

            {typeof product.rating === 'number' && product.rating > 0 && (
              <div className="flex items-center gap-1.5 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < Math.round(product.rating as number)
                          ? 'w-3.5 h-3.5 fill-amber-400 text-amber-400'
                          : 'w-3.5 h-3.5 text-slate-200'
                      }
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700">{product.rating.toFixed(1)}</span>
              </div>
            )}

            <OfferPanel
              priceUSD={product.priceUSD}
              originalPriceUSD={product.originalPriceUSD}
              priceSSP={product.priceSSP}
              originalPriceSSP={product.originalPriceSSP}
              stockCount={product.stockCount}
            />

            <div className="flex flex-col sm:flex-row gap-2.5 mb-5">
              <Link
                to={addToCartRoute(product.collectionSlug, product.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-sm shadow-lg shadow-purple-200 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { icon: Truck, text: 'Free delivery in Juba' },
                { icon: BadgeDollarSign, text: 'Pay on delivery' },
                { icon: ShieldCheck, text: '100% authentic' },
                { icon: Clock, text: 'Under 120 minutes' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                  <Icon className="w-3.5 h-3.5 text-[#B24BF3] shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {product.description && (
              <div className="mb-5">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                  About this product
                </h2>
                <p className="text-[13px] text-slate-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {!(resolveFragranceInfo(product)?.notesTop?.length) && (product.notesTop?.length || product.notesMiddle?.length || product.notesBase?.length) ? (
              <div className="space-y-3 mb-5">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Fragrance notes
                </h2>
                <NoteGroup label="Top" notes={product.notesTop} />
                <NoteGroup label="Heart" notes={product.notesMiddle} />
                <NoteGroup label="Base" notes={product.notesBase} />
              </div>
            ) : null}

            <div className="rounded-2xl bg-white border border-purple-100 p-4">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-1">
                Details
              </h2>
              <Spec label="Size" value={product.volume} />
              <Spec label="Concentration" value={product.concentration} />
              <Spec label="Fragrance family" value={product.fragranceFamily} />
              <Spec label="Projection" value={product.projection} />
              <Spec label="Longevity" value={product.longevity} />
              <Spec label="Best worn" value={product.bestTimeToWear} />
              <Spec label="Collection" value={label} />
            </div>
          </div>

        </div>
      </div>

      <FragranceCommunity product={product} />

      <ProductRecommendations catalogue={recommendationCatalogue} current={product} />

      <Footer />
      <RecentOrdersToast />
    </div>
  );
}
