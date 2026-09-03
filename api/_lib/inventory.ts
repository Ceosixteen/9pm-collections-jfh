// Stock accounting for the storefront.
//
// `stockCount` has always been displayed in the admin (with a low-stock
// warning) and is used to hide sold-out items from the catalogue and from the
// AI agent's recommendations — but nothing ever decremented it. Every number
// shown was whatever an admin last typed, so after the first sale the figure
// was fiction and nothing stopped the same unit being sold twice.
//
// This module makes the number real: reserve on order, release on cancel.
//
// Reservations run as Firestore transactions, one per line item, so two
// customers checking out the last unit at the same time cannot both succeed —
// the second transaction re-reads the updated count and fails.

import {
  db, doc, getDoc, runTransaction,
} from '../../src/lib/firebase.js';

export interface OrderLineItem {
  productId: string;
  productName: string;
  quantity: number;
}

export interface StockShortfall {
  productId: string;
  productName: string;
  requested: number;
  available: number;
}

/** A product with no `stockCount` field is treated as unlimited, matching how
 *  the storefront already reads it (`product.stockCount ?? 1`). */
function hasTrackedStock(data: Record<string, unknown> | undefined): boolean {
  return typeof data?.stockCount === 'number';
}

/**
 * Checks availability without reserving. Used to reject a checkout early with
 * a clear message rather than letting the transaction fail item by item.
 */
export async function findShortfalls(items: OrderLineItem[]): Promise<StockShortfall[]> {
  const shortfalls: StockShortfall[] = [];

  await Promise.all(
    items.map(async (item) => {
      const snapshot = await getDoc(doc(db, 'products', item.productId));
      if (!snapshot.exists()) return; // Unknown id — not a stock problem.

      const data = snapshot.data() as Record<string, unknown>;
      if (!hasTrackedStock(data)) return;

      const available = data.stockCount as number;
      if (available < item.quantity) {
        shortfalls.push({
          productId: item.productId,
          productName: item.productName,
          requested: item.quantity,
          available: Math.max(0, available),
        });
      }
    }),
  );

  return shortfalls;
}

/**
 * Atomically decrements stock for each line item.
 *
 * Returns the products left at or below `lowStockThreshold` so the caller can
 * alert on them. If any single item cannot be reserved the whole call throws,
 * and any items already decremented are released again — an order is never
 * half-reserved.
 */
export async function reserveStock(
  items: OrderLineItem[],
  lowStockThreshold = 3,
): Promise<Array<{ productId: string; productName: string; remaining: number }>> {
  const reserved: OrderLineItem[] = [];
  const lowStock: Array<{ productId: string; productName: string; remaining: number }> = [];

  try {
    // Sequential rather than parallel: a partial failure is far simpler to
    // unwind when we know exactly which items succeeded, and an order has a
    // handful of lines at most.
    for (const item of items) {
      const remaining = await runTransaction(db, async (tx) => {
        const ref = doc(db, 'products', item.productId);
        const snapshot = await tx.get(ref);
        if (!snapshot.exists()) return null;

        const data = snapshot.data() as Record<string, unknown>;
        if (!hasTrackedStock(data)) return null;

        const available = data.stockCount as number;
        if (available < item.quantity) {
          throw new Error(
            `${item.productName} has only ${Math.max(0, available)} left (${item.quantity} requested).`,
          );
        }

        const next = available - item.quantity;
        tx.update(ref, { stockCount: next });
        return next;
      });

      reserved.push(item);

      if (remaining !== null && remaining <= lowStockThreshold) {
        lowStock.push({ productId: item.productId, productName: item.productName, remaining });
      }
    }

    return lowStock;
  } catch (error) {
    await releaseStock(reserved).catch(() => {
      // Best effort: the original error is what the caller needs to see.
    });
    throw error;
  }
}

/**
 * Returns stock to the shelf — used when an order is cancelled, and to unwind
 * a partially-completed reservation.
 */
export async function releaseStock(items: OrderLineItem[]): Promise<void> {
  for (const item of items) {
    await runTransaction(db, async (tx) => {
      const ref = doc(db, 'products', item.productId);
      const snapshot = await tx.get(ref);
      if (!snapshot.exists()) return;

      const data = snapshot.data() as Record<string, unknown>;
      if (!hasTrackedStock(data)) return;

      tx.update(ref, { stockCount: (data.stockCount as number) + item.quantity });
    });
  }
}
