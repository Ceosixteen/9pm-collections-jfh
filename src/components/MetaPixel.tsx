import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initMetaPixel, startPurchaseTracking, trackPageView } from '../lib/metaPixel';

/**
 * Mounts the Meta Pixel for the storefront.
 *
 * Deliberately rendered inside the router but outside <Routes>, so it survives
 * navigation and can report a PageView for each client-side route. Renders
 * nothing, and does nothing at all when VITE_META_PIXEL_ID is unset.
 *
 * Not mounted on the admin subdomain — back-office activity is not customer
 * behaviour and would pollute the ad audiences built from this pixel.
 */
export function MetaPixel() {
  const location = useLocation();

  useEffect(() => {
    initMetaPixel();
    startPurchaseTracking();
  }, []);

  // initMetaPixel fires the first PageView itself, so this effect must skip
  // its own initial run or the landing page would be counted twice. The ref
  // has to persist across renders — a plain variable would reset each time and
  // suppress every navigation instead of just the first.
  const hasNavigated = useRef(false);
  useEffect(() => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      return;
    }
    trackPageView();
  }, [location.pathname]);

  return null;
}
