import { useEffect, useState } from 'react';

// Shape of the Firestore CollectionConfig documents the admin back office
// writes. Everything is optional because a collection created from the admin
// panel may only have a handful of fields filled in — the generic storefront
// falls back to sensible copy for anything missing rather than rendering
// empty headings.
export interface CollectionReview {
  id?: string;
  name?: string;
  location?: string;
  rating?: number;
  quote?: string;
  favoriteProduct?: string;
  favoritePerfume?: string;
  date?: string;
}

export interface CollectionDeliveryStep {
  title?: string;
  desc?: string;
}

export interface CollectionConfig {
  id: string;
  label?: string;
  routeSlug?: string;
  category?: string;
  heroCategory?: string;
  heroTitleMain?: string;
  heroTitleAccent?: string;
  heroDescription?: string;
  heroCtaLabel?: string;
  catalogTag?: string;
  catalogTitle?: string;
  catalogDescription?: string;
  detailsLabel?: string;
  unitNounSingular?: string;
  unitNounPlural?: string;
  reviews?: CollectionReview[];
  deliverySteps?: CollectionDeliveryStep[];
  isActive?: boolean;
}

export type ConfigStatus = 'loading' | 'found' | 'missing';

// Collections that ship in the storefront even before a Firestore config exists.
const LOCAL_COLLECTION_CONFIGS: Record<string, CollectionConfig> = {
  designer: {
    id: 'designer',
    routeSlug: 'designer',
    label: 'Designer Fragrances',
    isActive: true,
    heroCategory: 'DESIGNER FRAGRANCES',
    heroTitleMain: 'Dior, Chanel, Creed',
    heroTitleAccent: 'and the bottles beside them.',
    heroDescription:
      'Sauvage, J\'adore, Fahrenheit, Bleu de Chanel, Aventus, Hugo Man and Alezz Oud Hersh Lahab. Sealed imports, delivered free inside Juba.',
    heroCtaLabel: 'Shop designer fragrances',
    catalogTag: 'DESIGNER CATALOGUE',
    catalogTitle: 'Designer fragrances in Juba',
    catalogDescription:
      'Original designer and house bottles. Prices are the selling price, with cash on delivery inside Juba.',
  },
};

// Resolves a URL slug to its config. The admin stores an optional `routeSlug`
// that can differ from the document id (for example `9pm` -> `nine-collection`),
// so both are checked before giving up.
export function useCollectionConfig(slug: string | undefined): {
  config: CollectionConfig | null;
  status: ConfigStatus;
} {
  const [config, setConfig] = useState<CollectionConfig | null>(null);
  const [status, setStatus] = useState<ConfigStatus>('loading');

  useEffect(() => {
    if (!slug) {
      setStatus('missing');
      return;
    }

    let cancelled = false;
    const local = LOCAL_COLLECTION_CONFIGS[slug];
    if (local) {
      setConfig(local);
      setStatus('found');
    } else {
      setStatus('loading');
    }

    fetch('/api/collections')
      .then((res) => (res.ok ? res.json() : []))
      .then((collections: CollectionConfig[]) => {
        if (cancelled) return;
        if (!Array.isArray(collections)) {
          setStatus('missing');
          return;
        }

        const match = collections.find(
          (c) => c.routeSlug === slug || c.id === slug,
        );

        if (match && match.isActive !== false) {
          setConfig(match);
          setStatus('found');
        } else if (local) {
          setConfig(local);
          setStatus('found');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (local) {
          setConfig(local);
          setStatus('found');
        } else {
          setStatus('missing');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { config, status };
}
