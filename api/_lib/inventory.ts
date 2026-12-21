import { commitFirestoreWrites, readFirestoreDocument, type FirestoreWrite } from './firebaseAdmin.js';

export interface OrderLineItem {
  productId: string;
  productName: string;
  quantity: number;
}

interface StockShortfall {
  productId: string;
  productName: string;
  requested: number;
  available: number;
}

export class InsufficientStockError extends Error {
  constructor(readonly shortfalls: StockShortfall[]) {
    const detail = shortfalls.map(({ productName, available }) =>
      available === 0 ? `${productName} is sold out` : `${productName} has only ${available} left`
    ).join('; ');
    super(`${detail}. Please adjust your cart and try again.`);
  }
}

export async function updateOrderStock(
  items: OrderLineItem[],
  direction: -1 | 0 | 1,
  orderWrite: FirestoreWrite,
) {
  const totals = new Map<string, OrderLineItem>();
  for (const item of items) {
    const previous = totals.get(item.productId);
    totals.set(item.productId, { ...item, quantity: (previous?.quantity ?? 0) + item.quantity });
  }

  // Apply the order and stock changes in one commit. If stock changed since
  // we read it, re-read every affected product before trying again.
  for (let attempt = 0; attempt < 3; attempt++) {
    const products = direction === 0 ? [] : await Promise.all(
      [...totals.values()].map(async (item) => ({
        item,
        document: await readFirestoreDocument<{ stockCount?: number; isActive?: boolean }>(
          'products', item.productId,
        ),
      })),
    );
    const writes = [orderWrite];
    const shortfalls: StockShortfall[] = [];
    const lowStock: Array<{ productId: string; productName: string; remaining: number }> = [];
    const isNewOrder = 'exists' in orderWrite.precondition && !orderWrite.precondition.exists;

    for (const { item, document } of products) {
      const { productId, productName, quantity } = item;
      const stock = document?.data.stockCount;
      if (isNewOrder && (!document || document.data.isActive === false)) {
        shortfalls.push({ productId, productName, requested: quantity, available: 0 });
        continue;
      }
      if (!document || typeof stock !== 'number') continue;
      const remaining = stock + direction * quantity;
      if (remaining < 0 && direction === -1) {
        shortfalls.push({ productId, productName, requested: quantity, available: Math.max(0, stock) });
        continue;
      }

      writes.push({
        collectionId: 'products',
        documentId: productId,
        fields: { stockCount: remaining },
        precondition: { updateTime: document.updateTime },
        updateMask: ['stockCount'],
      });
      if (direction === -1 && remaining <= 3) lowStock.push({ productId, productName, remaining });
    }

    if (shortfalls.length) throw new InsufficientStockError(shortfalls);
    if (await commitFirestoreWrites(writes)) return lowStock;
  }

  throw new Error('The order or its stock changed while saving. Please try again.');
}
