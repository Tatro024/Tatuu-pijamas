/** @typedef {{ id: number; color: string; quantity: number }} CartLine */

/**
 * @param {unknown} raw
 * @returns {CartLine[]}
 */
export function parseCartLines(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (x) =>
      x &&
      typeof x === "object" &&
      typeof x.id === "number" &&
      typeof x.color === "string" &&
      typeof x.quantity === "number" &&
      x.quantity > 0
  );
}

/**
 * @param {CartLine[]} lines
 * @param {number} productId
 * @param {string} color
 * @returns {CartLine[]}
 */
export function addProduct(lines, productId, color) {
  const i = lines.findIndex((l) => l.id === productId && l.color === color);
  if (i === -1) return [...lines, { id: productId, color, quantity: 1 }];
  const next = [...lines];
  next[i] = { ...next[i], quantity: next[i].quantity + 1 };
  return next;
}

/**
 * @param {CartLine[]} lines
 * @param {number} productId
 * @param {string} color
 * @returns {CartLine[]}
 */
export function removeProductLine(lines, productId, color) {
  return lines.filter((l) => !(l.id === productId && l.color === color));
}

/**
 * @param {CartLine[]} lines
 * @param {number} productId
 * @param {string} color
 * @param {number} delta
 * @returns {CartLine[]}
 */
export function adjustQuantity(lines, productId, color, delta) {
  const i = lines.findIndex((l) => l.id === productId && l.color === color);
  if (i === -1) return lines;
  const q = lines[i].quantity + delta;
  if (q <= 0)
    return lines.filter((l) => !(l.id === productId && l.color === color));
  const next = [...lines];
  next[i] = { ...next[i], quantity: q };
  return next;
}

/**
 * @param {CartLine[]} lines
 * @returns {number}
 */
export function cartItemCount(lines) {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

/**
 * @param {CartLine[]} lines
 * @param {{ id: number; price: number }[]} catalog
 * @returns {number}
 */
export function cartTotal(lines, catalog) {
  const map = new Map(catalog.map((p) => [p.id, p]));
  return lines.reduce((sum, l) => {
    const p = map.get(l.id);
    return sum + (p ? p.price * l.quantity : 0);
  }, 0);
}
