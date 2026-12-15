"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Theme } from "@/types";

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  quickViewSlug: string | null;
  filtersOpen: boolean;
  theme: Theme;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setQuickViewSlug: (slug: string | null) => void;
  setFiltersOpen: (open: boolean) => void;
  toggleTheme: () => void;
}

/** Overlay state lives here. Locale is cookie-backed (see lib/i18n.tsx). */
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      cartOpen: false,
      searchOpen: false,
      mobileNavOpen: false,
      quickViewSlug: null,
      filtersOpen: false,
      theme: "dark",
      setCartOpen: (cartOpen) => set({ cartOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
      setQuickViewSlug: (quickViewSlug) => set({ quickViewSlug }),
      setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
    }),
    {
      name: "mdi-demo-preferences",
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
