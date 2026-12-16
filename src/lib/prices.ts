// Price display helpers.
//
// Customers here read prices in SSP, so every product surface shows both
// currencies. Centralised because the same "prefer the stored SSP figure,
// fall back to converting" rule is needed on the homepage rows, the ad landing
// page, product recommendations and the product page — and this codebase has
// repeatedly shipped bugs where one of several copies of a rule was missed.

/**
 * Fallback only. The stored priceSSP is always preferred: it is the figure the
 * cart charges, so converting from USD instead risks quoting a customer a
 * price that checkout then doesn't honour.
 */
export const SSP_FALLBACK_RATE = 8000;

interface PricedProduct {
  priceUSD: number;
  priceSSP?: number;
}

/** The SSP figure to display for a product. */
export function sspPriceOf(product: PricedProduct): number {
  return product.priceSSP || product.priceUSD * SSP_FALLBACK_RATE;
}

/**
 * Compact SSP for tight spaces like product cards, where the full figure
 * ("SSP 400,000") crowds out the name and price on a 160px-wide mobile card.
 * 400,000 becomes "400k"; 1,200,000 becomes "1.2M".
 */
export function formatSspCompact(ssp: number): string {
  if (ssp >= 1_000_000) {
    const millions = ssp / 1_000_000;
    return `${millions % 1 === 0 ? millions : millions.toFixed(1)}M`;
  }
  if (ssp >= 1_000) {
    const thousands = ssp / 1_000;
    return `${thousands % 1 === 0 ? thousands : thousands.toFixed(0)}k`;
  }
  return String(ssp);
}

/** Full SSP with thousands separators, for pages with room for it. */
export function formatSspFull(ssp: number): string {
  return ssp.toLocaleString();
}
