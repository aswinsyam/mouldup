export const ORDER_STORAGE_KEY = 'mould_last_order';

export const createOrderReference = () =>
  `MOULD-${Math.floor(100000 + Math.random() * 900000)}`;

const isOrderItem = (item) =>
  item && typeof item === 'object' && !Array.isArray(item) && item.id !== undefined && item.id !== null;

/**
 * Reads the last simulated order from sessionStorage, returning a normalised
 * object or null. Malformed JSON and unexpected shapes never throw.
 */
export const readLastOrder = () => {
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;

    return {
      ...parsed,
      items: Array.isArray(parsed.items) ? parsed.items.filter(isOrderItem) : [],
      total: Number.isFinite(Number(parsed.total)) ? Number(parsed.total) : 0,
      customer:
        parsed.customer && typeof parsed.customer === 'object' ? parsed.customer : null,
    };
  } catch {
    return null;
  }
};