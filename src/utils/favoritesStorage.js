/**
 * @param {unknown} raw
 * @returns {number[]}
 */
function parseFavoriteIds(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((x) => typeof x === "number" && Number.isFinite(x));
}

export const FAVORITES_STORAGE_KEY = "tatuu-favorites-v1";

/**
 * @returns {number[]}
 */
export function loadFavoriteIds() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    return parseFavoriteIds(JSON.parse(raw));
  } catch {
    return [];
  }
}

/**
 * @param {number[]} ids
 */
export function saveFavoriteIds(ids) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}
