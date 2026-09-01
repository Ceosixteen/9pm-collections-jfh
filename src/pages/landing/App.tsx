import React, { useCallback, useEffect } from 'react';
import { LandingHeader } from './components/LandingHeader';
import { LandingHero } from './components/LandingHero';
import { TrustBar } from './components/TrustBar';
import { ShopByNeed } from './components/ShopByNeed';
import { BestSellers } from './components/BestSellers';
import { Testimonials } from './components/Testimonials';
import { WhyTrustUs } from './components/WhyTrustUs';
import { HowItWorks } from './components/HowItWorks';
import { AllCollections } from './components/AllCollections';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { StickyCTA } from './components/StickyCTA';
import { Footer } from '../home/components/Footer';
import { RecentOrdersToast } from '../home/components/RecentOrdersToast';
import { trackPageview } from '../../lib/trackPageview';

// Paid-traffic entry point. Unlike the homepage, this page's job is not to
// show the whole catalogue — it is to establish that we are real, then route
// the visitor into the one collection that matches what the ad promised them.
// Ordering follows that intent: hook, de-risk, route, prove, then close.
export default function App() {
  useEffect(() => {
    trackPageview('landing');
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const goToCategories = useCallback(() => scrollTo('shop-by-need'), [scrollTo]);

  return (
    <div className="min-h-screen bg-[#FAF8FC] font-sans text-slate-800 selection:bg-[#B24BF3] selection:text-white">
      <LandingHeader />

      {/* Hook: what we sell, how fast, and the real dispatch deadline. */}
      <LandingHero onFindProduct={goToCategories} />

      {/* De-risk: the four objections that stop a first order. */}
      <TrustBar />

      {/* Route: the reason this page exists. */}
      <ShopByNeed />

      {/* Prove: live inventory, then real customers, then how we operate. */}
      <BestSellers />
      <Testimonials />
      <WhyTrustUs />
      <HowItWorks />

      {/* Deep browse for anyone who scrolled past the routing cards. */}
      <AllCollections />

      {/* Close: remaining objections, then a direct line to the team. */}
      <FAQSection />
      <FinalCTA onBackToCategories={goToCategories} />

      <Footer />

      <StickyCTA onBrowse={goToCategories} />
      <RecentOrdersToast />
    </div>
  );
}
