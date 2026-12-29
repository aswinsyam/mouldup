export const CART_STORAGE_KEY = 'mould_up_cart';

const isUsableId = (id) =>
  (typeof id === 'string' && id.trim().length > 0) || typeof id === 'number';

const isUsableTitle = (title) => typeof title === 'string' && title.trim().length > 0;

/**
 * Returns a fresh array of safe cart items.
 *
 * Accepts only arrays; malformed JSON, non-array storage values, and entries
 * missing/invalid identifiers, titles, prices, or quantities are dropped.
 * Duplicate ids are merged so the cart never contains duplicate rows.
 */
export const sanitizeCartItems = (value) => {
  if (!Array.isArray(value)) return [];

  const merged = new Map();

  for (const raw of value) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;

    const { id, title, price, quantity } = raw;

    if (!isUsableId(id) || id === '') continue;
    if (!isUsableTitle(title)) continue;

    const numericPrice = Number(price);
    const numericQuantity = Math.floor(Number(quantity));

    if (!Number.isFinite(numericPrice) || numericPrice < 0) continue;
    if (!Number.isFinite(numericQuantity) || numericQuantity <= 0) continue;

    const key = String(id);
    const existing = merged.get(key);

    if (existing) {
      existing.quantity = Math.min(Number.MAX_SAFE_INTEGER, existing.quantity + numericQuantity);
    } else {
      merged.set(key, { ...raw, id, price: numericPrice, quantity: numericQuantity });
    }
  }

  return Array.from(merged.values());
};

export const readCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeCartItems(JSON.parse(raw));
  } catch {
    return [];
  }
};

export const writeCart = (items) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to localStorage', error);
  }
};