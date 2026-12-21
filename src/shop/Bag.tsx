import { trackAddToCart } from '../lib/metaPixel';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchCatalogue } from '../lib/productsCache';
import { LOCAL_CATALOGUE } from '../lib/localCatalogue';

type Line = { id: string; quantity: number; bundleName?: string };
function stored<T>(key: string): T[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function useStore() {
  const [lines, setLines] = useState(() =>
    stored<Line>('jfh.bag').filter((l) => l?.id && Number.isInteger(l.quantity) && l.quantity > 0),
  );
  const [saved, setSaved] = useState(() => stored<string>('jfh.saved'));
  const [recent, setRecent] = useState(() => stored<string>('jfh.recent').slice(0, 4));
  const [products, setProducts] = useState(LOCAL_CATALOGUE);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'SSP'>('USD');
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    fetchCatalogue().then((data) => {
      if (data.length) setProducts(data);
      setLoaded(true);
    });
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem('jfh.bag', JSON.stringify(lines));
      localStorage.setItem('jfh.recent', JSON.stringify(recent));
      localStorage.setItem('jfh.saved', JSON.stringify(saved));
    } catch {
      /* Storage may be disabled in private browsing. */
    }
  }, [lines, saved, recent]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3200);
    return () => clearTimeout(timer);
  }, [notice]);
  function add(ids: string[], quantity = 1, bundleName?: string) {
    const next = lines.map((line) => ({ ...line }));
    for (const id of ids) {
      const item = products.find((p) => p.id === id);
      const line = next.find((l) => l.id === id);
      if (!item || (line?.quantity || 0) + quantity > Math.min(item.stockCount ?? 10, 10)) {
        setNotice('Check availability and quantity in your bag.');
        return;
      }
      if (line) line.quantity += quantity;
      else next.push({ id, quantity, bundleName });
    }
    if (next.length > 25) {
      setNotice('Your bag can hold 25 different products.');
      return;
    }
    setLines(next);
    setNotice('Added to bag');
    for (const id of ids) {
      const item = products.find((p) => p.id === id)!;
      trackAddToCart({ productId: id, productName: item.name, priceUSD: item.priceUSD, quantity });
    }
  }
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [pathname, hash]);
  useEffect(() => {
    const id = new URLSearchParams(search).get('addProduct');
    if (id && loaded) {
      add([id]);
      navigate('/checkout', { replace: true });
    }
  }, [pathname, search, hash, loaded]);
  function favorite(id: string) {
    setSaved((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  }
  return {
    lines,
    recent,
    setRecent,
    setLines,
    products,
    loaded,
    add,
    saved,
    favorite,
    notice,
    setNotice,
    currency,
    setCurrency,
  };
}
const Store = createContext<ReturnType<typeof useStore> | null>(null);
export const useBag = () => useContext(Store)!;
export function BagProvider({ children }: { children: ReactNode }) {
  const bag = useStore();
  const navigate = useNavigate();
  return (
    <Store.Provider value={bag}>
      {children}
      {bag.notice && (
        <button
          role="status"
          className="bag-notice"
          onClick={() => {
            bag.setNotice('');
            navigate('/checkout');
          }}
        >
          {bag.notice} · View bag →
        </button>
      )}
    </Store.Provider>
  );
}
