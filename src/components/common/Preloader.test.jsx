import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Preloader } from './Preloader';

describe('Preloader', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('renders and unmounts without throwing', () => {
    const { unmount } = render(<Preloader />);
    expect(screen.getByLabelText('Loading MOULD UP')).toBeInTheDocument();
    unmount();
    vi.advanceTimersByTime(5000);
  });
});