import { useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  const { products } = useBag();
  const featured = ['9pm-normal', 'hawas-for-him', 'sig-afeef', 'cerave-foaming-cleanser'].flatMap((id) =>
    products.filter((p) => p.id === id),
  );
  return (
    <div className="store">
      <Header />
      <main className="shop-wrap">
        <section className="campaign">
          <div>
            <span className="eyebrow">The fragrance edit</span>
            <h1>
              Find your <em>signature scent</em>
            </h1>
            <p>Original perfumes, delivered free across Juba.</p>
            <Link className="shop-button dark" to="/category/perfume">
              Shop perfumes <ArrowRight size={19} />
            </Link>
          </div>
          <img src="/images/9pm_pour_femme.jpg" alt="Afnan 9PM Pour Femme" fetchPriority="high" />
        </section>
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
