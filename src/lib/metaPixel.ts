// Meta (Facebook) Pixel.
//
// The pixel id comes from VITE_META_PIXEL_ID at build time. When it is not
// set — local development, or before the id has been added in Vercel — every
// function here is a silent no-op, so the storefront behaves identically and
// never logs errors about a missing pixel.
//
// Purchases are the reason this exists, and they are tracked centrally rather
// than from each checkout: the storefront has twelve separate CartDrawer
// components that each POST to /api/order, and adding a tracking call to all
// twelve would mean every future collection silently missing conversions until
// someone remembered. Instead `startPurchaseTracking` watches that one
// endpoint, so every collection — including ones that don't exist yet — is
// covered without any per-collection wiring.

const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

type FbqFn = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

export const isPixelConfigured = (): boolean => Boolean(PIXEL_ID);

function fbq(...args: unknown[]): void {
  if (!PIXEL_ID || typeof window === 'undefined' || !window.fbq) return;
  try {
    window.fbq(...args);
  } catch {
    // Analytics must never break the storefront.
  }
}

/**
 * Injects the Meta base pixel and fires the first PageView.
 * Safe to call more than once — the script is only added on the first call.
 */
export function initMetaPixel(): void {
  if (!PIXEL_ID || typeof window === 'undefined') return;
  if (window.fbq) return;

  /* eslint-disable */
  // Meta's standard loader snippet, transcribed rather than pasted as a raw
  // <script> tag so it ships through the bundler with the rest of the app.
  const n: FbqFn = function (...args: unknown[]) {
    // @ts-expect-error — the loader assigns callMethod once the SDK arrives.
    n.callMethod ? n.callMethod.apply(n, args) : n.queue!.push(args);
  } as FbqFn;
  n.queue = [];
  n.loaded = true;
  window.fbq = n;
  if (!window._fbq) window._fbq = n;
  /* eslint-enable */

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
}

/** Fires PageView again after a client-side route change. */
export function trackPageView(): void {
  fbq('track', 'PageView');
}

export interface ViewContentPayload {
  productId: string;
  productName: string;
  priceUSD: number;
  category?: string;
}

export function trackViewContent({ productId, productName, priceUSD, category }: ViewContentPayload): void {
  fbq('track', 'ViewContent', {
    content_ids: [productId],
    content_name: productName,
    content_type: 'product',
    content_category: category,
    value: priceUSD,
    currency: 'USD',
  });
}

export interface AddToCartPayload {
  productId: string;
  productName: string;
  priceUSD: number;
  quantity?: number;
}

export function trackAddToCart({ productId, productName, priceUSD, quantity = 1 }: AddToCartPayload): void {
  fbq('track', 'AddToCart', {
    content_ids: [productId],
    content_name: productName,
    content_type: 'product',
    value: priceUSD * quantity,
    currency: 'USD',
  });
}

interface OrderLine {
  productId?: string;
  productName?: string;
  quantity?: number;
  unitPriceUSD?: number;
}

interface PlacedOrder {
  id?: string;
  items?: OrderLine[];
  totalUSD?: number;
}

// Orders already counted, so a retried request or a re-mount cannot report the
// same sale twice. sessionStorage rather than a module variable so a reload on
// the confirmation screen doesn't re-fire either.
const COUNTED_ORDERS_KEY = 'jfh_tracked_purchases';

function alreadyCounted(orderId: string): boolean {
  try {
    const raw = sessionStorage.getItem(COUNTED_ORDERS_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    if (ids.includes(orderId)) return true;
    sessionStorage.setItem(COUNTED_ORDERS_KEY, JSON.stringify([...ids, orderId].slice(-20)));
    return false;
  } catch {
    return false; // Private mode / storage disabled: better to count than to lose the sale.
  }
}

export function trackPurchase(order: PlacedOrder): void {
  const orderId = order?.id;
  const value = Number(order?.totalUSD || 0);
  if (!orderId || value <= 0) return;
  if (alreadyCounted(orderId)) return;

  const items = Array.isArray(order.items) ? order.items : [];

  fbq(
    'track',
    'Purchase',
    {
      value,
      currency: 'USD',
      content_type: 'product',
      content_ids: items.map((i) => i.productId).filter(Boolean),
      contents: items.map((i) => ({
        id: i.productId,
        quantity: Number(i.quantity || 1),
        item_price: Number(i.unitPriceUSD || 0),
      })),
      num_items: items.reduce((sum, i) => sum + Number(i.quantity || 1), 0),
      order_id: orderId,
    },
    // Meta deduplicates on this, which matters if a server-side Conversions
    // API event is added later for the same order.
    { eventID: orderId },
  );
}

let isPurchaseTrackingStarted = false;

/**
 * Reports a Purchase whenever an order is successfully created, by observing
 * the single endpoint every checkout posts to.
 *
 * Wrapping fetch is deliberate. The alternative — a tracking call inside each
 * of the twelve CartDrawer components — has been the source of repeated bugs
 * in this codebase, where a new collection is added and one of the places that
 * needed updating is missed. This covers all of them, and anything added later,
 * from one place. The wrapper always returns the original response untouched
 * and swallows its own errors, so checkout is unaffected if tracking fails.
 */
export function startPurchaseTracking(): void {
  if (!PIXEL_ID || typeof window === 'undefined' || isPurchaseTrackingStarted) return;
  isPurchaseTrackingStarted = true;

  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const response = await originalFetch(input, init);

    try {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();

      if (method === 'POST' && url.includes('/api/order') && response.ok) {
        // Read from a clone so the caller still gets an unconsumed body.
        response
          .clone()
          .json()
          .then((data) => {
            if (data?.success && data?.order) trackPurchase(data.order);
          })
          .catch(() => {});
      }
    } catch {
      // Never let tracking interfere with the request itself.
    }

    return response;
  };
}
