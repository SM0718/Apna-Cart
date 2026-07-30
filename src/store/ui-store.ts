import { create } from 'zustand';

interface UIState {
  cartDrawerOpen: boolean;
  searchOpen: boolean;
  compareOpen: boolean;
  mobileMenuOpen: boolean;
  mobileFilterOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setMobileFilterOpen: (open: boolean) => void;
  toggleCartDrawer: () => void;
  toggleSearch: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  cartDrawerOpen: false,
  searchOpen: false,
  compareOpen: false,
  mobileMenuOpen: false,
  mobileFilterOpen: false,
  setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setCompareOpen: (open) => set({ compareOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  setMobileFilterOpen: (open) => set({ mobileFilterOpen: open }),
  toggleCartDrawer: () => set((state) => ({ cartDrawerOpen: !state.cartDrawerOpen })),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
}));
