// Maps a product's Firestore `collectionSlug` to the storefront route that
// sells it. Several slugs don't match their URL (the 9 Collection lives at
// /collections/9pm, Dove at /collections/dove-beauty-bars), so this can't be
// a string template — and the mapping was being copy-pasted into every
// component that needed it.

export const COLLECTION_ROUTES: Record<string, string> = {
  'nine-collection': '/collections/9pm',
  hawas: '/collections/hawas',
  cerave: '/collections/cerave',
  'badee-al-oud': '/collections/badee-al-oud',
  medix: '/collections/medix',
  'head-shoulders': '/collections/head-shoulders',
  'nivea-shower-gel': '/collections/nivea-shower-gel',
  khamrah: '/collections/khamrah',
  'signature-men': '/collections/signature-men',
  'signature-women': '/collections/signature-women',
  'nivea-face-wash': '/collections/nivea-face-wash',
  'dove-soap': '/collections/dove-beauty-bars',
  'nivea-spray': '/collections/nivea-spray',
  'nivea-lotion': '/collections/nivea-lotion',
  pantene: '/collections/pantene',
  'calvin-klein': '/collections/calvin-klein',
  designer: '/collections/designer',
};

export const COLLECTION_LABELS: Record<string, string> = {
  'nine-collection': 'The 9 Collection',
  hawas: 'Rasasi Hawas',
  'club-de-nuit': 'Armaf Club de Nuit',
  cerave: 'CeraVe Skincare',
  'badee-al-oud': "Bade'e Al Oud",
  medix: 'Medix 5.5 Body Care',
  'head-shoulders': 'Head & Shoulders',
  'nivea-shower-gel': 'Nivea Men Shower Gels',
  khamrah: 'Lattafa Khamrah',
  'signature-men': "Men's Signature Fragrances",
  'signature-women': "Women's Signature Fragrances",
  'nivea-face-wash': 'Nivea Men Face Wash',
  'dove-soap': 'Dove Beauty Bars',
  'nivea-spray': 'Nivea Deodorant',
  'nivea-lotion': 'Nivea Body Lotion',
  pantene: 'Pantene Pro-V',
  'calvin-klein': 'Calvin Klein',
  designer: 'Designer Fragrances',
};

export const COLLECTION_BADGE_COLORS: Record<string, string> = {
  'nine-collection': 'bg-[#18181B] text-white',
  hawas: 'bg-blue-900 text-white',
  cerave: 'bg-teal-700 text-white',
  'badee-al-oud': 'bg-amber-900 text-white',
  medix: 'bg-purple-800 text-white',
  'head-shoulders': 'bg-blue-700 text-white',
  'nivea-shower-gel': 'bg-blue-900 text-white',
  khamrah: 'bg-amber-800 text-white',
  'signature-men': 'bg-slate-900 text-white',
  'signature-women': 'bg-rose-700 text-white',
  'nivea-face-wash': 'bg-blue-800 text-white',
  'dove-soap': 'bg-sky-700 text-white',
  'nivea-spray': 'bg-[#003087] text-white',
  'nivea-lotion': 'bg-[#003087] text-white',
  pantene: 'bg-[#1a1a2e] text-white',
  'calvin-klein': 'bg-[#18181B] text-white',
  designer: 'bg-[#18181B] text-white',
};

/** Route that sells this product, falling back to the homepage. */
export function collectionRoute(slug: string): string {
  return COLLECTION_ROUTES[slug] || '/';
}

/** Route that adds this product to the cart on arrival. */
export function addToCartRoute(collectionSlug: string, productId: string): string {
  return `${collectionRoute(collectionSlug)}?addProduct=${encodeURIComponent(productId)}`;
}
