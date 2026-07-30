import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types/product';

interface CompareState {
  items: Product[];
  toggleItem: (product: Product) => void;
  removeItem: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (product) => {
        const { items } = get();
        const exists = items.find((p) => p.id === product.id);
        if (exists) {
          set({ items: items.filter((p) => p.id !== product.id) });
        } else if (items.length < 4) {
          set({ items: [...items, product] });
        }
      },
      removeItem: (id) => set((state) => ({ items: state.items.filter((p) => p.id !== id) })),
      clearCompare: () => set({ items: [] }),
      isInCompare: (id) => get().items.some((p) => p.id === id),
    }),
    { name: 'apna-compare-storage' },
  ),
);
