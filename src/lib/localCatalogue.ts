// Static catalogue used when a product page is opened before the API responds,
// or when that id is only in the hand-built collection data. Live Firestore
// data still wins once it arrives.

import type { CatalogueProduct } from './productsCache';
import { PERFUMES_DATA as NINE } from '../pages/nine-collection/data/perfumesData';
import { PERFUMES_DATA as HAWAS } from '../pages/hawas/data/perfumesData';
import { PERFUMES_DATA as CERAVE } from '../pages/cerave/data/perfumesData';
import { PERFUMES_DATA as OUDS } from '../pages/badee-al-oud/data/perfumesData';
import { PERFUMES_DATA as MEDIX } from '../pages/medix/data/lotionsData';
import { PERFUMES_DATA as HEAD_SHOULDERS } from '../pages/head-shoulders/data/lotionsData';
import { PERFUMES_DATA as NIVEA_SHOWER } from '../pages/nivea-shower-gel/data/lotionsData';
import { PERFUMES_DATA as KHAMRAH } from '../pages/khamrah/data/perfumesData';
import { PERFUMES_DATA as SIGNATURE_MEN } from '../pages/signature-men/data/perfumesData';
import { PERFUMES_DATA as NIVEA_FACE } from '../pages/nivea-face-wash/data/lotionsData';
import { PERFUMES_DATA as DOVE } from '../pages/dove-soap/data/lotionsData';
import { PERFUMES_DATA as SIGNATURE_WOMEN } from '../pages/signature-women/data/perfumesData';
import { PERFUMES_DATA as DESIGNER } from '../pages/designer/data/perfumesData';

interface LocalRow {
  id: string;
  name: string;
  tagline?: string;
  description?: string;
  priceUSD: number;
  originalPriceUSD?: number;
  priceSSP?: number;
  originalPriceSSP?: number;
  image?: string;
  badge?: string;
  isBestSeller?: boolean;
  rating?: number;
  notesTop?: string[];
  notesMiddle?: string[];
  notesBase?: string[];
  stockCount?: number;
  volume?: string;
  concentration?: string;
  fragranceFamily?: string;
  projection?: string;
  longevity?: string;
  bestTimeToWear?: string;
  sortOrder?: number;
}

function mapRows(collectionSlug: string, rows: readonly LocalRow[]): CatalogueProduct[] {
  return rows.map((row, index) => ({
    id: row.id,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    priceUSD: row.priceUSD,
    originalPriceUSD: row.originalPriceUSD,
    priceSSP: row.priceSSP,
    originalPriceSSP: row.originalPriceSSP,
    image: row.image,
    badge: row.badge,
    collectionSlug,
    isBestSeller: row.isBestSeller,
    sortOrder: row.sortOrder ?? index,
    rating: row.rating,
    notesTop: row.notesTop,
    notesMiddle: row.notesMiddle,
    notesBase: row.notesBase,
    stockCount: row.stockCount,
    volume: row.volume,
    concentration: row.concentration,
    fragranceFamily: row.fragranceFamily,
    projection: row.projection,
    longevity: row.longevity,
    bestTimeToWear: row.bestTimeToWear,
  }));
}

export const LOCAL_CATALOGUE: CatalogueProduct[] = [
  ...mapRows('nine-collection', NINE),
  ...mapRows('hawas', HAWAS),
  ...mapRows('cerave', CERAVE),
  ...mapRows('badee-al-oud', OUDS),
  ...mapRows('medix', MEDIX),
  ...mapRows('head-shoulders', HEAD_SHOULDERS),
  ...mapRows('nivea-shower-gel', NIVEA_SHOWER),
  ...mapRows('khamrah', KHAMRAH),
  ...mapRows('signature-men', SIGNATURE_MEN),
  ...mapRows('nivea-face-wash', NIVEA_FACE),
  ...mapRows('dove-soap', DOVE),
  ...mapRows('signature-women', SIGNATURE_WOMEN),
  ...mapRows('designer', DESIGNER),
];

const BY_ID = new Map(LOCAL_CATALOGUE.map((product) => [product.id, product]));

export function localProductById(id: string | undefined): CatalogueProduct | null {
  if (!id) return null;
  return BY_ID.get(id) ?? null;
}

function isPlaceholderImage(image: string | undefined): boolean {
  return !image || image.includes('placeholder');
}

// The live catalogue still has "photo coming soon" art for bottles whose
// real photo now lives in the hand-built data. Keep the live price and stock,
// and swap in that photo until the stored record is updated.
export function withLocalPhotos<T extends { id: string; image?: string }>(products: T[]): T[] {
  return products.map((product) => {
    const localImage = BY_ID.get(product.id)?.image;
    if (localImage && !isPlaceholderImage(localImage) && isPlaceholderImage(product.image)) {
      return { ...product, image: localImage };
    }
    return product;
  });
}
