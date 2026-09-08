// Adds the Calvin Klein collection to Firestore:
//   - CK One 100ml       $50
//   - CK One 200ml       $80
//   - CK Eternity 100ml  $65
//
// Purely additive — writes three new product documents and one new collection
// config. Nothing existing is read, modified or removed, so it is safe to run
// against production, and safe to re-run (upserts by id).
//
//   npx tsx scripts/seed-ck-collection.ts
//
import '../loadEnv.js';
import { db, doc, setDoc } from '../src/lib/firebase.js';

const SSP_RATE = 8000;

const DELIVERY_STEP_2 = {
  title: '2. Juba Address & Readiness',
  desc: 'Provide your phone number & address in Juba. Please only order if you are ready to receive your delivery TODAY!',
};
const DELIVERY_STEP_3 = {
  title: '3. Free 120-Min Delivery & Pay',
  desc: 'Delivered FREE across Juba in under 120 minutes! Pay cash (USD/SSP) on delivery, or bank transfer (50% advance deposit for SSP transfers).',
};

const CK_COLLECTION = {
  id: 'calvin-klein',
  routeSlug: 'calvin-klein',
  label: 'Calvin Klein',
  category: 'fragrance',
  unitNounSingular: 'bottle',
  unitNounPlural: 'bottles',
  detailsLabel: 'Notes',
  navCategoryLabel: 'Calvin Klein',
  heroCategory: 'CALVIN KLEIN COLLECTION',
  heroTitleMain: 'Calvin Klein,',
  heroTitleAccent: 'the originals that never date.',
  heroDescription:
    'The designer classics — CK One, the fragrance everyone shares, and Eternity, the timeless signature. 100% original imported Calvin Klein, delivered free across Juba.',
  heroCtaLabel: 'Shop Calvin Klein',
  heroFinderCtaLabel: 'Find My CK',
  catalogTag: 'DESIGNER CLASSICS CATALOG',
  catalogTitle: 'Calvin Klein in Juba',
  catalogDescription:
    'Authentic Calvin Klein fragrances — clean, fresh and long-lasting in Juba heat. Guaranteed 100% original import, cash on delivery.',
  catalogAllLabel: 'All Calvin Klein',
  bundleTitle: 'Calvin Klein Bundle Deals',
  bundleMaxSavingsUSD: 10,
  bundleUnitLabel: 'BOTTLES',
  deliverySteps: [
    {
      title: '1. Select Your Calvin Klein',
      desc: 'Choose CK One (100ml or 200ml) or Eternity for Men. Bundle 2+ bottles for automatic savings.',
    },
    DELIVERY_STEP_2,
    DELIVERY_STEP_3,
  ],
  quizTitle: 'Find Your Calvin Klein',
  quizSubtitle: 'CK FINDER QUIZ',
  quizDescription: 'Answer 2 quick questions to find the right Calvin Klein for you.',
  quizQ1: {
    text: 'When will you wear it most in Juba?',
    options: [
      { value: 'day', emoji: '☀️', label: 'Daytime, Work & Everyday', description: 'Fresh, clean and easy to wear in the heat.' },
      { value: 'evening', emoji: '🌙', label: 'Evenings & Occasions', description: 'Warmer, more refined and longer lasting.' },
      { value: 'share', emoji: '💫', label: 'Something We Can Share', description: 'A unisex scent for him and her.' },
    ],
  },
  quizQ2: {
    text: 'How much do you want?',
    options: [
      { value: 'standard', emoji: '', label: 'Standard 100ml Bottle', description: 'The classic size — perfect to start with.' },
      { value: 'value', emoji: '', label: 'Large 200ml Value Bottle', description: 'Twice the size, better value per ml.' },
    ],
  },
  quizResultMap: {
    day: 'ck-one-100ml',
    share: 'ck-one-100ml',
    evening: 'ck-eternity-100ml',
    value: 'ck-one-200ml',
    standard: 'ck-one-100ml',
  },
  quizDefaultProductId: 'ck-one-100ml',
  isActive: true,
  sortOrder: 7,
  reviews: [
    {
      id: 'ck-rev-1',
      name: 'Peter N.',
      location: 'Thongpiny, Juba',
      rating: 5,
      quote: 'CK One is the one scent nobody complains about. Light enough for the office in this heat, and my wife wears it too. Delivered the same afternoon.',
      favoriteProduct: 'CK One 100ml',
      date: '4 days ago',
    },
    {
      id: 'ck-rev-2',
      name: 'Ayen D.',
      location: 'Hai Malakal, Juba',
      rating: 5,
      quote: 'Bought the 200ml because it works out cheaper per ml and we share it at home. Original bottle, sealed, exactly as described.',
      favoriteProduct: 'CK One 200ml',
      date: '1 week ago',
    },
    {
      id: 'ck-rev-3',
      name: 'Michael T.',
      location: 'Gudele, Juba',
      rating: 5,
      quote: 'Eternity smells expensive without being heavy. I wear it to church and to meetings and I always get asked what it is.',
      favoriteProduct: 'CK Eternity for Men 100ml',
      date: '2 weeks ago',
    },
  ],
  bundles: [
    {
      id: 'ck-bundle-duo',
      name: 'The CK Duo (CK One 100ml + Eternity)',
      badge: 'SAVE $10',
      description: 'Fresh for the day, refined for the evening. Includes 1x CK One 100ml + 1x Eternity for Men 100ml.',
      productIds: ['ck-one-100ml', 'ck-eternity-100ml'],
      priceUSD: 105,
      originalPriceUSD: 115,
      savingsUSD: 10,
      isPopular: true,
    },
    {
      id: 'ck-bundle-value',
      name: 'Share & Save (CK One 200ml + Eternity)',
      badge: 'BEST VALUE — SAVE $10',
      description: 'The big shareable bottle plus a signature evening scent. Includes 1x CK One 200ml + 1x Eternity for Men 100ml.',
      productIds: ['ck-one-200ml', 'ck-eternity-100ml'],
      priceUSD: 135,
      originalPriceUSD: 145,
      savingsUSD: 10,
      isPopular: false,
    },
  ],
};

