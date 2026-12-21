import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Campaign } from '../../shop/Campaign';
import { ArrowRight } from 'lucide-react';
import { Header, categories } from './components/Header';
import { CollectionsGrid } from './components/CollectionsGrid';
import { Guides } from './components/Guides';
import { EmailCapture } from './components/EmailCapture';
import { Footer } from './components/Footer';
import { trackPageview } from '../../lib/trackPageview';
import { Grid } from '../../shop/Catalogue';
import { useBag } from '../../shop/Bag';

export default function App() {
  useEffect(() => trackPageview('home'), []);
  const { products, recent, setRecent } = useBag();
  const history = recent.flatMap((id) => products.filter((p) => p.id === id));
  const featured = ['9pm-normal', 'hawas-for-him', 'sig-afeef', 'cerave-foaming-cleanser'].flatMap((id) =>
    products.filter((p) => p.id === id),
  );
  return (
    <div className="store">
      <Header />
      <Campaign />
      <main className="shop-wrap">
        <div className="section-title">
          <h2>Shop by category</h2>
        </div>
        <div className="category-tiles">
          {categories.map(([id, label, image]) => (
            <Link to={'/category/' + id} key={id}>
              <div>
                {label}
                <ArrowRight />
              </div>
              <img src={'/images/' + image} alt="" />
            </Link>
          ))}
        </div>
        <div className="section-title">
          <h2>Featured products</h2>
          <Link to="/category/all">Shop all →</Link>
        </div>
        <Grid products={featured} />
        {history.length > 0 && (
          <>
            <div className="section-title">
              <h2>Recently viewed</h2>
              <button onClick={() => setRecent([])}>Clear history</button>
            </div>
            <Grid products={history} />
          </>
        )}
        <Link className="feature-strip" to="/collections/9pm">
          <div>
            <span className="eyebrow">Afnan</span>
            <h2>The 9 Collection</h2>Explore all five scents →
          </div>
          <img src="/images/9pm_rebel.jpg" alt="" />
        </Link>
      </main>
      <CollectionsGrid />
      <Guides />
      <EmailCapture />
      <Footer />
    </div>
  );
}
