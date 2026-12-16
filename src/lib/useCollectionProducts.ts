import { useEffect, useState } from 'react';
import { optimizeProductImages } from './imageOptimization';

// Loads a storefront's products from the Firestore-backed API so the catalogue
// can be managed from the admin dashboard at runtime.
//
// The hardcoded data is passed in as `fallback` and rendered immediately, so
// the page never flashes empty and still works if the API is unreachable —
// live data simply swaps in once it arrives.
export function useCollectionProducts<T extends { id?: string; image?: string }>(collectionSlug: string, fallback: readonly T[]): T[] {
  const [products, setProducts] = useState<T[]>(() => optimizeProductImages(fallback));

  useEffect(() => {
    let cancelled = false;

    if (!collectionSlug) return undefined;

    fetch(`/api/products?collection=${encodeURIComponent(collectionSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          const localImages = new Map<string, string>();
          for (const item of fallback) {
            const row = item as { id?: string; image?: string };
            if (row.id && row.image && !row.image.includes('placeholder')) {
              localImages.set(row.id, row.image);
            }
          }
          const merged = (data as T[]).map((item) => {
            const row = item as T & { id?: string; image?: string };
            const localImage = row.id ? localImages.get(row.id) : undefined;
            if (localImage && (!row.image || row.image.includes('placeholder'))) {
              return { ...row, image: localImage };
            }
            return item;
          });
          const seen = new Set(
            merged.map((item) => (item as { id?: string }).id).filter((id): id is string => Boolean(id)),
          );
          for (const item of fallback) {
            if (item.id && !seen.has(item.id)) merged.push(item);
          }
          setProducts(optimizeProductImages(merged));
        }
      })
      .catch(() => {
        // Keep the fallback catalogue on any network/API failure.
      });

    return () => {
      cancelled = true;
    };
  }, [collectionSlug]);

  return products;
}
