import { describe, it, expect } from 'vitest';
import { readLastOrder, createOrderReference, ORDER_STORAGE_KEY } from './orderStorage';

describe('orderStorage', () => {
  it('returns null for missing or malformed data', () => {
    expect(readLastOrder()).toBeNull();
    sessionStorage.setItem(ORDER_STORAGE_KEY, '{bad');
    expect(readLastOrder()).toBeNull();
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify('a string'));
    expect(readLastOrder()).toBeNull();
  });

  it('returns null for non-object values and normalises arrays', () => {
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ items: 'nope', total: 'abc', customer: 'str' }));
    const order = readLastOrder();
    expect(order.items).toEqual([]);
    expect(order.total).toBe(0);
    expect(order.customer).toBeNull();
  });

  it('returns a normalised order with valid items', () => {
    const data = { orderId: 'MOULD-123', items: [{ id: 1, title: 'E' }], total: 500, customer: { name: 'A' }, date: '2026' };
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(data));
    const order = readLastOrder();
    expect(order.orderId).toBe('MOULD-123');
    expect(order.items).toHaveLength(1);
    expect(order.total).toBe(500);
    expect(order.customer.name).toBe('A');
  });

  it('createOrderReference returns a stable format', () => {
    const ref = createOrderReference();
    expect(ref).toMatch(/^MOULD-\d{6}$/);
  });
});