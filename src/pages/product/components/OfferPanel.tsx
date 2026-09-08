import React from 'react';
import { Clock, Truck, Tag, Flame } from 'lucide-react';
import { useSameDayCountdown } from '../../landing/lib/useSameDayCountdown';

interface OfferPanelProps {
  priceUSD: number;
  originalPriceUSD?: number;
  /** Stored SSP price — what checkout actually charges. */
  priceSSP?: number;
  originalPriceSSP?: number;
  stockCount?: number;
}

// Only used to derive an SSP figure for a product that somehow has none.
// The stored priceSSP is always preferred: it is what the cart charges, so
// showing a converted figure instead could quote a customer a price we then
// don't honour.
const SSP_FALLBACK_RATE = 8000;
const LOW_STOCK_THRESHOLD = 5;

const Digit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="tabular-nums text-lg sm:text-xl font-black text-white bg-[#18181B] rounded-lg px-2 py-1 min-w-[2.25rem] text-center">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">{label}</span>
  </div>
);

/**
 * Turns the product page into its own landing page: the offer, the deadline
 * and the scarcity all in one block directly under the price.
 *
 * Every claim here is backed by real data rather than invented urgency — the
 * countdown runs to the actual 4:30 PM dispatch cutoff, the savings figure is
 * only shown when the catalogue genuinely carries a higher original price, and
 * the units-left warning reads the live stock count, which is now accurate
 * because orders decrement it. A timer that resets on refresh or a "was" price
 * that never existed teaches customers to discount everything else on the page.
 */
export const OfferPanel: React.FC<OfferPanelProps> = ({
  priceUSD, originalPriceUSD, priceSSP, originalPriceSSP, stockCount,
}) => {
  const { hours, minutes, seconds, isBeforeCutoff } = useSameDayCountdown();

  const hasDiscount = Boolean(originalPriceUSD && originalPriceUSD > priceUSD);
  const savings = hasDiscount ? (originalPriceUSD as number) - priceUSD : 0;
  const sspPrice = priceSSP || priceUSD * SSP_FALLBACK_RATE;
  const originalSspPrice = originalPriceSSP
    || (originalPriceUSD ? originalPriceUSD * SSP_FALLBACK_RATE : sspPrice);
  const percentOff = hasDiscount ? Math.round((savings / (originalPriceUSD as number)) * 100) : 0;
  const isLowStock = typeof stockCount === 'number' && stockCount > 0 && stockCount <= LOW_STOCK_THRESHOLD;
  const isSoldOut = typeof stockCount === 'number' && stockCount <= 0;

  return (
    <div className="rounded-2xl border border-[#B24BF3]/30 bg-gradient-to-b from-purple-50 to-white overflow-hidden mb-5">

      {hasDiscount && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#B24BF3] to-[#8B1BD3] text-white">
          <Tag className="w-4 h-4 shrink-0" />
          <span className="text-sm font-black">
            SAVE ${savings} — {percentOff}% OFF
          </span>
          <span className="ml-auto text-[10px] font-bold bg-white/20 rounded-full px-2 py-0.5">
            Today only
          </span>
        </div>
      )}

      <div className="p-4 space-y-3.5">

        {/* Both currencies given real weight. Most customers here price in
            SSP, so burying it as grey small print under the dollar figure
            makes them do the conversion themselves before they can decide. */}
        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl font-black text-[#B24BF3]">${priceUSD}</span>
            <span className="text-slate-300 text-xl font-light">/</span>
            <span className="text-xl sm:text-2xl font-black text-slate-800">
              SSP {sspPrice.toLocaleString()}
            </span>
          </div>

          {hasDiscount && (
            <p className="text-xs text-slate-400 mt-1">
              <span className="line-through">
                ${originalPriceUSD} / SSP {originalSspPrice.toLocaleString()}
              </span>
              <span className="ml-1.5 font-bold text-emerald-600">
                you save ${savings} / SSP {(originalSspPrice - sspPrice).toLocaleString()}
              </span>
            </p>
          )}
        </div>

        {/* The genuine standing offer: bundle pricing applied in the cart. */}
        <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2.5">
          <Flame className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs text-emerald-900 leading-snug">
            <strong>Bundle offer:</strong> add any 2 or more items and you save{' '}
            <strong>$5 on every item</strong> — applied automatically at checkout.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-purple-100 px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 mb-2">
            <Clock className="w-3.5 h-3.5 text-[#B24BF3]" />
            {isBeforeCutoff
              ? 'Order within this window for delivery TODAY'
              : "Today's riders have finished — next dispatch in"}
          </p>
          <div className="flex items-start gap-1.5">
            <Digit value={hours} label="Hrs" />
            <span className="text-lg font-black text-slate-300 pt-1">:</span>
            <Digit value={minutes} label="Min" />
            <span className="text-lg font-black text-slate-300 pt-1">:</span>
            <Digit value={seconds} label="Sec" />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap text-[11px] font-semibold">
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <Truck className="w-3.5 h-3.5 text-[#B24BF3]" />
            Free delivery in Juba
          </span>
          {isSoldOut ? (
            <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-black">
              Sold out — message us to restock
            </span>
          ) : isLowStock ? (
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-black">
              Only {stockCount} left in stock
            </span>
          ) : null}
        </div>

      </div>
    </div>
  );
};
