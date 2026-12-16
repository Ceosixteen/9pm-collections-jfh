import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { CatalogueProduct } from '../../../lib/productsCache';
import { resolveFragranceInfo } from '../../../lib/fragranceInfo';

const NoteGroup: React.FC<{ label: string; notes?: string[] }> = ({ label, notes }) => {
  if (!notes || notes.length === 0) return null;
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {notes.map((note) => (
          <span
            key={note}
            className="px-2.5 py-1 rounded-full bg-purple-50 border border-purple-100 text-[11px] font-semibold text-[#7A15C4]"
          >
            {note}
          </span>
        ))}
      </div>
    </div>
  );
};

export const FragranceCommunity: React.FC<{ product: CatalogueProduct }> = ({ product }) => {
  const info = resolveFragranceInfo(product);
  if (!info) return null;

  const hasNotes = Boolean(info.notesTop?.length || info.notesMiddle?.length || info.notesBase?.length);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-2">
      <div className="rounded-3xl bg-white border border-purple-100 shadow-sm p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-[#B24BF3] mb-1">
              Fragrantica
            </p>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              {info.exact ? 'What the fragrance community says' : 'Reviews and notes'}
            </h2>
          </div>
          {info.exact && typeof info.rating === 'number' && (
            <div className="text-right">
              <div className="flex items-center justify-end gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < Math.round(info.rating as number)
                        ? 'w-3.5 h-3.5 fill-amber-400 text-amber-400'
                        : 'w-3.5 h-3.5 text-slate-200'
                    }
                  />
                ))}
              </div>
              <p className="text-sm font-black text-slate-900 mt-1">
                {info.rating.toFixed(2)}
                <span className="text-xs font-semibold text-slate-400"> / 5</span>
              </p>
              {typeof info.votes === 'number' && (
                <p className="text-[11px] text-slate-500">
                  {info.votes.toLocaleString()} votes
                  {info.launched ? ` · launched ${info.launched}` : ''}
                </p>
              )}
            </div>
          )}
        </div>

        {info.summary && (
          <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed mb-4">{info.summary}</p>
        )}

        {info.accords.length > 0 && (
          <div className="mb-5">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
              Main accords
            </p>
            <div className="flex flex-wrap gap-1.5">
              {info.accords.map((accord) => (
                <span
                  key={accord}
                  className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-700"
                >
                  {accord}
                </span>
              ))}
            </div>
          </div>
        )}

        {hasNotes && (
          <div className="space-y-3 mb-5">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Note pyramid
            </p>
            <NoteGroup label="Top" notes={info.notesTop} />
            <NoteGroup label="Heart" notes={info.notesMiddle} />
            <NoteGroup label="Base" notes={info.notesBase} />
          </div>
        )}

        <a
          href={info.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
        >
          {info.exact ? 'Read the reviews on Fragrantica' : 'Find this fragrance on Fragrantica'}
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
          {info.exact
            ? 'The score, accords and note list are Fragrantica’s public record for this bottle. The full reviews stay on their page.'
            : 'Open Fragrantica for the note pyramid, accords and the review thread for this bottle.'}
        </p>
      </div>
    </section>
  );
};
