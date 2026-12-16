// Upserts the bottles added from the shop list. Safe to re-run.
import '../loadEnv.js';
import { db, doc, setDoc } from '../src/lib/firebase.js';
import { PERFUMES_DATA as KHAMRAH } from '../src/pages/khamrah/data/perfumesData.js';
import { PERFUMES_DATA as MEN } from '../src/pages/signature-men/data/perfumesData.js';
import { PERFUMES_DATA as WOMEN } from '../src/pages/signature-women/data/perfumesData.js';

const SSP_RATE = 8000;
const WANTED = new Set([
  'khamrah-waha',
  'men-afnan-supremacy',
  'men-his-confession',
  'sig-angham',
  'sig-angham-second-song',
  'sig-teriaq-intense',
  'sig-musamam-white-intense',
  'sig-her-confession',
]);

const sources = [
  { slug: 'khamrah', products: KHAMRAH },
  { slug: 'signature-men', products: MEN },
  { slug: 'signature-women', products: WOMEN },
];

async function main() {
  let total = 0;
  for (const { slug, products } of sources) {
    for (const p of products) {
      if (!WANTED.has(p.id)) continue;
      const stored = {
        id: p.id,
        collectionSlug: slug,
        name: p.name ?? '',
        timeTag: p.timeTag ?? '',
        tagline: p.tagline ?? '',
        description: p.description ?? '',
        priceUSD: p.priceUSD ?? 0,
        priceSSP: p.priceSSP ?? (p.priceUSD ?? 0) * SSP_RATE,
        originalPriceUSD: p.originalPriceUSD ?? p.priceUSD ?? 0,
        originalPriceSSP: p.originalPriceSSP ?? (p.originalPriceUSD ?? p.priceUSD ?? 0) * SSP_RATE,
        rating: p.rating ?? 4.8,
        reviewsCount: p.reviewsCount ?? 0,
        image: p.image ?? '',
        stockCount: p.stockCount ?? 8,
        isBestSeller: Boolean(p.isBestSeller),
        badge: p.badge ?? '',
        projection: p.projection ?? '',
        longevity: p.longevity ?? '',
        volume: p.volume ?? '',
        concentration: p.concentration ?? '',
        bestTimeToWear: p.bestTimeToWear ?? '',
        notBestTimeToWear: p.notBestTimeToWear ?? '',
        notesTop: p.notesTop ?? [],
        notesMiddle: p.notesMiddle ?? [],
        notesBase: p.notesBase ?? [],
        fragranceFamily: p.fragranceFamily ?? '',
        sortOrder: 0,
        isActive: true,
        updatedAt: new Date().toISOString(),
      };
      await setDoc(doc(db, 'products', stored.id), stored);
      console.log(`saved ${stored.id} — ${stored.name} — $${stored.priceUSD}`);
      total++;
    }
  }
  if (total !== WANTED.size) {
    throw new Error(`Expected ${WANTED.size} products, saved ${total}`);
  }
  console.log(`saved ${total}`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
