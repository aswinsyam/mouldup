import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OrderSuccess } from './OrderSuccess';

describe('OrderSuccess', () => {
  beforeEach(() => sessionStorage.clear());

  it('shows a stable reference across re-renders when no order exists', () => {
    const { rerender } = render(<MemoryRouter><OrderSuccess /></MemoryRouter>);
    const first = screen.getByText(/Order Reference:/).textContent;
    rerender(<MemoryRouter><OrderSuccess /></MemoryRouter>);
    expect(screen.getByText(/Order Reference:/).textContent).toBe(first);
  });

  it('uses the stored orderId and renders items', () => {
    const order = {
      orderId: 'MOULD-123',
      items: [{ id: 1, title: 'Ebook', quantity: 1 }],
      total: 100,
      customer: { name: 'A', email: 'a@b.com' },
      date: '2026'
    };
    sessionStorage.setItem('mould_last_order', JSON.stringify(order));
    render(<MemoryRouter><OrderSuccess /></MemoryRouter>);
    expect(screen.getByText('MOULD-123')).toBeInTheDocument();
    expect(screen.getByText(/Ebook/)).toBeInTheDocument();
  });

  it('does not crash on malformed sessionStorage', () => {
    sessionStorage.setItem('mould_last_order', '{bad');
    render(<MemoryRouter><OrderSuccess /></MemoryRouter>);
    expect(screen.getAllByText(/MOULD-\d{6}/).length).toBeGreaterThan(0);
  });
});