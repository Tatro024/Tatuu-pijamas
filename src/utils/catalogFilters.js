/**
 * @typedef {{ id: number; name: string; price: number; description?: string; category?: string; image: string }} CatalogProduct
 */

/**
 * @param {CatalogProduct[] | null | undefined} catalog
 * @returns {string[]}
 */
export function getCategoriesFromCatalog(catalog) {
  if (!catalog?.length) return [];
  const set = new Set(
    catalog.map((p) => p.category).filter((c) => typeof c === "string" && c.length)
  );
  return Array.from(set).sort((a, b) => a.localeCompare(b, "es"));
}

/**
 * @param {CatalogProduct[]} catalog
 * @param {import("./preferencesStorage.js").UserPreferences} preferences
 * @returns {CatalogProduct[]}
 */
export function filterAndSortProducts(catalog, preferences) {
  if (!catalog?.length) return [];
  let list = [...catalog];
  const q = preferences.searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }
  if (preferences.category && preferences.category !== "all") {
    list = list.filter((p) => p.category === preferences.category);
  }
  const dir = preferences.sortDir === "desc" ? -1 : 1;
  const by = preferences.sortBy;
  list.sort((a, b) => {
    if (by === "price") return (a.price - b.price) * dir;
    return a.name.localeCompare(b.name, "es") * dir;
  });
  return list;
}
