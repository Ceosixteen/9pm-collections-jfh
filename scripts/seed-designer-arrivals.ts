// Adds the designer line, Lattafa Afeef and Lattafa Ra'ed Luxe to Firestore.
// Upserts by id. Does not read or change any other product.
//
//   npx tsx scripts/seed-designer-arrivals.ts
//
import '../loadEnv.js';
import { writeFirestoreDocument } from '../api/_lib/firebaseAdmin.js';
import { PERFUMES_DATA as DESIGNER } from '../src/pages/designer/data/perfumesData.js';
import { PERFUMES_DATA as MEN } from '../src/pages/signature-men/data/perfumesData.js';
import { PERFUMES_DATA as WOMEN } from '../src/pages/signature-women/data/perfumesData.js';

const DESIGNER_COLLECTION = {
  id: 'designer',
  routeSlug: 'designer',
  label: 'Designer Fragrances',
  category: 'fragrance',
  isActive: true,
  unitNounSingular: 'bottle',
  unitNounPlural: 'bottles',
  detailsLabel: 'Notes',
  heroCategory: 'DESIGNER FRAGRANCES',
  heroTitleMain: 'Dior, Chanel, Creed',
  heroTitleAccent: 'and the bottles beside them.',
  heroDescription:
    "Sauvage, J'adore, Fahrenheit, Bleu de Chanel, Aventus, Hugo Man and Alezz Oud Hersh Lahab. Sealed imports, delivered free inside Juba.",
  heroCtaLabel: 'Shop designer fragrances',
  catalogTag: 'DESIGNER CATALOGUE',
  catalogTitle: 'Designer fragrances in Juba',
  catalogDescription:
    'Original designer and house bottles. Prices are the selling price, with cash on delivery inside Juba.',
  sortOrder: 20,
};

function toProduct(collectionSlug: string, product: (typeof DESIGNER)[number], sortOrder: number) {
  return {
    ...product,
    collectionSlug,
    sortOrder,
    isActive: true,
    originalPriceUSD: product.priceUSD,
    originalPriceSSP: product.priceSSP,
  };
}

const extras = [
  ...MEN.filter((product) => product.id === 'men-raed-luxe').map((product) => toProduct('signature-men', product, 40)),
  ...WOMEN.filter((product) => product.id === 'sig-afeef').map((product) => toProduct('signature-women', product, 40)),
  ...DESIGNER.map((product, index) => toProduct('designer', product, index)),
];

async function main() {
  await writeFirestoreDocument('collections', DESIGNER_COLLECTION.id, DESIGNER_COLLECTION);
  console.log('collection designer');
  for (const product of extras) {
    await writeFirestoreDocument('products', product.id, product);
    console.log(`${product.id} $${product.priceUSD}`);
  }
  console.log(`upserted ${extras.length} products`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
