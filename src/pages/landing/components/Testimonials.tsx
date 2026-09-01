import React, { useEffect, useState } from 'react';
import { Star, BadgeCheck, Quote } from 'lucide-react';

// Reviews are pulled from the same Firestore collection configs that power
// each storefront's reviews section, rather than being duplicated here. That
// keeps this page honest — every quote shown is one already published on the
// collection page it came from — and means the admin only edits reviews once.
interface ApiReview {
  id?: string;
  name?: string;
  location?: string;
  rating?: number;
  quote?: string;
  favoriteProduct?: string;
  favoritePerfume?: string;
  date?: string;
}

interface ApiCollection {
  id?: string;
  label?: string;
  reviews?: ApiReview[];
}

interface DisplayReview {
  key: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
  date: string;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const Testimonials: React.FC = () => {
  const [reviews, setReviews] = useState<DisplayReview[]>([]);

  useEffect(() => {
    fetch('/api/collections')
      .then((res) => (res.ok ? res.json() : []))
      .then((collections: ApiCollection[]) => {
        if (!Array.isArray(collections)) return;

        const byCollection = collections
          .filter((c) => Array.isArray(c.reviews) && c.reviews.length > 0)
          .map((c) =>
            (c.reviews as ApiReview[])
              .filter((r) => r.quote && r.name)
              .map((r, index) => ({
                key: `${c.id ?? 'c'}-${r.id ?? index}`,
                name: r.name as string,
                location: r.location || 'Juba',
                rating: typeof r.rating === 'number' ? r.rating : 5,
                quote: r.quote as string,
                product: r.favoriteProduct || r.favoritePerfume || c.label || '',
                date: r.date || '',
              })),
          )
          .filter((list) => list.length > 0);

        // Take one review per collection per pass so the wall spans the whole
        // catalogue rather than showing several quotes about one product.
        //
        // Names must also be deduplicated across collections: the same
        // reviewers appear in many collections' configs, and several of them
        // are the FIRST entry in their list — so selecting purely by position
        // put the same person on the wall five times in a row. Skipping a name
        // already shown reaches further down each collection's list instead.
        const usedNames = new Set<string>();
        const spread: DisplayReview[] = [];
        const longest = Math.max(...byCollection.map((list) => list.length));

        for (let round = 0; round < longest && spread.length < 8; round += 1) {
          for (const list of byCollection) {
            const review = list[round];
            if (!review || usedNames.has(review.name)) continue;
            usedNames.add(review.name);
            spread.push(review);
            if (spread.length >= 8) break;
          }
        }

        // Shuffle so the wall doesn't read in collection order — otherwise
        // every fragrance review clusters at the front and the skincare ones
        // are never seen without scrolling.
        for (let i = spread.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [spread[i], spread[j]] = [spread[j], spread[i]];
        }

        setReviews(spread);
      })
      .catch(() => {});
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8FC]">
      <div className="max-w-6xl mx-auto">

        <div className="text-center px-4 sm:px-6 mb-8">
          <span className="inline-flex px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
            Real customers · Real deliveries
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-2">
            What people in Juba say
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            From Munuki to Gudele, Thongpiny to Hai Cinema — here&apos;s how it went.
          </p>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 sm:gap-4 px-4 sm:px-6 pb-2">
            {reviews.map((r) => (
              <figure
                key={r.key}
                className="shrink-0 w-[17rem] sm:w-80 rounded-2xl bg-white border border-purple-100 shadow-sm p-4 sm:p-5 flex flex-col"
              >
                <Quote className="w-5 h-5 text-purple-200 mb-2" />

                <div className="flex items-center gap-0.5 mb-2.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < r.rating
                          ? 'w-3.5 h-3.5 fill-amber-400 text-amber-400'
                          : 'w-3.5 h-3.5 text-slate-200'
                      }
                    />
                  ))}
                </div>

                <blockquote className="text-xs sm:text-[13px] text-slate-700 leading-relaxed flex-1">
                  {r.quote}
                </blockquote>

                <figcaption className="flex items-center gap-2.5 mt-4 pt-3 border-t border-slate-100">
                  <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[#B24BF3] to-[#8B1BD3] text-white text-[11px] font-black flex items-center justify-center">
                    {initials(r.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-[11px] font-black text-slate-900 leading-tight">
                      <span className="truncate">{r.name}</span>
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </p>
                    <p className="text-[10px] text-slate-500 leading-tight truncate">
                      {r.location}
                      {r.date ? ` · ${r.date}` : ''}
                    </p>
                  </div>
                </figcaption>

                {r.product && (
                  <p className="mt-2.5 text-[10px] font-bold text-[#B24BF3] bg-purple-50 rounded-full px-2.5 py-1 self-start max-w-full truncate">
                    {r.product}
                  </p>
                )}
              </figure>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
