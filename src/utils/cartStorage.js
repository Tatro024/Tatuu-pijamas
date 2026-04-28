import { parseCartLines } from "./cartLogic";

export const STORAGE_KEY = "tatuu-cart-v1";

/**
 * @returns {import("./cartLogic").CartLine[]}
 */
export function loadCartLines() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return parseCartLines(JSON.parse(raw));
  } catch {
    return [];
  }
}

/**
 * @param {import("./cartLogic.js").CartLine[]} lines
 */
export function saveCartLines(lines) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // ignore quota / private mode
  }
}
