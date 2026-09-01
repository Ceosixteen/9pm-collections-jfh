import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Sparkles, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';

import { CollectionHero } from './components/CollectionHero';
import { CollectionProductsGrid } from './components/CollectionProductsGrid';
import { CollectionDeliverySteps, CollectionReviews } from './components/CollectionInfoSections';
import { useCollectionConfig } from './lib/useCollectionConfig';

// The cart, product modal, sticky bar and social-proof toast are already fully
// prop-driven on the hand-built storefronts, so the generic page reuses them
// rather than growing a second copy of the checkout flow.
import { CartDrawer } from '../head-shoulders/components/CartDrawer';
import { ProductDetailModal } from '../head-shoulders/components/ProductDetailModal';
import { StickyBuyBar } from '../head-shoulders/components/StickyBuyBar';
import { RecentOrdersToast } from '../home/components/RecentOrdersToast';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import { MarqueeBanner } from '../home/components/MarqueeBanner';

import { CartItem, Currency, Order, PerfumeProduct } from '../head-shoulders/types';
import { useCollectionProducts } from '../../lib/useCollectionProducts';
import { trackPageview } from '../../lib/trackPageview';

const NO_FALLBACK: readonly PerfumeProduct[] = [];

// Generic storefront for any collection that has a Firestore config but no
// hand-built page of its own — every collection added from the admin back
// office lands here. All copy comes from the config, so a new collection is
// live the moment it is saved, with no code change and no deploy.
export default function App() {
  const { slug } = useParams<{ slug: string }>();
  const { config, status } = useCollectionConfig(slug);

  // Products are keyed by the config's document id, which is the value stored
  // on each product's `collectionSlug` — not the URL slug, which may differ.
  const productSlug = config?.id ?? '';
  const products = useCollectionProducts<PerfumeProduct>(productSlug, NO_FALLBACK);

  const [currency, setCurrency] = useState<Currency>('USD');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PerfumeProduct | null>(null);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (slug) trackPageview(`collection:${slug}`);
  }, [slug]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const handleAddToCart = useCallback(
    (product: PerfumeProduct) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          );
        }
        return [
          ...prev,
          {
            product,
            quantity: 1,
            unitPriceUSD: product.priceUSD,
            unitPriceSSP: product.priceSSP || product.priceUSD * 8000,
          },
        ];
      });
      showToast(`Added ${product.name} to cart!`);
      setIsCartOpen(true);
    },
    [showToast],
  );

  // Deep links from the landing page and homepage carry ?addProduct=<id> so a
  // product card can drop straight into the cart. Waits for the live catalogue
  // to arrive, and the ref guard keeps it to a single add.
  const hasAutoAdded = useRef(false);
  useEffect(() => {
    if (hasAutoAdded.current || products.length === 0) return;
    const productId = new URLSearchParams(window.location.search).get('addProduct');
    if (!productId) return;
    const match = products.find((p) => p.id === productId);
    if (!match) return;
    hasAutoAdded.current = true;
    handleAddToCart(match);
    window.history.replaceState({}, '', window.location.pathname);
  }, [products, handleAddToCart]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== productId) return item;
          const nextQuantity = item.quantity + delta;
          return nextQuantity > 0 ? { ...item, quantity: nextQuantity } : null;
        })
        .filter(Boolean) as CartItem[],
    );
  };

  const scrollToCatalogue = () =>
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#FAF8FC] flex items-center justify-center">
        <Loader2 className="w-7 h-7 text-[#B24BF3] animate-spin" />
      </div>
    );
  }

  if (status === 'missing' || !config) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] font-sans text-slate-800">
        <Header />
        <div className="max-w-md mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-black text-slate-900 mb-2">Collection not found</h1>
          <p className="text-sm text-slate-500 mb-6">
            This collection may have been renamed or is no longer available.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all collections
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8FC] font-sans text-slate-800 selection:bg-[#B24BF3] selection:text-white">
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 p-4 rounded-2xl bg-[#18181B] text-white font-bold text-xs shadow-2xl border border-gray-700 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#B24BF3] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Header />

      <CollectionHero
        config={config}
        productCount={products.length}
        onShopNow={scrollToCatalogue}
      />

      <MarqueeBanner />

      <CollectionProductsGrid
        products={products}
        config={config}
        currency={currency}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      <CollectionDeliverySteps config={config} />
      <CollectionReviews config={config} />

      <Footer />

      <StickyBuyBar
        cartCount={cartCount}
        currency={currency}
        onOpenCart={() => setIsCartOpen(true)}
        onQuickAddBestSeller={() => {
          const best = products.find((p) => p.isBestSeller) || products[0];
          if (best) handleAddToCart(best);
        }}
      />

      <RecentOrdersToast />

      <ProductDetailModal
        perfume={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={(productId) =>
          setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
        }
        onClearCart={() => setCartItems([])}
        onOrderSuccess={(order) => setPlacedOrder(order)}
      />

      {placedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Order Confirmed!</h3>
            <p className="text-xs text-slate-600">
              Thank you, <strong>{placedOrder.customerName}</strong>! Your order{' '}
              <strong>#{placedOrder.id}</strong> has been received and queued for same-day
              delivery dispatch in Juba.
            </p>
            <button
              onClick={() => setPlacedOrder(null)}
              className="w-full py-3 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-xs cursor-pointer"
            >
              Continue Browsing Juba Fashion Hub
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
