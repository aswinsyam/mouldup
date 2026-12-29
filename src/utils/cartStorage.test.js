import { describe, it, expect } from 'vitest';
import { sanitizeCartItems, readCart, writeCart, CART_STORAGE_KEY } from './cartStorage';

describe('cartStorage', () => {
  it('returns [] for non-array input', () => {
    expect(sanitizeCartItems(null)).toEqual([]);
    expect(sanitizeCartItems(undefined)).toEqual([]);
    expect(sanitizeCartItems('[]')).toEqual([]);
    expect(sanitizeCartItems({})).toEqual([]);
  });

  it('keeps valid items and normalises price/quantity', () => {
    const result = sanitizeCartItems([
      { id: 1, title: 'Ebook', price: '100.5', quantity: 2.5 }
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].price).toBe(100.5);
    expect(result[0].quantity).toBe(2);
  });

  it('drops entries missing id, title, price, or quantity', () => {
    const result = sanitizeCartItems([
      { title: 'No id', price: 10, quantity: 1 },
      { id: 1, title: 'No price', quantity: 1 },
      { id: 2, title: 'Bad price', price: 'abc', quantity: 1 },
      { id: 3, title: 'Bad qty', price: 10, quantity: 0 },
      { id: 4, title: '   ', price: 10, quantity: 1 },
      { id: 5, title: 'Valid', price: 10, quantity: 1 }
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(5);
  });

  it('merges duplicate ids by summing quantities', () => {
    const result = sanitizeCartItems([
      { id: 1, title: 'Ebook', price: 10, quantity: 1 },
      { id: 1, title: 'Ebook', price: 10, quantity: 2 }
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(3);
  });

  it('readCart returns [] for malformed JSON', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{not json');
    expect(readCart()).toEqual([]);
  });

  it('readCart returns [] for non-array JSON', () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ a: 1 }));
    expect(readCart()).toEqual([]);
  });

  it('writeCart persists sanitized data', () => {
    writeCart([{ id: 1, title: 'Ebook', price: 10, quantity: 2 }]);
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    expect(stored.length).toBe(1);
  });
});