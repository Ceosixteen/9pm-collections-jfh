import { Link, useParams } from 'react-router-dom';
import { Collection } from '../../shop/Catalogue';
import { useCollectionConfig } from './lib/useCollectionConfig';
import { CollectionDeliverySteps, CollectionReviews } from './components/CollectionInfoSections';
import { useBag } from '../../shop/Bag';

export default function App() {
  const { slug } = useParams();
  const { config, status } = useCollectionConfig(slug);
  const { products, loaded } = useBag();
  if (status === 'loading' || !loaded) return <p className="p-8">Loading collection…</p>;
  if (status === 'missing' || !config) {
    if (products.some((p) => p.collectionSlug === slug)) return <Collection id={slug} />;
    return (
      <Link className="shop-button centered" to="/">
        Collection unavailable · Back to shop
      </Link>
    );
  }
  return (
    <Collection
      id={config.id}
      label={config.label || config.heroTitleMain}
      description={config.heroDescription}
    >
      <CollectionDeliverySteps config={config} />
      <CollectionReviews config={config} />
    </Collection>
  );
}
