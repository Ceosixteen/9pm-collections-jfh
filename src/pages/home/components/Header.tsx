import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Heart, Search, ShoppingBag, UserRound, MessageCircle } from 'lucide-react';
import { SearchModal } from '../../../components/SearchModal';
import { useBag } from '../../../shop/Bag';

export const categories = [
  ['perfume', 'Perfume', 'lattafa_afeef.jpg'],
  ['skincare', 'Skincare', 'cerave_foaming_cleanser.jpg'],
  ['body-care', 'Body care', 'nivea_lotion_aloe_hydration.png'],
  ['hair-care', 'Hair care', 'pantene_anti_dandruff.jpg'],
];
export function Header() {
  const [search, setSearch] = useState(false);
  const [open, setOpen] = useState(false);
  const { lines } = useBag();
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  return (
    <header className="shop-head">
      <div className="promise">
        Free delivery across Juba in under 2 hours <span> · Pay on delivery in USD or SSP</span>
      </div>
      <div className="shop-wrap mast">
        <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <Link to="/" className="mark">
          <img alt="Juba Fashion Hub" src="/images/juba_fashion_hub_logo.jpg" />
        </Link>
        <button aria-label="Search" className="shop-search" onClick={() => setSearch(true)}>
          <Search />
          <span>Search perfumes, skincare, brands…</span>
        </button>
        <Link className="desktop-action" to="/account">
          <UserRound /> Account
        </Link>
        <Link className="desktop-action" aria-label="Saved items" to="/category/saved">
          <Heart />
        </Link>
        <Link to="/checkout" aria-label={'Bag, ' + count + ' items'} className="bag-link">
          <ShoppingBag />
          <span>Bag</span>
          {count > 0 && <b>{count}</b>}
        </Link>
      </div>
      <nav className={'shop-wrap shop-nav ' + (open ? 'expanded' : '')} onClick={() => setOpen(false)}>
        <NavLink to="/category/all">Shop all</NavLink>
        {categories.map(([slug, name]) => (
          <NavLink key={slug} to={'/category/' + slug}>
            {name}
          </NavLink>
        ))}
        <NavLink to="/collections/designer">Designer</NavLink>
        <NavLink to="/#collections">Collections</NavLink>
        <NavLink to="/blog">Journal</NavLink>
        <Link className="menu-toggle" to="/account">
          Account
        </Link>
        <Link className="menu-toggle" to="/category/saved">
          Saved items
        </Link>
        <a href="https://wa.me/211911267703">
          <MessageCircle size={19} /> WhatsApp us
        </a>
      </nav>
      {search && <SearchModal onClose={() => setSearch(false)} />}
    </header>
  );
}
