import { useEffect, useRef, useState, ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Eye, X, Heart, Plus, SlidersHorizontal } from 'lucide-react';
import { CatalogueProduct } from '../lib/productsCache';
import { COLLECTION_LABELS } from '../lib/collectionRoutes';
import { trackPageview } from '../lib/trackPageview';
import { usePageMeta } from '../lib/usePageMeta';
import { Header, categories } from '../pages/home/components/Header';
import { Footer } from '../pages/home/components/Footer';
import { useBag } from './Bag';

export function Favorite({ id }: { id: string }) {
  const { saved, favorite } = useBag();
  const active = saved.includes(id);
  return (
    <button
      aria-label={active ? 'Remove from saved' : 'Save product'}
      aria-pressed={active}
      className="save"
      onClick={() => favorite(id)}
    >
      <Heart size={20} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
export function Grid({ products, children }: { products: CatalogueProduct[]; children?: ReactNode }) {
  const { add } = useBag();
  const [quick, setQuick] = useState<CatalogueProduct | null>(null);
  return (
    <div className="shop-grid">
      {products.map((p) => {
        const sold = (p.stockCount ?? 1) <= 0;
        const url = '/product/' + encodeURIComponent(p.id);
        return (
          <article key={p.id}>
            <div className="tile">
              <Link to={url}>
                <img loading="lazy" src={p.image} alt={p.name} referrerPolicy="no-referrer" />
              </Link>
              <Favorite id={p.id} />
              <button className="peek" aria-label={'Quick view ' + p.name} onClick={() => setQuick(p)}>
                <Eye size={18} />
                <span>Quick view</span>
              </button>
            </div>
            <div className="meta">
              <span>{COLLECTION_LABELS[p.collectionSlug] || p.collectionSlug}</span>
              <small>{p.volume?.split('/')[0]}</small>
            </div>
            <Link className="item-name" to={url}>
              {p.name}
            </Link>
            <div className="prices">
              <strong>${p.priceUSD}</strong> {(p.priceUSD * 8000).toLocaleString('en-US')} SSP
            </div>
            <button className="shop-button soft" disabled={sold} onClick={() => add([p.id])}>
              {sold ? (
                'Sold out'
              ) : (
                <>
                  Add to bag <Plus size={17} />
                </>
              )}
            </button>
          </article>
        );
      })}
      {children}
      {quick && <QuickView item={quick} close={() => setQuick(null)} />}
    </div>
  );
}

function category(slug: string) {
  if (['cerave', 'nivea-face-wash'].includes(slug)) return 'skincare';
  if (/pantene|head-shoulders/i.test(slug)) return 'hair-care';
  if (/nivea|dove|medix/i.test(slug)) return 'body-care';
  return 'perfume';
}
export function Category() {
  const { slug } = useParams();
  return <Results slug={slug || 'all'} />;
}
function Results({ slug }: { slug: string }) {
  const { products, saved, loaded } = useBag();
  const [brand, setBrand] = useState('');
  const [sort, setSort] = useState('');
  const [stock, setStock] = useState(false);
  const [max, setMax] = useState('');
  const [filter, setFilter] = useState(false);
  useEffect(() => {
    setBrand('');
    setStock(false);
    setMax('');
    setSort('');
    setFilter(false);
  }, [slug]);
  const title =
    slug === 'saved' ? 'Saved products' : categories.find((c) => c[0] === slug)?.[1] || 'Shop all';
  usePageMeta(
    title + ' | Juba Fashion Hub',
    'Shop ' + title.toLowerCase() + ' with free delivery across Juba.',
    '/category/' + slug,
  );
  const all = products.filter((p) =>
    slug === 'saved' ? saved.includes(p.id) : slug === 'all' || category(p.collectionSlug) === slug,
  );
  const options = [...new Set<string>(all.map((p) => p.collectionSlug))];
  const items = all.filter(
    (p) =>
      (!brand || p.collectionSlug === brand) &&
      (!stock || (p.stockCount ?? 1) > 0) &&
      (!max || p.priceUSD <= Number(max)),
  );
  if (sort) items.sort((a, b) => (a.priceUSD - b.priceUSD) * (sort === 'low' ? 1 : -1));
  return (
    <div className="store">
      <Header />
      <main className="shop-wrap">
        <div className="crumb">
          <Link to="/">Home</Link> / {title}
        </div>
        <h1>{title}</h1>
        <div className="pills">
          <button aria-pressed={!brand} onClick={() => setBrand('')}>
            All
          </button>
          {options.map((id) => (
            <button key={id} aria-pressed={brand === id} onClick={() => setBrand(id)}>
              {id === 'nine-collection' ? 'Afnan' : COLLECTION_LABELS[id] || id}
            </button>
          ))}
        </div>
        <div className="tools">
          <button aria-expanded={filter} onClick={() => setFilter(!filter)}>
            <SlidersHorizontal size={18} /> Filters {stock || max ? '•' : ''}
          </button>
          <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort by: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        {filter && (
          <div className="tools flex-wrap">
            <label>
              <input type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} /> In stock
            </label>
            <label>
              Max USD{' '}
              <input
                type="number"
                min="0"
                className="border rounded w-20 p-1"
                value={max}
                onChange={(e) => setMax(e.target.value)}
              />
            </label>
            <button
              onClick={() => {
                setStock(false);
                setBrand('');
                setMax('');
              }}
            >
              Reset
            </button>
          </div>
        )}
        <Grid products={items} />
        {!items.length && (
          <p>
            {!loaded
              ? 'Loading products…'
              : slug === 'saved' && !saved.length
                ? 'Tap the heart on any product to save it.'
                : 'No products match these filters.'}
          </p>
        )}
        <Link className="shop-button centered" to="/collections/9pm">
          Explore the 9 Collection <ArrowRight />
        </Link>
      </main>
      <Footer />
    </div>
  );
}

export function Collection({
  id,
  label,
  description,
  photo,
  quiz,
  children,
}: {
  id: string;
  label?: string;
  description?: string;
  photo?: string;
  quiz?: () => void;
  children?: ReactNode;
}) {
  const { products, loaded, currency, setCurrency } = useBag();
  const items = products.filter((p) => p.collectionSlug === id);
  const name = label || COLLECTION_LABELS[id] || id;
  const nine = id === 'nine-collection';
  useEffect(() => trackPageview(id), [id]);
  return (
    <div className="store">
      <Header />
      <main className="shop-wrap">
        <div className="crumb">
          <Link to="/">Home</Link> / <Link to={'/category/' + category(id)}>Shop</Link> / {name}
        </div>
        <section className="campaign collection">
          <div>
            <span className="eyebrow">{nine ? 'Afnan · 100 ml' : 'Juba Fashion Hub'}</span>
            <h1>{name}</h1>
            <p>
              {description ||
                (nine
                  ? 'Fresh 9AM Dive and the rich, spicy 9PM series.'
                  : 'Sealed originals with free delivery across Juba.')}
            </p>
            <a className="shop-button dark" href="#collection">
              Shop collection <ArrowRight size={18} />
            </a>
          </div>
          <img alt="" src={nine ? '/images/9am_dive.jpg' : photo || items[0]?.image} />
        </section>
        <div id="collection" className="section-title">
          <h2>{nine ? 'All fragrances' : 'Shop the range'}</h2>
          {quiz && <button onClick={quiz}>Find my match →</button>}
        </div>
        <Grid products={items}>
          {nine && (
            <aside className="finder">
              <span className="eyebrow">Scent guide</span>
              <h3>Day or night?</h3>
              {['9am-dive', '9pm-normal', '9pm-femme'].map((key, i) => {
                const item = items.find((p) => (i === 2 ? p.name.includes('Pour Femme') : p.id === key));
                return (
                  item && (
                    <Link key={key} to={'/product/' + item.id}>
                      {['Daytime', 'Evening', 'Fruity florals'][i]}
                      <b>{item.name.split(' by ')[0]}</b>
                    </Link>
                  )
                );
              })}
            </aside>
          )}
        </Grid>
        {!items.length && <p>{loaded ? 'This collection is currently empty.' : 'Loading collection…'}</p>}
        {quiz && (
          <button
            className="shop-button soft centered"
            onClick={() => setCurrency(currency === 'USD' ? 'SSP' : 'USD')}
          >
            Bundle currency · {currency}
          </button>
        )}
      </main>
      {children}
      <Footer />
    </div>
  );
}

function QuickView({ item, close }: { item: CatalogueProduct; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { add, lines } = useBag();
  const [qty, setQty] = useState(1);
  const limit = Math.min(10, item.stockCount ?? 10) - (lines.find((l) => l.id === item.id)?.quantity || 0);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className="quick"
      aria-label={item.name}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <button className="save" aria-label="Close quick view" onClick={close}>
          <X />
        </button>
        <img src={item.image} alt={item.name} />
        <div>
          <span className="eyebrow">{COLLECTION_LABELS[item.collectionSlug] || item.collectionSlug}</span>
          <h2>{item.name}</h2>
          <p>
            {item.volume} {item.tagline}
          </p>
          <div className="prices">
            <strong>${item.priceUSD}</strong> {(item.priceUSD * 8000).toLocaleString('en-US')} SSP
          </div>
          {limit > 0 && (
            <label>
              Quantity{' '}
              <select aria-label="Quantity" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                {Array.from({ length: limit }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
          )}
          <button
            className="shop-button"
            disabled={limit <= 0}
            onClick={() => {
              add([item.id], qty);
              close();
            }}
          >
            {limit > 0
              ? 'Add to bag · $' + qty * item.priceUSD
              : item.stockCount === 0
                ? 'Sold out'
                : 'Bag limit reached'}
          </button>
          <Link to={'/product/' + item.id}>Full product details →</Link>
        </div>
      </div>
    </dialog>
  );
}
