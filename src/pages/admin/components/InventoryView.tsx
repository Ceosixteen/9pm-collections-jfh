import React, { useEffect, useMemo, useState } from 'react';
import {
  PackageX, PackageMinus, Package, Search, Plus, Minus, Save, Loader2, RefreshCw,
} from 'lucide-react';
import { adminFetch, AdminUnauthorizedError } from '../lib/api';
import { AdminProduct } from '../types';
import { Panel } from './Panel';
import { StatCard } from './StatCard';

const LOW_STOCK_THRESHOLD = 3;

type StockFilter = 'all' | 'out' | 'low' | 'healthy';

interface InventoryViewProps {
  onUnauthorized: () => void;
}

/**
 * Stock management, split out from the product editor because restocking is a
 * different job from editing a catalogue entry: it happens in bulk, against
 * whatever arrived in today's delivery, and the person doing it cares about
 * one field. Opening a full product modal per item to change one number made
 * a twenty-item restock a twenty-modal job.
 *
 * Edits are staged locally and saved together so a restock is one action.
 */
export const InventoryView: React.FC<InventoryViewProps> = ({ onUnauthorized }) => {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StockFilter>('all');

  // productId -> pending stock value, only for rows the user actually touched.
  const [drafts, setDrafts] = useState<Record<string, number>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await adminFetch<AdminProduct[]>('/api/admin/products');
      setProducts(Array.isArray(data) ? data : []);
      setDrafts({});
    } catch (err: any) {
      if (err instanceof AdminUnauthorizedError) return onUnauthorized();
      setError(err?.message || 'Could not load inventory.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stockOf = (p: AdminProduct) =>
    drafts[p.id] !== undefined ? drafts[p.id] : (p.stockCount ?? 0);

  const counts = useMemo(() => {
    let out = 0; let low = 0; let healthy = 0; let units = 0;
    for (const p of products) {
      const s = p.stockCount ?? 0;
      units += s;
      if (s <= 0) out += 1;
      else if (s <= LOW_STOCK_THRESHOLD) low += 1;
      else healthy += 1;
    }
    return { out, low, healthy, units };
  }, [products]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products
      .filter((p) => {
        const s = p.stockCount ?? 0;
        if (filter === 'out' && s > 0) return false;
        if (filter === 'low' && (s <= 0 || s > LOW_STOCK_THRESHOLD)) return false;
        if (filter === 'healthy' && s <= LOW_STOCK_THRESHOLD) return false;
        if (!term) return true;
        return (
          p.name.toLowerCase().includes(term) ||
          p.collectionSlug.toLowerCase().includes(term)
        );
      })
      // Most urgent first: the whole point of this screen is finding what to reorder.
      .sort((a, b) => (a.stockCount ?? 0) - (b.stockCount ?? 0));
  }, [products, search, filter, drafts]);

  const setDraft = (product: AdminProduct, value: number) => {
    const next = Math.max(0, Math.round(value));
    setSavedMessage(null);
    setDrafts((prev) => {
      const copy = { ...prev };
      if (next === (product.stockCount ?? 0)) delete copy[product.id];
      else copy[product.id] = next;
      return copy;
    });
  };

  const pendingIds = Object.keys(drafts);

  const saveAll = async () => {
    if (pendingIds.length === 0) return;
    setIsSaving(true);
    setError(null);
    try {
      // Reuses the existing single-product save so stock edits go through the
      // same validation and Firestore write path as any other product change.
      for (const id of pendingIds) {
        const product = products.find((p) => p.id === id);
        if (!product) continue;
        await adminFetch('/api/admin/products', {
          method: 'POST',
          body: JSON.stringify({ ...product, stockCount: drafts[id] }),
        });
      }
      setSavedMessage(`Updated stock for ${pendingIds.length} product${pendingIds.length === 1 ? '' : 's'}.`);
      await load();
    } catch (err: any) {
      if (err instanceof AdminUnauthorizedError) return onUnauthorized();
      setError(err?.message || 'Could not save stock changes.');
    } finally {
      setIsSaving(false);
    }
  };

  const FilterTab: React.FC<{ id: StockFilter; label: string; count?: number }> = ({ id, label, count }) => (
    <button
      onClick={() => setFilter(id)}
      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
        filter === id ? 'bg-[#B24BF3] text-white' : 'bg-white/5 text-slate-400 hover:text-white'
      }`}
    >
      {label}
      {typeof count === 'number' && <span className="ml-1.5 opacity-70">{count}</span>}
    </button>
  );

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={PackageX} label="Out of stock" value={String(counts.out)} accent="amber" />
        <StatCard icon={PackageMinus} label={`Low (≤${LOW_STOCK_THRESHOLD})`} value={String(counts.low)} accent="amber" />
        <StatCard icon={Package} label="Healthy" value={String(counts.healthy)} accent="emerald" />
        <StatCard icon={Package} label="Total units" value={counts.units.toLocaleString()} accent="sky" />
      </div>

      <Panel
        title="Stock levels"
        subtitle="Lowest first. Adjust the numbers, then save them together."
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={load}
              disabled={isLoading || isSaving}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={saveAll}
              disabled={pendingIds.length === 0 || isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B24BF3] hover:bg-[#9f35e3] disabled:bg-white/5 disabled:text-slate-500 text-white text-xs font-bold cursor-pointer transition-colors"
            >
              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {pendingIds.length > 0 ? `Save ${pendingIds.length} change${pendingIds.length === 1 ? '' : 's'}` : 'Save'}
            </button>
          </div>
        }
      >
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product or collection..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#B24BF3]"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterTab id="all" label="All" count={products.length} />
            <FilterTab id="out" label="Out" count={counts.out} />
            <FilterTab id="low" label="Low" count={counts.low} />
            <FilterTab id="healthy" label="Healthy" count={counts.healthy} />
          </div>
        </div>

        {error && (
          <p className="mb-3 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            {error}
          </p>
        )}
        {savedMessage && (
          <p className="mb-3 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
            {savedMessage}
          </p>
        )}

        {isLoading ? (
          <p className="py-8 text-center text-xs text-slate-500">Loading inventory…</p>
        ) : visible.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500">No products match this filter.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-white/10">
                  <th className="py-2 pr-3 font-bold">Product</th>
                  <th className="py-2 px-3 font-bold hidden sm:table-cell">Collection</th>
                  <th className="py-2 px-3 font-bold">Status</th>
                  <th className="py-2 pl-3 font-bold text-right">In stock</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => {
                  const current = stockOf(p);
                  const isDirty = drafts[p.id] !== undefined;
                  const status = current <= 0
                    ? { label: 'Out', cls: 'bg-red-500/15 text-red-300' }
                    : current <= LOW_STOCK_THRESHOLD
                      ? { label: 'Low', cls: 'bg-amber-500/15 text-amber-300' }
                      : { label: 'OK', cls: 'bg-emerald-500/15 text-emerald-300' };

                  return (
                    <tr
                      key={p.id}
                      className={`border-b border-white/5 ${isDirty ? 'bg-[#B24BF3]/5' : ''}`}
                    >
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2.5">
                          {p.image && (
                            <img
                              src={p.image}
                              alt=""
                              className="w-8 h-8 rounded object-contain bg-white/5 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <span className="text-xs font-bold text-white line-clamp-2">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell">
                        <span className="text-[10px] text-slate-400">{p.collectionSlug}</span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${status.cls}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="py-2.5 pl-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setDraft(p, current - 1)}
                            className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
                            aria-label={`Decrease stock for ${p.name}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <input
                            type="number"
                            min={0}
                            value={current}
                            onChange={(e) => setDraft(p, Number(e.target.value))}
                            className="w-16 px-2 py-1.5 rounded-md bg-white/5 border border-white/10 text-white text-xs text-center focus:outline-none focus:border-[#B24BF3]"
                          />
                          <button
                            onClick={() => setDraft(p, current + 1)}
                            className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
                            aria-label={`Increase stock for ${p.name}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
};
