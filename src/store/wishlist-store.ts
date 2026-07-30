import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types/product';

interface WishlistState {
  items: Product[];
  toggleItem: (product: Product) => void;
  removeItem: (id: string) => void;
  clearWishlist: () => void;
  isInWishlist: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (product) =>
        set((state) => {
          const exists = state.items.find((p) => p.id === product.id);
          if (exists) {
            return { items: state.items.filter((p) => p.id !== product.id) };
          }
          return { items: [...state.items, product] };
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((p) => p.id !== id) })),
      clearWishlist: () => set({ items: [] }),
      isInWishlist: (id) => get().items.some((p) => p.id === id),
    }),
    { name: 'apna-wishlist-storage' },
  ),
);
