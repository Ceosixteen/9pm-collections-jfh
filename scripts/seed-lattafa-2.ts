// Adds two Lattafa fragrances to the existing Signature Fragrances for Men
// collection, where the other 22 Lattafa scents already live:
//
//   - Lattafa Jasoor    $35
//   - Lattafa Musamam   $50
//
// Purely additive — two new product documents, nothing existing is read,
// modified or removed. Safe to re-run (upserts by id).
//
//   npx tsx scripts/seed-lattafa-2.ts
//
import '../loadEnv.js';
import { db, doc, setDoc } from '../src/lib/firebase.js';

const SSP_RATE = 8000;
const COLLECTION = 'signature-men';

// Note on pricing: originalPriceUSD is deliberately set equal to priceUSD.
// Showing a struck-through "was" price the product was never actually sold at
// is misleading, and only the shop owner knows their real reference price.
// Set a higher "original" in the back office and the product page's savings
// badge appears on its own.
function product(
  id: string,
  name: string,
  tagline: string,
  description: string,
  priceUSD: number,
  image: string,
  extra: Record<string, unknown> = {},
  sortOrder = 100,
) {
  return {
    id,
    collectionSlug: COLLECTION,
    name,
    timeTag: '',
    tagline,
    description,
    priceUSD,
    priceSSP: priceUSD * SSP_RATE,
    originalPriceUSD: priceUSD,
    originalPriceSSP: priceUSD * SSP_RATE,
    rating: 4.8,
    reviewsCount: 0,
    image,
    stockCount: 20,
    isBestSeller: false,
    badge: '',
    projection: '',
    longevity: '',
    volume: '100ml',
    concentration: 'Eau de Parfum',
    bestTimeToWear: '',
    notBestTimeToWear: '',
    notesTop: [] as string[],
    notesMiddle: [] as string[],
    notesBase: [] as string[],
    fragranceFamily: '',
    sortOrder,
    isActive: true,
    ...extra,
  };
}

const PRODUCTS = [
  product(
    'lattafa-jasoor',
    'Jasoor by Lattafa',
    'Apple and cardamom over tobacco and leather.',
    'Jasoor opens bright with crisp apple, cardamom and bergamot, then settles into a warm heart of tobacco and lavender over tonka, leather and patchouli. Bold and confident without being heavy — it holds up well in Juba heat and carries into the evening. 100ml Eau de Parfum, 100% original Lattafa import.',
    35,
    '/images/lattafa_jasoor.jpg',
    {
      badge: 'NEW ARRIVAL',
      fragranceFamily: 'Amber Woody',
      projection: 'Strong in the first hours',
      longevity: '7–9 hours',
      bestTimeToWear: 'Evenings, occasions, cooler hours',
      notesTop: ['Apple', 'Cardamom', 'Bergamot'],
      notesMiddle: ['Tobacco', 'Lavender', 'Geranium'],
      notesBase: ['Tonka Bean', 'Leather', 'Vetiver', 'Patchouli'],
    },
    100,
  ),
  product(
    'lattafa-musamam',
    'Musamam by Lattafa',
    'Saffron and mandarin over amberwood and incense.',
    'Musamam opens with juicy Italian mandarin, aromatic lavender and saffron, then dries down through amberwood and Virginia cedar into akigalawood, incense and labdanum. A refined woody aromatic that reads as far more expensive than it is. 100ml Eau de Parfum, 100% original Lattafa import.',
    50,
    '/images/lattafa_musamam.jpg',
    {
      badge: 'NEW ARRIVAL',
      fragranceFamily: 'Woody Aromatic',
      projection: 'Strong — noticed across a room',
      longevity: '8–10 hours',
      bestTimeToWear: 'Evenings, occasions, special events',
      notesTop: ['Saffron', 'Italian Mandarin', 'Lavender'],
      notesMiddle: ['Amberwood', 'Virginia Cedar', 'Geranium'],
      notesBase: ['Akigalawood', 'Incense', 'Labdanum'],
    },
    101,
  ),
];

async function main() {
  console.log(`Adding ${PRODUCTS.length} Lattafa products to "${COLLECTION}"...\n`);
  for (const p of PRODUCTS) {
    await setDoc(doc(db, 'products', p.id), { ...p, updatedAt: new Date().toISOString() });
    console.log(`  ${p.id} — ${p.name} — $${p.priceUSD}`);
  }
  console.log('\nDone.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