function product(
  id: string,
  name: string,
  tagline: string,
  description: string,
  priceUSD: number,
  image: string,
  volume: string,
  extra: Record<string, unknown> = {},
  sortOrder = 0,
) {
  return {
    id,
    collectionSlug: 'calvin-klein',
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
    volume,
    concentration: '',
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

const CK_PRODUCTS = [
  product(
    'ck-one-100ml',
    'CK One by Calvin Klein (100ml)',
    'The original shared scent — clean, fresh, unisex.',
    'CK One is the fragrance that started it all — a bright, clean unisex scent built around green tea, citrus and soft musk. Light enough for Juba heat and easy for anyone to wear, which is why it has stayed a best seller since 1994. 100ml Eau de Toilette, 100% original import.',
    50,
    '/images/ck_one.jpg',
    '100ml',
    {
      badge: 'ALL-TIME CLASSIC',
      isBestSeller: true,
      concentration: 'Eau de Toilette',
      fragranceFamily: 'Citrus Aromatic',
      projection: 'Moderate — a clean scent bubble',
      longevity: '4–6 hours',
      bestTimeToWear: 'Daytime, work, everyday wear',
      notesTop: ['Green Tea', 'Bergamot', 'Lemon', 'Pineapple'],
      notesMiddle: ['Jasmine', 'Violet', 'Nutmeg', 'Rose'],
      notesBase: ['Musk', 'Amber', 'Cedarwood', 'Sandalwood'],
    },
    0,
  ),
  product(
    'ck-one-200ml',
    'CK One by Calvin Klein (200ml)',
    'Twice the size, better value per ml.',
    'The same iconic CK One in the large 200ml bottle — the size to buy when the whole household wears it. Green tea, citrus and soft musk in a clean unisex scent. Better value per ml than the 100ml. 100% original import.',
    80,
    '/images/ck_one.jpg',
    '200ml',
    {
      badge: 'BEST VALUE SIZE',
      concentration: 'Eau de Toilette',
      fragranceFamily: 'Citrus Aromatic',
      projection: 'Moderate — a clean scent bubble',
      longevity: '4–6 hours',
      bestTimeToWear: 'Daytime, work, everyday wear',
      notesTop: ['Green Tea', 'Bergamot', 'Lemon', 'Pineapple'],
      notesMiddle: ['Jasmine', 'Violet', 'Nutmeg', 'Rose'],
      notesBase: ['Musk', 'Amber', 'Cedarwood', 'Sandalwood'],
    },
    1,
  ),
  product(
    'ck-eternity-100ml',
    'CK Eternity for Men by Calvin Klein (100ml)',
    'The timeless signature — fresh, refined, long-lasting.',
    'Eternity for Men is the refined Calvin Klein classic: crisp lavender and citrus over a warm sandalwood and amber base. Smart enough for meetings and occasions, and noticeably longer lasting than CK One. 100ml Eau de Toilette, 100% original import.',
    65,
    '/images/ck_eternity.jpg',
    '100ml',
    {
      badge: 'TIMELESS SIGNATURE',
      isBestSeller: true,
      concentration: 'Eau de Toilette',
      fragranceFamily: 'Aromatic Fougère',
      projection: 'Strong in the first hours',
      longevity: '6–8 hours',
      bestTimeToWear: 'Evenings, meetings, occasions',
      notesTop: ['Lavender', 'Mandarin', 'Bergamot', 'Lemon'],
      notesMiddle: ['Jasmine', 'Lily of the Valley', 'Coriander', 'Geranium'],
      notesBase: ['Sandalwood', 'Amber', 'Musk', 'Vetiver'],
    },
    2,
  ),
];

async function main() {
  console.log('Seeding Calvin Klein collection...\n');

  await setDoc(doc(db, 'collections', CK_COLLECTION.id), {
    ...CK_COLLECTION,
    updatedAt: new Date().toISOString(),
  });
  console.log(`  collection: ${CK_COLLECTION.id} (${CK_COLLECTION.label})`);

  for (const p of CK_PRODUCTS) {
    await setDoc(doc(db, 'products', p.id), { ...p, updatedAt: new Date().toISOString() });
    console.log(`  product:    ${p.id} — $${p.priceUSD} — ${p.volume}`);
  }

  console.log(`\nDone. 1 collection, ${CK_PRODUCTS.length} products.`);
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
