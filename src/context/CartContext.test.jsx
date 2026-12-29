import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';

const Consumer = () => {
  const { cartItems, addToCart, updateQuantity, removeFromCart, cartCount } = useCart();
  return (
    <div>
      <span data-testid="count">{cartCount}</span>
      <span data-testid="items">{cartItems.length}</span>
      <button data-testid="add-btn" onClick={() => addToCart({ id: 1, title: 'Ebook', price: 100, quantity: 1 })}>
        add
      </button>
      <button data-testid="inc-btn" onClick={() => updateQuantity(1, 1)}>
        inc
      </button>
      <button data-testid="remove-btn" onClick={() => removeFromCart(1)}>
        remove
      </button>
    </div>
  );
};

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('starts empty on malformed storage', () => {
    localStorage.setItem('mould_up_cart', '{bad');
    render(
      <CartProvider>
        <Consumer />
      </CartProvider>
    );
    expect(screen.getAllByTestId('count')[0].textContent).toBe('0');
  });

  it('adds, updates, and removes items while persisting', () => {
    render(
      <CartProvider>
        <Consumer />
      </CartProvider>
    );
    fireEvent.click(screen.getAllByTestId('add-btn')[0]);
    expect(screen.getAllByTestId('count')[0].textContent).toBe('1');
    expect(screen.getAllByTestId('items')[0].textContent).toBe('1');

    fireEvent.click(screen.getByTestId('inc-btn'));
    expect(screen.getAllByTestId('count')[0].textContent).toBe('2');
    expect(screen.getAllByTestId('items')[0].textContent).toBe('1');

    fireEvent.click(screen.getByTestId('remove-btn'));
    expect(screen.getAllByTestId('count')[0].textContent).toBe('0');
    expect(screen.getAllByTestId('items')[0].textContent).toBe('0');

    const stored = JSON.parse(localStorage.getItem('mould_up_cart') || '[]');
    expect(stored).toEqual([]);
  });
});