import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Coupon, CartSummary } from '@/types/cart';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleSaveForLater: (id: string) => void;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  clearCart: () => void;
  getSummary: () => CartSummary;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.product.id === item.product.id &&
              i.color === item.color &&
              i.size === item.size &&
              !i.savedForLater,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === existing.id ? { ...i, quantity: i.quantity + item.quantity } : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i,
          ),
        })),
      toggleSaveForLater: (id) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, savedForLater: !i.savedForLater } : i,
          ),
        })),
      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),
      clearCart: () => set({ items: [], coupon: null }),
      getSummary: () => {
        const { items, coupon } = get();
        const activeItems = items.filter((i) => !i.savedForLater);
        const subtotal = activeItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
        const itemCount = activeItems.reduce((sum, i) => sum + i.quantity, 0);
        let discount = 0;
        const couponDiscount = coupon
          ? coupon.type === 'percentage'
            ? subtotal * (coupon.discount / 100)
            : coupon.discount
          : 0;
        const shipping = subtotal >= 999 ? 0 : 99;
        const total = Math.max(0, subtotal - discount - couponDiscount + shipping);
        return { subtotal, discount, shipping, couponDiscount, total, itemCount };
      },
    }),
    { name: 'apna-cart-storage' },
  ),
);
