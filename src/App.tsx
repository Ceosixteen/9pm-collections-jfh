import { Routes, Route } from 'react-router-dom';
import HomeApp from './pages/home/App';
import NineCollectionApp from './pages/nine-collection/App';
import HawasApp from './pages/hawas/App';
import CeraveApp from './pages/cerave/App';
import BadeeAlOudApp from './pages/badee-al-oud/App';
import MedixApp from './pages/medix/App';
import HeadShouldersApp from './pages/head-shoulders/App';
import NiveaShowerGelApp from './pages/nivea-shower-gel/App';
import KhamrahApp from './pages/khamrah/App';
import SignatureMenApp from './pages/signature-men/App';
import NiveaFaceWashApp from './pages/nivea-face-wash/App';
import DoveSoapApp from './pages/dove-soap/App';
import SignatureWomenApp from './pages/signature-women/App';
import AdminApp from './pages/admin/App';
import AccountApp from './pages/account/App';
import LandingApp from './pages/landing/App';
import CollectionApp from './pages/collection/App';
import ProductApp from './pages/product/App';
import BlogIndex from './pages/blog/App';
import BlogPost from './pages/blog/Post';
import { ImageRecovery } from './components/ImageRecovery';
import { MetaPixel } from './components/MetaPixel';

import { BagProvider } from './shop/Bag';
import { Category } from './shop/Catalogue';
import { Checkout } from './shop/Checkout';
import './shop/shop.css';
import './shop/motion.css';

export default function App() {
  // The admin back office is served from its own subdomain
  // (admin.jubafashionhub.link) rather than a path, so it's routed by
  // hostname here instead of react-router — same build/deployment, just a
  // different entry point once the JS boots.
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const isAdminHost = hostname.startsWith('admin.');

  // Local-dev escape hatch: there's no admin.* hostname when running on
  // localhost, so ?admin=1 opens the same back office. Restricted to local
  // hostnames so production routing is completely unchanged.
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1';
  const wantsAdminPreview =
    isLocalHost &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('admin') === '1';

  if (isAdminHost || wantsAdminPreview) {
    return <AdminApp />;
  }

  return (
    <>
      <ImageRecovery />
      {/* Storefront only — deliberately after the admin early-return above. */}
      <MetaPixel />
      <BagProvider>
        <Routes>
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/" element={<HomeApp />} />
          <Route path="/collections/9pm" element={<NineCollectionApp />} />
          <Route path="/collections/hawas" element={<HawasApp />} />
          <Route path="/collections/cerave" element={<CeraveApp />} />
          <Route path="/collections/badee-al-oud" element={<BadeeAlOudApp />} />
          <Route path="/collections/medix" element={<MedixApp />} />
          <Route path="/collections/head-shoulders" element={<HeadShouldersApp />} />
          <Route path="/collections/nivea-shower-gel" element={<NiveaShowerGelApp />} />
          <Route path="/collections/khamrah" element={<KhamrahApp />} />
          <Route path="/collections/signature-men" element={<SignatureMenApp />} />
          <Route path="/collections/nivea-face-wash" element={<NiveaFaceWashApp />} />
          <Route path="/collections/dove-beauty-bars" element={<DoveSoapApp />} />
          <Route path="/collections/signature-women" element={<SignatureWomenApp />} />
          <Route path="/account" element={<AccountApp />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          {/* Dedicated page per product: full details plus recommendations,
            replacing the per-collection detail modal for deep links and SEO. */}
          <Route path="/product/:productId" element={<ProductApp />} />

          {/* Paid-traffic entry point for ad campaigns. */}
          <Route path="/start" element={<LandingApp />} />

          {/* Collections added from the admin back office have no hand-built
            page of their own, so they fall through to the generic storefront,
            which renders entirely from their Firestore config. Declared last
            so every route above keeps its bespoke page. */}
          <Route path="/collections/:slug" element={<CollectionApp />} />
        </Routes>
      </BagProvider>
    </>
  );
}
