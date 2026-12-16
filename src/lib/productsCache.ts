// Shared loader for the product catalogue.
//
// Several independent components need the catalogue on the same screen — the
// homepage alone mounts both the category rows and the collections grid, and
// the landing page mounts two more. Each used to call fetch('/api/products')
// directly, so a single page load fired the same expensive request two or
// more times in parallel.
//
// This module collapses those into one in-flight request that every caller
// awaits, and holds the result for the rest of the session. Components keep
// their own copy of the data, so this only removes duplicate network calls —
// it does not share React state between them.

export interface CatalogueProduct {
  id: string;
  name: string;
  tagline?: string;
  description?: string;
  priceUSD: number;
  originalPriceUSD?: number;
  /** Authoritative SSP prices from Firestore — these are what checkout charges,
   *  so display must use them rather than converting from USD. */
  priceSSP?: number;
  originalPriceSSP?: number;
  image?: string;
  badge?: string;
  collectionSlug: string;
  isBestSeller?: boolean;
  sortOrder?: number;
  rating?: number;
  notesTop?: string[];
  notesMiddle?: string[];
  notesBase?: string[];
  /** Live stock, kept accurate by the order flow — drives the units-left warning. */
  stockCount?: number;
  volume?: string;
  concentration?: string;
  fragranceFamily?: string;
  projection?: string;
  longevity?: string;
  bestTimeToWear?: string;
}

import { LOCAL_CATALOGUE, withLocalPhotos } from './localCatalogue';

let inFlight: Promise<CatalogueProduct[]> | null = null;
let resolved: CatalogueProduct[] | null = null;

/**
 * Fetches the full catalogue, reusing an in-flight or already-completed
 * request. Resolves to an empty array if the request fails, so callers can
 * render their fallback without needing to catch.
 */
export function fetchCatalogue(): Promise<CatalogueProduct[]> {
  if (resolved) return Promise.resolve(resolved);
  if (inFlight) return inFlight;

  inFlight = fetch('/api/products')
    .then((res) => (res.ok ? res.json() : []))
    .then((data) => {
      const live = withLocalPhotos(Array.isArray(data) ? data : []);
      const seen = new Set(live.map((product) => product.id));
      const products = [
        ...live,
        ...LOCAL_CATALOGUE.filter((product) => !seen.has(product.id)),
      ];
      resolved = products;
      return products;
    })
    .catch(() => [] as CatalogueProduct[])
    .finally(() => {
      // Clear the in-flight handle either way. On success `resolved` now
      // serves subsequent callers; on failure the next caller retries rather
      // than being stuck with a rejected promise for the whole session.
      inFlight = null;
    });

  return inFlight;
}
