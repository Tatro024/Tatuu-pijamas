import { defineStore } from "pinia";
import {
  addProduct,
  adjustQuantity,
  cartItemCount,
  cartTotal,
  removeProductLine,
} from "../utils/cartLogic";
import { loadCartLines, saveCartLines } from "../utils/cartStorage";
import {
  filterAndSortProducts,
  getCategoriesFromCatalog,
} from "../utils/catalogFilters";
import { loadFavoriteIds, saveFavoriteIds } from "../utils/favoritesStorage";
import {
  defaultPreferences,
  loadPreferences,
  savePreferences,
} from "../utils/preferencesStorage";

export const useShopStore = defineStore("shop", {
  state: () => ({
    catalog: null,
    catalogError: false,
    loading: false,
    cartLines: loadCartLines(),
    favoriteIds: loadFavoriteIds(),
    preferences: loadPreferences(),
  }),
  getters: {
    catalogLoading: (state) => state.loading && !state.catalogError,
    filteredProducts: (state) => {
      if (!state.catalog) return [];
      return filterAndSortProducts(state.catalog, state.preferences);
    },
    categories: (state) => getCategoriesFromCatalog(state.catalog),
    favoriteProducts: (state) => {
      if (!state.catalog?.length || !state.favoriteIds.length) return [];
      const map = new Map(state.catalog.map((p) => [p.id, p]));
      return state.favoriteIds.map((id) => map.get(id)).filter(Boolean);
    },
    cartCount: (state) => cartItemCount(state.cartLines),
    resolvedCartLines: (state) => {
      if (!state.catalog?.length) return [];
      const map = new Map(state.catalog.map((p) => [p.id, p]));
      return state.cartLines
        .map((line) => {
          const product = map.get(line.id);
          if (!product) return null;
          const colors = Array.isArray(product.colors) ? product.colors : [];
          const selectedColor =
            colors.find((c) => c.name === line.color) ||
            colors[0] || { name: "Base", image: product.image };
          return {
            ...product,
            quantity: line.quantity,
            color: selectedColor.name,
            colorHex: selectedColor.hex,
            image: selectedColor.image || product.image,
          };
        })
        .filter(Boolean);
    },
    orderTotal: (state) =>
      state.catalog?.length ? cartTotal(state.cartLines, state.catalog) : 0,
    isFavorite: (state) => (productId) => state.favoriteIds.includes(productId),
  },
  actions: {
    normalizeCatalog(raw) {
      if (!Array.isArray(raw)) return [];
      return raw.map((p) => {
        const colors = Array.isArray(p.colors) ? p.colors : null;
        const normalizedColors = colors
          ? colors
              .filter((c) => c && typeof c === "object" && typeof c.name === "string")
              .map((c) => ({
                name: c.name,
                hex: typeof c.hex === "string" ? c.hex : undefined,
                image: typeof c.image === "string" ? c.image : p.image,
              }))
          : undefined;
        return { ...p, colors: normalizedColors };
      });
    },
    hydratePersistedState() {
      this.cartLines = loadCartLines();
      this.favoriteIds = loadFavoriteIds();
      this.preferences = loadPreferences();
    },
    persistCart() {
      saveCartLines(this.cartLines);
    },
    persistFavorites() {
      saveFavoriteIds(this.favoriteIds);
    },
    persistPreferences() {
      savePreferences(this.preferences);
    },
    syncCatalogDependentState() {
      if (!this.catalog?.length) return;
      const ids = new Set(this.catalog.map((p) => p.id));
      const map = new Map(this.catalog.map((p) => [p.id, p]));
      this.cartLines = this.cartLines
        .filter((line) => ids.has(line.id))
        .map((line) => {
          const product = map.get(line.id);
          const colors = Array.isArray(product?.colors) ? product.colors : [];
          const defaultColor = colors[0]?.name || "Base";
          const colorValid = colors.some((c) => c.name === line.color);
          return colorValid ? line : { ...line, color: defaultColor };
        });
      this.favoriteIds = this.favoriteIds.filter((id) => ids.has(id));
      const categories = new Set(
        this.catalog.map((p) => p.category).filter((c) => typeof c === "string")
      );
      if (
        this.preferences.category !== "all" &&
        !categories.has(this.preferences.category)
      ) {
        this.preferences = { ...this.preferences, category: "all" };
        this.persistPreferences();
      }
      this.persistCart();
      this.persistFavorites();
    },
    async loadCatalog() {
      this.loading = true;
      this.catalogError = false;
      try {
        const res = await fetch("/catalog.json");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        this.catalog = this.normalizeCatalog(data);
        this.syncCatalogDependentState();
      } catch {
        this.catalogError = true;
      } finally {
        this.loading = false;
      }
    },
    addToCart(product, colorName) {
      const colors = Array.isArray(product.colors) ? product.colors : [];
      const defaultColor = colors[0]?.name || "Base";
      const color =
        typeof colorName === "string" && colorName.trim()
          ? colorName
          : defaultColor;
      this.cartLines = addProduct(this.cartLines, product.id, color);
      this.persistCart();
    },
    removeLine(productId, color) {
      this.cartLines = removeProductLine(this.cartLines, productId, color);
      this.persistCart();
    },
    adjustQty(productId, color, delta) {
      this.cartLines = adjustQuantity(this.cartLines, productId, color, delta);
      this.persistCart();
    },
    toggleFavorite(productId) {
      this.favoriteIds = this.favoriteIds.includes(productId)
        ? this.favoriteIds.filter((id) => id !== productId)
        : [...this.favoriteIds, productId];
      this.persistFavorites();
    },
    patchPreferences(patch) {
      this.preferences = { ...this.preferences, ...patch };
      this.persistPreferences();
    },
    resetPreferences() {
      this.preferences = { ...defaultPreferences };
      this.persistPreferences();
    },
  },
});
