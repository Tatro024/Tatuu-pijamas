export const PREFS_STORAGE_KEY = "tatuu-prefs-v1";

/** @typedef {'price' | 'name'} SortBy */
/** @typedef {'asc' | 'desc'} SortDir */

/**
 * @typedef {object} UserPreferences
 * @property {string} searchQuery
 * @property {string} category
 * @property {SortBy} sortBy
 * @property {SortDir} sortDir
 */

/** @type {UserPreferences} */
export const defaultPreferences = {
  searchQuery: "",
  category: "all",
  sortBy: "name",
  sortDir: "asc",
};

/**
 * @param {unknown} raw
 * @returns {UserPreferences}
 */
function normalizePreferences(raw) {
  if (!raw || typeof raw !== "object") return { ...defaultPreferences };
  const o = /** @type {Record<string, unknown>} */ (raw);
  const searchQuery =
    typeof o.searchQuery === "string" ? o.searchQuery : defaultPreferences.searchQuery;
  const category =
    typeof o.category === "string" ? o.category : defaultPreferences.category;
  const sortBy =
    o.sortBy === "price" || o.sortBy === "name" ? o.sortBy : defaultPreferences.sortBy;
  const sortDir =
    o.sortDir === "asc" || o.sortDir === "desc"
      ? o.sortDir
      : defaultPreferences.sortDir;
  return { searchQuery, category, sortBy, sortDir };
}

/**
 * @returns {UserPreferences}
 */
export function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...defaultPreferences };
    return normalizePreferences(JSON.parse(raw));
  } catch {
    return { ...defaultPreferences };
  }
}

/**
 * @param {UserPreferences} prefs
 */
export function savePreferences(prefs) {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}
