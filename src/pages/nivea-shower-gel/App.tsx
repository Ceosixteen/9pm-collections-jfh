import { useState } from 'react';
import { Collection } from '../../shop/Catalogue';
import { useBag } from '../../shop/Bag';
import { BundlesSection } from './components/BundlesSection';
import { FragranceQuizModal } from './components/FragranceQuizModal';
import { DeliverySteps } from './components/DeliverySteps';
import { ReviewsSection } from './components/ReviewsSection';
import { AIAgentWidget } from './components/AIAgentWidget';
import { PERFUMES_DATA, RECOMMENDED_BUNDLES, REVIEWS_DATA } from './data/lotionsData';
import { useCollectionProducts } from '../../lib/useCollectionProducts';
import type { PerfumeProduct } from './types';

export default function App() {
  const { currency, add } = useBag();
  const [quiz, setQuiz] = useState(false);
  const perfumes = useCollectionProducts<PerfumeProduct>('nivea-shower-gel', PERFUMES_DATA);
  const addProduct = (product: PerfumeProduct) => add([product.id]);
  return (
    <Collection id="nivea-shower-gel" quiz={() => setQuiz(true)}>
      <BundlesSection
        bundles={RECOMMENDED_BUNDLES}
        perfumes={perfumes}
        currency={currency}
        onAddBundleToCart={(bundle) => add(bundle.productIds, 1, bundle.name)}
      />
      <DeliverySteps />
      <ReviewsSection reviews={REVIEWS_DATA} />
      <AIAgentWidget currency={currency} perfumes={perfumes} onAddToCart={addProduct} />
      {quiz && (
        <FragranceQuizModal
          perfumes={perfumes}
          currency={currency}
          onClose={() => setQuiz(false)}
          onAddToCart={addProduct}
        />
      )}
    </Collection>
  );
}
