import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  MessageCircle,
  Star,
  Truck,
  BadgeDollarSign,
  ShieldCheck,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';

import { ProductRecommendations } from './components/ProductRecommendations';
import { FragranceCommunity } from './components/FragranceCommunity';
import { Favorite } from '../../shop/Catalogue';
import { useBag } from '../../shop/Bag';
import { fetchCatalogue, CatalogueProduct } from '../../lib/productsCache';
import { LOCAL_CATALOGUE, localProductById } from '../../lib/localCatalogue';
import { resolveFragranceInfo } from '../../lib/fragranceInfo';
import { COLLECTION_LABELS, collectionRoute } from '../../lib/collectionRoutes';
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
  const { add, setRecent } = useBag();
  const [quantity, setQuantity] = useState(1);
  useEffect(() => setQuantity(1), [productId]);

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
    setRecent((old) => [product.id, ...old.filter((id) => id !== product.id)].slice(0, 4));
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
        <div className="max-w-[1344px] mx-auto px-4 py-16">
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

  const colRoute = collectionRoute(product.collectionSlug);
  const whatsappHref = `https://wa.me/211911267703?text=${encodeURIComponent(
    `Hi Juba Fashion Hub, I'd like to order: ${product.name} ` +
      `($${product.priceUSD} / SSP ${(product.priceSSP || product.priceUSD * 8000).toLocaleString()}).`,
  )}`;

  return (
    <div className="store detail selection:bg-[#B24BF3] selection:text-white">
      <Header />

      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-4 flex-wrap">
          <Link to="/" className="hover:text-[#B24BF3] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link to={colRoute} className="hover:text-[#B24BF3] transition-colors">
            {label}
          </Link>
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

      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
          <div className="tile self-start">
            <img
              src={product.image || '/images/juba_fashion_hub_logo.jpg'}
              alt={product.name}
              className="mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <Favorite id={product.id} />
          </div>

          <div className="flex flex-col">
            <Link to={colRoute} className="eyebrow mb-3">
              {label}
            </Link>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-2">
              {product.name}
            </h1>

            {product.tagline && <p className="text-sm text-slate-600 mb-3">{product.tagline}</p>}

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

            <p>
              {[
                product.concentration,
                product.concentration?.toLowerCase().includes(product.volume?.toLowerCase())
                  ? ''
                  : product.volume,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <div className="prices my-4">
              <strong>${product.priceUSD}</strong> {(product.priceUSD * 8000).toLocaleString('en-US')} SSP
              {product.originalPriceUSD > product.priceUSD && <del>${product.originalPriceUSD}</del>}
              <span className="ml-auto">{(product.stockCount ?? 1) > 0 ? 'In stock' : 'Sold out'}</span>
            </div>
            <p className="mb-4 text-sm">Save $5 per item when you buy two or more.</p>
            <div className="flex gap-3">
              <select
                className="border border-gray-200 rounded-lg px-4"
                aria-label="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {Array.from({ length: Math.min(10, product.stockCount ?? 10) }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
              <button
                className="shop-button flex-1"
                disabled={!(product.stockCount ?? 1)}
                onClick={() => add([product.id], quantity)}
              >
                <ShoppingBag size={18} /> Add to bag · ${quantity * product.priceUSD}
              </button>
            </div>
            <a
              href={whatsappHref}
              className="shop-button soft my-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { icon: Truck, text: 'Free delivery in Juba' },
                { icon: BadgeDollarSign, text: 'Pay on delivery' },
                { icon: ShieldCheck, text: '100% authentic' },
                { icon: Clock, text: 'Under 120 minutes' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600"
                >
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

            {!resolveFragranceInfo(product)?.notesTop?.length &&
            (product.notesTop?.length || product.notesMiddle?.length || product.notesBase?.length) ? (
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
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-1">Details</h2>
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
    </div>
  );
}
